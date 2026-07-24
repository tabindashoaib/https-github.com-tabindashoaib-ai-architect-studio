import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-primary via-primary-glow to-primary"
      />
      <header
        className={`fixed left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ${
          scrolled ? "top-3 w-[min(1100px,94%)]" : "top-5 w-[min(1200px,96%)]"
        }`}
      >
        <nav
          className={`glass flex items-center justify-between rounded-full px-4 py-2.5 sm:px-6 transition-all duration-500 ${
            scrolled ? "shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-2xl" : ""
          }`}
        >
          <a
            href="#home"
            className={`flex items-center gap-2 font-display font-semibold tracking-tight transition-all ${
              scrolled ? "text-[15px]" : "text-base"
            }`}
          >
            <span className="grid h-7 w-auto min-w-7 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-glow px-2 text-[10px] font-bold tracking-wider text-primary-foreground">
              TAB
            </span>
            <span>Tabinda Shoaib</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group relative hidden items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-glow px-4 py-2 text-sm font-medium text-primary-foreground shadow-[0_10px_30px_-10px_rgba(255,122,26,0.7)] transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              Book Discovery Call
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 lg:hidden"
              aria-label="Menu"
            >
              <div className="flex flex-col gap-1">
                <span className={`h-[2px] w-4 bg-white transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`h-[2px] w-4 bg-white transition ${open ? "opacity-0" : ""}`} />
                <span className={`h-[2px] w-4 bg-white transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </nav>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass mt-2 rounded-3xl p-3 lg:hidden"
          >
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-2.5 text-sm text-muted-foreground hover:bg-white/5 hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-1 block rounded-2xl bg-gradient-to-r from-primary to-primary-glow px-4 py-2.5 text-center text-sm font-medium text-primary-foreground"
                >
                  Book Discovery Call
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </header>
    </>
  );
}
