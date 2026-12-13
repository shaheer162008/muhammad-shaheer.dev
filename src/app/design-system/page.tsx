import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { ColorPalette } from "@/components/design-system/color-palette";
import { TypographySpec } from "@/components/design-system/typography-spec";
import { LayoutSpec } from "@/components/design-system/layout-spec";
import { LiveComponents } from "@/components/design-system/live-components";
import { MotionSpec } from "@/components/design-system/motion-spec";
import { AgentRules } from "@/components/design-system/agent-rules";
import { TokensCodeBlock } from "@/components/design-system/tokens-code-block";

export const metadata: Metadata = {
  title: "Design System",
  description:
    "Single source of truth for shaheer.dev: neon-on-near-black color tokens, Space Grotesk / Inter / JetBrains Mono typography, layout, components, and motion.",
};

export default function DesignSystemPage() {
  return (
    <PageTransition className="mx-auto w-full max-w-[1100px] px-5 sm:px-8">
      <PageHeader
        label="DESIGN SYSTEM"
        headlineLead="Neon on"
        headlineAccent="near black."
        lead="Single source of truth for the portfolio: colors, type, spacing, components and motion. Hand this page to any AI agent before it builds or edits a page."
      />
      <ColorPalette />
      <TypographySpec />
      <LayoutSpec />
      <LiveComponents />
      <MotionSpec />
      <AgentRules />
      <TokensCodeBlock />
    </PageTransition>
  );
}
