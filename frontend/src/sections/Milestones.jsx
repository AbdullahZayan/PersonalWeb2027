import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Award, ExternalLink, FileText, GraduationCap, Trophy, X } from "lucide-react";
import { gsap, useGSAP } from "../lib/gsap";
import { lockScroll } from "../lib/lenis";
import { prefersReducedMotion } from "../lib/utils";
import { awards, certificates, courses } from "../data/content";
import ChapterHeading from "../components/ChapterHeading";
import TiltCard from "../components/TiltCard";

function Lightbox({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return;
    lockScroll(true);
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-black/80 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={cert.title}
        >
          <motion.div
            layoutId={`cert-${cert.title}`}
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={cert.image} alt={`${cert.title} certificate`} className="w-full bg-white" />
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="font-display text-lg font-semibold">{cert.title}</p>
                <p className="text-sm text-muted-foreground">{cert.issuer} · {cert.date}</p>
              </div>
              <div className="flex gap-2">
                <a href={cert.file} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm hover:border-primary/60">
                  <FileText className="size-4" /> PDF
                </a>
                {cert.verify && (
                  <a href={cert.verify} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground">
                    Verify <ExternalLink className="size-4" />
                  </a>
                )}
                <button type="button" onClick={onClose} aria-label="Close" className="grid size-11 place-items-center rounded-full border border-border hover:border-primary/60">
                  <X className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Milestones() {
  const root = useRef(null);
  const [open, setOpen] = useState(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".ms-top > *", {
        y: 50,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: ".ms-top", start: "top 80%" },
      });

      const mm = gsap.matchMedia();
      // Desktop: certificates start as one shuffled deck and deal out into the grid
      mm.add("(min-width: 768px)", () => {
        const grid = root.current.querySelector(".cert-grid");
        const cards = gsap.utils.toArray(".cert-card");
        const offset = (el, axis) => {
          const g = grid.getBoundingClientRect();
          const r = el.getBoundingClientRect();
          return axis === "x"
            ? g.left + g.width / 2 - (r.left + r.width / 2)
            : g.top + g.height / 2 - (r.top + r.height / 2);
        };
        gsap.from(cards, {
          x: (i, el) => offset(el, "x"),
          y: (i, el) => offset(el, "y"),
          rotate: (i) => (i % 2 ? 1 : -1) * (4 + ((i * 7) % 10)),
          scale: 0.85,
          ease: "power2.out",
          stagger: 0.04,
          scrollTrigger: { trigger: grid, start: "top 90%", end: "top 30%", scrub: 1, invalidateOnRefresh: true },
        });
      });
      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray(".cert-card").forEach((c) =>
          gsap.from(c, { y: 50, opacity: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 92%" } })
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="milestones" ref={root} className="relative py-28">
      <div className="container-x">
        <ChapterHeading
          num="05"
          name="Milestones"
          title="Proof along the way."
          intro="A degree, a registered invention, and certificates from Google, Microsoft, IBM and Cisco."
        />

        <div className="ms-top mt-16 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <TiltCard max={4} className="rounded-3xl border border-border bg-card/70 p-7 backdrop-blur md:p-9">
            <div className="flex items-start justify-between gap-4">
              <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                <GraduationCap className="size-7" />
              </span>
              <span className="font-mono text-sm text-muted-foreground">2021 — 2026</span>
            </div>
            <h3 className="mt-6 font-display text-3xl font-semibold leading-tight tracking-tight">
              B.Sc. Computer Science <span className="text-muted-foreground">(Software Engineering)</span>
            </h3>
            <p className="mt-2 text-lg">Universiti Teknologi Malaysia</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 font-mono text-sm text-primary">CGPA 3.36</span>
              <span className="rounded-full border border-border px-3 py-1.5 font-mono text-sm text-muted-foreground">QS World #150</span>
              <span className="rounded-full border border-border px-3 py-1.5 font-mono text-sm text-muted-foreground">Johor Bahru, MY</span>
            </div>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Web programming, object-oriented programming, data structures & algorithms, artificial intelligence and networking.
            </p>
          </TiltCard>

          <div className="flex flex-col gap-4">
            {awards.map((a, i) => {
              const Icon = [Trophy, Award, GraduationCap][i] ?? Award;
              return (
                <div key={a.title} className="glass flex flex-1 items-start gap-4 rounded-2xl p-5 transition-colors hover:border-primary/40">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary/10 text-secondary">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold">{a.title}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{a.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 flex items-end justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">Certificates</h3>
          <p className="hidden font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground sm:block">Click to view & verify</p>
        </div>

        <ul className="cert-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((c) => (
            <li key={c.title} className="cert-card">
              <motion.button
                layoutId={`cert-${c.title}`}
                type="button"
                onClick={() => setOpen(c)}
                data-cursor="View"
                whileHover={{ y: -6 }}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-xl transition-colors hover:border-primary/50"
              >
                <div className="aspect-[4/3] overflow-hidden bg-white">
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">{c.issuer}</p>
                  <p className="mt-1.5 flex-1 font-medium leading-snug">{c.title}</p>
                  <p className="mt-3 font-mono text-xs text-muted-foreground">{c.date}</p>
                </div>
              </motion.button>
            </li>
          ))}
          <li className="cert-card">
            <div className="flex h-full flex-col rounded-2xl border border-dashed border-border p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-secondary">Also completed</p>
              <ul className="mt-3 space-y-2.5">
                {courses.map((c) => (
                  <li key={c} className="flex gap-2 text-sm leading-snug text-muted-foreground">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-secondary" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
      <Lightbox cert={open} onClose={() => setOpen(null)} />
    </section>
  );
}
