import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { ServicesGrid } from "@/components/services/services-grid";
import { ServicesCta } from "@/components/services/services-cta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-stack products, AI agents and models, performance and SEO, Web3, and engineering leadership from prototype to production.",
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
