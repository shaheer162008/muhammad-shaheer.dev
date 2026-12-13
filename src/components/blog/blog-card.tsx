import type { BlogPost } from "@/data/blog";
import { SurfaceCard } from "@/components/ui/surface-card";
import {
  AiChipIcon,
  CareerIcon,
  ClockIcon,
  CodeIcon,
  PerformanceIcon,
  Web3Icon,
} from "@/components/ui/icons";

const blogCategoryIcons = {
  AI: AiChipIcon,
  PERFORMANCE: PerformanceIcon,
  ENGINEERING: CodeIcon,
  WEB3: Web3Icon,
  CAREER: CareerIcon,
} as const;

export function BlogCard({ post }: { post: BlogPost }) {
  const CategoryIcon =
    blogCategoryIcons[post.category as keyof typeof blogCategoryIcons] ??
    CodeIcon;

  return (
    <SurfaceCard padding="md" className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono-label">
            {post.category} · {post.status}
          </p>
          <CategoryIcon className="h-5 w-5 shrink-0 text-[var(--accent)]" />
        </div>

        <h2 className="font-display text-[21px] sm:text-[23px] font-semibold leading-[1.22] tracking-[-0.02em] text-[var(--text)]">
          {post.title}
        </h2>

        <p className="text-[15px] leading-[1.65] text-[var(--text-body)]">
          {post.excerpt}
        </p>
      </div>

      <p className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--text-muted)]">
        <ClockIcon className="h-3.5 w-3.5 text-[var(--accent)]" />
        <span>
          {post.date} · {post.readTime}
        </span>
      </p>
    </SurfaceCard>
  );
}
