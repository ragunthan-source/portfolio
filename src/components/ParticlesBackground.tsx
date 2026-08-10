import { useCallback } from "react";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import type { Engine } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { useIsMobile, useReducedMotionPref } from "@/hooks/useReducedMotionPref";

export default function ParticlesBackground() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotionPref();

  const init = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  if (reduced) return null;

  return (
    <ParticlesProvider init={init}>
      <Particles
        id="tsparticles"
        className="pointer-events-none fixed inset-0 -z-10"
        options={{
          fullScreen: { enable: false },
          fpsLimit: 60,
          detectRetina: true,
          interactivity: {
            detectsOn: "window",
            events: {
              onHover: { enable: !isMobile, mode: "repulse" },
              resize: { enable: true },
            },
            modes: { repulse: { distance: 90, duration: 0.5 } },
          },
          particles: {
            number: {
              value: isMobile ? 24 : 58,
              density: { enable: true, width: 1600, height: 1000 },
            },
            color: { value: "#ffffff" },
            opacity: { value: { min: 0.06, max: 0.22 } },
            size: { value: { min: 0.4, max: 1.4 } },
            links: {
              enable: !isMobile,
              distance: 130,
              color: "#ffffff",
              opacity: 0.05,
              width: 1,
            },
            move: {
              enable: true,
              speed: isMobile ? 0.25 : 0.4,
              outModes: { default: "out" },
            },
          },
        }}
      />
    </ParticlesProvider>
  );
}
