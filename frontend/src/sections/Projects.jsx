import { useRef } from "react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/utils";
import { profile, projects } from "../data/content";
import ChapterHeading from "../components/ChapterHeading";
import TiltCard from "../components/TiltCard";
import { previews, WorkflowPreview } from "../components/Previews";
import { GithubIcon } from "../components/BrandIcons";

function Stack({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className="rounded-md border border-border bg-background/50 px-2 py-1 font-mono text-[11px] text-muted-foreground">
          {s}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const root = useRef(null);
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".feat-text > *", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: ".feat", start: "top 75%" },
      });
      gsap.fromTo(
        ".feat-visual",
        { rotateX: 18, rotateY: -14, y: 80, opacity: 0 },
        {
          rotateX: 0,
          rotateY: 0,
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: ".feat", start: "top 85%", end: "top 25%", scrub: 1 },
        }
      );
      gsap.utils.toArray(".proj-card").forEach((card, i) => {
        gsap.from(card, {
          y: 90,
          rotateX: -14,
          opacity: 0,
          duration: 1.1,
          delay: (i % 3) * 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 92%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="relative py-28">
      <div className="container-x">
        <ChapterHeading
          num="04"
          name="What I've Built"
          title="Systems people actually use."
          intro="From an ERP running on a company LAN to analyses that changed how contracts are tracked."
        />

        {/* Featured */}
        <div className="feat mt-16 grid items-center gap-10 rounded-[2rem] border border-border bg-card/60 p-6 backdrop-blur md:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 [perspective:1400px]">
          <div className="feat-text min-w-0">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Featured · {featured.year}
            </p>
            <h3 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight md:text-[2.6rem]">
              {featured.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{featured.kind}</p>
            <p className="mt-5 leading-relaxed text-muted-foreground text-pretty">{featured.summary}</p>
            <dl className="mt-7 grid grid-cols-3 gap-3">
              {featured.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-border bg-background/50 p-3">
                  <dd className="font-display text-2xl font-semibold text-primary">{m.value}</dd>
                  <dt className="text-xs text-muted-foreground">{m.label}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <Stack items={featured.stack} />
            </div>
          </div>
          <div className="feat-visual min-w-0">
            <WorkflowPreview />
          </div>
        </div>

        {/* Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3 [perspective:1600px]">
          {rest.map((p) => {
            const Preview = previews[p.preview];
            return (
              <div key={p.id} className="proj-card">
                <TiltCard as="article" max={7} className="flex h-full flex-col rounded-3xl border border-border bg-card/70 p-5 backdrop-blur">
                  <div className="h-36 overflow-hidden rounded-2xl border border-border bg-background/60 p-3">
                    <Preview />
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">{p.kind}</p>
                    {p.year && <span className="font-mono text-[11px] text-muted-foreground">{p.year}</span>}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight">{p.title}</h3>
                  {p.badge && (
                    <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary">
                      <BadgeCheck className="size-3.5" /> {p.badge}
                    </p>
                  )}
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">{p.summary}</p>
                  <div className="mt-5">
                    <Stack items={p.stack} />
                  </div>
                </TiltCard>
              </div>
            );
          })}
          <div className="proj-card">
            <TiltCard
              as="a"
              max={7}
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="Open"
              className="group flex h-full min-h-72 flex-col justify-between rounded-3xl border border-dashed border-primary/40 bg-primary/[0.04] p-7"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-foreground text-background">
                <GithubIcon className="size-7" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-primary">github.com/AbdullahZayan</p>
                <p className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight">
                  More code, experiments and work in progress.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-medium text-primary">
                  Browse my GitHub
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
