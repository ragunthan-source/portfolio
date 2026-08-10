import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FileText, Download, Eye } from "lucide-react";
import { profile } from "@/data/portfolio";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { useIsTouch, useReducedMotionPref } from "@/hooks/useReducedMotionPref";
import PageTransition from "./PageTransition";
import MagneticButton from "./MagneticButton";

export default function Resume() {
  const isTouch = useIsTouch();
  const reduced = useReducedMotionPref();
  const tilt = !isTouch && !reduced;

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), {
    stiffness: 180,
    damping: 20,
  });

  return (
    <PageTransition id="resume" label="Resume" variants={fadeUp}>
      <div className="section-shell">
        <p className="eyebrow">02 — My Resume</p>
        <h2 className="mt-6 text-[clamp(1.8rem,4vw,3rem)] font-semibold">My Resume</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Download my resume and explore my experience, skills and projects.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={viewportOnce}
          transition={{ duration: 0.8 }}
          onMouseMove={(e) => {
            if (!tilt) return;
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width);
            my.set((e.clientY - r.top) / r.height);
          }}
          onMouseLeave={() => {
            mx.set(0.5);
            my.set(0.5);
          }}
          style={tilt ? { rotateX, rotateY, transformPerspective: 1200 } : {}}
          className="panel group mt-12 flex flex-col gap-8 p-8 transition-colors duration-500 hover:border-accent/40 sm:flex-row sm:items-center sm:justify-between sm:p-12"
        >
          <div className="flex items-center gap-6">
            <div className="relative grid size-20 shrink-0 place-items-center rounded-xl border border-border bg-surface">
              <FileText
                className="size-8 text-foreground transition-transform duration-500 group-hover:-translate-y-0.5"
                aria-hidden
              />
              <span className="absolute -bottom-2 rounded-full border border-border bg-background px-2 py-0.5 text-[10px] tracking-widest text-muted-foreground">
                PDF
              </span>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold">{profile.name} — Resume</h3>
              <p className="mt-1 text-sm text-muted-foreground">Official Resume • PDF Document</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <MagneticButton variant="solid" href={profile.resumeUrl} download>
              <Download className="size-4" aria-hidden /> Download Resume
            </MagneticButton>
            <MagneticButton href={profile.resumeUrl} external>
              <Eye className="size-4" aria-hidden /> View Resume
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
