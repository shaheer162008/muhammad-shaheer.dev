// Muhammad Shaheer — Master Profile Data Layer
// Single source of truth for the portfolio site. All content comes from the master profile document.

export const identity = {
  name: "Muhammad Shaheer",
  location: "Karachi, Sindh, Pakistan",
  linkedin: "https://www.linkedin.com/in/muhammad-shaheer-yousuf",
  github: "https://github.com/shaheer162008",
  status: "Open to remote full-stack / AI / blockchain roles and freelance or contract work.",
  headline: "I build AI-powered web apps & automation for businesses and government | Full Stack Developer | AI/ML Team Lead | Blockchain (EVM)",
  shortValueLine: "Full-stack engineer who builds AI-powered products end to end, from web apps to computer-vision systems, and now writes smart contracts on EVM chains.",
} as const;

export const experience = [
  {
    period: "Nov 2026 – Present",
    company: "S.M.I.T (Saylani Mass I.T Training), Ibne Adam IT Park",
    role: "Blockchain Developer",
    type: "Paid bootcamp / apprenticeship",
    location: "Karachi, on-site",
    bullets: [
      "Paid position in S.M.I.T's blockchain program. Started in Nov 2026; moved to the Ibne Adam IT Park in Dec 2026 (same program, one single entry).",
      "Writing, testing and deploying smart contracts on EVM chains.",
      "Learning how Web3 systems work end to end, from contract design to deployment.",
      "Built internal AI-related tools and automation for Saylani.",
    ],
  },
  {
    period: "Jan 2025 – Present",
    company: "Syntrix Solutions",
    role: "Partner & Full Stack Developer",
    type: "Part-time",
    location: "Karachi, hybrid",
    bullets: [
      "Partner in the company, working on its technical delivery.",
      "Build AI features and automation: agentic AI workflows, chatbot integration, AI-powered tools for clients.",
      "Design and develop full-stack web applications (Next.js, TypeScript, Node.js).",
      "Own the AI engineering and automation work on client projects.",
    ],
  },
  {
    period: "Jan 2023 – Present",
    company: "Freelance",
    role: "Full Stack Developer",
    type: "Freelance",
    location: "Karachi, remote",
    bullets: [
      "Build web applications and AI-powered automation tools for small and mid-size businesses and government clients.",
      "Delivered a legal case management system for the Sindh Education Department.",
      "Stack: Next.js, TypeScript, Node.js, MongoDB, PostgreSQL, Supabase, Firebase, Docker. Testing with Jest; CI/CD and deployment on Vercel; infrastructure on Google Cloud Platform.",
    ],
  },
  {
    period: "Jan 2023 – Dec 2024",
    company: "Virtuo Edge",
    role: "Full Stack Developer",
    type: "Full-time",
    location: "Remote",
    bullets: [
      "Full-stack web development for the company, including building its website.",
    ],
  },
  {
    period: "Present (part-time, alongside roles above)",
    company: "Startups led by Najam Saeed",
    role: "Part-time contributor",
    type: "Part-time",
    location: "Karachi",
    bullets: [
      "Currently contribute part-time to startups led by Najam Saeed, Agentic AI & Voice AI Engineer and founder, Karachi.",
    ],
    najamUrl: "https://www.najam.pk",
  },
] as const;

export const flagshipProject = {
  title: "AI Road Surveillance & Vehicle Analytics System (Community Police Karachi)",
  role: "Team Lead of a 7-person team (me + 6 others)",
  started: "November 2026",
  description: "An AI system for real-time road surveillance, built for Community Police Karachi (CPK). It is designed to process feeds from up to 2,500 road cameras at once and show everything live on a dashboard.",
  detections: ["vehicle type", "number plate", "colour", "damage", "make/model", "vehicle decoration"],
  myPart: "I built the full ML pipeline myself, manually, end to end. Fine-tuning is done with help from the team.",
  status: "System built. Final stage needs the hardware and real footage to run live tests and do the last fine-tuning rounds, then I complete my part.",
  wordingRule: "Say \"designed to handle 2,500 cameras\". Do not claim it already runs at that scale in production.",
} as const;

export const education = [
  {
    institution: "Jinnah Polytechnic Institute",
    degree: "Diploma in Software Engineering",
    period: "Nov 2024 – Dec 2027 (in progress, expected Dec 2027)",
    grade: "Grade A+ (as listed)",
    subjects: "software development and design, Android development, SQL, SEO, ASP.NET, C#, Java",
  },
] as const;

export const certifications = {
  piaic: {
    title: "Certificate in Agentic AI Development, PIAIC",
    period: "Jun 2023 – Jun 2025",
    grade: "Grade A+",
    details: "MERN stack, LangChain, LangGraph, CrewAI, and hands-on AI projects.",
  },
  googleAI: {
    title: "Google AI Certificate (Coursera)",
    period: "Nov 2026",
    credentialId: "9HSPFLOWP2PT",
    courses: [
      { name: "AI Fundamentals", credentialId: "R2KPE0TM7E99" },
      { name: "AI for Brainstorming and Planning", credentialId: "7RB9R7AHBBOS" },
      { name: "AI for Research and Insights", credentialId: "IMZU380OU6D6" },
      { name: "AI for Writing and Communicating", credentialId: "U2WAXGRN9OHA" },
      { name: "AI for Content Creation", credentialId: "I4COX1MR1Z3J" },
      { name: "AI for Data Analysis", credentialId: "PEI6SCV2ZV7S" },
      { name: "AI for App Building", credentialId: "4ADG6DM459YJ" },
      { name: "AI for App Deployment", credentialId: "CQ6BP61JDOHS" },
    ],
    verifyUrl: "https://www.coursera.org/account/accomplishments/professional-cert/9HSPFLOWP2PT",
    courseVerifyBase: "https://www.coursera.org/account/accomplishments/records/",
  },
  googleCloud: [
    { title: "Build a Website on Google Cloud", issued: "Nov 2026", id: "29676194" },
    { title: "Develop Serverless Apps with Firebase", issued: "Apr 2026", id: "23688621" },
    { title: "Develop AI-Powered Prototypes in Google AI Studio", issued: "Apr 2026", id: "23688095" },
  ],
  lrn: [
    "Cyber Security Fundamentals",
    "Digital Forensic & Ethical Hacking",
  ],
  next: "Currently pursuing additional internationally recognized certifications in AI and cloud.",
} as const;

export const skills = {
  fullStack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL", "Supabase", "Firebase", "Docker"],
  testingDelivery: ["Jest", "CI/CD on Vercel", "Agile/Scrum"],
  cloud: ["Google Cloud Platform (hands-on)", "AWS and Azure (working knowledge)"],
  aiMl: ["agentic AI", "LangChain", "LangGraph", "CrewAI", "prompt engineering", "chatbot integration", "ML pipelines", "model fine-tuning"],
  computerVision: ["real-time vehicle detection", "number plate recognition", "vehicle attribute classification"],
  blockchain: ["Solidity smart contracts", "EVM chains"],
} as const;

export const contactLinks = {
  linkedin: "https://www.linkedin.com/in/muhammad-shaheer-yousuf",
  github: "https://github.com/shaheer162008",
} as const;

export const intentionallyOmitted = [
  "Nexiler (removed completely)",
  "Any Microsoft Student Ambassador content, Microsoft exams or vouchers",
  "Lighthouse scores or any performance-score claims",
  "Names of Najam Saeed's individual startups or products",
  "Vizara and the survey post",
  "A separate Zaitoon Ashraf IT Park entry (it is the same S.M.I.T program, now at Ibne Adam IT Park)",
  "Any claim of current blockchain client projects (none right now; only the paid S.M.I.T program)",
  "The words \"co-founder\" for Syntrix (use \"Partner\")",
  "Footage, real data or screenshots from the CPK project",
] as const;