import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { chapters, profile } from "../data/content";
import { lockScroll, scrollToTarget } from "../lib/lenis";
import { cn } from "../lib/utils";
import Magnetic from "./Magnetic";

const links = chapters.filter((c) => c.id !== "hero");

export default function Navbar({ active }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 300 && !open);
  });

  useEffect(() => {
    lockScroll(open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToTarget(`#${id}`), open ? 350 : 0);
  };

  const current = chapters[active] ?? chapters[0];

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <nav
          aria-label="Main"
          className={cn(
            "container-x flex items-center justify-between gap-4 py-4 transition-[padding] duration-300",
            scrolled && "py-3"
          )}
        >
          <a href="#hero" onClick={go("hero")} className="group flex items-center gap-3" aria-label="Back to top">
            <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-card/70 font-display text-sm font-bold tracking-tight backdrop-blur transition-colors group-hover:border-primary/60">
              A<span className="text-primary">Z</span>
            </span>
            <span className="hidden h-5 overflow-hidden font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:block">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={current.id}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="block leading-5"
                >
                  <span className="text-primary">{current.num}</span> / {current.name}
                </motion.span>
              </AnimatePresence>
            </span>
          </a>

          <ul
            className="glass relative z-10 hidden items-center gap-1 rounded-full bg-card/95 px-2 py-1.5 lg:flex"
          >
            {links.map((c) => {
              const isActive = current.id === c.id;
              return (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    onClick={go(c.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative block rounded-full px-3.5 py-1.5 text-sm transition-colors",
                      isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {c.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic className="hidden sm:inline-block">
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2.5 text-sm font-medium backdrop-blur transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Download className="size-4" /> CV
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full border border-border bg-card/70 backdrop-blur lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-background/95 px-6 backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-2">
              {links.map((c, i) => (
                <motion.li
                  key={c.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a href={`#${c.id}`} onClick={go(c.id)} className="flex items-baseline gap-4 py-2">
                    <span className="font-mono text-xs text-primary">{c.num}</span>
                    <span className="font-display text-4xl font-semibold tracking-tight">{c.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              href={profile.cv}
              download
              className="mt-10 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground"
            >
              <Download className="size-4" /> Download CV
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
