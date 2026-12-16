export const PROFILE = {
  name: "Sachin Pundir",
  email: "", // original design had an empty mailto: — add your address here
  github: "https://github.com/sp5255",
  linkedin: "https://linkedin.com/in/sachin-pundir-b1b97a1b1",
  connectDemo: "https://chat-app-sachin-9cfe.vercel.app/",
  connectSource: "https://github.com/sp5255/chat-app",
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
  "open_login_page()",
  "enter_credentials()",
  "click_submit()",
  "verify_dashboard()",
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
