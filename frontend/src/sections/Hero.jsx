import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { scrollToTarget } from "../lib/lenis";
import { prefersReducedMotion } from "../lib/utils";
import { profile } from "../data/content";
import NetworkGlobe from "../components/NetworkGlobe";
import TiltCard from "../components/TiltCard";
import Magnetic from "../components/Magnetic";

const chips = [
  { label: "React", cls: "-left-10 top-[18%]", d: 3.2 },
  { label: "Node.js", cls: "-right-12 top-[30%]", d: 3.8 },
  { label: "Python", cls: "-left-14 top-[62%]", d: 4.1 },
  { label: "Power BI", cls: "-right-8 bottom-[14%]", d: 3.5 },
];

function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="block whitespace-nowrap text-primary"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Badge() {
  return (
    <div className="hero-badge relative mx-auto w-[min(78vw,330px)]">
      {/* lanyard */}
      <div aria-hidden="true" className="absolute -top-[42vh] left-1/2 hidden lg:block h-[42vh] w-7 -translate-x-1/2 [mask-image:linear-gradient(to_top,#000_0px,#000_80px,transparent_140px)] bg-[repeating-linear-gradient(180deg,var(--primary)_0_10px,color-mix(in_oklch,var(--primary)_70%,black)_10px_20px)] opacity-90" />
      <div aria-hidden="true" className="absolute -top-3 left-1/2 z-10 hidden lg:block h-6 w-12 -translate-x-1/2 rounded-md border border-white/20 bg-zinc-400/80 shadow-lg" />

      {chips.map((c) => (
        <motion.span
          key={c.label}
          aria-hidden="true"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: c.d, repeat: Infinity, ease: "easeInOut" }}
          className={`hero-chip glass absolute z-20 hidden rounded-full px-3 py-1.5 font-mono text-[11px] text-foreground/90 shadow-xl md:block ${c.cls}`}
        >
          <span className="mr-1.5 inline-block size-1.5 rounded-full bg-primary align-middle" />
          {c.label}
        </motion.span>
      ))}

      <TiltCard max={12} className="rounded-[28px] border border-border bg-card/80 p-2.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl" data-cursor="Hi!">
        <div className="relative overflow-hidden rounded-[20px] bg-background/60">
          <div className="flex items-center justify-between px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inset-0 rounded-full bg-emerald-400 [animation:pulse-dot_2s_ease-out_infinite]" />
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              Access · Engineering
            </span>
            <span>AZ-2026</span>
          </div>
          <img
            src={profile.photo}
            alt="Portrait of Abdullah Zayan in a dark suit"
            width="864"
            height="884"
            className="aspect-square w-full object-cover object-top"
            fetchPriority="high"
          />
          <div className="space-y-3 p-4">
            <div>
              <p className="font-display text-2xl font-semibold leading-tight tracking-tight">{profile.name}</p>
              <p className="text-sm text-muted-foreground">{profile.title} · {profile.location}</p>
            </div>
            <div className="flex items-end justify-between gap-3">
              <div aria-hidden="true" className="flex h-8 items-end gap-[2px]">
                {"1101001110101100101110011010".split("").map((b, i) => (
                  <span key={i} className="w-[2px] bg-foreground/70" style={{ height: b === "1" ? "100%" : "60%" }} />
                ))}
              </div>
              <span className="rounded-md bg-primary px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-primary-foreground">
                All areas
              </span>
            </div>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

export default function Hero({ ready }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return;
      const split = SplitText.create(".hero-name", { type: "chars", mask: "chars" });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(split.chars, { yPercent: 120, rotate: 8, duration: 1.3, stagger: 0.035 })
        .from(".hero-fade", { y: 26, opacity: 0, duration: 1, stagger: 0.08 }, "-=0.95")
        .from(".hero-globe-intro", { opacity: 0, scale: 0.85, duration: 2 }, 0)
        .from(".hero-badge", { y: "-110vh", rotate: -10, duration: 1.6, ease: "elastic.out(1,0.6)" }, 0.15)
        .from(".hero-chip", { scale: 0, opacity: 0, duration: 0.6, stagger: 0.1, ease: "back.out(2)" }, "-=0.6");

      // The scene drifts away as the story moves on
      gsap.to(".hero-content", {
        yPercent: -18,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-badge-wrap", {
        yPercent: -30,
        rotate: 6,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-globe", {
        scale: 1.25,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <section
      id="hero"
      ref={root}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 lg:pt-24"
    >
      {/* outer div = scroll fade-out, inner div = intro fade-in (kept separate so they never fight) */}
      <div className="hero-globe pointer-events-none absolute inset-0 -z-0 lg:left-[38%]">
        <div className="hero-globe-intro h-full w-full">
          <NetworkGlobe className="opacity-70 lg:opacity-100" />
        </div>
      </div>

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
        <div className="hero-content">
          <h1 className="font-display font-semibold leading-[0.88] tracking-[-0.045em]">
            <span className="sr-only">{profile.name} — {profile.title}</span>
            <span aria-hidden="true" className="hero-name block text-[clamp(3.6rem,12vw,9.5rem)]">
              {profile.firstName}
            </span>
            <span aria-hidden="true" className="hero-name block text-[clamp(3.6rem,12vw,9.5rem)] text-primary">
              {profile.lastName}
            </span>
          </h1>

          <p aria-hidden="true" className="hero-fade mt-6 font-display text-[clamp(1.25rem,2.6vw,1.9rem)] font-medium tracking-tight text-foreground/90">
            {profile.title} — <RoleRotator />
          </p>

          <p className="hero-fade mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty">
            {profile.heroLine}
          </p>

          <div className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#work");
                }}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 font-medium text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] transition-transform active:scale-[0.97] sm:w-auto"
              >
                See my work
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.cv}
                download
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-card/60 px-7 font-medium backdrop-blur transition-colors hover:border-primary/60 hover:text-primary active:scale-[0.97] sm:w-auto"
              >
                <Download className="size-4" /> Download CV
              </a>
            </Magnetic>
          </div>

          <dl className="hero-fade mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
            {profile.heroFacts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-tight text-foreground">{f.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-muted-foreground">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-badge-wrap relative">
          <Badge />
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToTarget("#about")}
        className="hero-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-primary md:flex"
      >
        Scroll to begin
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown className="size-4" />
        </motion.span>
      </button>
    </section>
  );
}
