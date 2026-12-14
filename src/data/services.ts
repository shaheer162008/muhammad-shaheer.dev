export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  stack?: string;
  platforms?: string[];
}

export const homeServices: ServiceItem[] = [
  {
    number: "01",
    title: "AI web apps",
    description:
      "Web apps built with Next.js, TypeScript and Node.js, with AI features where they help. Examples include internal tools, dashboards, portals and case management systems.",
  },
  {
    number: "02",
    title: "AI agents & chatbots",
    description:
      "LLM-based chatbots and agentic workflows for repetitive work like answering questions and sorting requests.",
    stack: "LangChain · LangGraph · CrewAI",
  },
  {
    number: "03",
    title: "Computer vision",
    description:
      "Systems that turn camera video into data on a live dashboard, such as reading number plates and vehicle details.",
  },
  {
    number: "04",
    title: "Web3 / smart contracts (EVM)",
    description:
      "Smart contract development, testing and deployment on EVM chains.",
  },
  {
    number: "05",
    title: "Government & business systems",
    description:
      "Secure web systems for departments and companies. I built one for the Sindh Education Department.",
  },
  {
    number: "06",
    title: "Mobile app development (iOS & Android)",
    description:
      "Mobile apps with React Native, for both iOS and Android.",
    platforms: ["Android", "iOS"],
  },
];

export const pageServices: ServiceItem[] = [
  {
    number: "01",
    title: "AI web apps",
    description:
      "Web apps built with Next.js, TypeScript and Node.js, with AI features where they help. Examples include internal tools, dashboards, portals and case management systems.",
    stack: "Next.js · TypeScript · Node.js",
  },
  {
    number: "02",
    title: "AI agents & chatbots",
    description:
      "LLM-based chatbots and agentic workflows for repetitive work like answering questions and sorting requests.",
    stack: "LangChain · LangGraph · CrewAI",
  },
  {
    number: "03",
    title: "Computer vision",
    description:
      "Systems that turn camera video into data on a live dashboard, such as reading number plates and vehicle details.",
  },
  {
    number: "04",
    title: "Web3 / smart contracts (EVM)",
    description:
      "Smart contract development, testing and deployment on EVM chains.",
    stack: "EVM chains · Smart contract testing",
  },
  {
    number: "05",
    title: "Government & business systems",
    description:
      "Secure web systems for departments and companies. I built one for the Sindh Education Department.",
    stack: "Department and business portals",
  },
  {
    number: "06",
    title: "Mobile app development (iOS & Android)",
    description:
      "Mobile apps with React Native, for both iOS and Android.",
    platforms: ["Android", "iOS"],
  },
];
