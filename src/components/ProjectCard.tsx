import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ArrowUpRight, Clock } from "lucide-react";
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

  const hasDemo = Boolean(project.demo && project.demo !== "#");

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
          className="size-full object-cover opacity-85 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
        />
        {project.status && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-background/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-cyan-300 backdrop-blur-md">
            <Clock className="size-3" aria-hidden />
            {project.status}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold leading-snug">{project.title}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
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

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-5 text-sm">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="size-4" aria-hidden />
            View Repository
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
          {hasDemo && (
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
          )}
        </div>
      </div>
    </motion.article>
  );
}
