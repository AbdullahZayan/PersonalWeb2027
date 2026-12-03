import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { scrollToTarget } from "../lib/lenis";
import { prefersReducedMotion } from "../lib/utils";
import { experience } from "../data/content";
import ChapterHeading from "../components/ChapterHeading";

function JourneyCard({ item, index }) {
  const year = item.period.match(/\d{4}/)?.[0];
  return (
    <article className="journey-card relative w-full shrink-0 lg:w-[min(36vw,500px)]">
      <div className="journey-inner glass relative h-full overflow-hidden rounded-3xl p-7 md:p-8 lg:[@media(max-height:860px)]:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-6 font-display text-[7.5rem] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_color-mix(in_oklch,var(--foreground)_10%,transparent)]"
        >
          {year}
        </span>
        <div className="relative flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-primary">Stop 0{index + 1}</span>
          <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {item.type}
          </span>
        </div>
        <p className="relative mt-6 font-mono text-sm text-muted-foreground lg:[@media(max-height:860px)]:mt-3">{item.period}</p>
        <h3 className="relative mt-2 font-display text-2xl font-semibold leading-tight tracking-tight md:text-[1.7rem] lg:[@media(max-height:860px)]:text-xl">
          {item.role}
        </h3>
        <p className="relative mt-2 text-foreground/80">
          {item.org} <span className="text-muted-foreground">· {item.place}</span>
        </p>
        <ul className="relative mt-6 space-y-3 border-t border-border pt-6 lg:[@media(max-height:860px)]:mt-4 lg:[@media(max-height:860px)]:space-y-2 lg:[@media(max-height:860px)]:pt-4">
          {item.points.map((p) => (
            <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground lg:[@media(max-height:860px)]:text-sm">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Journey() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = root.current.querySelector(".journey-track");
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".journey-pin",
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set(".journey-progress", { scaleX: self.progress }),
          },
        });
        gsap.utils.toArray(".journey-inner").forEach((card) => {
          gsap.fromTo(
            card,
            { scale: 0.9, opacity: 0.35, rotateY: -12 },
            {
              scale: 1,
              opacity: 1,
              rotateY: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: "left 95%",
                end: "left 55%",
                scrub: true,
              },
            }
          );
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray(".journey-inner").forEach((card) => {
          gsap.from(card, {
            x: -30,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          });
        });
        gsap.to(".journey-line-fill", {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".journey-track", start: "top 70%", end: "bottom 70%", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="journey" ref={root} className="relative">
      <div className="journey-pin flex min-h-screen flex-col justify-center overflow-hidden py-28 lg:h-screen lg:justify-center-safe lg:pb-6 lg:pt-20">
        <div className="container-x flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <ChapterHeading num="02" name="The Journey" title="Four stops, one direction." className="lg:max-w-none" titleClassName="lg:text-[clamp(2.4rem,min(5vw,8vh),4.25rem)]" />
          <p className="max-w-sm text-lg leading-relaxed text-muted-foreground lg:pb-2">
            From teaching kids to code, to automating contracts, to running a city's traffic-camera infrastructure.
          </p>
        </div>

        <div className="relative mt-12 lg:mt-8 [perspective:1400px]">
          {/* mobile timeline line */}
          <div className="absolute bottom-0 left-[calc(1.25rem+3px)] top-0 w-px bg-border md:left-[calc(2.5rem+3px)] lg:hidden">
            <div className="journey-line-fill h-full w-px origin-top scale-y-0 bg-primary" />
          </div>
          <div className="journey-track flex flex-col gap-6 pl-[calc(1.25rem+24px)] pr-5 md:pl-[calc(2.5rem+28px)] md:pr-10 lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))] lg:pr-[12vw]">
            {experience.map((item, i) => (
              <JourneyCard key={item.role} item={item} index={i} />
            ))}
            <article className="journey-card relative w-full shrink-0 lg:w-[min(30vw,400px)]">
              <div className="journey-inner flex h-full flex-col justify-between rounded-3xl border border-dashed border-primary/40 p-8">
                <span className="font-mono text-xs text-primary">Stop 05</span>
                <div className="mt-10">
                  <p className="font-display text-3xl font-semibold leading-tight tracking-tight">
                    The next chapter could be <span className="text-primary">your team.</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToTarget("#contact")}
                    className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 font-medium text-primary-foreground transition-transform active:scale-95"
                  >
                    Start the conversation
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div className="container-x mt-8 hidden lg:block">
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span>2021</span>
            <div className="h-px flex-1 bg-border">
              <div className="journey-progress h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-secondary" />
            </div>
            <span>Now</span>
          </div>
        </div>
      </div>
    </section>
  );
}
