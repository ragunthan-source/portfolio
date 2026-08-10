import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { viewportOnce } from "@/lib/motion";

type Props = {
  id: string;
  children: ReactNode;
  className?: string;
  variants: Variants;
  label?: string;
};

/**
 * Section wrapper: semantic <section> + a per-section reveal transition.
 * Each section passes a different variant so transitions feel distinct.
 */
export default function PageTransition({ id, children, className = "", variants, label }: Props) {
  return (
    <motion.section
      id={id}
      aria-label={label}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={variants}
      className={`relative py-24 sm:py-32 ${className}`}
    >
      {children}
    </motion.section>
  );
}
