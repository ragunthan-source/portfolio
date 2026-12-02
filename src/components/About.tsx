import { motion } from "framer-motion";
import { about } from "@/data/portfolio";
import { fadeUp, scaleIn, stagger, viewportOnce } from "@/lib/motion";
import { useLeetCodeStats } from "@/hooks/useLeetCodeStats";
import PageTransition from "./PageTransition";

export default function About() {
  const { data: lc } = useLeetCodeStats("Ragunthan");

  const stats = [
    { label: "Degree", value: "B.E. CSE" },
    { label: "CGPA", value: "7.5 / 10" },
    { label: "SIH 2025", value: "Grand Finalist" },
    {
      label: "LeetCode Solved",
      value: `${lc.totalSolved}`,
      live: lc.isLive,
    },
  ];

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
          {stats.map((s) => (
            <motion.div key={s.label} variants={scaleIn} className="bg-background px-6 py-8">
              <dt className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <span>{s.label}</span>
                {s.live && (
                  <span
                    className="inline-block size-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]"
                    title="Auto-synced from LeetCode"
                  />
                )}
              </dt>
              <dd className="mt-3 font-display text-3xl font-semibold tabular-nums">{s.value}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </PageTransition>
  );
}
