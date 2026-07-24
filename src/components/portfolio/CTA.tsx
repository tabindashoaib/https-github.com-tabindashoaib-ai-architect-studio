import { motion } from "framer-motion";
import { ArrowRight, CalendarClock } from "lucide-react";

export function CTA() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong relative overflow-hidden rounded-[32px] p-10 text-center sm:p-16"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(255,122,26,0.45), transparent 70%)",
            }}
          />
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Ready to build systems that{" "}
            <span className="text-gradient-warm">scale your business?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Whether you're automating operations, deploying intelligent agents, or launching a premium
            digital presence — let's design a solution tailored to your business goals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-5 py-3 text-sm font-medium text-primary-foreground shadow-[0_20px_50px_-15px_rgba(255,122,26,0.75)] transition-transform hover:scale-[1.03]"
            >
              Start a project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white/90 hover:bg-white/10"
            >
              <CalendarClock className="h-4 w-4" />
              Book a discovery call
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
