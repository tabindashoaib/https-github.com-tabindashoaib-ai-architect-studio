import { motion } from "framer-motion";
import portraitAsset from "@/assets/tabinda-portrait.png.asset.json";

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* Ambient warm glow */}
          <div
            aria-hidden
            className="absolute -inset-10 -z-10 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(255,122,26,0.45), rgba(255,122,26,0.1) 55%, transparent 75%)",
            }}
          />

          {/* Portrait stage */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
            {/* Grid texture */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.15]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
                maskImage:
                  "radial-gradient(ellipse at center, black 40%, transparent 80%)",
              }}
            />
            {/* Warm floor glow behind subject */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-2/3"
              style={{
                background:
                  "radial-gradient(60% 55% at 50% 100%, rgba(255,122,26,0.35), transparent 70%)",
              }}
            />

            <img
              src={portraitAsset.url}
              alt="Portrait of Tabinda Shoaib, Co-Founder of LOGITYX"
              width={1024}
              height={1280}
              loading="lazy"
              className="absolute inset-x-0 bottom-0 mx-auto h-[108%] w-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
            />

            {/* Top vignette */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.35) 100%)",
              }}
            />
          </div>

          {/* Floating identity card */}
          <div className="glass absolute -bottom-5 left-4 right-4 flex items-center justify-between rounded-2xl px-4 py-3 text-xs backdrop-blur-xl">
            <div>
              <div className="text-white/90">Tabinda Shoaib</div>
              <div className="text-muted-foreground">Co-Founder · LOGITYX</div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-1 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Available
            </span>
          </div>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="text-xs uppercase tracking-[0.28em] text-primary/90">About me</div>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Systems thinking meets{" "}
            <span className="text-gradient-warm">AI-native execution.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            I'm a systems-focused AI automation specialist who combines strategic
            thinking, workflow architecture and modern interface design to help
            businesses operate more efficiently. I don't ship AI for the sake of AI —
            I engineer practical solutions that fix the operational bottlenecks
            slowing teams down.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            From n8n workflows and RAG chatbots to voice agents and premium web
            experiences, my work sits at the intersection of clean architecture,
            careful UX and measurable business outcomes.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { k: "40+", v: "Systems shipped" },
              { k: "12+", v: "Industries served" },
              { k: "68%", v: "Avg. ops time saved" },
              { k: "24/7", v: "Agentic uptime" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-2xl p-4">
                <dt className="font-display text-2xl font-semibold text-white">{s.k}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
