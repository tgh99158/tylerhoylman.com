"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

const C = 200; // svg centre
const R_OUTER = 195;
const R_DASH = 150;
const R_NODE = 140;
const R_INNER = 58;

/** Cardinal points, in render order N → E → S → W. */
const POINTS = [
  { key: "audit", rest: "UDIT", angle: -90 },
  { key: "analytics", rest: "NALYTICS", angle: 0 },
  { key: "automation", rest: "UTOMATION", angle: 90 },
  { key: "ai", rest: "I", angle: 180 },
];

/** Rounded so server and client serialise byte-identical SVG attributes —
 *  raw trig output differs in the last float digit and trips hydration. */
const q = (n: number) => Math.round(n * 1000) / 1000;

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: q(C + radius * Math.cos(rad)), y: q(C + radius * Math.sin(rad)) };
}

/** Minor ticks every 5°, major every 30°. */
function ticks() {
  const out: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = [];
  for (let a = 0; a < 360; a += 5) {
    const major = a % 30 === 0;
    const inner = polar(a, major ? 166 : 176);
    const outer = polar(a, 188);
    out.push({ x1: inner.x, y1: inner.y, x2: outer.x, y2: outer.y, major });
  }
  return out;
}

const TICKS = ticks();

export default function CompassMark({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Pointer position, normalised to −1…1 around the mark's centre.
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const springCfg = { stiffness: 120, damping: 18, mass: 0.6 };
  const sx = useSpring(px, springCfg);
  const sy = useSpring(py, springCfg);

  // Tilt is deliberately small — this should read as parallax, not as a toy.
  const rotateY = useTransform(sx, [-1, 1], [-13, 13]);
  const rotateX = useTransform(sy, [-1, 1], [10, -10]);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      // Normalise against a generous radius so movement anywhere in the hero
      // registers, not only directly over the mark.
      px.set(Math.max(-1, Math.min(1, (e.clientX - cx) / (r.width * 1.4))));
      py.set(Math.max(-1, Math.min(1, (e.clientY - cy) / (r.height * 1.4))));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py, reduced]);

  return (
    <div
      ref={wrapRef}
      className={`relative aspect-square select-none ${className}`}
      style={{ perspective: 1000 }}
      aria-hidden="true"
    >
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-[13%] h-[74%] w-[74%] overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient id="sweep" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.26" />
              <stop offset="60%" stopColor="var(--color-signal)" stopOpacity="0.05" />
              <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.30" />
              <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft core glow */}
          <circle cx={C} cy={C} r={R_INNER + 40} fill="url(#core)" />

          {/* Radar sweep — the "scanning for exceptions" motion */}
          <g
            className="origin-center motion-safe:animate-[drift_14s_linear_infinite]"
            style={{ transformOrigin: `${C}px ${C}px` }}
          >
            <path
              d={`M${C},${C} L${C},${C - R_OUTER} A${R_OUTER},${R_OUTER} 0 0,1 ${
                polar(-20, R_OUTER).x
              },${polar(-20, R_OUTER).y} Z`}
              fill="url(#sweep)"
            />
            <line
              x1={C}
              y1={C}
              x2={C}
              y2={C - R_OUTER}
              stroke="var(--color-signal)"
              strokeWidth="1"
              strokeOpacity="0.5"
            />
          </g>

          {/* Tick dial, counter-rotating slowly against the sweep */}
          <g
            className="origin-center motion-safe:animate-[drift_120s_linear_infinite_reverse]"
            style={{ transformOrigin: `${C}px ${C}px` }}
          >
            {TICKS.map((t, i) => (
              <line
                key={i}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.major ? "var(--color-line-bright)" : "var(--color-line)"}
                strokeWidth={t.major ? 1.4 : 1}
              />
            ))}
          </g>

          {/* Static structure */}
          <circle cx={C} cy={C} r={R_OUTER} stroke="var(--color-line)" strokeWidth="1" />
          <circle
            cx={C}
            cy={C}
            r={R_DASH}
            stroke="var(--color-line-bright)"
            strokeWidth="1"
            strokeDasharray="2 9"
            strokeOpacity="0.85"
          />
          <circle cx={C} cy={C} r={R_INNER} stroke="var(--color-line)" strokeWidth="1" />

          {/* Cardinal arms + nodes */}
          {POINTS.map((p, i) => {
            const from = polar(p.angle, R_INNER + 8);
            const to = polar(p.angle, R_NODE - 10);
            const node = polar(p.angle, R_NODE);
            return (
              <g key={p.key}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="var(--color-line-bright)"
                  strokeWidth="1.25"
                />
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="4.5"
                  fill="var(--color-signal)"
                  initial={{ opacity: 0.35 }}
                  animate={reduced ? { opacity: 0.6 } : { opacity: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    delay: i * 0.9,
                    ease: "easeInOut",
                  }}
                />
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="4.5"
                  stroke="var(--color-signal)"
                  strokeWidth="1"
                  fill="none"
                  initial={{ scale: 1, opacity: 0 }}
                  animate={reduced ? undefined : { scale: [1, 3.2], opacity: [0.55, 0] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    delay: i * 0.9,
                    ease: "easeOut",
                  }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
              </g>
            );
          })}

          {/* Centre */}
          <circle cx={C} cy={C} r="4" fill="var(--color-signal)" />
          <circle cx={C} cy={C} r="12" stroke="var(--color-signal)" strokeOpacity="0.35" />
        </svg>
      </motion.div>

      {/* Labels live in HTML, not SVG — real font control, real kerning,
          and the leading A can carry the accent colour. */}
      <Label className="left-1/2 top-0 -translate-x-1/2" rest="UDIT" />
      <Label className="right-0 top-1/2 -translate-y-1/2" rest="NALYTICS" />
      <Label className="bottom-0 left-1/2 -translate-x-1/2" rest="UTOMATION" />
      <Label className="left-0 top-1/2 -translate-y-1/2" rest="I" />
    </div>
  );
}

function Label({ rest, className }: { rest: string; className: string }) {
  return (
    <span
      className={`absolute font-mono text-[0.6rem] font-medium tracking-[0.28em] sm:text-[0.7rem] ${className}`}
    >
      <span className="text-signal">A</span>
      <span className="text-ink-faint">{rest}</span>
    </span>
  );
}
