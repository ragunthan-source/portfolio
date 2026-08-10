import { motion } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

/** Ambient glowing background with subtle cyan and indigo radial halos. */
export default function AnimatedBackground() {
  const reduced = useReducedMotionPref();

  const blobs = [
    {
      className:
        "left-[-10%] top-[-8%] size-[42rem] bg-[radial-gradient(circle,oklch(0.76_0.16_215_/_14%),transparent_68%)]",
      animate: { x: [0, 60, 0], y: [0, 40, 0], opacity: [0.5, 0.85, 0.5] },
      duration: 24,
    },
    {
      className:
        "right-[-10%] top-[20%] size-[45rem] bg-[radial-gradient(circle,oklch(0.68_0.18_275_/_12%),transparent_70%)]",
      animate: { x: [0, -50, 0], y: [0, -30, 0], opacity: [0.4, 0.8, 0.4] },
      duration: 30,
    },
    {
      className:
        "bottom-[-15%] left-[20%] size-[40rem] bg-[radial-gradient(circle,oklch(0.72_0.15_190_/_10%),transparent_65%)]",
      animate: { x: [0, 40, 0], y: [0, -40, 0], opacity: [0.35, 0.65, 0.35] },
      duration: 28,
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-background" />
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${b.className}`}
          animate={reduced ? {} : b.animate}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(0.76 0.16 215 / 4%) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.76 0.16 215 / 4%) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent 75%)",
        }}
      />
    </div>
  );
}
