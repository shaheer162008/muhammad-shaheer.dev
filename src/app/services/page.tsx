import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { ServicesGrid } from "@/components/services/services-grid";
import { ServicesCta } from "@/components/services/services-cta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI web apps, AI agents and chatbots, computer vision, EVM smart contracts, government and business systems, and React Native mobile apps.",
};

export default function ServicesPage() {
  return (
    <PageTransition className="mx-auto w-full max-w-[1100px] px-5 sm:px-8">
      <PageHeader
        label="SERVICES"
        headlineLead="How I can"
        headlineAccent="help."
        lead="From first prototype to production, for startups, SMBs and enterprise teams."
      />
      <ServicesGrid />
      <ServicesCta />
    </PageTransition>
  );
}
