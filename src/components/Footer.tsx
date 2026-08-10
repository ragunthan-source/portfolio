import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";
import { scrollToSection } from "@/hooks/useActiveSection";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="relative pb-12 pt-8">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="hairline section-shell origin-center"
      />
      <div className="section-shell mt-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm font-semibold">
            {profile.shortName}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            © 2026 Ragunthan. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 text-xs">
          <button
            onClick={() => scrollToSection("resume")}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Resume
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact
          </button>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top <ArrowUp className="size-3.5" aria-hidden />
          </button>
        </nav>

        <SocialLinks />
      </div>
    </footer>
  );
}
