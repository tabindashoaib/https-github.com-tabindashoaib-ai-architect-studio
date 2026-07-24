import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Loader2, Send, CheckCircle2, Mail } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  projectType: z.string().min(1, "Select a project type"),
  budget: z.string().min(1, "Select a budget"),
  message: z.string().trim().min(10, "Tell me a bit more (10+ chars)").max(2000),
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

const TO_EMAIL = "contacttabindashoaib@gmail.com";

export function Contact() {
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        errs[issue.path.join(".")] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("loading");

    const d = parsed.data;
    const body = [
      `Name: ${d.name}`,
      `Company: ${d.company || "—"}`,
      `Email: ${d.email}`,
      `Phone: ${d.phone || "—"}`,
      `Project Type: ${d.projectType}`,
      `Estimated Budget: ${d.budget}`,
      "",
      "Message:",
      d.message,
    ].join("\n");

    const url = `mailto:${TO_EMAIL}?subject=${encodeURIComponent(
      "New Portfolio Website Lead",
    )}&body=${encodeURIComponent(body)}`;

    await new Promise((r) => setTimeout(r, 700));
    window.location.href = url;
    setState("success");
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="text-xs uppercase tracking-[0.28em] text-primary/90">Contact</div>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Let's design your{" "}
            <span className="text-gradient-warm">next intelligent system.</span>
          </h2>
          <p className="mt-4 max-w-md text-base text-muted-foreground">
            Share a few details and I'll come back within 24 hours with a tailored plan,
            timeline and honest fit-check.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={`mailto:${TO_EMAIL}`}
              className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/90 transition hover:bg-white/5"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/15 text-primary">
                <Mail className="h-4 w-4" />
              </span>
              <span className="min-w-0 truncate">{TO_EMAIL}</span>
            </a>
            <div className="glass rounded-2xl p-4 text-xs text-muted-foreground">
              Typical engagement: 2–6 weeks. Retainers available for ongoing automation ops.
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          noValidate
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass-strong relative overflow-hidden rounded-3xl p-6 sm:p-8"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-70 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(255,122,26,0.3), transparent 70%)",
            }}
          />

          {/* honeypot */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0"
            aria-hidden
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" error={errors.name} required />
            <Field label="Company" name="company" error={errors.company} />
            <Field label="Email" name="email" type="email" error={errors.email} required />
            <Field label="Phone" name="phone" type="tel" error={errors.phone} />
            <SelectField
              label="Project type"
              name="projectType"
              error={errors.projectType}
              required
              options={[
                "AI Workflow Automation",
                "AI Voice Agent",
                "RAG Knowledge Chatbot",
                "AI Receptionist",
                "Custom Business Website",
                "API Integrations",
                "Other",
              ]}
            />
            <SelectField
              label="Estimated budget"
              name="budget"
              error={errors.budget}
              required
              options={[
                "< $2k",
                "$2k – $5k",
                "$5k – $15k",
                "$15k – $50k",
                "$50k+",
              ]}
            />
          </div>

          <div className="mt-4">
            <label className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Message
            </label>
            <textarea
              name="message"
              rows={5}
              placeholder="Tell me about the process you'd like to automate or the outcome you're after."
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-muted-foreground/70 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {errors.message && (
              <p className="mt-1 text-[11px] text-destructive">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={state === "loading"}
            className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-5 py-3.5 text-sm font-medium text-primary-foreground shadow-[0_20px_50px_-15px_rgba(255,122,26,0.75)] transition-transform hover:scale-[1.01] disabled:opacity-70 sm:w-auto"
          >
            {state === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending…
              </>
            ) : state === "success" ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> Opened in your email app
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> Send message
              </>
            )}
          </button>

          {state === "success" && (
            <p className="mt-3 text-xs text-muted-foreground">
              Your email client should have opened with the message prefilled. If nothing
              happened, email me directly at {TO_EMAIL}.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-[11px] uppercase tracking-wider text-muted-foreground">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white placeholder:text-muted-foreground/70 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
      {error && <p className="mt-1 text-[11px] text-destructive">{error}</p>}
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  error,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-[11px] uppercase tracking-wider text-muted-foreground">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      <select
        name={name}
        defaultValue=""
        className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-sm text-white focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#111]">
            {o}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-[11px] text-destructive">{error}</p>}
    </div>
  );
}
