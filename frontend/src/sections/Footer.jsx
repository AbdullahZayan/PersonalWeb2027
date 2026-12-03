import { ArrowUp } from "lucide-react";
import { profile } from "../data/content";
import { scrollToTarget } from "../lib/lenis";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border pt-16">
      <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-sm text-muted-foreground">
          Thanks for reading the story. The next chapter is still being written.
        </p>
        <div className="flex items-center gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:border-primary/60 hover:text-primary">
            <GithubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border border-border transition-colors hover:border-primary/60 hover:text-primary">
            <LinkedinIcon />
          </a>
          <button type="button" onClick={() => scrollToTarget("#hero")} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm transition-colors hover:border-primary/60 hover:text-primary">
            Back to top <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="mt-12 select-none whitespace-nowrap text-center font-display text-[clamp(2.5rem,12.5vw,13rem)] font-bold leading-[0.8] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_color-mix(in_oklch,var(--foreground)_18%,transparent)]"
      >
        ABDULLAH ZAYAN
      </p>
      <div className="container-x flex flex-col gap-2 border-t border-border py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, Tailwind, GSAP & Motion</span>
      </div>
    </footer>
  );
}
