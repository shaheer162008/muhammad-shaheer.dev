// Data sourced from profile.ts

export interface ProjectCardItem {
  number: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  slug?: string;
  featured?: boolean;
  spanFull?: boolean;
  isPlaceholder?: boolean;
}

export interface CaseStudy {
  slug: string;
  badge: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  meta: {
    role: string;
    client: string;
    domain: string;
  };
  sections: {
    number: string;
    label: string;
    heading: string;
    body: string;
  }[];
  ctaLabel: string;
  externalUrl?: string;
  externalLabel?: string;
}

export const selectedWorkProjects: ProjectCardItem[] = [
  {
    number: "01",
    category: "GOVERNMENT · AI · TEAM LEAD",
    title: "AI Road Surveillance & Vehicle Analytics (Community Police Karachi)",
    description:
      "AI-powered real-time road surveillance for Community Police Karachi, Government of Pakistan. Designed to process feeds from up to 2,500 road cameras. I lead the 7-person engineering team and built the full ML pipeline end to end.",
    tags: ["Real-time AI", "Computer Vision", "Team Lead", "2,500 cameras"],
    slug: "safe-city-ai",
    featured: true,
    spanFull: true,
  },
  {
    number: "02",
    category: "GOVERNMENT OPERATIONS",
    title: "Legal Case Management for Sindh Education Department",
    description:
      "Full-stack internal tool used by department staff to manage legal cases and documents, with JWT role-based access control.",
    tags: ["Next.js", "Node.js", "MongoDB", "JWT RBAC"],
    slug: "sindh-education-legal",
    spanFull: true,
  },
  {
    number: "03",
    category: "PRIVATE CLIENT",
    title: "Laboratory Management System",
    description:
      "Online receipts and report generation with SQL-based data management.",
    tags: ["Next.js", "SQL"],
    slug: "laboratory-management-system",
  },
  {
    number: "04",
    category: "AUTOMATION",
    title: "AI Pipelines for Lead Generation",
    description:
      "Automation and web solutions that helped clients raise lead inquiry rates, deployed via CI/CD on Vercel.",
    tags: ["AI", "TypeScript", "Vercel"],
    slug: "ai-pipelines",
  },
];

export const allProjects: ProjectCardItem[] = [
  {
    number: "01",
    category: "GOVERNMENT · AI",
    title: "AI Road Surveillance & Vehicle Analytics (Community Police Karachi)",
    description:
      "Real-time AI monitoring for Community Police Karachi, Government of Pakistan. Team lead of 7-person team. Designed for 2,500 cameras.",
    tags: ["Real-time AI", "Team Lead", "Computer Vision"],
    slug: "safe-city-ai",
  },
  {
    number: "02",
    category: "GOVERNMENT",
    title: "Legal Dashboard, Sindh Education Department",
    description:
      "Case and document management for department staff with JWT role-based access.",
    tags: ["Next.js", "Node.js", "MongoDB"],
    slug: "sindh-education-legal",
  },
  {
    number: "03",
    category: "PRIVATE CLIENT",
    title: "Laboratory Management System",
    description:
      "Online receipts and report generation with SQL-based data management.",
    tags: ["Next.js", "SQL"],
    slug: "laboratory-management-system",
  },
  {
    number: "04",
    category: "AUTOMATION",
    title: "AI Pipelines for Lead Generation",
    description:
      "Automation and web solutions that raised client lead inquiry rates, deployed on Vercel.",
    tags: ["AI", "TypeScript", "Vercel"],
    slug: "ai-pipelines",
  },
  {
    number: "05",
    category: "OPEN SOURCE",
    title: "This Portfolio",
    description:
      "Next.js App Router portfolio with a custom design system, public on GitHub.",
    tags: ["Next.js", "Design System"],
    slug: "this-portfolio",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "safe-city-ai",
    badge: "CASE STUDY · GOVERNMENT · AI",
    titleLead: "AI Road Surveillance: ",
    titleAccent: "real-time vehicle analytics.",
    subtitle:
      "AI-powered road surveillance for Community Police Karachi, Government of Pakistan. I lead the 7-person team and built the full ML pipeline end to end. Designed to process feeds from up to 2,500 road cameras.",
    meta: {
      role: "Team Lead",
      client: "Community Police Karachi, Government of Pakistan",
      domain: "Real-time AI, Computer Vision, Traffic Systems",
    },
    sections: [
      {
        number: "01",
        label: "PROBLEM",
        heading: "What needed solving",
        body: "Community Police Karachi needed real-time visibility across thousands of road cameras to detect vehicle type, number plates, colour, damage, make/model, and decoration — without manual monitoring.",
      },
      {
        number: "02",
        label: "APPROACH",
        heading: "How the system works",
        body: "Built a complete ML pipeline: camera feed ingestion → real-time object detection → attribute classification (type, plate, colour, damage, model, decoration) → live dashboard. 7-person team; I architected and built the pipeline end to end, with team support on fine-tuning. System designed for 2,500 concurrent camera feeds.",
      },
      {
        number: "03",
        label: "OUTCOME",
        heading: "What changed",
        body: "System built and in final testing. Hardware deployment and live footage integration remain for production fine-tuning. Designed to handle 2,500 cameras — not yet running at that scale in production.",
      },
    ],
    ctaLabel: "Discuss a similar system",
  },
  {
    slug: "sindh-education-legal",
    badge: "CASE STUDY · GOVERNMENT OPERATIONS",
    titleLead: "Legal Dashboard: ",
    titleAccent: "Sindh Education Department.",
    subtitle:
      "Full-stack internal tool used by department staff to manage legal cases and documents, with JWT role-based access control.",
    meta: {
      role: "Full Stack Developer",
      client: "Sindh Education Department (via Syntrix Solutions)",
      domain: "Case & Document Management, RBAC",
    },
    sections: [
      {
        number: "01",
        label: "PROBLEM",
        heading: "What needed solving",
        body: "Department legal teams needed a centralized, permission-scoped workflow to track active legal cases and official documents without manual spreadsheets.",
      },
      {
        number: "02",
        label: "APPROACH",
        heading: "How the system works",
        body: "Built with Next.js, Node.js, and MongoDB using JWT role-based access control so staff only view and edit records cleared for their role, backed by shared TypeScript standards and Git conventions.",
      },
      {
        number: "03",
        label: "OUTCOME",
        heading: "What changed",
        body: "Shipped into daily internal department use while cutting engineering onboarding time through standardized TypeScript and Git workflows.",
      },
    ],
    ctaLabel: "Discuss a similar system",
  },
  {
    slug: "laboratory-management-system",
    badge: "CASE STUDY · PRIVATE CLIENT",
    titleLead: "Laboratory ",
    titleAccent: "Management System.",
    subtitle:
      "Online receipts and report generation with SQL-based data management for diagnostic laboratory operations.",
    meta: {
      role: "Full Stack Developer",
      client: "Private Referral Client",
      domain: "Healthcare Ops, SQL Reporting",
    },
    sections: [
      {
        number: "01",
        label: "PROBLEM",
        heading: "What needed solving",
        body: "Lab staff needed fast, reliable online receipt issuance and structured patient report generation backed by relational data integrity.",
      },
      {
        number: "02",
        label: "APPROACH",
        heading: "How the system works",
        body: "Architected a Next.js full-stack application with SQL-based data management for test records, receipt workflows, and printable report outputs.",
      },
      {
        number: "03",
        label: "OUTCOME",
        heading: "What changed",
        body: "Replaced manual receipt and report preparation with an auditable digital pipeline.",
      },
    ],
    ctaLabel: "Discuss a similar system",
  },
  {
    slug: "ai-pipelines",
    badge: "CASE STUDY · AUTOMATION",
    titleLead: "AI Pipelines that ",
    titleAccent: "create momentum.",
    subtitle:
      "Automation and web solutions that helped clients raise lead inquiry rates, deployed via CI/CD on Vercel.",
    meta: {
      role: "Full Stack Developer",
      client: "Multiple Client Sites",
      domain: "AI Automation, Web Performance",
    },
    sections: [
      {
        number: "01",
        label: "PROBLEM",
        heading: "What needed solving",
        body: "Client web properties suffered from slow load performance and manual lead qualification bottlenecks.",
      },
      {
        number: "02",
        label: "APPROACH",
        heading: "How the system works",
        body: "Engineered AI-integrated automation pipelines in TypeScript and Next.js alongside performance tuning, image/font optimization, and automated CI/CD deployments on Vercel.",
      },
      {
        number: "03",
        label: "OUTCOME",
        heading: "What changed",
        body: "Raised average Lighthouse performance across client sites and lifted client lead inquiry rates.",
      },
    ],
    ctaLabel: "Discuss a similar system",
  },
  {
    slug: "this-portfolio",
    badge: "CASE STUDY · OPEN SOURCE",
    titleLead: "shaheer.dev: ",
    titleAccent: "neon on near black.",
    subtitle:
      "Next.js App Router portfolio built from a strict single-accent design system, modular component architecture, and public source on GitHub.",
    meta: {
      role: "Designer & Engineer",
      client: "Open Source (shaheer162008/muhammad-shaheer.dev)",
      domain: "Design System, Next.js App Router",
    },
    sections: [
      {
        number: "01",
        label: "PROBLEM",
        heading: "What needed solving",
        body: "Replace a generic starter site with a high-contrast, fast-loading engineering portfolio grounded in real delivery proof and a strict visual token system.",
      },
      {
        number: "02",
        label: "APPROACH",
        heading: "How the system works",
        body: "Every page is decomposed into single-responsibility components under a single #B6FF3B neon accent on #08090A near-black surfaces, paired with fluid CSS grids and purposeful Motion animations.",
      },
      {
        number: "03",
        label: "OUTCOME",
        heading: "What changed",
        body: "A cohesive multi-page portfolio with an interactive Design System reference, case studies, and zero-bloat Server Component routing.",
      },
    ],
    ctaLabel: "Start a project",
    externalUrl: "https://github.com/shaheer162008/muhammad-shaheer.dev",
    externalLabel: "View on GitHub",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
