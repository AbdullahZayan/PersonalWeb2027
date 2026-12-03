import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { cn, prefersReducedMotion } from "../lib/utils";

/** "Chapter 02 — The Journey" label + a big title that rises word by word. */
export default function ChapterHeading({ num, name, title, intro, className, titleClassName, align = "left" }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const titleEl = root.current.querySelector(".ch-title");
      SplitText.create(titleEl, {
        type: "lines,words",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.words, {
            yPercent: 115,
            rotate: 4,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.045,
            scrollTrigger: { trigger: titleEl, start: "top 88%" },
          });
        },
      });
      gsap.from(root.current.querySelectorAll(".ch-fade"), {
        y: 18,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 88%" },
      });
      gsap.from(root.current.querySelector(".ch-line"), {
        scaleX: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 88%" },
      });
    },
    { scope: root }
  );

  return (
    <header ref={root} className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <div className={cn("ch-fade flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground", align === "center" && "justify-center")}>
        <span className="text-primary">Chapter {num}</span>
        <span className="ch-line h-px w-10 origin-left bg-primary/60" />
        <span>{name}</span>
      </div>
      <h2 className={cn("ch-title mt-5 font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-balance", titleClassName)}>
        {title}
      </h2>
      {intro && (
        <p className="ch-fade mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty [.text-center_&]:mx-auto">
          {intro}
        </p>
      )}
    </header>
  );
}
