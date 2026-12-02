import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import AnimatedBackground from "@/components/AnimatedBackground";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Resume from "@/components/Resume";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Articles from "@/components/Articles";
import CodingProfiles from "@/components/CodingProfiles";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useHydrated } from "@/hooks/useReducedMotionPref";

const ParticlesBackground = lazy(() => import("@/components/ParticlesBackground"));
const CustomCursor = lazy(() => import("@/components/CustomCursor"));

const title = "Ragunthan P R — Cloud & DevOps Engineer";
const description =
  "Portfolio of Ragunthan P R, a Cloud & DevOps Engineer building resilient AWS infrastructure, Terraform IaC, Kubernetes platforms, and distributed systems.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const hydrated = useHydrated();

  return (
    <>
      <AnimatedBackground />
      {hydrated && (
        <Suspense fallback={null}>
          <ParticlesBackground />
          <CustomCursor />
        </Suspense>
      )}
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <CTA />
        <Resume />
        <Projects />
        <Skills />
        <Articles />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
