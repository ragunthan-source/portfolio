import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useIsTouch, useReducedMotionPref } from "@/hooks/useReducedMotionPref";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost";
  className?: string;
  download?: boolean | string;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
};

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "ghost",
  className = "",
  download,
  external,
  type = "button",
  disabled,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isTouch = useIsTouch();
  const reduced = useReducedMotionPref();
  const magnetic = !isTouch && !reduced;

  const handleMove = (e: React.MouseEvent) => {
    if (!magnetic || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - (r.left + r.width / 2)) * 0.25,
      y: (e.clientY - (r.top + r.height / 2)) * 0.25,
    });
  };

  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-colors disabled:opacity-50";
  const styles =
    variant === "solid"
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "border border-border-strong text-foreground hover:border-accent/60 hover:bg-secondary/40";

  const inner = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <span className="pointer-events-none absolute inset-0 -z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(60%_120%_at_50%_120%,oklch(0.78_0.055_215_/_22%),transparent_70%)]" />
    </>
  );

  const downloadProps =
    typeof download === "string"
      ? { download }
      : download
        ? { download: "" }
        : {};

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18, mass: 0.5 }}
      whileHover={reduced ? {} : { scale: 1.03 }}
      whileTap={reduced ? {} : { scale: 0.97 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          className={`${base} ${styles} ${className}`}
          {...downloadProps}
          {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        >
          {inner}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={`${base} ${styles} ${className}`}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}
