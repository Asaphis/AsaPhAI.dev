// Site-wide configuration for AsaPhAI
export const SITE_CONFIG = {
  name: "AsaPhAI",
  tagline: "Your AI-Powered Development Environment",
  description:
    "Build, code, and deploy with the power of AI at your fingertips. AsaPhAI transforms the way developers work.",
  email: "hello@asaphai.dev",
  social: {
    github: "https://github.com/Asaphis/AsaPhAI.dev",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FEATURES = [
  {
    icon: "Bot",
    title: "AI-Powered Coding",
    description:
      "Let AI write, debug, and optimize your code in real-time with context-aware suggestions.",
  },
  {
    icon: "Code2",
    title: "Monaco Editor",
    description:
      "The same editor that powers VS Code — fully integrated with syntax highlighting and IntelliSense.",
  },
  {
    icon: "Terminal",
    title: "Built-in Terminal",
    description:
      "Execute commands, run scripts, and manage your environment without leaving the browser.",
  },
  {
    icon: "GitBranch",
    title: "Git Integration",
    description:
      "Commit, push, pull, and manage branches directly from the interface.",
  },
  {
    icon: "Eye",
    title: "Live Preview",
    description:
      "See your changes in real-time with an embedded preview panel that updates as you code.",
  },
  {
    icon: "Layers",
    title: "Project Management",
    description:
      "Organize your work, clone repos, and manage multiple projects from a single dashboard.",
  },
  {
    icon: "Upload",
    title: "File Management",
    description:
      "Upload files, manage your project structure, and share assets seamlessly.",
  },
  {
    icon: "Sparkles",
    title: "Smart Completions",
    description:
      "Context-aware AI completions that understand your entire codebase, not just the current file.",
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create a Project",
    description:
      "Start a new project from scratch, clone a GitHub repo, or upload your existing code.",
  },
  {
    step: "02",
    title: "Chat with AI",
    description:
      "Describe what you want to build. The AI understands your code and generates solutions instantly.",
  },
  {
    step: "03",
    title: "Build & Deploy",
    description:
      "Edit in the Monaco editor, test in the terminal, preview live, and deploy with one click.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "Senior Engineer @ Stripe",
    avatar: "SC",
    quote:
      "AsaPhAI cut my development time in half. The AI understands context across files and actually writes production-quality code.",
  },
  {
    name: "Marcus Williams",
    role: "CTO @ BuildFast",
    avatar: "MW",
    quote:
      "This is the IDE of the future. Having an AI that can execute terminal commands and see the live output is a game changer.",
  },
  {
    name: "Priya Sharma",
    role: "Full Stack Developer",
    avatar: "PS",
    quote:
      "I migrated our entire React codebase to TypeScript using AsaPhAI in a single afternoon. Incredible tool.",
  },
];
