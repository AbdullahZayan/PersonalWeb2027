import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import { cn, prefersReducedMotion } from "../lib/utils";
import { about } from "../data/content";
import ChapterHeading from "../components/ChapterHeading";

export default function About() {
  const root = useRef(null);
  const reduced = prefersReducedMotion();
  const words = about.story.split(" ");

  useGSAP(
    () => {
      if (reduced) return;
      const wordEls = gsap.utils.toArray(".story-word");

      // config line "types in" token by token
      gsap.from(".cfg-token", {
        opacity: 0,
        x: -8,
        duration: 0.5,
        stagger: 0.18,
        ease: "power2.out",
        scrollTrigger: { trigger: ".cfg", start: "top 90%" },
      });
      const mm = gsap.matchMedia();

      // Desktop: pin the chapter and let the story "light up" word by word
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".about-pin", start: "top top", end: "+=140%", pin: true, scrub: 0.6 },
        });
        tl.to(wordEls, { opacity: 1, stagger: 0.1, ease: "none" })
          .to(".route-fill", { scaleY: 1, ease: "none", duration: wordEls.length * 0.1 }, 0)
          .to(".route-stop", { opacity: 1, scale: 1, stagger: (wordEls.length * 0.1) / about.route.length, duration: 0.4 }, 0);
      });

      // Tablet / phone: same reveal, no pin
      mm.add("(max-width: 1023px)", () => {
        gsap.to(wordEls, {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".story", start: "top 80%", end: "bottom 45%", scrub: true },
        });
        gsap.to(".route-fill", {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".route", start: "top 80%", end: "bottom 60%", scrub: true },
        });
        gsap.to(".route-stop", {
          opacity: 1,
          scale: 1,
          stagger: 0.2,
          scrollTrigger: { trigger: ".route", start: "top 75%" },
        });
      });

      // Count-up stats
      gsap.utils.toArray("[data-count]").forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, {
          v: Number(el.dataset.count),
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
          onUpdate: () => (el.textContent = Math.round(o.v)),
        });
      });
      gsap.from(".stat-card", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".stats", start: "top 88%" },
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="relative">
      <div className="about-pin flex min-h-screen items-center-safe py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <ChapterHeading
              num="01"
              name="Origin"
              title={
                <>
                  From <span className="font-mono text-[0.82em] font-medium tracking-[-0.04em] text-primary">hello world</span> to production.
                </>
              }
            />
            {/* config line — reads like a deploy file */}
            <p className="cfg mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm md:text-base" aria-label="Source: Egypt. Environment: Kuwait. Build: Malaysia.">
              {about.config.map((c, i) => (
                <span key={c.key} aria-hidden="true" className="cfg-token inline-flex items-center gap-3">
                  {i > 0 && <span className="text-muted-foreground/50">·</span>}
                  <span>
                    <span className="text-secondary">{c.key}</span>
                    <span className="text-muted-foreground">: </span>
                    <span className="text-primary">"{c.value}"</span>
                  </span>
                </span>
              ))}
              <span aria-hidden="true" className="cfg-token inline-block h-[1.1em] w-[0.55em] translate-y-[1px] bg-primary [animation:blink_1.1s_steps(1)_infinite]" />
            </p>
            <p className="story mt-10 font-display text-[clamp(1.35rem,2.4vw,2rem)] font-medium leading-[1.35] tracking-tight">
              {words.map((w, i) => (
                <span key={i} className={cn("story-word", !reduced && "opacity-[0.16]")}>
                  {w}{" "}
                </span>
              ))}
            </p>
          </div>

          <div className="route relative self-center pl-10">
            <p className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">The route so far</p>
            <div className="absolute bottom-3 left-[11px] top-14 w-px bg-border">
              <div className={cn("route-fill h-full w-px origin-top bg-gradient-to-b from-primary to-secondary", !reduced && "scale-y-0")} />
            </div>
            <ol className="space-y-9">
              {about.route.map((r, i) => (
                <li key={i} className={cn("route-stop relative", !reduced && "scale-95 opacity-30")}>
                  <span className="absolute -left-10 top-1 grid size-6 place-items-center rounded-full border border-primary/50 bg-background">
                    <span className="size-2 rounded-full bg-primary" />
                  </span>
                  <p className="font-mono text-xs text-primary">
                    <span className="text-muted-foreground">0{i + 1} · </span>
                    {r.stage}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold tracking-tight">{r.place}</p>
                  <p className="mt-1 text-muted-foreground">{r.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="container-x pb-28">
        <dl className="stats grid grid-cols-2 gap-4 lg:grid-cols-4">
          {about.stats.map((s) => (
            <div key={s.label} className="stat-card glass rounded-2xl p-6">
              <dd className="font-display text-5xl font-semibold tracking-tight">
                <span data-count={s.value}>{reduced ? s.value : 0}</span>
                <span className="text-primary">{s.suffix}</span>
              </dd>
              <dt className="mt-2 text-sm text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
