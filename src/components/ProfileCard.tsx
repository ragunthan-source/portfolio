import { motion } from "framer-motion";
import { Github, Code2, Terminal, ArrowUpRight, Flame, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { fadeUp } from "@/lib/motion";
import { useLeetCodeStats } from "@/hooks/useLeetCodeStats";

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
  type?: "github" | "leetcode";
};

function LeetCodeLiveMetrics() {
  const { data: lc, isFetching } = useLeetCodeStats("Ragunthan");
  const totalQ = lc.totalQuestions || 3500;
  const pct = Math.min(100, Math.round((lc.totalSolved / totalQ) * 100));

  return (
    <div className="mt-4 space-y-3 border-t border-border/80 pt-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-semibold tabular-nums text-foreground">
            {lc.totalSolved}
          </span>
          <span className="text-xs text-muted-foreground">Problems Solved</span>
        </div>
        <span
          className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-surface px-2.5 py-0.5 text-[10px] font-medium text-cyan-300"
          title="Automatically updates from LeetCode when solved count changes"
        >
          <span
            className={`size-1.5 rounded-full ${
              isFetching ? "animate-ping bg-blue-400" : "bg-cyan-400 shadow-[0_0_6px_#00f0ff]"
            }`}
          />
          {lc.isLive ? "Live Synced" : "Cached"}
        </span>
      </div>

      {/* Subtle progress bar */}
      <div className="h-1 w-full overflow-hidden rounded-full bg-surface-2">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-700"
          style={{ width: `${Math.max(4, pct)}%` }}
        />
      </div>

      {/* Difficulty breakdown */}
      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        <div className="rounded-md border border-border/70 bg-surface/50 px-2 py-1.5">
          <p className="text-muted-foreground">Easy</p>
          <p className="mt-0.5 font-display font-semibold tabular-nums text-emerald-400">
            {lc.easySolved}
          </p>
        </div>
        <div className="rounded-md border border-border/70 bg-surface/50 px-2 py-1.5">
          <p className="text-muted-foreground">Medium</p>
          <p className="mt-0.5 font-display font-semibold tabular-nums text-amber-300">
            {lc.mediumSolved}
          </p>
        </div>
        <div className="rounded-md border border-border/70 bg-surface/50 px-2 py-1.5">
          <p className="text-muted-foreground">Hard</p>
          <p className="mt-0.5 font-display font-semibold tabular-nums text-rose-400">
            {lc.hardSolved}
          </p>
        </div>
      </div>

      {(lc.streak !== null || lc.ranking !== null) && (
        <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-muted-foreground">
          {lc.streak !== null && (
            <span className="inline-flex items-center gap-1">
              <Flame className="size-3 text-cyan-400" aria-hidden />
              {lc.streak}d streak
            </span>
          )}
          {lc.ranking !== null && (
            <span className="inline-flex items-center gap-1">
              <Trophy className="size-3 text-blue-400" aria-hidden />
              Rank #{lc.ranking.toLocaleString()}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProfileCard({ name, description, url, handle, type }: Props) {
  const Icon = icons[name] ?? Code2;

  return (
    <motion.a
      variants={fadeUp}
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="panel group flex flex-col justify-between gap-5 p-7 transition-colors duration-500 hover:border-border-strong"
    >
      <div>
        <div className="flex items-start justify-between">
          <span className="grid size-11 place-items-center rounded-lg border border-border bg-surface transition-transform duration-500 group-hover:rotate-6">
            <Icon className="size-5" aria-hidden />
          </span>
          <ArrowUpRight
            className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-foreground"
            aria-hidden
          />
        </div>
        <div className="mt-5">
          <h3 className="font-display text-lg font-semibold">{name}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
          <p className="mt-3 text-xs text-muted-foreground/70">{handle}</p>
        </div>
      </div>

      {type === "leetcode" && <LeetCodeLiveMetrics />}
    </motion.a>
  );
}
