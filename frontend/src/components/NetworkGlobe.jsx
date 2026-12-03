import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/utils";

const AMBER = "245,180,70";
const CYAN = "120,215,235";
const INK = "235,232,222";

/**
 * A rotating 3D globe of network nodes, drawn on a 2D canvas.
 * Amber "packets" travel along the links like traffic through a network.
 * The globe leans towards the pointer and pauses when off-screen.
 */
export default function NetworkGlobe({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = prefersReducedMotion();
    const small = window.innerWidth < 768;
    const N = small ? 150 : 260;

    // Fibonacci sphere → evenly spread nodes
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
    }

    // Link each node to its 3 nearest neighbours
    const edges = [];
    const adj = Array.from({ length: N }, () => []);
    const seen = new Set();
    for (let i = 0; i < N; i++) {
      const d = [];
      for (let j = 0; j < N; j++) {
        if (i === j) continue;
        const dx = pts[i][0] - pts[j][0];
        const dy = pts[i][1] - pts[j][1];
        const dz = pts[i][2] - pts[j][2];
        d.push([dx * dx + dy * dy + dz * dz, j]);
      }
      d.sort((a, b) => a[0] - b[0]);
      for (let k = 0; k < 3; k++) {
        const j = d[k][1];
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) continue;
        seen.add(key);
        edges.push([i, j]);
        adj[i].push(j);
        adj[j].push(i);
      }
    }

    const hubs = new Set(Array.from({ length: N }, (_, i) => i).filter((i) => i % 19 === 0));
    const packets = Array.from({ length: small ? 10 : 22 }, () => {
      const from = Math.floor(Math.random() * N);
      return { from, to: adj[from][0], t: Math.random(), speed: 0.006 + Math.random() * 0.01 };
    });

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw();
    };

    let rot = 0.6;
    let mx = 0, my = 0, tx = 0, ty = 0;
    const proj = new Array(N);

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(W, H) * 0.42;
      const cx = W / 2, cy = H / 2;
      const ay = rot + mx * 0.5;
      const ax = -0.35 + my * 0.35;
      const cY = Math.cos(ay), sY = Math.sin(ay);
      const cX = Math.cos(ax), sX = Math.sin(ax);

      for (let i = 0; i < N; i++) {
        const [x, y, z] = pts[i];
        const x1 = x * cY + z * sY;
        const z1 = -x * sY + z * cY;
        const y1 = y * cX - z1 * sX;
        const z2 = y * sX + z1 * cX;
        const s = 2.4 / (2.4 - z2);
        proj[i] = [cx + x1 * R * s, cy + y1 * R * s, (z2 + 1) / 2];
      }

      // atmosphere glow
      const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.35);
      g.addColorStop(0, `rgba(${CYAN},0.06)`);
      g.addColorStop(0.7, `rgba(${AMBER},0.04)`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = 1;
      for (const [a, b] of edges) {
        const pa = proj[a], pb = proj[b];
        const depth = (pa[2] + pb[2]) / 2;
        ctx.strokeStyle = `rgba(${CYAN},${0.03 + depth * depth * 0.26})`;
        ctx.beginPath();
        ctx.moveTo(pa[0], pa[1]);
        ctx.lineTo(pb[0], pb[1]);
        ctx.stroke();
      }

      for (let i = 0; i < N; i++) {
        const [px, py, d] = proj[i];
        if (hubs.has(i)) {
          ctx.fillStyle = `rgba(${AMBER},${0.25 + d * 0.75})`;
          ctx.beginPath();
          ctx.arc(px, py, 1.6 + d * 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = `rgba(${AMBER},${d * 0.35})`;
          ctx.beginPath();
          ctx.arc(px, py, 4 + d * 5, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${INK},${0.08 + d * 0.62})`;
          ctx.beginPath();
          ctx.arc(px, py, 0.6 + d * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (const p of packets) {
        const a = proj[p.from], b = proj[p.to];
        const x = a[0] + (b[0] - a[0]) * p.t;
        const y = a[1] + (b[1] - a[1]) * p.t;
        const d = a[2] + (b[2] - a[2]) * p.t;
        ctx.fillStyle = `rgba(${AMBER},${0.2 + d * 0.8})`;
        ctx.shadowColor = `rgba(${AMBER},0.9)`;
        ctx.shadowBlur = 10 * d;
        ctx.beginPath();
        ctx.arc(x, y, 1.2 + d * 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    function step() {
      rot += 0.0016;
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;
      for (const p of packets) {
        p.t += p.speed;
        if (p.t >= 1) {
          const next = adj[p.to];
          p.from = p.to;
          p.to = next[Math.floor(Math.random() * next.length)];
          p.t = 0;
        }
      }
      draw();
    }

    let raf = 0;
    let visible = true;
    const loop = () => {
      step();
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    if (reduced) {
      draw();
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onPointer);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}
