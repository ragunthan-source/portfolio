import { motion } from "framer-motion";
import { codingProfiles } from "@/data/portfolio";
import { fadeIn, stagger, viewportOnce } from "@/lib/motion";
import PageTransition from "./PageTransition";
import ProfileCard from "./ProfileCard";

export default function CodingProfiles() {
  return (
    <PageTransition id="profiles" label="Coding profiles" variants={fadeIn}>
      <div className="section-shell">
        <p className="eyebrow">06 — Practice</p>
        <h2 className="mt-6 text-[clamp(1.8rem,4vw,3rem)] font-semibold">Where I Code</h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger(0.1)}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {codingProfiles.map((p) => (
            <ProfileCard key={p.name} {...p} />
          ))}
        </motion.div>
      </div>
    </PageTransition>
  );
}
