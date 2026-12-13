import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectsGrid } from "@/components/projects/projects-grid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Government systems, AI products and client builds shipped by Muhammad Shaheer.",
};

export default function ProjectsPage() {
  return (
    <PageTransition className="mx-auto w-full max-w-[1100px] px-5 sm:px-8">
      <PageHeader
        label="PROJECTS"
        headlineLead="Work that"
        headlineAccent="shipped."
        lead="Government systems, AI products and client builds."
      />
      <ProjectsGrid />
    </PageTransition>
  );
}
