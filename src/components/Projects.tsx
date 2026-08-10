import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { slideRight, stagger, viewportOnce } from "@/lib/motion";
import PageTransition from "./PageTransition";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <PageTransition id="projects" label="Selected projects" variants={slideRight}>
      <div className="section-shell">
        <p className="eyebrow">03 — Work</p>
        <h2 className="mt-6 text-[clamp(1.8rem,4vw,3rem)] font-semibold">Selected Projects</h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger(0.12)}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </motion.div>
      </div>
    </PageTransition>
  );
}
