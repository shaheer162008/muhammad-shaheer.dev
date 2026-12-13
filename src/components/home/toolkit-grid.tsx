import { toolkitItems } from "@/data/home";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SurfaceCard } from "@/components/ui/surface-card";
import {
  AiChipIcon,
  BackendIcon,
  DatabaseIcon,
  DeliveryIcon,
  FrontendIcon,
  Web3Icon,
} from "@/components/ui/icons";

const toolkitIcons = {
  FRONTEND: FrontendIcon,
  BACKEND: BackendIcon,
  DATA: DatabaseIcon,
  AI: AiChipIcon,
  WEB3: Web3Icon,
  DELIVERY: DeliveryIcon,
} as const;

export function ToolkitGrid() {
  return (
    <section
      id="stack"
      className="mx-auto mt-24 w-full max-w-[1200px] px-5 sm:mt-[120px] sm:px-8"
    >
      <SectionHeader label="TOOLKIT" title="The stack I ship with." />

      <StaggerGroup
        className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-5"
        stagger={0.05}
      >
        {toolkitItems.map((group) => {
          const GroupIcon =
            toolkitIcons[group.category as keyof typeof toolkitIcons] ??
            AiChipIcon;

          return (
            <StaggerItem key={group.category}>
              <SurfaceCard padding="sm" className="flex h-full flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono-label">{group.category}</p>
                  <GroupIcon className="h-5 w-5 text-[var(--accent)]" />
                </div>
                <p className="text-[15px] leading-[1.6] text-[var(--text-label)]">
                  {group.items}
                </p>
              </SurfaceCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
