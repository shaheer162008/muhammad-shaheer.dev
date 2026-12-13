import { identity, education } from "./profile";

export const aboutHeroData = {
  label: "ABOUT",
  headlineLines: ["Engineer", "first.", "Builder", "always."],
  accentWord: "Builder",
  bio: identity.shortValueLine,
  photoPlaceholder: "Your photo",
} as const;

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    description: "Align on the user and outcome first.",
  },
  {
    number: "02",
    title: "Shape",
    description: "Focused scope and architecture the team can own.",
  },
  {
    number: "03",
    title: "Build",
    description: "Clear increments, TypeScript, tests, quick feedback.",
  },
  {
    number: "04",
    title: "Improve",
    description: "Measure, remove friction, keep it reliable.",
  },
];

export const educationData = {
  label: "EDUCATION",
  degree: education[0].degree,
  institution: `${education[0].institution}, Karachi · ${education[0].period}`,
} as const;
