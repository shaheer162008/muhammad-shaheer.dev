import { identity, experience, certifications, skills } from "./profile";

export interface RotatingSentence {
  lines: [string, string, string];
}

export const rotatingSentences: RotatingSentence[] = [
  { lines: ["Building", "AI-powered", "products."] },
  { lines: ["Automating", "manual work", "with AI."] },
  { lines: ["Writing smart", "contracts on", "EVM chains."] },
];

export const heroData = {
  badge: "Open to remote roles and freelance",
  location: identity.location,
  headlineLines: ["Building", "AI-powered", "products."],
  lead: "I build web apps and AI automation for businesses and government, from computer-vision systems to smart contracts on EVM chains.",
  primaryCta: { label: "Start a project", href: "/contact" },
  secondaryCta: { label: "See my work", href: "/projects" },
} as const;

export interface HeroStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export const heroStats: HeroStat[] = [
  {
    id: "years",
    value: "3+",
    label: "Years of experience",
    detail: "AI & full-stack development",
  },
  {
    id: "government",
    value: "2",
    label: "Government systems",
    detail: "Police & education",
  },
  {
    id: "leadership",
    value: "Team lead",
    label: "AI systems",
    detail: "Also Partner at Syntrix Solutions",
  },
  {
    id: "certifications",
    value: "Google + PIAIC",
    label: "AI credentials",
    detail: "Google AI & PIAIC Agentic AI",
  },
];

export const nowTerminalData = {
  sectionLabel: "RIGHT NOW",
  sectionTitle: "What I’m building this season.",
  windowTitle: "SHAHEER@KARACHI ~ NOW.LOG",
  command: "now --status",
  bullets: [
    "Leading the team on AI-powered real-time traffic surveillance for Community Police Karachi, Govt. of Pakistan",
    "Building startup products with my mentor Najam Saeed",
    "Going deep on AI agents, local models and fine-tuning",
    "Learning blockchain and Web3 in the Saylani IT bootcamp",
    "Earned the Google AI Professional Certificate, Nov 2026",
  ],
  statusPrefix: "status:",
  statusValue: "open to remote roles & freelance",
} as const;

export const tickerItems: string[] = [
  "Next.js",
  "TypeScript",
  "AI Agents",
  "Local Models",
  "Fine-tuning",
  "Node.js",
  "MongoDB",
  "Web3",
  "Docker",
  "PostgreSQL",
  "React",
  "GraphQL",
];

export interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  summary: string;
}

export const experienceItems: ExperienceEntry[] = experience.map((exp) => ({
  period: exp.period,
  company: exp.company,
  role: exp.role,
  summary: exp.bullets.join(" "),
}));

export interface ToolkitGroup {
  category: string;
  items: string;
}

export const toolkitItems: ToolkitGroup[] = [
  {
    category: "FRONTEND",
    items: skills.fullStack.slice(0, 4).join(", "),
  },
  {
    category: "BACKEND",
    items: skills.fullStack.slice(4, 7).join(", "),
  },
  {
    category: "DATA",
    items: skills.fullStack.slice(7).join(", "),
  },
  {
    category: "AI",
    items: skills.aiMl.slice(0, 4).join(", "),
  },
  {
    category: "WEB3",
    items: skills.blockchain.join(", "),
  },
  {
    category: "DELIVERY",
    items: skills.testingDelivery.join(", "),
  },
];

export interface CredentialItem {
  meta: string;
  title?: string;
  description?: string;
  isDashed?: boolean;
}

export const credentialsData = {
  featured: {
    meta: "NOV 2026 · GOOGLE · COURSERA",
    title: certifications.googleAI.title,
    description:
      "8 courses covering AI for research, writing, data analysis, app building and deployment.",
    verifyLabel: "Verify this certificate",
    verifyHref: certifications.googleAI.verifyUrl,
  },
  items: [
    {
      meta: "JUN 2023 – JUN 2025 · PIAIC",
      title: certifications.piaic.title,
    },
    {
      meta: "APR 2026 · GOOGLE CLOUD",
      title: certifications.googleCloud[1].title,
    },
    {
      meta: "APR 2026 · GOOGLE CLOUD",
      title: certifications.googleCloud[2].title,
    },
    {
      meta: "JUN 2026 · LRN UK",
      title: certifications.lrn[1],
    },
    {
      meta: "OCT 2025 · LRN UK",
      title: certifications.lrn[0],
    },
    {
      meta: "IN PROGRESS",
      description:
        "Saylani IT blockchain and Web3 bootcamp. International certifications next.",
      isDashed: true,
    },
  ] satisfies CredentialItem[],
};

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const faqItems: FaqItem[] = [
  {
    question: "Can you work remotely with my team?",
    answer:
      "Yes. I'm based in Karachi and comfortable with Agile/Scrum, peer review and shared Git conventions.",
    defaultOpen: true,
  },
  {
    question: "Have you led a team before?",
    answer:
      "Yes. I currently lead the engineering team building AI-powered real-time traffic surveillance for Community Police Karachi, Government of Pakistan, and previously set TypeScript and Git standards at Syntrix Solutions.",
  },
  {
    question: "Can you handle AI work, not just web apps?",
    answer:
      "Yes. Alongside Next.js and Node.js systems, I build AI agents, work with local models and fine-tuning, and ship AI-integrated automation pipelines and chatbots tied to measurable business outcomes.",
  },
  {
    question: "How do we start?",
    answer:
      "Send a short overview of what you are building through the contact form, or message on LinkedIn/GitHub. I reply with a clear next step.",
  },
];

export const ctaBannerData = {
  label: "AVAILABLE NOW",
  headline: "Let’s build something worth shipping.",
  body: "Looking for a remote full stack engineer or a freelancer for your product? Send a rough idea. I reply with a clear next step.",
} as const;
