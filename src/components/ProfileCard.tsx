import { motion } from "framer-motion";
import { Github, Code2, Terminal, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { fadeUp } from "@/lib/motion";

const icons: Record<string, LucideIcon> = {
  GitHub: Github,
  LeetCode: Code2,
  SkillRack: Terminal,
};

type Props = {
  name: string;
  description: string;
  url: string;
  handle: string;
};

export default function ProfileCard({ name, description, url, handle }: Props) {
  const Icon = icons[name] ?? Code2;

  return (
    <motion.a
      variants={fadeUp}
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="panel group flex flex-col gap-5 p-7 transition-colors duration-500 hover:border-border-strong"
    >
      <div className="flex items-start justify-between">
        <span className="grid size-11 place-items-center rounded-lg border border-border bg-surface transition-transform duration-500 group-hover:rotate-6">
          <Icon className="size-5" aria-hidden />
        </span>
        <ArrowUpRight
          className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground"
          aria-hidden
        />
      </div>
      <div>
        <h3 className="font-display text-lg font-semibold">{name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
        <p className="mt-4 text-xs text-muted-foreground/70">{handle}</p>
      </div>
    </motion.a>
  );
}
