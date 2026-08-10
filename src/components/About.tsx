import { motion } from "framer-motion";
import { about } from "@/data/portfolio";
import { fadeUp, scaleIn, stagger, viewportOnce } from "@/lib/motion";
import PageTransition from "./PageTransition";

export default function About() {
  return (
    <PageTransition id="about" label="About me" variants={fadeUp}>
      <div className="section-shell">
        <p className="eyebrow">01 — About Me</p>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={fadeUp}
            className="text-balance-tight text-[clamp(1.9rem,4.2vw,3.4rem)] font-semibold leading-[1.05]"
          >
            {about.statement}
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={stagger(0.12)}
            className="space-y-5 text-[0.975rem] leading-relaxed text-muted-foreground"
          >
            {about.paragraphs.map((p) => (
              <motion.p key={p} variants={fadeUp}>
                {p}
              </motion.p>
            ))}
            <motion.ul variants={fadeUp} className="flex flex-wrap gap-2 pt-2">
              {about.interests.map((i) => (
                <li
                  key={i}
                  className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
                >
                  {i}
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </div>

        <motion.dl
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger(0.09)}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4"
        >
          {about.stats.map((s) => (
            <motion.div key={s.label} variants={scaleIn} className="bg-background px-6 py-8">
              <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {s.label}
              </dt>
              <dd className="mt-3 font-display text-3xl font-semibold">{s.value}</dd>
            </motion.div>
          ))}
        </motion.dl>
        <p className="mt-3 text-xs text-muted-foreground">
          Stats are editable placeholders — update them in{" "}
          <code className="text-foreground/80">src/data/portfolio.ts</code>.
        </p>
      </div>
    </PageTransition>
  );
}
