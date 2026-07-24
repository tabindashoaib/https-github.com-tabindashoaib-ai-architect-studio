import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ArrowUpRight, Activity, Zap } from "lucide-react";

type Project = {
  id: string;
  title: string;
  tag: string;
  challenge: string;
  solution: string;
  stack: string[];
  outcomes: { k: string; v: string }[];
  preview: React.ReactNode;
};

export function Projects() {
  const [open, setOpen] = useState<string | null>("whatsapp");

  const projects: Project[] = [
    {
      id: "whatsapp",
      title: "WhatsApp Restaurant Ordering",
      tag: "Automation · Ops",
      challenge:
        "A 3-location restaurant chain lost orders across WhatsApp threads and manual re-typing into POS.",
      solution:
        "Built an n8n pipeline that parses inbound WhatsApp messages with an LLM, validates the order against the live menu, writes to Sheets/POS, notifies the kitchen and confirms the customer.",
      stack: ["n8n", "WhatsApp Cloud API", "OpenAI", "Google Sheets", "Stripe"],
      outcomes: [
        { k: "−92%", v: "Order errors" },
        { k: "4.1x", v: "Faster confirmations" },
        { k: "18h", v: "Weekly ops time saved" },
      ],
      preview: <WorkflowPreview />,
    },
    {
      id: "voice",
      title: "AI Voice Agent — Bookings",
      tag: "Voice · Agents",
      challenge:
        "A dental group missed 30% of after-hours calls and had no capacity for outbound recall.",
      solution:
        "Deployed a sub-second voice agent: STT → LLM with tool calling → TTS. Handles new bookings, reschedules and hands off complex cases to staff.",
      stack: ["Deepgram", "GPT-4o", "ElevenLabs", "Twilio", "Cal.com"],
      outcomes: [
        { k: "412ms", v: "Median latency" },
        { k: "68%", v: "After-hours capture" },
        { k: "24/7", v: "Coverage" },
      ],
      preview: <VoicePreview />,
    },
    {
      id: "rag",
      title: "RAG Knowledge Chatbot",
      tag: "RAG · Support",
      challenge:
        "SaaS support team drowning in repeat questions already answered in docs & runbooks.",
      solution:
        "Ingestion pipeline chunks and embeds docs into a vector DB, retrieves grounded context, and generates cited answers behind a Slack + web widget.",
      stack: ["LangChain", "pgvector", "OpenAI", "Slack API", "Next.js"],
      outcomes: [
        { k: "71%", v: "Tickets deflected" },
        { k: "0", v: "Hallucinated URLs" },
        { k: "1.3s", v: "Avg. answer time" },
      ],
      preview: <RagPreview />,
    },
    {
      id: "recept",
      title: "AI Receptionist Workflow",
      tag: "Agentic · CRM",
      challenge:
        "Multi-tenant clinic needed a virtual receptionist that lived inside their existing CRM & calendar.",
      solution:
        "End-to-end flow: inbound call trigger → intent routing → CRM lookup → calendar booking → SMS/email confirmations → follow-up sequence.",
      stack: ["n8n", "HubSpot", "Google Calendar", "Twilio", "Postmark"],
      outcomes: [
        { k: "3.2×", v: "Booked appointments" },
        { k: "−54%", v: "No-shows" },
        { k: "100%", v: "Logged calls" },
      ],
      preview: <ReceptionistPreview />,
    },
  ];

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs uppercase tracking-[0.28em] text-primary/90">
            Selected projects
          </div>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Real systems.{" "}
            <span className="text-gradient-warm">Real numbers.</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Each build below ships behind a business goal — automating decisions, reclaiming hours,
            or turning a stalled process into a reliable pipeline.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              p={p}
              i={i}
              open={open === p.id}
              onToggle={() => setOpen(open === p.id ? null : p.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  p,
  i,
  open,
  onToggle,
}: {
  p: Project;
  i: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: i * 0.04 }}
      className="group glass-strong overflow-hidden rounded-3xl"
    >
      <button
        onClick={onToggle}
        className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-5 text-left sm:px-8 sm:py-6"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-primary">
              {p.tag}
            </span>
            <span className="text-[11px] text-muted-foreground">
              0{i + 1} / 04
            </span>
          </div>
          <h3 className="mt-2 truncate text-xl font-semibold text-white sm:text-2xl">
            {p.title}
          </h3>
          <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
            {p.challenge}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-[11px] text-muted-foreground sm:inline-flex">
            <Activity className="h-3 w-3" /> View system
          </span>
          <span
            className={`grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition-transform ${
              open ? "rotate-180" : ""
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 gap-6 border-t border-white/5 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <Field label="Challenge">{p.challenge}</Field>
                <Field label="Solution">{p.solution}</Field>
                <div className="mt-6">
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    Stack
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/85"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {p.outcomes.map((o) => (
                    <div key={o.v} className="glass rounded-xl p-3 text-center">
                      <div className="font-display text-lg font-semibold text-white">
                        {o.k}
                      </div>
                      <div className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                        {o.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-4">
                {p.preview}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-4 first:mt-0">
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-white/90">{children}</p>
    </div>
  );
}

// ---------- Preview panels ----------

function WorkflowPreview() {
  const nodes = [
    { id: "wa", label: "WhatsApp Trigger", x: 4, y: 12 },
    { id: "ai", label: "AI Parse Order", x: 38, y: 4 },
    { id: "vl", label: "Validate Menu", x: 38, y: 42 },
    { id: "pay", label: "Stripe Charge", x: 70, y: 22 },
    { id: "sh", label: "Sheets Log", x: 70, y: 62 },
    { id: "kt", label: "Kitchen Notify", x: 4, y: 72 },
    { id: "cf", label: "Customer Confirm", x: 38, y: 82 },
  ];
  const edges: [string, string][] = [
    ["wa", "ai"],
    ["wa", "vl"],
    ["ai", "pay"],
    ["vl", "pay"],
    ["vl", "sh"],
    ["pay", "cf"],
    ["kt", "cf"],
    ["wa", "kt"],
  ];
  const map = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span>n8n · workflow #ord-flow-v3</span>
        <span className="inline-flex items-center gap-1 text-emerald-300">
          <Zap className="h-3 w-3" /> 6/6 nodes healthy
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden rounded-xl bg-[radial-gradient(ellipse_at_top,rgba(255,122,26,0.1),transparent_60%)]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {edges.map(([a, b], i) => (
            <line
              key={i}
              x1={map[a].x + 10}
              y1={map[a].y + 4}
              x2={map[b].x + 10}
              y2={map[b].y + 4}
              stroke="rgba(255,161,75,0.5)"
              strokeWidth="0.35"
              strokeDasharray="1.5 1.5"
              style={{ animation: `dash 3s linear infinite` }}
            />
          ))}
        </svg>
        {nodes.map((n) => (
          <div
            key={n.id}
            className="absolute inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/60 px-2 py-1 text-[10px] text-white/90 backdrop-blur"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(255,122,26,0.9)]" />
            {n.label}
          </div>
        ))}
      </div>
      <pre className="max-h-32 overflow-auto rounded-lg bg-black/50 p-3 text-[10.5px] leading-relaxed text-emerald-200/90">
{`▶ webhook received  { channel: "whatsapp", from: "+971 55 3421" }
▶ ai_parse_order    { items: 3, total: 42.10, confidence: 0.97 }
▶ validate_menu     ok · matched 3/3 SKUs
▶ stripe_charge     ok · pi_3PkLd...  status=succeeded
▶ notify_kitchen    ok · ticket #4821
▶ customer_confirm  ok · WA delivered 214ms`}
      </pre>
    </div>
  );
}

function VoicePreview() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span>call · +1 (415) 555-0132 · 00:47</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-primary">
          latency 412ms
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 overflow-hidden">
        <Bubble who="Caller">Hi, I'd like to book a cleaning for Thursday morning.</Bubble>
        <Bubble who="Agent" ai>
          Sure — I've got 9:15 or 10:45 with Dr. Malik on Thursday. Which works?
        </Bubble>
        <Bubble who="Caller">10:45 please.</Bubble>
        <Bubble who="Agent" ai>
          Booked. Confirmation sent by SMS. Anything else?
        </Bubble>
      </div>
      <div className="rounded-lg bg-black/50 p-3 text-[10.5px] text-emerald-200/90">
        <div className="text-white/70">tool_calls</div>
        <div>· lookup_availability(date="2026-07-30")</div>
        <div>· create_booking(slot="10:45", provider="dr_malik")</div>
        <div>· send_sms(to="+1415...", template="confirm_v2")</div>
      </div>
    </div>
  );
}

function Bubble({ who, ai, children }: { who: string; ai?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex ${ai ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-3 py-2 text-[12px] ${
          ai
            ? "bg-primary/15 text-white ring-1 ring-primary/30"
            : "bg-white/5 text-white/90"
        }`}
      >
        <div className="mb-0.5 text-[9.5px] uppercase tracking-wider text-muted-foreground">
          {who}
        </div>
        {children}
      </div>
    </div>
  );
}

function RagPreview() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="text-[11px] text-muted-foreground">retrieval pipeline · docs.acme.io</div>
      <div className="grid grid-cols-5 gap-1.5 text-[10px]">
        {["Ingest", "Chunk", "Embed", "Vector DB", "Retrieve"].map((s, i) => (
          <div
            key={s}
            className="rounded-md border border-white/10 bg-white/5 px-2 py-1.5 text-center text-white/85"
            style={{
              boxShadow: i === 3 ? "0 0 20px rgba(255,122,26,0.35)" : undefined,
            }}
          >
            {s}
          </div>
        ))}
      </div>
      <pre className="rounded-lg bg-black/50 p-3 text-[10.5px] leading-relaxed text-emerald-200/90">
{`{
  "query": "How do I rotate my API key?",
  "top_k": 4,
  "chunks": [
    { "doc": "security.md#rotation", "score": 0.912 },
    { "doc": "api-reference.md#keys", "score": 0.874 },
    { "doc": "changelog/2026-06.md",   "score": 0.802 }
  ]
}`}
      </pre>
      <div className="rounded-lg bg-primary/10 p-3 text-[12px] text-white/90 ring-1 ring-primary/25">
        Rotate your key from <span className="text-primary">Settings → API</span>.
        Old keys keep working for 24h.{" "}
        <span className="text-muted-foreground">[security.md#rotation]</span>
      </div>
    </div>
  );
}

function ReceptionistPreview() {
  const rows = [
    { t: "09:02", ev: "inbound_call", st: "answered" },
    { t: "09:02", ev: "crm.lookup", st: "match: Sara K." },
    { t: "09:03", ev: "calendar.book", st: "Fri 3:30 PM" },
    { t: "09:03", ev: "sms.send", st: "delivered" },
    { t: "09:04", ev: "email.followup", st: "queued" },
  ];
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
        <span>execution history · workflow #receptionist-v4</span>
        <span className="inline-flex items-center gap-1 text-emerald-300">
          <ArrowUpRight className="h-3 w-3" /> success rate 99.2%
        </span>
      </div>
      <div className="overflow-hidden rounded-lg border border-white/10">
        <div className="grid grid-cols-[60px_1fr_1fr] bg-white/[0.04] px-3 py-2 text-[10px] uppercase tracking-wider text-muted-foreground">
          <span>Time</span>
          <span>Event</span>
          <span>Status</span>
        </div>
        {rows.map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-[60px_1fr_1fr] border-t border-white/5 px-3 py-2 text-[11.5px] text-white/85"
          >
            <span className="text-muted-foreground">{r.t}</span>
            <span className="font-mono">{r.ev}</span>
            <span className="text-emerald-300">{r.st}</span>
          </div>
        ))}
      </div>
      <pre className="rounded-lg bg-black/50 p-3 text-[10.5px] leading-relaxed text-emerald-200/90">
{`POST /webhook/inbound-call  →  200 OK
{ "caller": "+971 55 8812", "intent": "book_appointment",
  "matched_contact": "cnt_88712", "booked": true }`}
      </pre>
    </div>
  );
}
