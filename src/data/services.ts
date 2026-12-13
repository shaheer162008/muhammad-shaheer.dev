export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  stack?: string;
}

export const homeServices: ServiceItem[] = [
  {
    number: "01",
    title: "Full-stack products",
    description:
      "TypeScript and Next.js apps with dependable Node.js backends and role-aware workflows.",
  },
  {
    number: "02",
    title: "AI agents and models",
    description:
      "AI agents, local models, fine-tuning and chatbot integrations tied to real business outcomes, for SMBs and enterprises.",
  },
  {
    number: "03",
    title: "Performance and SEO",
    description:
      "Speed tuning, technical SEO, testing and CI/CD that keep products fast after launch.",
  },
  {
    number: "04",
    title: "Blockchain and Web3",
    description:
      "Web3 products and integrations, backed by my training at Saylani IT.",
  },
];

export const pageServices: ServiceItem[] = [
  {
    number: "01",
    title: "Full-stack products",
    description:
      "TypeScript and Next.js apps with dependable Node.js backends and role-aware workflows.",
    stack: "Next.js · Node.js · MongoDB · PostgreSQL",
  },
  {
    number: "02",
    title: "AI agents and models",
    description:
      "AI agents, local models, fine-tuning and chatbot integrations tied to real business outcomes.",
    stack: "Agentic AI · Google AI Studio · Fine-tuning",
  },
  {
    number: "03",
    title: "Performance and SEO",
    description:
      "Speed tuning, technical SEO, testing and CI/CD. Client sites went from Lighthouse 58 to 91.",
    stack: "Lighthouse · Jest · GitHub Actions",
  },
  {
    number: "04",
    title: "Blockchain and Web3",
    description:
      "Web3 products and integrations, backed by Saylani IT training.",
    stack: "Blockchain · Web3",
  },
  {
    number: "05",
    title: "Team leadership",
    description:
      "Leading engineers on delivery, standards and architecture for large systems.",
    stack: "Safe City AI · Git conventions · Code review",
  },
  {
    number: "06",
    title: "Engagement",
    description:
      "[ADD: contract, full-time or project-based, rates, timezone overlap]",
    stack: "[ADD: how a project starts]",
  },
];
