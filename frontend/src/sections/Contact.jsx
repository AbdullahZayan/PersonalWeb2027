import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { gsap, SplitText, useGSAP } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/utils";
import { profile } from "../data/content";
import Magnetic from "../components/Magnetic";
import TiltCard from "../components/TiltCard";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../components/BrandIcons";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, Icon: Phone },
  { label: "WhatsApp", value: "Message me", href: profile.whatsapp, Icon: WhatsappIcon, external: true },
  { label: "LinkedIn", value: "abdullah-zayan-", href: profile.linkedin, Icon: LinkedinIcon, external: true },
  { label: "GitHub", value: "AbdullahZayan", href: profile.github, Icon: GithubIcon, external: true },
];

export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      SplitText.create(".ct-title", {
        type: "chars,words",
        mask: "chars",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.chars, {
            yPercent: 110,
            duration: 1,
            ease: "expo.out",
            stagger: 0.018,
            scrollTrigger: { trigger: ".ct-title", start: "top 85%" },
          });
        },
      });
      gsap.from(".ct-fade", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: ".ct-grid", start: "top 85%" },
      });
    },
    { scope: root }
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Please add a valid email.";
    if (form.message.trim().length < 10) errs.message = "A few more words, please.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const subject = encodeURIComponent(`Portfolio — message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const field =
    "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-primary";

  return (
    <section id="contact" ref={root} className="relative py-28">
      <div className="container-x">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="text-primary">Chapter 06</span>
          <span className="h-px w-10 bg-primary/60" />
          <span>Let's Talk</span>
        </div>
        <h2 className="ct-title mt-6 font-display text-[clamp(2.8rem,9vw,8rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
          Let's build something <span className="text-primary">reliable.</span>
        </h2>

        <div className="ct-grid mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="space-y-6">
            <p className="ct-fade max-w-md text-lg leading-relaxed text-muted-foreground">
              Open to software engineering, full-stack, IT & network, quality & audit and data roles — in Kuwait or anywhere I can relocate to.
            </p>
            <div className="ct-fade flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-primary px-7 text-lg font-medium text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] active:scale-[0.97]"
                >
                  Email me
                  <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-14 items-center gap-2 rounded-full border border-border px-5 text-sm text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
              >
                {copied ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                {copied ? "Copied!" : "Copy address"}
              </button>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {channels.map(({ label, value, href, Icon, external }, i) => (
                <li key={label} className={i === 0 ? "ct-fade sm:col-span-2" : "ct-fade"}>
                  <TiltCard
                    as="a"
                    max={6}
                    glare={false}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="group flex min-h-16 items-center gap-4 rounded-2xl border border-border bg-card/60 p-4 backdrop-blur transition-colors hover:border-primary/40"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-background/70 text-foreground transition-colors group-hover:text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
                      <span className="block truncate text-sm">{value}</span>
                    </span>
                  </TiltCard>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={submit} noValidate className="ct-fade glass space-y-5 rounded-3xl p-6 md:p-8">
            <p className="font-display text-2xl font-semibold tracking-tight">Send a message</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="ct-name" className="mb-2 block text-sm text-muted-foreground">Name</label>
                <input id="ct-name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
                {errors.name && <p id="err-name" className="mt-1.5 text-sm text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="ct-email" className="mb-2 block text-sm text-muted-foreground">Email</label>
                <input id="ct-email" type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} />
                {errors.email && <p id="err-email" className="mt-1.5 text-sm text-destructive">{errors.email}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="ct-msg" className="mb-2 block text-sm text-muted-foreground">Message</label>
              <textarea id="ct-msg" rows={5} className={`${field} resize-none`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-msg" : undefined} />
              {errors.message && <p id="err-msg" className="mt-1.5 text-sm text-destructive">{errors.message}</p>}
            </div>
            <button type="submit" className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground font-medium text-background transition-transform active:scale-[0.98]">
              Open in my email app
              <Send className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
