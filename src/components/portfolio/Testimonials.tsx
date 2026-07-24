import { motion } from "framer-motion";
import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Rauf",
    role: "Owner Karachi Bites",
    quote:
      "Tabinda automated our WhatsApp ordering process, making order management much faster and more organized. The workflow is reliable, easy to use, and has significantly reduced manual effort.",
    initials: "AR",
  },
  {
    name: "Dr. Lubna Hassan",
    role: "Director, CarePlus Medical Centre",
    quote:
      "The AI receptionist handles appointments and common patient queries professionally. It has reduced our team's workload and improved our overall customer experience.",
    initials: "LH",
  },
  {
    name: "Usman Tariq",
    role: "Founder Urban Cart Pakistan",
    quote:
      "Tabinda built us a premium website with smart automations that streamlined customer inquiries. The entire experience was smooth, and the final product exceeded our expectations.",
    initials: "UT",
  },
  {
    name: "Sana Tariq",
    role: "Operations Lead Prime Solutions",
    quote:
      "The AI knowledge based chatbot has made finding company information incredibly fast. It's a practical solution that has improved our team's efficiency from day one.",
    initials: "ST",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((v) => (v + 1) % testimonials.length);
  const prev = () => setI((v) => (v - 1 + testimonials.length) % testimonials.length);
  const t = testimonials[i];

  return (
    <section id="testimonials" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs uppercase tracking-[0.28em] text-primary/90">Testimonials</div>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Trusted by operators who{" "}
            <span className="text-gradient-warm">measure what matters.</span>
          </h2>
        </div>

        <div className="relative mt-14">
          <motion.article
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-strong relative mx-auto max-w-3xl rounded-3xl p-8 sm:p-12"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 right-1/4 h-40 w-40 rounded-full opacity-70 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(255,122,26,0.35), transparent 70%)",
              }}
            />
            <div className="flex items-center gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-4 w-4 fill-primary" />
              ))}
            </div>
            <blockquote className="mt-5 text-lg leading-relaxed text-white/95 sm:text-xl">
              "{t.quote}"
            </blockquote>
            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-glow text-sm font-semibold text-primary-foreground">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
                  aria-label="Next"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.article>

          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Testimonial ${k + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  k === i ? "w-8 bg-primary" : "w-4 bg-white/15"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
