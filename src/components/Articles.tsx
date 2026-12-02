import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import PageTransition from "./PageTransition";

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

export default function Articles() {
  return (
    <PageTransition id="achievements" label="Certifications and achievements" variants={fadeUp}>
      <div className="section-shell">
        <p className="eyebrow">05 — Credentials &amp; Milestones</p>
        <h2 className="mt-6 text-[clamp(1.8rem,4vw,3rem)] font-semibold">
          Certifications &amp; Achievements
        </h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger(0.09)}
          className="mt-12 border-t border-border"
        >
          {achievements.map((a) => (
            <motion.article
              key={a.title}
              variants={fadeUp}
              className="group grid gap-3 border-b border-border py-8 md:grid-cols-[9.5rem_1fr_auto] md:items-baseline md:gap-8"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {a.category}
              </span>
              <div>
                <h3 className="font-display text-xl font-medium transition-colors group-hover:text-accent">
                  {a.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {a.description}
                </p>
                <p className="mt-3 text-xs text-muted-foreground">
                  <time dateTime={a.date}>{fmt(a.date)}</time> · {a.badge}
                </p>
              </div>
              {a.url && (
                <a
                  href={a.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 justify-self-start text-sm text-muted-foreground transition-colors hover:text-foreground md:justify-self-end"
                >
                  {a.linkLabel ?? "View"}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </a>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </PageTransition>
  );
}
