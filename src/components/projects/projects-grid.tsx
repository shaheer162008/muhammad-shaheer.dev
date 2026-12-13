import { allProjects } from "@/data/projects";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { ProjectCard } from "./project-card";

export function ProjectsGrid() {
  return (
    <section aria-label="All projects" className="pb-8">
      <StaggerGroup
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5"
        stagger={0.06}
      >
        {allProjects.map((project) => (
          <StaggerItem key={project.number}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
