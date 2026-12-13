import { Reveal } from "@/components/motion/reveal";
import { PillLink } from "@/components/ui/button";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/ui/icons";

interface CaseStudyCtaProps {
  ctaLabel: string;
  externalUrl?: string;
  externalLabel?: string;
}

export function CaseStudyCta({
  ctaLabel,
  externalUrl,
  externalLabel,
}: CaseStudyCtaProps) {
  return (
    <Reveal className="flex flex-wrap items-center gap-4 pt-4 pb-8">
      <PillLink href="/contact" variant="primary">
        <span>{ctaLabel}</span>
        <ArrowUpRightIcon className="h-4 w-4" />
      </PillLink>
      {externalUrl && externalLabel ? (
        <PillLink href={externalUrl} variant="secondary" external>
          <GitHubIcon className="h-4 w-4" />
          <span>{externalLabel}</span>
          <ArrowUpRightIcon className="h-4 w-4" />
        </PillLink>
      ) : null}
    </Reveal>
  );
}
