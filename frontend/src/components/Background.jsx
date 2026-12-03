import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";

/** Fixed, page-wide backdrop: chapter-coloured glows, a masked grid and film grain. */
export default function Background() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 30, damping: 20 });
  const sy = useSpring(my, { stiffness: 30, damping: 20 });

  useEffect(() => {
    const move = (e) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 60);
      my.set((e.clientY / window.innerHeight - 0.5) * 60);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{ x: sx, y: sy, background: "radial-gradient(closest-side, var(--glow-a), transparent)" }}
        className="absolute -left-[15vw] -top-[20vh] h-[80vh] w-[70vw] rounded-full blur-2xl"
      />
      <motion.div
        style={{ x: sy, y: sx, background: "radial-gradient(closest-side, var(--glow-b), transparent)" }}
        className="absolute -bottom-[25vh] -right-[15vw] h-[85vh] w-[70vw] rounded-full blur-2xl"
      />
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_20%,transparent_75%)]" />
      <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
    </div>
  );
}
