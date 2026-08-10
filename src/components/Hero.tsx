import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/portfolio";
import { EASE, fadeUp, stagger } from "@/lib/motion";
import { useHydrated } from "@/hooks/useReducedMotionPref";
import { scrollToSection } from "@/hooks/useActiveSection";
import MagneticButton from "./MagneticButton";

const ThreeScene = lazy(() => import("./ThreeScene"));

export default function Hero() {
  const hydrated = useHydrated();

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center pt-24 pb-12"
    >
      <div className="section-shell grid w-full items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <motion.div initial="hidden" animate="show" variants={stagger(0.1, 0.15)}>
          <motion.p variants={fadeUp} className="eyebrow">
            {profile.role}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-balance-tight text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.95]"
          >
            Hi, I&apos;m <span className="text-gradient-cyan">{profile.shortName}</span>.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 font-display text-[clamp(1.05rem,2.2vw,1.6rem)] text-muted-foreground"
          >
            Full-Stack Web &amp; Mobile Developer
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            {profile.tagline}
          </motion.p>

          <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-2">
            {profile.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-blue-500/20 bg-surface/60 px-3 py-1.5 text-xs text-muted-foreground transition-all hover:border-blue-400/50 hover:text-blue-300"
              >
                {t}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-3">
            <MagneticButton variant="solid" onClick={() => scrollToSection("projects")}>
              View Projects
            </MagneticButton>
            <MagneticButton onClick={() => scrollToSection("contact")}>Contact Me</MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Side: 3D Glowing Swirling Particle Sphere matching ro.webp */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: "blur(14px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
          className="relative order-first aspect-square w-full max-w-[34rem] justify-self-center lg:order-none"
        >
          {/* Subtle Outer Blue Glow Aura */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,210,255,0.18),rgba(29,78,216,0.08)_50%,transparent_75%)] pointer-events-none blur-2xl" />

          <div className="relative h-full w-full overflow-hidden rounded-full border border-blue-500/20 bg-background/40 shadow-[0_0_60px_rgba(29,78,216,0.25)] backdrop-blur-sm">
            {hydrated && (
              <Suspense fallback={null}>
                <ThreeScene />
              </Suspense>
            )}
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollToSection("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs tracking-widest text-muted-foreground sm:inline-flex hover:text-blue-400 transition-colors"
        aria-label="Scroll to About"
      >
        SCROLL
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-3.5 text-blue-400" aria-hidden />
        </motion.span>
      </motion.button>
    </section>
  );
}
