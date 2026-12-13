import { pageServices } from "@/data/services";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { ServiceCard } from "./service-card";

export function ServicesGrid() {
  return (
    <section aria-label="Services offered">
      <StaggerGroup
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5"
        stagger={0.06}
      >
        {pageServices.map((service) => (
          <StaggerItem key={service.number}>
            <ServiceCard service={service} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
