import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { AboutHero } from "@/components/about/about-hero";
import { ProcessGrid } from "@/components/about/process-grid";
import { EducationCard } from "@/components/about/education-card";

export const metadata: Metadata = {
  title: "About",
  description:
    "Full Stack and AI engineer from Karachi with 3+ years building TypeScript and Next.js products for startups, SMBs and government clients.",
};

export default function AboutPage() {
  return (
    <PageTransition className="mx-auto w-full max-w-[1100px] px-5 sm:px-8">
      <AboutHero />
      <ProcessGrid />
      <EducationCard />
    </PageTransition>
  );
}
