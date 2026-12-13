import { PageTransition } from "@/components/motion/page-transition";
import { PillLink } from "@/components/ui/button";
import { ArrowLeftIcon } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <PageTransition className="mx-auto flex w-full max-w-[1100px] flex-col items-start justify-center px-5 py-24 sm:px-8 sm:py-32">
      <p className="font-mono-label mb-5">404 · NOT FOUND</p>
      <h1 className="font-display text-[clamp(44px,8vw,92px)] font-bold leading-[0.95] tracking-[-0.045em] text-[var(--text)]">
        Page not <span className="text-[var(--accent)]">found.</span>
      </h1>
      <p className="mt-6 max-w-[540px] text-[18px] leading-[1.6] text-[var(--text-body)]">
        The route you requested does not exist or moved during the portfolio
        redesign.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <PillLink href="/" variant="primary">
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Back to portfolio</span>
        </PillLink>
        <PillLink href="/projects" variant="secondary">
          See all projects
        </PillLink>
      </div>
    </PageTransition>
  );
}
