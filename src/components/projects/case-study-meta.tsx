import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SurfaceCard } from "@/components/ui/surface-card";
import { AiChipIcon, ClientIcon, RoleIcon } from "@/components/ui/icons";

interface CaseStudyMetaProps {
  role: string;
  client: string;
  domain: string;
}

export function CaseStudyMeta({ role, client, domain }: CaseStudyMetaProps) {
  const entries = [
    { label: "ROLE", value: role, Icon: RoleIcon },
    { label: "CLIENT", value: client, Icon: ClientIcon },
    { label: "DOMAIN", value: domain, Icon: AiChipIcon },
  ];

  return (
    <section aria-label="Project metadata" className="pb-16">
      <StaggerGroup
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-5"
        stagger={0.06}
      >
        {entries.map((entry) => (
          <StaggerItem key={entry.label}>
            <SurfaceCard
              interactive={false}
              padding="sm"
              className="flex h-full flex-col gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-label">{entry.label}</p>
                <entry.Icon className="h-5 w-5 text-[var(--accent)]" />
              </div>
              <p className="text-[16px] sm:text-[17px] font-medium leading-[1.45] text-[var(--text)]">
                {entry.value}
              </p>
            </SurfaceCard>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
