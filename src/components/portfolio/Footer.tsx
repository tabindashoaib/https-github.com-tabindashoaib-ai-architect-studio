import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 sm:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 font-display font-semibold">
            <span className="grid h-7 w-auto min-w-7 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-glow px-2 text-[10px] font-bold tracking-wider text-primary-foreground">
              TAB
            </span>
            Tabinda Shoaib
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            AI automation, agentic workflows and premium digital experiences —
            engineered for measurable business impact.
          </p>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Explore
          </div>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Services", "#services"],
              ["Projects", "#projects"],
              ["Contact", "#contact"],
            ].map(([l, h]) => (
              <li key={h}>
                <a href={h} className="transition-colors hover:text-primary">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Get in touch
          </div>
          <a
            href="mailto:contacttabindashoaib@gmail.com"
            className="mt-3 block text-sm text-white/90 transition-colors hover:text-primary"
          >
            contacttabindashoaib@gmail.com
          </a>
          <div className="mt-4 flex gap-2">
            {[Linkedin, Twitter, Github, Instagram].map((I, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition hover:border-primary/50 hover:text-primary"
              >
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/5 px-6 pt-6 text-xs text-muted-foreground sm:flex-row">
        <span>© 2026 TabindaShoaib. All rights reserved.</span>
        <span>Built with care · Systems thinking · Premium execution</span>
      </div>
    </footer>
  );
}
