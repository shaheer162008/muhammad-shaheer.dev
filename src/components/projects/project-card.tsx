import Link from "next/link";
import type { ProjectCardItem } from "@/data/projects";
import { SurfaceCard } from "@/components/ui/surface-card";
import { Tag } from "@/components/ui/tag";
import { IconBadge } from "@/components/ui/icon-badge";
import {
  AddProjectIcon,
  ArrowUpRightIcon,
  CodeIcon,
  LabIcon,
  LegalIcon,
  PipelineIcon,
  SurveillanceIcon,
} from "@/components/ui/icons";

const projectCardIcons = {
  "01": SurveillanceIcon,
  "02": LegalIcon,
  "03": LabIcon,
  "04": PipelineIcon,
  "05": CodeIcon,
  "06": AddProjectIcon,
} as const;

export function ProjectCard({ project }: { project: ProjectCardItem }) {
  const ProjectIcon =
    projectCardIcons[project.number as keyof typeof projectCardIcons] ??
    PipelineIcon;

  const cardBody = (
    <SurfaceCard
      variant={project.isPlaceholder ? "dashed" : "default"}
      interactive={!project.isPlaceholder}
      padding="md"
      className="flex h-full flex-col justify-between gap-5"
    >
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <IconBadge>
              <ProjectIcon className="h-5 w-5" />
            </IconBadge>
            <p className="font-mono-label">
              {project.number} · {project.category}
            </p>
          </div>
          {project.slug ? (
            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
          ) : null}
        </div>

        <h2 className="font-display text-[22px] sm:text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--text)]">
          {project.title}
        </h2>

        <p className="text-[15px] leading-[1.65] text-[var(--text-body)]">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </SurfaceCard>
  );

  if (!project.slug) {
    return cardBody;
  }

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block h-full rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
    >
      {cardBody}
    </Link>
  );
}
