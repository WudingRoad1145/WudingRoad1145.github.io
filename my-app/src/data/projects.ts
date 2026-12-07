export const miluClosingQuestion = "What do we owe people who welcome our AI into their lives?";

export const projects = [
  {
    slug: "babymilu",
    title: miluClosingQuestion,
    subtitle: "BabyMilu",
    description:
      "I started with a GoPro inside a plush. Our team hand-built 100 Milus and learned from the people who took them home.",
    image: "/babymilu/hero.webp",
    alt: "Two BabyMilu companions in soft white and blue plush bodies",
    category: "Cofounder & CTO",
    medium: "Hardware · Interaction · Systems",
    tone: "milu",
  },
  {
    slug: "robotics",
    title: "When should a robot refuse to obey?",
    subtitle: "Robotics",
    description:
      "MuJoCo policy training and SO101 arm safety exploration Learning to act, and exploring when to pause",
    image: "/robotics/real-arm.png",
    alt: "My pink SO101 robot arm beside blue tape and a paper target",
    category: "Ongoing exploration",
    medium: "Robotics · Learning · Safety",
    tone: "robotics",
  },
  {
    slug: "wiser",
    title: "Who was I really trying to help?",
    subtitle: "Wiser",
    description:
      "Two months teaching STEM in Muhuru Bay, Kenya An education in the limits of my own understanding",
    image: "/images/wiser.jpg",
    alt: "Yan walking outdoors in a purple Challenge yourself Empower yourself shirt",
    category: "Teaching & reflection",
    medium: "Muhuru Bay, Kenya",
    tone: "wiser",
  },
  {
    slug: "bridge",
    title: "Who gets left behind when everyday life moves onto a screen?",
    subtitle: "Bridge 桥",
    description:
      "A 2016 project helping older adults use smartphones through research, a booklet, and regular community teaching.",
    image: "/bridge/logo.jpg",
    alt: "Original Bridge logo, with 桥 between two bridges inside a circle",
    category: "Community teaching · 2016",
    medium: "Research · Education · Community",
    tone: "bridge",
  },
  {
    slug: "multi-agent",
    title: "What would make cooperation the rational choice?",
    subtitle: "Multi-agent research",
    description:
      "How can agents collaborate instead of getting stuck in prisoner’s-dilemma dynamics? Exploring commitment devices at the ICML 2024 Agentic Markets Workshop",
    image: "/images/agent.jpg",
    alt: "Colored agents in a simulated game environment",
    category: "Research",
    medium: "Multi-agent systems",
    tone: "agents",
  },
];
export const archivedProjects = [
  {
    slug: "hipo",
    title: "Can a tool expose bias without hiding its own?",
    subtitle: "HiPo",
    description:
      "A browser extension that surfaces polarization and makes opposing viewpoints easier to find",
    image: "/images/hipo.jpg",
    alt: "HiPo showing an article and its polarization analysis on a laptop",
    category: "Product design & engineering",
    medium: "Browser extension",
    tone: "hipo",
  },
  {
    slug: "AA",
    title: "Can a crypto wallet feel as familiar as unlocking your phone?",
    subtitle: "Porton Wallet",
    description:
      "Exploring a simpler way to use crypto through device-native authentication and account abstraction",
    image: "/images/aa.jpg",
    alt: "Account abstraction wallet system diagram",
    category: "Hackathon project",
    medium: "Product · Web3",
    tone: "wallet",
  },
];
export type Project = (typeof projects)[number];
