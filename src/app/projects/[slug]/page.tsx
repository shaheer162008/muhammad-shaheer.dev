import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudyBySlug } from "@/data/projects";
import { PageTransition } from "@/components/motion/page-transition";
import { CaseStudyBackLink } from "@/components/projects/case-study-back-link";
import { CaseStudyHero } from "@/components/projects/case-study-hero";
import { CaseStudyMeta } from "@/components/projects/case-study-meta";
import { CaseStudyNarrative } from "@/components/projects/case-study-narrative";
import { CaseStudyCta } from "@/components/projects/case-study-cta";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Case Study" };
  }
  return {
    title: `${study.titleLead}${study.titleAccent}`,
    description: study.subtitle,
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <PageTransition className="mx-auto w-full max-w-[1100px] px-5 sm:px-8">
      <CaseStudyBackLink />
      <CaseStudyHero
        badge={study.badge}
        titleLead={study.titleLead}
        titleAccent={study.titleAccent}
        subtitle={study.subtitle}
      />
      <CaseStudyMeta
        role={study.meta.role}
        client={study.meta.client}
        domain={study.meta.domain}
      />
      <CaseStudyNarrative sections={study.sections} />
      <CaseStudyCta
        ctaLabel={study.ctaLabel}
        externalUrl={study.externalUrl}
        externalLabel={study.externalLabel}
      />
    </PageTransition>
  );
}
