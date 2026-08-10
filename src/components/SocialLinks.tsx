import { Github, Instagram, Linkedin, Youtube, Twitter } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { socialLinks } from "@/data/portfolio";

const icons: Record<string, LucideIcon> = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Instagram: Instagram,
  YouTube: Youtube,
  X: Twitter,
};

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socialLinks.map((s) => {
        const Icon = icons[s.name] ?? Github;
        return (
          <li key={s.name}>
            <motion.a
              href={s.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={s.name}
              whileHover={{ scale: 1.12, rotate: -6 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
            >
              <Icon className="size-4" aria-hidden />
            </motion.a>
          </li>
        );
      })}
    </ul>
  );
}
