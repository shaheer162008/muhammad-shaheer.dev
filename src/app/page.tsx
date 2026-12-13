import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { HeroSection } from "@/components/home/hero-section";
import { StatsBar } from "@/components/home/stats-bar";
import { NowTerminal } from "@/components/home/now-terminal";
import { TechTicker } from "@/components/home/tech-ticker";
import { SelectedWork } from "@/components/home/selected-work";
import { ServicesPreview } from "@/components/home/services-preview";
import { ExperienceList } from "@/components/home/experience-list";
import { ToolkitGrid } from "@/components/home/toolkit-grid";
import { CredentialsSection } from "@/components/home/credentials-section";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { CtaBanner } from "@/components/home/cta-banner";

export const metadata: Metadata = {
  title: "Muhammad Shaheer — Full Stack & AI Engineer",
  description:
    "Full Stack and AI engineer, 3+ years in TypeScript, Next.js, AI agents, local models and fine-tuning. Building for startups, SMBs and government-scale systems.",
};

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <StatsBar />
      <NowTerminal />
      <TechTicker />
      <SelectedWork />
      <ServicesPreview />
      <ExperienceList />
      <ToolkitGrid />
      <CredentialsSection />
      <FaqAccordion />
      <CtaBanner />
    </PageTransition>
  );
}
