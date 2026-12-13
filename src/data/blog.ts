export interface BlogPost {
  category: string;
  status: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    category: "AI",
    status: "PLANNED",
    title: "Fine-tuning a small model: what I learned",
    excerpt: "[ADD: your real experience with local models and fine-tuning]",
    date: "[DATE]",
    readTime: "[X] min read",
  },
  {
    category: "PERFORMANCE",
    status: "PLANNED",
    title: "How I took client sites from Lighthouse 58 to 91",
    excerpt:
      "Real steps from 6 client sites: images, fonts, rendering, SEO.",
    date: "[DATE]",
    readTime: "[X] min read",
  },
  {
    category: "ENGINEERING",
    status: "PLANNED",
    title: "Role-based access with JWT in Next.js",
    excerpt:
      "From the Sindh Education legal dashboard, without private details.",
    date: "[DATE]",
    readTime: "[X] min read",
  },
  {
    category: "WEB3",
    status: "PLANNED",
    title: "Blockchain basics for web developers",
    excerpt:
      "What I am learning at Saylani IT, explained for JS developers.",
    date: "[DATE]",
    readTime: "[X] min read",
  },
  {
    category: "AI",
    status: "PLANNED",
    title: "Building AI agents that do real work",
    excerpt: "Agentic AI lessons from PIAIC and live projects.",
    date: "[DATE]",
    readTime: "[X] min read",
  },
  {
    category: "CAREER",
    status: "PLANNED",
    title: "From Karachi to remote work: my path",
    excerpt: "Honest notes on freelancing, internships and leading a team.",
    date: "[DATE]",
    readTime: "[X] min read",
  },
];
