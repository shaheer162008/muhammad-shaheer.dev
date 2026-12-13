import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { BlogGrid } from "@/components/blog/blog-grid";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes on Next.js, AI agents, local models, fine-tuning, and Web3 by Muhammad Shaheer.",
};

export default function BlogPage() {
  return (
    <PageTransition className="mx-auto w-full max-w-[1100px] px-5 sm:px-8">
      <PageHeader
        label="BLOG"
        headlineLead="Notes from the"
        headlineAccent="build."
        lead="What I learn shipping Next.js, AI agents and Web3 projects, written down so you can skip my mistakes."
      />
      <BlogGrid />
    </PageTransition>
  );
}
