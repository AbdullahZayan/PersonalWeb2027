import { useRef } from "react";
import { CodeXml, Server, ChartColumn, ShieldCheck } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/utils";
import { marquee, toolkit } from "../data/content";
import ChapterHeading from "../components/ChapterHeading";

const icons = [CodeXml, Server, ChartColumn, ShieldCheck];

function Marquee({ items, reverse = false, duration = 45 }) {
  const row = [...items, ...items];
  return (
    <div className="marquee-group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul
        className="animate-marquee flex w-max shrink-0 gap-3 py-2"
        style={{ "--marquee-duration": `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {row.map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length ? "true" : undefined}
            className="whitespace-nowrap rounded-full border border-border bg-card/50 px-5 py-2.5 font-mono text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Toolkit() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray(".tk-card");
      // Tablet & desktop: a card sinks back only while the next card is
      // actually sliding over it (i.e. after it has stuck at its sticky top).
      gsap.matchMedia().add("(min-width: 768px)", () => {
        const stickyTop = (el) => parseFloat(getComputedStyle(el).top) || 0;
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card.querySelector(".tk-inner"), {
            scale: 0.94,
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: next,
              // starts when the next card reaches this card's bottom edge…
              start: () => `top ${stickyTop(card) + card.offsetHeight}px`,
              // …ends when the next card has stuck on top of it
              end: () => `top ${stickyTop(next)}px`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      });
      cards.forEach((card) => {
        gsap.from(card.querySelectorAll(".tk-chip"), {
          y: 16,
          opacity: 0,
          stagger: 0.03,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 70%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="toolkit" ref={root} className="relative py-28">
      <div className="container-x">
        <ChapterHeading
          num="03"
          name="The Toolkit"
          title="Four disciplines. One engineer."
          intro="Most roles ask for one of these. My day job needs all four — so that's how I learned them."
        />

        <div className="mt-16 space-y-8">
          {toolkit.map((t, i) => {
            const Icon = icons[i];
            return (
              <div
                key={t.title}
                className="tk-card md:sticky md:top-(--tk-top)"
                style={{ "--tk-top": `calc(6.5rem + ${i * 1.25}rem)` }}
              >
                <div className="tk-inner grid origin-top gap-8 overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.9)] md:grid-cols-[auto_1fr] md:p-10 lg:grid-cols-[auto_1fr_1fr] lg:gap-12">
                  <div className="flex items-start justify-between gap-6 md:flex-col">
                    <span className="font-display text-6xl font-semibold leading-none tracking-tighter text-primary md:text-7xl">
                      0{i + 1}
                    </span>
                    <span className="grid size-14 place-items-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                      <Icon className="size-6" />
                    </span>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.tag}</p>
                    <h3 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                      {t.title}
                    </h3>
                    <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{t.blurb}</p>
                  </div>
                  <ul className="flex flex-wrap content-start gap-2 md:col-span-2 lg:col-span-1">
                    {t.skills.map((s) => (
                      <li
                        key={s}
                        className="tk-chip rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-sm text-foreground/85 transition-colors hover:border-primary/60 hover:text-primary"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-24 space-y-3" aria-label="Technologies I work with">
        <Marquee items={marquee} />
        <Marquee items={[...marquee].reverse()} reverse duration={55} />
      </div>
    </section>
  );
}
