"""Build the college football rankings shown at /projects/college-football-rankings.

Python port of the ranking logic in CFP_updated.ipynb. It pulls this season's
games and the AP poll from collegefootballdata.com, ranks every FBS team, and
writes src/data/cfb-rankings.json for the site build to read.

    CFBD_API_KEY=... python scripts/cfb_rankings.py

This repo is public: the key comes from the environment and is never written
to a file here.
"""

import json
import os
import re
import unicodedata
import urllib.request
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

import numpy as np

API = "https://api.collegefootballdata.com"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src" / "data" / "cfb-rankings.json"
LOGOS = ROOT / "public" / "cfb-logos"

HOME_EDGE = 2.5  # points a home team is expected to gain from playing at home
MARGIN_CAP = 28  # running up the score past this earns nothing
LOSS_TIMING = 0.5  # 0 = when a loss happened doesn't matter, 1 = original strength
BOWL_WEEK = 15  # every postseason game counts as this week
TOP_WIN_BONUS = (25, 10, 5)  # +1 rating point per tier the beaten team falls in


def fetch(path):
    key = os.environ.get("CFBD_API_KEY")
    if not key:
        raise SystemExit("CFBD_API_KEY is not set")
    request = urllib.request.Request(
        f"{API}{path}",
        headers={"Authorization": f"Bearer {key}", "User-Agent": "cfb-rankings"},
    )
    with urllib.request.urlopen(request, timeout=60) as response:
        return json.load(response)


def logo(school):
    """Site path of the team's logo, or None. To add one, save it as <name>.png."""
    ascii_name = unicodedata.normalize("NFKD", school.replace("'", "")).encode("ascii", "ignore").decode()
    name = re.sub(r"[^a-z0-9]+", "-", ascii_name.lower()).strip("-")
    return f"/cfb-logos/{name}.png" if (LOGOS / f"{name}.png").exists() else None


def clean(raw):
    """Finished games between teams with a conference, one dict per game."""
    games = []
    for g in raw:
        if g["homePoints"] is None or g["awayPoints"] is None:
            continue
        if g["homeConference"] is None or g["awayConference"] is None:
            continue
        postseason = g["seasonType"] == "postseason"
        games.append(
            {
                "home": g["homeTeam"],
                "away": g["awayTeam"],
                "home_points": g["homePoints"],
                "away_points": g["awayPoints"],
                "neutral": bool(g["neutralSite"]),
                "week": BOWL_WEEK if postseason else g["week"],
                "postseason": postseason,
                "date": g["startDate"][:10],
                "fbs": g["homeClassification"] == g["awayClassification"] == "fbs",
            }
        )
    return games


def adjusted_margins(sides, teams):
    """Average capped margin plus average opponent rating, solved for all teams at once."""
    index = {team: i for i, team in enumerate(teams)}
    n = len(teams)
    terms = np.eye(n)
    solutions = np.zeros(n)
    for team in teams:
        i, played = index[team], sides[team]
        solutions[i] = np.mean([s["adj_margin"] for s in played])
        for s in played:  # an opponent met twice is counted twice
            terms[i, index[s["opponent"]]] -= 1 / len(played)
    # Ratings are only relative to each other, so pin their sum to zero.
    terms = np.vstack([terms, np.ones(n)])
    solutions = np.append(solutions, 0)
    ratings = np.linalg.lstsq(terms, solutions, rcond=None)[0]
    return dict(zip(teams, ratings - ratings.mean()))


def positions(values, highest_first=True):
    """1 = best; ties share the better number."""
    ordered = sorted(values.values(), reverse=highest_first)
    return {team: ordered.index(v) + 1 for team, v in values.items()}


def rank(games):
    """Rank every FBS team using only the games given. Returns rows, best first."""
    sides = defaultdict(list)  # FBS games only: these drive the rating
    record = defaultdict(lambda: [0, 0])  # all games: the record next to the name
    for g in games:
        margin = g["home_points"] - g["away_points"]
        adj = margin if g["neutral"] else margin - HOME_EDGE
        adj = max(-MARGIN_CAP, min(MARGIN_CAP, adj))
        for team, opponent, sign, scored, allowed in (
            (g["home"], g["away"], 1, g["home_points"], g["away_points"]),
            (g["away"], g["home"], -1, g["away_points"], g["home_points"]),
        ):
            record[team][0 if margin * sign > 0 else 1] += 1
            if g["fbs"]:
                sides[team].append(
                    {
                        "opponent": opponent,
                        "adj_margin": adj * sign,
                        "scored": scored,
                        "allowed": allowed,
                        "won": scored > allowed,
                        "week": g["week"],
                    }
                )

    teams = sorted(sides)
    adj = adjusted_margins(sides, teams)

    # A loss in the first week earns a small credit, sliding to an equal penalty
    # in the latest week.
    weeks = [s["week"] for played in sides.values() for s in played]
    first, last = min(weeks), max(weeks)
    credit = LOSS_TIMING * (first + last) / 50

    def result(side):
        if side["won"]:
            return 1
        return credit * (1 - 2 * (side["week"] - first) / max(last - first, 1))

    mean = lambda team, key: float(np.mean([s[key] for s in sides[team]]))
    win_pct = {t: mean(t, "won") for t in teams}
    adj_win_pct = {
        t: float(np.mean([result(s) for s in sides[t]]))
        if win_pct[t] > 0
        else 0.4 / len(sides[t])
        for t in teams
    }
    beaten = {t: [s["opponent"] for s in sides[t] if s["won"]] for t in teams}
    rating = {t: (adj[t] + 100) * max(adj_win_pct[t], 0) ** 0.25 for t in teams}

    # Reward wins over the teams the rating already puts in the top 25 / 10 / 5.
    before_bonus = sorted(teams, key=lambda t: -rating[t])
    for tier in [set(before_bonus[:n]) for n in TOP_WIN_BONUS]:
        for t in teams:
            rating[t] += sum(opponent in tier for opponent in beaten[t])

    # Swap neighbours when the lower team won their only meeting(s).
    order = sorted(teams, key=lambda t: -rating[t])
    for i in range(1, len(order)):
        above, below = order[i - 1], order[i]
        if above in beaten[below] and below not in beaten[above]:
            order[i - 1], order[i] = below, above

    offense = positions({t: mean(t, "scored") for t in teams})
    defense = positions({t: mean(t, "allowed") for t in teams}, highest_first=False)
    schedule = positions(
        {t: float(np.mean([adj[s["opponent"]] for s in sides[t]])) for t in teams}
    )
    return [
        {
            "rank": i + 1,
            "school": t,
            "record": f"{record[t][0]}-{record[t][1]}",
            "rating": round(rating[t], 2),
            "winPct": round(100 * record[t][0] / sum(record[t])),
            "adjWinPct": round(adj_win_pct[t] * 100),
            "sos": schedule[t],
            "off": offense[t],
            "def": defense[t],
            "margin": round(mean(t, "scored") - mean(t, "allowed"), 1),
            "adjMargin": round(adj[t], 1),
        }
        for i, t in enumerate(order)
    ]


def latest_ap(polls):
    """Rank by school from the most recent AP poll."""
    dated = [
        (week["seasonType"] == "postseason", week["week"], poll["ranks"])
        for week in polls
        for poll in week["polls"]
        if poll["poll"] == "AP Top 25"
    ]
    if not dated:
        return {}
    return {r["school"]: r["rank"] for r in max(dated, key=lambda p: p[:2])[2]}


def build(season, games, polls):
    fbs = [g for g in games if g["fbs"]]
    postseason = any(g["postseason"] for g in fbs)
    week = max(g["week"] for g in fbs)
    rows = rank(games)

    # "Change" is measured against the same model a week earlier. In the
    # postseason that means the end of the regular season.
    if postseason:
        earlier = [g for g in games if not g["postseason"]]
    else:
        earlier = [g for g in games if g["week"] < week]
    previous = (
        {r["school"]: r["rank"] for r in rank(earlier)}
        if any(g["fbs"] for g in earlier)
        else {}
    )
    ap = latest_ap(polls)
    for r in rows:
        r["logo"] = logo(r["school"])
        r["ap"] = ap.get(r["school"])
        r["change"] = previous[r["school"]] - r["rank"] if r["school"] in previous else None
    return {
        "season": season,
        "label": "Postseason" if postseason else f"Week {week}",
        "changeSince": "the end of the regular season" if postseason else "last week",
        "through": max(g["date"] for g in fbs),
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "teams": rows,
    }


def main():
    today = datetime.now(timezone.utc)
    # The season is named for the year it starts in; January bowls belong to the last one.
    season = today.year if today.month >= 8 else today.year - 1
    games = clean(fetch(f"/games?year={season}&seasonType=both"))
    if not any(g["fbs"] for g in games):  # August, before kickoff
        season -= 1
        games = clean(fetch(f"/games?year={season}&seasonType=both"))
    polls = fetch(f"/rankings?year={season}&seasonType=both")
    data = build(season, games, polls)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{data['season']} {data['label']}: {len(data['teams'])} teams, games through {data['through']}")


if __name__ == "__main__":
    main()
