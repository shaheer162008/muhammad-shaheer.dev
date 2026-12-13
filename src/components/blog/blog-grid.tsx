import { blogPosts } from "@/data/blog";
import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { BlogCard } from "./blog-card";

export function BlogGrid() {
  return (
    <section aria-label="Planned articles" className="pb-8">
      <StaggerGroup
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5"
        stagger={0.06}
      >
        {blogPosts.map((post) => (
          <StaggerItem key={post.title}>
            <BlogCard post={post} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
