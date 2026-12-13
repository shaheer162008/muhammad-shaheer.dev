import Link from "next/link";
import { selectedWorkProjects } from "@/data/projects";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SurfaceCard } from "@/components/ui/surface-card";
import { Tag } from "@/components/ui/tag";
import { IconBadge } from "@/components/ui/icon-badge";
import {
  ArrowUpRightIcon,
  LabIcon,
  LegalIcon,
  PipelineIcon,
  SurveillanceIcon,
} from "@/components/ui/icons";

const projectIcons = {
  "01": SurveillanceIcon,
  "02": LegalIcon,
  "03": LabIcon,
  "04": PipelineIcon,
} as const;

export function SelectedWork() {
  return (
    <section
      id="work"
      className="mx-auto mt-24 w-full max-w-[1200px] px-5 sm:mt-[120px] sm:px-8"
    >
      <SectionHeader
        label="SELECTED WORK"
        title="Proof over promises."
        action={{ label: "All projects", href: "/projects" }}
      />

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {selectedWorkProjects.map((project) => {
          const href = project.slug ? `/projects/${project.slug}` : "/projects";
          const ProjectIcon =
            projectIcons[project.number as keyof typeof projectIcons] ??
            PipelineIcon;

          return (
            <StaggerItem
              key={project.number}
              className={project.spanFull ? "md:col-span-2" : ""}
            >
              <Link
                href={href}
                className="group block h-full rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <SurfaceCard
                  variant={project.featured ? "featured" : "default"}
                  padding={project.featured ? "lg" : "md"}
                  className="flex h-full flex-col justify-between gap-5"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <IconBadge>
                          <ProjectIcon className="h-5 w-5" />
                        </IconBadge>
                        <p className="font-mono-label">
                          {project.number} · {project.category}
                        </p>
                      </div>
                      <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                    </div>

                    <h3
                      className={`font-display font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--text)] ${
                        project.spanFull
                          ? "text-[26px] sm:text-[32px]"
                          : "text-[24px] sm:text-[26px]"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p className="max-w-[720px] text-[15px] sm:text-[16px] leading-[1.65] text-[var(--text-body)]">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </SurfaceCard>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
