export const PROFILE = {
  name: "Sachin Pundir",
  email: "", // original design had an empty mailto: — add your address here
  github: "https://github.com/sp5255",
  linkedin: "https://linkedin.com/in/sachin-pundir-b1b97a1b1",
  connectDemo: "https://chat-app-sachin-9cfe.vercel.app/",
  connectSource: "https://github.com/sp5255/chat-app",
  resume:
    "https://drive.google.com/file/d/1qGjyGGMyI9gr5tlK4ygl_1LqL0vvWI_Q/preview",
};

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact ↗", href: "#contact" },
];

export const STATS = [
  { value: 2.0, decimals: 1, unit: "MB", label: "Starting bundle" },
  { value: 0.9, decimals: 1, unit: "MB", label: "Optimized upper range" },
  { value: 4, decimals: 0, unit: "+", label: "Product integrations" },
];

export const CASES = [
  {
    n: "01",
    title: "The performance investigation",
    desc: "Identified issues in the custom build process and optimized the initial application bundle. The investigation focused on reducing unnecessary frontend payload while preserving product functionality.",
    focus: "Build process · Performance optimization · Bundle analysis",
    mock: "performance",
  },
  {
    n: "02",
    title: "From natural language to executable DSL",
    desc: "Built an AI-to-DSL workflow and integrated prompt execution into a BlockNote-based editor. Users could create tests through natural language and turn AI-executed steps into editable DSL commands.",
    focus: "React · Redux Toolkit · Pusher / WebSockets · AI integration",
    mock: "dsl",
  },
  {
    n: "03",
    title: "Reusable frontend architecture",
    desc: "Developed reusable React hooks and UI components adopted across four or more BrowserStack products. Maintained a shared internal React package to improve consistency and engineering efficiency.",
    focus: "React architecture · Shared packages · Component systems",
    mock: "architecture",
  },
] as const;

export const DSL_STEPS = [
  "Tap Email Input",
  "Type test@gmail.com",
  "Tap Password Input",
  "Type ****",
  "Click Login button",
];

export const JOBS = [
  {
    period: "2023 — 2026",
    place: "Remote · India",
    company: "BrowserStack",
    role: "Frontend Software Engineer",
    desc: "Worked on frontend performance, AI-assisted test creation, reusable React architecture, legacy product interfaces and critical state-management improvements.",
  },
  {
    period: "2022 — 2023",
    place: "Gurgaon · India",
    company: "Radiansys Inc",
    role: "Software Engineer",
    desc: "Built AI-powered applications, reusable React and Material UI components, Next.js product modules, video conferencing and appointment scheduling experiences.",
  },
];

export const TECH = [
  "React / Next.js",
  "TypeScript / JS",
  "Redux / React Query",
  "Tailwind / SCSS",
  "Node / Express",
  "MongoDB / REST",
  "WebSockets / Pusher",
  "Git / CI workflows",
];

export type SkillIconName =
  | "javascript"
  | "typescript"
  | "html"
  | "css"
  | "scss"
  | "react"
  | "next"
  | "redux"
  | "reactQuery"
  | "tailwind"
  | "materialUI"
  | "chakraUI"
  | "node"
  | "express"
  | "mongoDB"
  | "restAPI"
  | "webSocket"
  | "git"
  | "github"
  | "githubActions"
  | "linux";

export type Skill = {
  name: string;
  icon: SkillIconName;
};

export type SkillCluster = {
  title: string;
  skills: Skill[];
};

export const skillClusters: SkillCluster[] = [
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "SCSS", icon: "scss" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "next" },
      { name: "Redux Toolkit", icon: "redux" },
      { name: "React Query", icon: "reactQuery" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Material UI", icon: "materialUI" },
      { name: "Chakra UI", icon: "chakraUI" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
      { name: "MongoDB", icon: "mongoDB" },
      { name: "REST APIs", icon: "restAPI" },
    ],
  },
  {
    title: "Real-time",
    skills: [{ name: "WebSockets", icon: "webSocket" }],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "GitHub Actions", icon: "githubActions" },
      { name: "Linux", icon: "linux" },
    ],
  },
];
