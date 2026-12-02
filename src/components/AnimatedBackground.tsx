import { motion } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

/** Complete black background with subtle dark-blue atmospheric radial halos. */
export default function AnimatedBackground() {
  const reduced = useReducedMotionPref();

  const blobs = [
    {
      className:
        "left-[-10%] top-[-8%] size-[44rem] bg-[radial-gradient(circle,rgba(29,78,216,0.16),rgba(15,23,42,0.06)_52%,transparent_72%)]",
      animate: { x: [0, 60, 0], y: [0, 40, 0], opacity: [0.45, 0.8, 0.45] },
      duration: 24,
    },
    {
      className:
        "right-[-10%] top-[20%] size-[46rem] bg-[radial-gradient(circle,rgba(30,64,175,0.15),rgba(15,23,42,0.05)_52%,transparent_72%)]",
      animate: { x: [0, -50, 0], y: [0, -30, 0], opacity: [0.4, 0.75, 0.4] },
      duration: 30,
    },
    {
      className:
        "bottom-[-15%] left-[20%] size-[42rem] bg-[radial-gradient(circle,rgba(37,99,235,0.12),rgba(15,23,42,0.04)_52%,transparent_70%)]",
      animate: { x: [0, 40, 0], y: [0, -40, 0], opacity: [0.35, 0.65, 0.35] },
      duration: 28,
    },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-black" aria-hidden>
      <div className="absolute inset-0 bg-black" />
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${b.className}`}
          animate={reduced ? {} : b.animate}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(37, 99, 235, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent 75%)",
        }}
      />
    </div>
  );
}
