import { motion } from "framer-motion";
import { clipUp, viewportOnce } from "@/lib/motion";
import { scrollToSection } from "@/hooks/useActiveSection";
import MagneticButton from "./MagneticButton";

export default function CTA() {
  return (
    <section aria-label="Call to action" className="relative py-28 sm:py-36">
      <div className="section-shell text-center">
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={clipUp}
          className="mx-auto max-w-4xl text-balance-tight text-[clamp(2.1rem,6vw,4.5rem)] font-semibold leading-[1.02]"
        >
          Let&apos;s build something meaningful.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-lg text-muted-foreground"
        >
          Have an idea, project, or opportunity? Let&apos;s talk.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <MagneticButton variant="solid" onClick={() => scrollToSection("projects")}>
            View Projects
          </MagneticButton>
          <MagneticButton onClick={() => scrollToSection("contact")}>Contact Me</MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
