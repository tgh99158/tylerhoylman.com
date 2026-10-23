"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal, SectionHeading } from "./ui";

/* ---------------------------------------------------------------------------
   Synthetic batch of vendor bills. Entirely fabricated — no client data
   appears anywhere on this site, and the planted problems below are the four
   patterns an automated pre-payment check would look for.
--------------------------------------------------------------------------- */

type Entry = {
  id: string;
  date: string;
  day: string;
  vendor: string;
  amount: number;
  postedBy: string;
  approvedBy: string;
};

const APPROVAL_LIMIT = 5000;

const ENTRIES: Entry[] = [
  { id: "INV-1041", date: "06-01", day: "Mon", vendor: "Meridian Supply Co", amount: 12480, postedBy: "r.alvarez", approvedBy: "k.nguyen" },
  { id: "INV-1042", date: "06-06", day: "Sat", vendor: "Delta Freight Ltd", amount: 8215.4, postedBy: "j.okafor", approvedBy: "k.nguyen" },
  { id: "INV-1043", date: "06-08", day: "Mon", vendor: "Cardinal Print", amount: 1340.75, postedBy: "r.alvarez", approvedBy: "m.shah" },
  { id: "INV-1044", date: "06-09", day: "Tue", vendor: "Ridgeline Legal", amount: 22750, postedBy: "s.patel", approvedBy: "k.nguyen" },
  { id: "INV-1045", date: "06-10", day: "Wed", vendor: "Orchard Facilities", amount: 4950, postedBy: "j.okafor", approvedBy: "m.shah" },
  { id: "INV-1046", date: "06-10", day: "Wed", vendor: "Orchard Facilities", amount: 4980, postedBy: "j.okafor", approvedBy: "m.shah" },
  { id: "INV-1047", date: "06-11", day: "Thu", vendor: "Basalt Consulting", amount: 9600, postedBy: "s.patel", approvedBy: "s.patel" },
  { id: "INV-1048", date: "06-12", day: "Fri", vendor: "Northgate Utilities", amount: 3187.22, postedBy: "r.alvarez", approvedBy: "k.nguyen" },
  { id: "INV-1049", date: "06-15", day: "Mon", vendor: "Pinewood Logistics", amount: 15420.9, postedBy: "m.shah", approvedBy: "k.nguyen" },
  { id: "INV-1050", date: "06-16", day: "Tue", vendor: "Cardinal Print", amount: 1340.75, postedBy: "r.alvarez", approvedBy: "m.shah" },
  { id: "INV-1051", date: "06-18", day: "Thu", vendor: "Harbor Point Media", amount: 7300, postedBy: "j.okafor", approvedBy: "k.nguyen" },
  { id: "INV-1052", date: "06-21", day: "Sun", vendor: "Delta Freight Ltd", amount: 6140, postedBy: "s.patel", approvedBy: "m.shah" },
  { id: "INV-1053", date: "06-22", day: "Mon", vendor: "Meridian Supply Co", amount: 2018.6, postedBy: "r.alvarez", approvedBy: "k.nguyen" },
  { id: "INV-1054", date: "06-24", day: "Wed", vendor: "Ironwood Services", amount: 4875, postedBy: "m.shah", approvedBy: "k.nguyen" },
];

type Finding = { code: string; label: string; severity: "high" | "medium" };

const RULES: { code: string; label: string; test: (e: Entry, all: Entry[]) => boolean; severity: "high" | "medium" }[] = [
  {
    code: "SELF",
    label: "Entered and approved by same person",
    severity: "high",
    test: (e) => e.postedBy === e.approvedBy,
  },
  {
    code: "DUP",
    label: "Possible duplicate bill",
    severity: "high",
    test: (e, all) =>
      all.some((o) => o.id !== e.id && o.vendor === e.vendor && o.amount === e.amount),
  },
  {
    code: "LIMIT",
    label: "Just under the approval limit",
    severity: "medium",
    test: (e) => e.amount >= APPROVAL_LIMIT * 0.9 && e.amount < APPROVAL_LIMIT,
  },
  {
    code: "WKND",
    label: "Entered on a weekend",
    severity: "medium",
    test: (e) => e.day === "Sat" || e.day === "Sun",
  },
];

function findingsFor(e: Entry): Finding[] {
  return RULES.filter((r) => r.test(e, ENTRIES)).map((r) => ({
    code: r.code,
    label: r.label,
    severity: r.severity,
  }));
}

const RESULTS = ENTRIES.map(findingsFor);
const TOTAL_EXCEPTIONS = RESULTS.filter((f) => f.length > 0).length;

const money = (n: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ------------------------------------------------------------------------ */

type Status = "idle" | "running" | "done";

export default function ExceptionFinder({ index = "02" }: { index?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [cursor, setCursor] = useState(-1); // index currently being tested
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useReducedMotion();

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  useEffect(() => clear, []);

  const run = useCallback(() => {
    clear();
    setStatus("running");
    setCursor(-1);

    if (reduced) {
      setCursor(ENTRIES.length - 1);
      setStatus("done");
      return;
    }

    let i = 0;
    const step = () => {
      setCursor(i);
      i += 1;
      if (i < ENTRIES.length) {
        timer.current = setTimeout(step, 135);
      } else {
        timer.current = setTimeout(() => setStatus("done"), 320);
      }
    };
    step();
  }, [reduced]);

  const reset = () => {
    clear();
    setStatus("idle");
    setCursor(-1);
  };

  const scanned = status === "idle" ? 0 : cursor + 1;
  const exceptionsSoFar = RESULTS.slice(0, scanned).filter((f) => f.length > 0).length;

  return (
    <section id="demo" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHeading
          index={index}
          eyebrow="Live demo"
          title={
            <>
              Analytics you can watch,{" "}
              <span className="text-signal">right in your browser</span>.
            </>
          }
          lede="Fourteen sample vendor bills, four automated tests. Press run and watch it work through them. For a small business, it's the check that catches a double-paid invoice before the money leaves. For an audit team, it's the same logic run across the full ledger, with every result logged."
        />

        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-line bg-surface">
            {/* ---- Panel chrome ---- */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line bg-surface-2 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-flag/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-pass/70" />
              </div>
              <span className="font-mono text-[0.72rem] tracking-[0.1em] text-ink-faint">
                vendor_bills_june.csv
              </span>
              <span className="hidden font-mono text-[0.72rem] text-ink-faint sm:inline">
                · {ENTRIES.length} rows · {RULES.length} checks
              </span>

              <div className="ml-auto flex items-center gap-2">
                {status !== "idle" && (
                  <button
                    type="button"
                    onClick={reset}
                    className="rounded-full border border-line-bright px-4 py-1.5 font-mono text-[0.68rem] tracking-[0.16em] text-ink-faint uppercase transition-colors hover:border-ink-faint hover:text-ink-dim"
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={run}
                  disabled={status === "running"}
                  className="rounded-full bg-signal px-5 py-1.5 font-mono text-[0.68rem] font-medium tracking-[0.16em] text-void uppercase transition-all hover:bg-[#ffc352] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {status === "running" ? "Checking…" : status === "done" ? "Run again" : "Run check"}
                </button>
              </div>
            </div>

            {/* ---- Active rules ---- */}
            <div className="flex flex-wrap gap-2 border-b border-line px-5 py-3.5">
              {RULES.map((r) => (
                <span
                  key={r.code}
                  className="inline-flex items-center gap-2 rounded-md border border-line bg-void/60 px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.08em] text-ink-faint"
                >
                  <span
                    className={
                      r.severity === "high" ? "text-flag" : "text-signal"
                    }
                  >
                    ●
                  </span>
                  {r.code}
                  <span className="hidden text-ink-faint/70 sm:inline">{r.label}</span>
                </span>
              ))}
            </div>

            {/* ---- Table ---- */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[46rem] border-collapse text-left">
                <thead>
                  <tr className="font-mono text-[0.66rem] tracking-[0.16em] text-ink-faint uppercase">
                    <th className="px-5 py-3 font-medium">Bill</th>
                    <th className="px-3 py-3 font-medium">Date</th>
                    <th className="px-3 py-3 font-medium">Vendor</th>
                    <th className="px-3 py-3 text-right font-medium">Amount</th>
                    <th className="px-3 py-3 font-medium">Entered</th>
                    <th className="px-3 py-3 font-medium">Approved</th>
                    <th className="px-5 py-3 font-medium">Result</th>
                  </tr>
                </thead>
                <tbody className="font-mono text-[0.76rem]">
                  {ENTRIES.map((e, i) => {
                    const tested = i <= cursor;
                    const active = i === cursor && status === "running";
                    const findings = RESULTS[i];
                    const flagged = tested && findings.length > 0;
                    const high = findings.some((f) => f.severity === "high");

                    return (
                      <tr
                        key={e.id}
                        className={`border-t border-line/70 transition-colors duration-300 ${
                          active
                            ? "bg-signal/[0.07]"
                            : flagged
                              ? high
                                ? "bg-flag/[0.05]"
                                : "bg-signal/[0.04]"
                              : ""
                        }`}
                      >
                        <td className="px-5 py-3 text-ink-dim">{e.id}</td>
                        <td className="px-3 py-3 text-ink-faint">
                          {e.date}
                          <span
                            className={`ml-1.5 ${
                              e.day === "Sat" || e.day === "Sun"
                                ? tested
                                  ? "text-signal"
                                  : "text-ink-faint"
                                : "text-ink-faint/60"
                            }`}
                          >
                            {e.day}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-ink-dim">{e.vendor}</td>
                        <td className="px-3 py-3 text-right text-ink">{money(e.amount)}</td>
                        <td className="px-3 py-3 text-ink-faint">{e.postedBy}</td>
                        <td
                          className={`px-3 py-3 ${
                            tested && e.postedBy === e.approvedBy
                              ? "text-flag"
                              : "text-ink-faint"
                          }`}
                        >
                          {e.approvedBy}
                        </td>
                        <td className="px-5 py-3">
                          <AnimatePresence mode="wait">
                            {!tested ? (
                              <motion.span
                                key="pending"
                                className="text-ink-faint/50"
                              >
                                {active ? "▸ testing" : "—"}
                              </motion.span>
                            ) : flagged ? (
                              <motion.span
                                key="flag"
                                initial={{ opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex flex-wrap gap-1.5"
                              >
                                {findings.map((f) => (
                                  <span
                                    key={f.code}
                                    title={f.label}
                                    className={`rounded px-1.5 py-0.5 text-[0.66rem] ${
                                      f.severity === "high"
                                        ? "bg-flag/15 text-flag"
                                        : "bg-signal/15 text-signal"
                                    }`}
                                  >
                                    {f.code}
                                  </span>
                                ))}
                              </motion.span>
                            ) : (
                              <motion.span
                                key="pass"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-pass/80"
                              >
                                ✓ clean
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* ---- Summary ---- */}
            <div className="grid grid-cols-2 gap-px border-t border-line bg-line lg:grid-cols-4">
              <Stat label="Bills checked" value={`${scanned} / ${ENTRIES.length}`} />
              <Stat
                label="Flagged"
                value={String(exceptionsSoFar)}
                tone={exceptionsSoFar > 0 ? "flag" : undefined}
              />
              <Stat
                label="Clean"
                value={String(Math.max(0, scanned - exceptionsSoFar))}
                tone="pass"
              />
              <Stat
                label="Status"
                value={
                  status === "idle"
                    ? "Ready"
                    : status === "running"
                      ? "Running"
                      : `${TOTAL_EXCEPTIONS} to review`
                }
                tone={status === "done" ? "signal" : undefined}
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-6 max-w-2xl font-mono text-[0.72rem] leading-relaxed text-ink-faint">
            Sample data — every problem above was planted on purpose. In a real
            setup, the same tests run on a schedule against the full population
            of bills, orders, or journal entries, write every result to a table
            you can query, and send a short list of what needs a second look.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "flag" | "pass" | "signal";
}) {
  const color =
    tone === "flag"
      ? "text-flag"
      : tone === "pass"
        ? "text-pass"
        : tone === "signal"
          ? "text-signal"
          : "text-ink";
  return (
    <div className="bg-surface px-5 py-4">
      <div className="font-mono text-[0.64rem] tracking-[0.2em] text-ink-faint uppercase">
        {label}
      </div>
      <div className={`mt-1.5 font-display text-xl font-semibold ${color}`}>{value}</div>
    </div>
  );
}
