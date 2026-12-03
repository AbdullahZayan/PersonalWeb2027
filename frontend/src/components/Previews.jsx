import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Check, ShoppingCart } from "lucide-react";
import { cn, prefersReducedMotion } from "../lib/utils";

/* ── ERP: a live work-order moving through the MOI approval phases ── */
const phases = ["Submitted", "Supervisor", "MOI Review", "Approved"];
const orders = [
  { id: "WO-1048", site: "Intersection 214 · Camera fault" },
  { id: "WO-1047", site: "Data center 3 · UPS battery" },
  { id: "WO-1046", site: "Ring Road · Signal timing" },
];

export function WorkflowPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [step, setStep] = useState(prefersReducedMotion() ? 3 : 0);

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (phases.length + 1)), 1300);
    return () => clearInterval(id);
  }, [inView]);

  const active = Math.min(step, phases.length - 1);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-border bg-background/80 shadow-2xl">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-400/70" />
        <span className="size-2.5 rounded-full bg-amber-400/70" />
        <span className="size-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 rounded-md bg-muted px-3 py-1 font-mono text-[11px] text-muted-foreground">
          erp.local/work-orders
        </span>
        <span className="ml-auto hidden items-center gap-1.5 font-mono text-[10px] text-emerald-400 sm:flex">
          <span className="size-1.5 rounded-full bg-emerald-400" /> LAN · offline
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <p className="font-display text-lg font-semibold">Work orders</p>
          <span className="rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">+ New order</span>
        </div>

        <div className="mt-4 rounded-xl border border-primary/40 bg-primary/5 p-4">
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className="shrink-0 font-mono text-primary">{orders[0].id}</span>
            <span className="min-w-0 truncate text-muted-foreground">{orders[0].site}</span>
          </div>
          <ol className="mt-4 grid grid-cols-4 gap-2" aria-label="Approval phases">
            {phases.map((p, i) => {
              const done = i < step || step === phases.length;
              const current = i === active && step < phases.length;
              return (
                <li key={p} className="space-y-2">
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={false}
                      animate={{ width: done ? "100%" : current ? "55%" : "0%" }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <p className={cn("flex items-center gap-1 text-[10px] sm:text-[11px]", done ? "text-foreground" : "text-muted-foreground")}>
                    {done && <Check className="size-3 text-emerald-400" />}
                    {p}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <ul className="mt-3 space-y-2">
          {orders.slice(1).map((o) => (
            <li key={o.id} className="flex items-center justify-between gap-2 rounded-lg border border-border px-4 py-3 text-sm">
              <span className="shrink-0 font-mono text-muted-foreground">{o.id}</span>
              <span className="min-w-0 flex-1 truncate text-muted-foreground">{o.site}</span>
              <span className="shrink-0 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-400">Approved</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── Healthcare: a heart-rate trace ── */
export function HeartbeatPreview() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <svg viewBox="0 0 300 100" className="w-full" aria-hidden="true">
        <path
          d="M0 55 H70 L82 55 L90 30 L100 85 L110 15 L120 70 L128 55 H190 L200 55 L208 38 L218 78 L226 25 L236 62 L242 55 H300"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeDasharray="20 6"
          style={{ animation: "flow 1.2s linear infinite" }}
        />
      </svg>
      <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-background/80 px-2.5 py-1 font-mono text-[11px] text-primary">
        <span className="size-1.5 rounded-full bg-primary [animation:pulse-dot_1s_ease-out_infinite]" /> 72 bpm
      </span>
    </div>
  );
}

/* ── Contracts: lifecycle stages, the validation bottleneck highlighted ── */
export function BarsPreview() {
  const bars = [
    { l: "Create", v: 38 },
    { l: "Approve", v: 52 },
    { l: "Validate", v: 92, hot: true },
    { l: "Renew", v: 44 },
    { l: "Expire", v: 30 },
  ];
  return (
    <div className="flex h-full items-end justify-between gap-2 px-2 pb-1">
      {bars.map((b, i) => (
        <div key={b.l} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
          {b.hot && <span className="rounded bg-primary px-1.5 py-0.5 font-mono text-[10px] text-primary-foreground">22%</span>}
          <motion.div
            className={cn("w-full rounded-t-md", b.hot ? "bg-primary" : "bg-secondary/40")}
            initial={{ height: 0 }}
            whileInView={{ height: `${b.v * 0.7}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
          <span className="font-mono text-[9px] text-muted-foreground">{b.l}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Attrition: donut chart ── */
export function DonutPreview() {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex h-full items-center justify-center gap-6">
      <svg viewBox="0 0 100 100" className="size-28 -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--muted)" strokeWidth="12" />
        <motion.circle
          cx="50" cy="50" r={r} fill="none" stroke="var(--primary)" strokeWidth="12" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - 0.16) }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="space-y-1.5 font-mono text-[11px]">
        <p className="text-2xl font-semibold text-foreground">1,470</p>
        <p className="text-muted-foreground">records analysed</p>
        <p className="flex items-center gap-1.5 text-primary"><span className="size-2 rounded-sm bg-primary" /> left the company</p>
      </div>
    </div>
  );
}

/* ── E-commerce: product tiles + a cart that bumps ── */
export function ShopPreview() {
  return (
    <div className="relative flex h-full items-center justify-center gap-3">
      {["Laptop", "Headset"].map((p, i) => (
        <motion.div
          key={p}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}
          className="w-24 rounded-xl border border-border bg-background/70 p-2"
        >
          <div className="h-12 rounded-lg bg-gradient-to-br from-secondary/40 to-primary/30" />
          <p className="mt-2 text-[11px]">{p}</p>
          <p className="font-mono text-[10px] text-primary">KD {i ? "19" : "249"}</p>
        </motion.div>
      ))}
      <motion.span
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-primary text-primary-foreground"
      >
        <ShoppingCart className="size-4" />
      </motion.span>
    </div>
  );
}

/* ── Network: router → switches → PCs, with traffic flowing ── */
export function TopologyPreview() {
  const pcs = [30, 90, 210, 270];
  return (
    <svg viewBox="0 0 300 120" className="h-full w-full" aria-hidden="true">
      <g stroke="var(--secondary)" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 6" style={{ animation: "flow 1.5s linear infinite" }}>
        <line x1="150" y1="22" x2="80" y2="62" />
        <line x1="150" y1="22" x2="220" y2="62" />
        {pcs.map((x, i) => (
          <line key={x} x1={i < 2 ? 80 : 220} y1="62" x2={x} y2="102" />
        ))}
      </g>
      <rect x="132" y="10" width="36" height="24" rx="6" fill="var(--primary)" />
      <text x="150" y="26" textAnchor="middle" fontSize="9" fill="var(--primary-foreground)" fontFamily="monospace">R1</text>
      {[80, 220].map((x, i) => (
        <g key={x}>
          <rect x={x - 18} y="52" width="36" height="20" rx="5" fill="var(--card)" stroke="var(--secondary)" />
          <text x={x} y="65" textAnchor="middle" fontSize="8" fill="var(--secondary)" fontFamily="monospace">VLAN{(i + 1) * 10}</text>
        </g>
      ))}
      {pcs.map((x) => (
        <rect key={x} x={x - 9} y="96" width="18" height="12" rx="3" fill="var(--muted)" stroke="var(--border)" />
      ))}
    </svg>
  );
}

export const previews = {
  workflow: WorkflowPreview,
  heartbeat: HeartbeatPreview,
  bars: BarsPreview,
  donut: DonutPreview,
  shop: ShopPreview,
  topology: TopologyPreview,
};
