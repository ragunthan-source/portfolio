import { motion } from "framer-motion";
import { skillGroups } from "@/data/portfolio";
import { clipUp, fadeUp, stagger, viewportOnce } from "@/lib/motion";
import PageTransition from "./PageTransition";
import SkillCard from "./SkillCard";

export default function Skills() {
  return (
    <PageTransition id="skills" label="Technical skills" variants={clipUp}>
      <div className="section-shell">
        <p className="eyebrow">04 — Capabilities</p>
        <h2 className="mt-6 text-[clamp(1.8rem,4vw,3rem)] font-semibold">Technical Skills</h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger(0.1)}
          className="mt-12 grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => (
            <motion.div key={group.category} variants={fadeUp}>
              <h3 className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                {group.category}
              </h3>
              <ul className="mt-4 divide-y divide-border">
                {group.skills.map((s) => (
                  <SkillCard key={s.name} name={s.name} level={s.level} />
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </PageTransition>
  );
}
