import { motion } from "framer-motion";
import {
  Workflow,
  Mic,
  PhoneCall,
  BookOpenText,
  Globe2,
  Cog,
  Plug,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Service = {
  icon: LucideIcon;
  title: string;
  desc: string;
  span?: string;
  accent?: boolean;
};

const services: Service[] = [
  {
    icon: Workflow,
    title: "AI Workflow Automation",
    desc: "n8n & Make pipelines that connect your tools and eliminate manual handoffs across sales, ops and support.",
    span: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
    accent: true,
  },
  {
    icon: Mic,
    title: "AI Voice Agents",
    desc: "Low-latency STT → LLM → TTS agents that handle qualification, bookings and outbound calls.",
  },
  {
    icon: PhoneCall,
    title: "AI Receptionists",
    desc: "24/7 inbound handling with CRM lookup, calendar sync and human handoff.",
  },
  {
    icon: BookOpenText,
    title: "RAG Knowledge Chatbots",
    desc: "Grounded chatbots on top of your docs, PDFs and Notion — with citations, not hallucinations.",
    span: "sm:col-span-2",
  },
  {
    icon: Globe2,
    title: "Custom Business Websites",
    desc: "Premium, high-conversion sites built to load fast and rank well.",
  },
  {
    icon: Cog,
    title: "Business Process Automation",
    desc: "Map, redesign and automate the repeating parts of your operation.",
  },
  {
    icon: Plug,
    title: "API Integrations",
    desc: "Bridge CRMs, payments, calendars, WhatsApp, Slack and internal tools.",
  },
  {
    icon: Sparkles,
    title: "Prompt Engineering",
    desc: "Production-grade prompt systems, evals and guardrails for reliable output.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs uppercase tracking-[0.28em] text-primary/90">Services</div>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            A full-stack automation partner —{" "}
            <span className="text-gradient-warm">strategy to shipping.</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Every engagement blends business context, workflow architecture and premium UX,
            so the systems I build feel effortless to operate.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, i }: { s: Service; i: number }) {
  const Icon = s.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: i * 0.04 }}
      className={`group relative overflow-hidden rounded-3xl ${s.span ?? ""}`}
    >
      <div
        className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "conic-gradient(from 120deg at 50% 50%, rgba(255,122,26,0.6), rgba(255,161,75,0.15), rgba(255,122,26,0.6))",
          padding: "1px",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="glass relative flex h-full flex-col overflow-hidden rounded-3xl p-6">
        {s.accent && (
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-70 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(255,122,26,0.35), transparent 70%)",
            }}
          />
        )}
        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-primary-glow/10 text-primary ring-1 ring-primary/30">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-semibold text-white">{s.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 rounded-tl-xl border-b border-r border-primary/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>
    </motion.article>
  );
}
