import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { scrollToSection, useActiveSection } from "@/hooks/useActiveSection";
import { EASE } from "@/lib/motion";

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-border bg-background/60 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Primary" className="section-shell flex h-16 items-center justify-between">
        <button
          onClick={() => go("home")}
          className="font-display text-sm font-semibold tracking-tight text-foreground"
        >
          {profile.shortName}
          <span className="text-accent">.</span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              aria-current={active === l.id ? "true" : undefined}
              className={`relative rounded-full px-3 py-2 text-sm transition-colors ${
                active === l.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
              {active === l.id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-full bg-secondary/60"
                  transition={{ duration: 0.4, ease: EASE }}
                />
              )}
            </button>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="ml-3 inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/60 hover:bg-secondary/40"
          >
            <FileText className="size-3.5" aria-hidden />
            Resume
          </a>
        </div>

        <button
          className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="border-b border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <ul className="section-shell flex flex-col py-4">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.3, ease: EASE }}
                >
                  <button
                    onClick={() => go(l.id)}
                    className="w-full py-3 text-left text-base text-muted-foreground"
                  >
                    {l.label}
                  </button>
                </motion.li>
              ))}
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-border-strong px-4 py-3 text-sm"
              >
                <FileText className="size-4" aria-hidden /> Resume
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
