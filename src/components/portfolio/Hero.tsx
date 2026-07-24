import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Zap, CheckCircle2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function useSpotlight() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);
  return ref;
}

export function Hero() {
  const ref = useSpotlight();
  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pt-44 lg:pb-28"
      style={{
        backgroundImage:
          "radial-gradient(600px circle at var(--mx,80%) var(--my,10%), rgba(255,122,26,0.12), transparent 40%)",
      }}
    >
      {/* ambient orange glow top-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[700px] w-[700px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,122,26,0.45), rgba(255,161,75,0.15), transparent 70%)",
        }}
      />
      <div className="grid-bg absolute inset-0 -z-10" />
      <FloatingParticles />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-muted-foreground"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            Co-Founder, LOGITYX · AI Automation Architect
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[62px]"
          >
            Design intelligent systems that make
            <span className="block text-gradient-warm">businesses run better.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-5 text-sm uppercase tracking-[0.22em] text-primary/90"
          >
            AI Automation · Agentic Workflows · Premium Digital Experiences
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I design AI-powered systems that remove operational bottlenecks, automate
            repetitive decision-making, and give businesses the freedom to focus on
            growth instead of busy work. Every solution is engineered for speed,
            clarity, and measurable impact.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-5 py-3 text-sm font-medium text-primary-foreground shadow-[0_20px_50px_-15px_rgba(255,122,26,0.75)] transition-transform hover:scale-[1.03]"
            >
              <Sparkles className="h-4 w-4" />
              Let's build something smart
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#projects"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10"
            >
              <Play className="h-3.5 w-3.5" />
              Explore my projects
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-xs text-muted-foreground"
          >
            {[
              "n8n · Make · Zapier",
              "OpenAI · Claude · Gemini",
              "RAG · Vector DBs",
              "React · Next · Tailwind",
            ].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> {t}
              </span>
            ))}
          </motion.div>
        </div>

        <HeroWorkflowStack />
      </div>
    </section>
  );
}

function FloatingParticles() {
  const [dots] = useState(() =>
    Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      d: 4 + Math.random() * 8,
      delay: Math.random() * 4,
    })),
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full bg-primary/40 blur-[1px]"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: 3,
            height: 3,
            animation: `float-slow ${d.d}s ease-in-out ${d.delay}s infinite`,
            opacity: 0.35,
          }}
        />
      ))}
    </div>
  );
}

function HeroWorkflowStack() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-[40px] blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,122,26,0.35), transparent 70%)",
        }}
      />
      {/* Editor card */}
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 0.9 }}
        className="glass-strong relative rounded-2xl p-4 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)]"
      >
        <div className="flex items-center gap-1.5 pb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          <span className="ml-2 text-[11px] text-muted-foreground">n8n editor · order-flow</span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
            <Zap className="h-3 w-3" /> live
          </span>
        </div>
        <NodeGraph />
      </motion.div>

      {/* JSON card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="glass-strong absolute -bottom-8 -left-6 hidden w-[62%] rounded-2xl p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] sm:block animate-float-slow"
      >
        <div className="mb-2 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>POST /webhook/order</span>
          <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] text-primary">200</span>
        </div>
        <pre className="max-h-40 overflow-hidden rounded-lg bg-black/40 p-3 text-[10.5px] leading-relaxed text-emerald-200/90">
{`{
  "order_id": "ord_88F42",
  "channel": "whatsapp",
  "items": [
    { "sku": "pizza-margherita", "qty": 2 },
    { "sku": "coke-500ml",       "qty": 2 }
  ],
  "total": 24.80,
  "status": "confirmed"
}`}
        </pre>
      </motion.div>

      {/* Agent response card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25 }}
        className="glass-strong absolute -right-4 -top-6 hidden w-[54%] rounded-2xl p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] md:block animate-float-slow"
        style={{ animationDelay: "1.2s" }}
      >
        <div className="mb-2 flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-glow text-[9px] font-bold text-primary-foreground">
            AI
          </span>
          Agent response · 412ms
        </div>
        <p className="text-[12px] leading-relaxed text-white/90">
          Booked table for 4 at 7:30 PM. Confirmation SMS sent, calendar updated,
          Slack notified.
        </p>
        <div className="mt-2 flex gap-1.5 text-[10px] text-muted-foreground">
          <span className="rounded bg-white/5 px-1.5 py-0.5">tool: create_booking</span>
          <span className="rounded bg-white/5 px-1.5 py-0.5">tool: send_sms</span>
        </div>
      </motion.div>
    </div>
  );
}

function NodeGraph() {
  const nodes = [
    { id: "wh", label: "WhatsApp", x: 8, y: 20, color: "#25D366" },
    { id: "ai", label: "AI Parse", x: 40, y: 10, color: "#FF7A1A" },
    { id: "mn", label: "Menu Lookup", x: 40, y: 55, color: "#7EC8FF" },
    { id: "sh", label: "Sheets", x: 72, y: 30, color: "#34A853" },
    { id: "ntf", label: "Kitchen", x: 72, y: 75, color: "#FFA14B" },
  ];
  const edges = [
    ["wh", "ai"],
    ["wh", "mn"],
    ["ai", "sh"],
    ["mn", "sh"],
    ["sh", "ntf"],
  ];
  const map = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[radial-gradient(ellipse_at_top,rgba(255,122,26,0.12),transparent_60%)] p-2">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={map[a].x + 6}
            y1={map[a].y + 4}
            x2={map[b].x + 6}
            y2={map[b].y + 4}
            stroke="rgba(255,161,75,0.55)"
            strokeWidth="0.4"
            strokeDasharray="1.5 1.5"
            style={{ animation: `dash 2s linear infinite` }}
          />
        ))}
      </svg>
      {nodes.map((n) => (
        <div
          key={n.id}
          className="absolute rounded-md border border-white/10 bg-black/50 px-2 py-1 text-[10px] text-white/90 backdrop-blur"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <span
            className="mr-1 inline-block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: n.color, boxShadow: `0 0 8px ${n.color}` }}
          />
          {n.label}
        </div>
      ))}
    </div>
  );
}
