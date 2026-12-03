import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { gsap, ScrollTrigger, useGSAP } from "./lib/gsap";
import { lockScroll, startLenis } from "./lib/lenis";
import { chapters } from "./data/content";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Background from "./components/Background";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Journey from "./sections/Journey";
import Toolkit from "./sections/Toolkit";
import Projects from "./sections/Projects";
import Milestones from "./sections/Milestones";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

const glow = {
  amber: { a: "rgba(245,176,65,0.20)", b: "rgba(70,190,215,0.12)" },
  cyan: { a: "rgba(70,190,215,0.18)", b: "rgba(245,176,65,0.10)" },
};

export default function App() {
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    startLenis();
    lockScroll(true);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  // Track which chapter is on screen → navbar label + background colour
  useGSAP(() => {
    chapters.forEach((c, i) => {
      ScrollTrigger.create({
        trigger: `#${c.id}`,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => {
          if (!self.isActive) return;
          setActive(i);
          const g = glow[c.hue];
          gsap.to(document.documentElement, { "--glow-a": g.a, "--glow-b": g.b, duration: 1.4, ease: "power2.out" });
        },
      });
    });
  });

  const reveal = () => {
    setReady(true);
    lockScroll(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      {loading && <Loader onReveal={reveal} onDone={() => setLoading(false)} />}
      <Background />
      <ScrollProgress />
      <Cursor />
      <Navbar active={active} />
      <main>
        <Hero ready={ready} />
        <About />
        <Journey />
        <Toolkit />
        <Projects />
        <Milestones />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
