import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { fadeUp } from "@/lib/motion";
import { useIsTouch, useReducedMotionPref } from "@/hooks/useReducedMotionPref";

export default function ProjectCard({ project }: { project: Project }) {
  const isTouch = useIsTouch();
  const reduced = useReducedMotionPref();
  const tilt = !isTouch && !reduced;

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), {
    stiffness: 170,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), {
    stiffness: 170,
    damping: 18,
  });

  return (
    <motion.article
      variants={fadeUp}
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
      style={tilt ? { rotateX, rotateY, transformPerspective: 1000 } : {}}
      className="panel group relative flex flex-col overflow-hidden transition-colors duration-500 hover:border-border-strong"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          className="size-full object-cover opacity-80 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-4 border-t border-border pt-5 text-sm">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="size-4" aria-hidden />
            GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            Live Demo
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
