import Link from "next/link";
import { selectedWorkProjects } from "@/data/projects";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { SurfaceCard } from "@/components/ui/surface-card";
import { Tag } from "@/components/ui/tag";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export function SelectedWork() {
  return (
    <section
      id="work"
      className="mx-auto mt-24 w-full max-w-[1200px] px-5 sm:mt-[120px] sm:px-8"
    >
      <SectionHeader
        label="SELECTED WORK"
        title="Proof over promises."
        action={{ label: "View all projects", href: "/projects" }}
      />

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-5">
        {selectedWorkProjects.map((project) => {
          const href = project.slug ? `/projects/${project.slug}` : "/projects";

          return (
            <StaggerItem key={project.slug ?? project.number}>
              <Link
                href={href}
                className="group block h-full rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <SurfaceCard
                  padding="md"
                  className="grid h-full gap-7 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-center md:gap-9"
                >
                  <div
                    role="img"
                    aria-label={`${project.title} media slot`}
                    className="flex aspect-video items-center justify-center rounded-[14px] border border-dashed border-[var(--border-strong)] bg-[var(--surface-deep)]"
                  >
                    <span className="text-[13px] text-[var(--text-muted)]">
                      Media slot
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-col gap-5">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-mono-label">{project.category}</p>
                        <ArrowUpRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                      </div>

                      <h3 className="font-display text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--text)] sm:text-[30px]">
                        {project.title}
                      </h3>

                      <p className="text-[15px] leading-[1.65] text-[var(--text-body)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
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
