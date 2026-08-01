"use client";

import { useEffect, useRef } from "react";

const SPACING = 34;
const RADIUS = 170; // cursor influence radius, px
const BASE = "27, 35, 49"; // --color-line
const ACCENT = "255, 176, 32"; // --color-signal

/**
 * A grid of points that brighten toward the cursor. Drawn on canvas because
 * a thousand animated DOM nodes is not a thing we should do to a browser.
 */
export default function GridField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const raf = useRef<number>(0);
  // Target (real pointer) and eased (rendered) positions.
  const target = useRef({ x: -9999, y: -9999 });
  const eased = useRef({ x: -9999, y: -9999 });
  const hasPointer = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let t = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      target.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      hasPointer.current = true;
    };

    const onLeave = () => {
      hasPointer.current = false;
    };

    const draw = () => {
      t += 0.006;

      // When there's no pointer (touch, or cursor off-window) let a slow
      // drifting focus keep the field alive instead of going flat.
      if (!hasPointer.current) {
        target.current = {
          x: w * (0.5 + 0.32 * Math.cos(t)),
          y: h * (0.5 + 0.28 * Math.sin(t * 0.8)),
        };
      }

      eased.current.x += (target.current.x - eased.current.x) * 0.08;
      eased.current.y += (target.current.y - eased.current.y) * 0.08;

      ctx.clearRect(0, 0, w, h);

      const cx = eased.current.x;
      const cy = eased.current.y;
      const cols = Math.ceil(w / SPACING) + 1;
      const rows = Math.ceil(h / SPACING) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * SPACING;
          const y = j * SPACING;
          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.hypot(dx, dy);

          if (dist < RADIUS) {
            // Ease-out falloff so the bright core is tight and the edge is soft.
            const f = 1 - dist / RADIUS;
            const e = f * f;
            ctx.fillStyle = `rgba(${ACCENT}, ${0.06 + e * 0.85})`;
            const r = 0.85 + e * 2.1;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(${BASE}, 0.85)`;
            ctx.fillRect(x - 0.5, y - 0.5, 1, 1);
          }
        }
      }

      raf.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    if (reduced) {
      // One static pass; no loop.
      eased.current = { x: w * 0.5, y: h * 0.4 };
      target.current = { ...eased.current };
      draw();
      cancelAnimationFrame(raf.current);
    } else {
      raf.current = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
