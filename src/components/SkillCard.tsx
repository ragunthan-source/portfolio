import { motion } from "framer-motion";
import { EASE, fadeUp } from "@/lib/motion";

export default function SkillCard({ name, level }: { name: string; level: number }) {
  return (
    <motion.li variants={fadeUp} className="py-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-foreground">{name}</span>
        <span className="font-display text-xs tabular-nums text-muted-foreground">{level}%</span>
      </div>
      <div className="mt-2 h-px w-full bg-border">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: level / 100 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, ease: EASE }}
          style={{ transformOrigin: "left" }}
          className="h-px bg-foreground/70"
        />
      </div>
    </motion.li>
  );
}
