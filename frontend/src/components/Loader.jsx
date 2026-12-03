import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/utils";

/** Boot screen: a counter runs to 100, then the curtain lifts and the story starts. */
export default function Loader({ onReveal, onDone }) {
  const root = useRef(null);
  const count = useRef(null);

  useGSAP(
    () => {
      const reduced = prefersReducedMotion();
      const c = { v: 0 };
      const dur = reduced ? 0.3 : 1.7;
      const tl = gsap.timeline({ onComplete: onDone });
      tl.from(".ld-line", { yPercent: 110, duration: 0.7, ease: "expo.out", stagger: 0.08 })
        .to(c, {
          v: 100,
          duration: dur,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(c.v)).padStart(3, "0");
          },
        }, 0)
        .to(".ld-bar", { scaleX: 1, duration: dur, ease: "power2.inOut" }, 0)
        .to(".ld-line", { yPercent: -110, duration: 0.5, ease: "power3.in", stagger: 0.05 })
        .call(onReveal)
        .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: reduced ? 0.2 : 1, ease: "expo.inOut" }, "<");
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-background p-6 md:p-10"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="flex justify-between font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span className="overflow-hidden"><span className="ld-line inline-block">Booting portfolio</span></span>
        <span className="overflow-hidden"><span className="ld-line inline-block">Kuwait · 2026</span></span>
      </div>
      <div>
        <div className="overflow-hidden">
          <p className="ld-line font-display text-[clamp(2.5rem,9vw,7rem)] font-semibold leading-none tracking-tight">
            Abdullah <span className="text-primary">Zayan</span>
          </p>
        </div>
        <div className="mt-8 flex items-end justify-between gap-6">
          <div className="h-px flex-1 bg-border">
            <div className="ld-bar h-px origin-left scale-x-0 bg-primary" />
          </div>
          <span ref={count} className="font-mono text-sm tabular-nums text-primary">000</span>
        </div>
      </div>
    </div>
  );
}
