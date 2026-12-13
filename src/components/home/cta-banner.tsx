import { ctaBannerData } from "@/data/home";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/motion/reveal";
import { PillLink } from "@/components/ui/button";
import { LinkedInIcon, MailIcon, WhatsAppIcon } from "@/components/ui/icons";

export function CtaBanner() {
  return (
    <section
      aria-label="Contact call to action"
      className="mx-auto mt-24 w-full max-w-[1200px] px-5 sm:mt-[120px] sm:px-8"
    >
      <Reveal>
        <div
          className="rounded-[32px] bg-[var(--accent)] text-[var(--accent-ink)]"
          style={{ padding: "clamp(32px, 6vw, 80px)" }}
        >
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--accent-ink)]">
            {ctaBannerData.label}
          </p>

          <h2 className="mt-4 max-w-[780px] font-display text-[clamp(32px,5.2vw,60px)] font-bold leading-[1.02] tracking-[-0.035em] text-[var(--accent-ink)]">
            {ctaBannerData.headline}
          </h2>

          <p className="mt-5 max-w-[580px] text-[16px] sm:text-[18px] leading-[1.6] text-[var(--accent-ink)]/85">
            {ctaBannerData.body}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <PillLink href={`mailto:${siteConfig.email}`} variant="dark">
              <MailIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>{siteConfig.email}</span>
            </PillLink>
            <PillLink
              href={siteConfig.whatsappUrl}
              variant="dark-outline"
              external
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </PillLink>
            <PillLink
              href={siteConfig.linkedinUrl}
              variant="dark-outline"
              external
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </PillLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
