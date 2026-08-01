"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

/* ---------------------------------------------------------------------------
   Broken-IntersectionObserver detector.

   Reveals FAIL OPEN: the animation is an enhancement, never a gate on content
   being readable. Some embedded and headless webviews expose the constructor
   but never dispatch — a portfolio rendering blank below the fold is not a
   trade worth making for a fade-in.

   The probe is deliberately not a blanket timer. On a healthy page the
   above-the-fold Reveals report inView within a frame or two, which proves the
   observer works and leaves the scroll effect intact for everything below. Only
   if NOTHING anywhere has reported do we conclude it's broken and show all.
--------------------------------------------------------------------------- */
let observerProven = false;
let probeStarted = false;
const failOpenSubscribers = new Set<() => void>();

function startProbe() {
  if (probeStarted || typeof window === "undefined") return;
  probeStarted = true;
  if (typeof IntersectionObserver === "undefined") {
    queueMicrotask(() => failOpenSubscribers.forEach((fn) => fn()));
    return;
  }
  setTimeout(() => {
    if (!observerProven) failOpenSubscribers.forEach((fn) => fn());
  }, 2500);
}
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [shown, setShown] = useState(false);

  useEffect(() => {
    startProbe();
    const reveal = () => setShown(true);
    failOpenSubscribers.add(reveal);
    return () => {
      failOpenSubscribers.delete(reveal);
    };
  }, []);

  useEffect(() => {
    if (!inView) return;
    observerProven = true; // the observer works; leave scroll reveals alone
    setShown(true);
  }, [inView]);

  // `animate` must always be a defined target. Passing undefined pins Motion
  // to `initial` and it does not re-evaluate when a target appears later.
  const offset = reduced ? 0 : y;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: offset }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: offset }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** A link that leans toward the cursor. Subtle — 6px of travel, not 40. */
export function Magnetic({
  children,
  href,
  variant = "solid",
  className = "",
}: {
  children: ReactNode;
  href: string;
  variant?: "solid" | "ghost";
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20 });
  const sy = useSpring(y, { stiffness: 260, damping: 20 });

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 12);
    y.set(((e.clientY - (r.top + r.height / 2)) / r.height) * 8);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "group relative inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-mono text-[0.78rem] font-medium tracking-[0.14em] uppercase transition-colors duration-300";
  const styles =
    variant === "solid"
      ? "bg-signal text-void hover:bg-[#ffc352]"
      : "border border-line-bright text-ink-dim hover:border-signal hover:text-signal";

  return (
    <motion.a
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </motion.a>
  );
}

/** Eyebrow + heading pair used at the top of every section. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  lede,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: string;
}) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <div className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.28em] uppercase">
          <span className="text-signal">{index}</span>
          <span className="h-px w-8 bg-line-bright" />
          <span className="text-ink-faint">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-6 font-display text-[clamp(1.9rem,4.2vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-ink">
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.14}>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-ink-dim">
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
