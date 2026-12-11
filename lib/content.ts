export type Identity = {
  brand: string;
  username: string;
  tagline: string;
  headline: string;
  roles: string[];
  bio: string;
  shortBio: string;
  status: string;
  location: string;
  email: string;
  avatar: string;
  banner: string;
  mascot: string;
  profileUrl: string;
};

export type JourneyItem = { id: string; title: string; text: string };

export type About = {
  intro: string;
  journey: JourneyItem[];
  interests: string[];
  philosophy: string;
};

export type Skill = {
  id: string;
  name: string;
  level: number;
  category: string;
  note: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
  featured: boolean;
  year: string;
};

export type Design = {
  id: string;
  title: string;
  category: string;
  tool: string;
  description: string;
  image: string;
  year: string;
};

export type Settings = {
  adminPin: string;
  showGitHub: boolean;
  snakeEnabled: boolean;
  footerNote: string;
};

export type Content = {
  identity: Identity;
  about: About;
  skills: Skill[];
  projects: Project[];
  designs: Design[];
  settings: Settings;
};

export const defaultContent: Content = {
  identity: {
    brand: "CYBERSENKI",
    username: "Cybersenki",
    tagline: "Code Beyond Reality. Design Beyond Limits.",
    headline: "Creative developer building AI systems that look as sharp as they act.",
    roles: [
      "Creative Developer",
      "AI Agent Developer",
      "Graphic Designer",
      "Automation Enthusiast",
      "Building Digital Experiences",
    ],
    bio: "I am a creative developer, AI agent developer and graphic designer. I build software, automation and interfaces that blend clean engineering with strong visual design.",
    shortBio:
      "Creative developer and designer working across AI agents, automation and interface design.",
    status: "Available for work",
    location: "Remote / Worldwide",
    email: "",
    avatar: "/art/mascot.jpg",
    banner: "/art/hero-banner.jpg",
    mascot: "/art/mascot.jpg",
    profileUrl: "https://github.com/Cybersenki",
  },
  about: {
    intro:
      "CYBERSENKI is the personal studio of a creative developer. The work sits where software, AI and design meet: agent tooling, automation, interfaces and visual identity.",
    journey: [
      {
        id: "j1",
        title: "Design roots",
        text: "Graphic design, brand identity and UI/UX. Layout, type and colour come before pixels. Every screen starts as a design decision.",
      },
      {
        id: "j2",
        title: "Software craft",
        text: "Full-stack development with an eye for detail. Clean structure, fast interfaces and code that other people can read later.",
      },
      {
        id: "j3",
        title: "AI and automation",
        text: "AI agents and automation pipelines. I connect models to real tools so the system does the work, not the operator.",
      },
    ],
    interests: [
      "AI agents",
      "Automation",
      "Interface design",
      "Brand identity",
      "Creative coding",
      "Developer tooling",
    ],
    philosophy:
      "Make it work. Make it fast. Make it feel alive. A tool should be useful before it is beautiful, and beautiful right after.",
  },
  skills: [
    {
      id: "s1",
      name: "Creative Development",
      level: 88,
      category: "Development",
      note: "Interactive front-ends, motion and experimental UI.",
    },
    {
      id: "s2",
      name: "AI Agent Development",
      level: 84,
      category: "AI",
      note: "Tool calling, orchestration and agent workflows.",
    },
    {
      id: "s3",
      name: "Automation",
      level: 86,
      category: "AI",
      note: "Pipelines, scripts and scheduled jobs that remove manual work.",
    },
    {
      id: "s4",
      name: "Software Development",
      level: 85,
      category: "Development",
      note: "Full-stack apps, APIs and clean architecture.",
    },
    {
      id: "s5",
      name: "Graphic Design",
      level: 90,
      category: "Design",
      note: "Logos, brand systems and Photoshop compositions.",
    },
    {
      id: "s6",
      name: "UI/UX Design",
      level: 87,
      category: "Design",
      note: "Layout, design systems and interaction flows.",
    },
    {
      id: "s7",
      name: "Creative Problem Solving",
      level: 89,
      category: "Creative",
      note: "Turning vague ideas into shipped, usable systems.",
    },
  ],
  projects: [],
  designs: [
    {
      id: "d1",
      title: "Neon Monogram Concept",
      category: "Logo Design",
      tool: "Illustrator",
      description:
        "A geometric mark built from interlocking light trails. Concept artwork, editable in the Portfolio Manager.",
      image: "/art/design-logo.jpg",
      year: "2026",
    },
    {
      id: "d2",
      title: "Cyber Brand Suite",
      category: "Brand Identity",
      tool: "Illustrator",
      description:
        "Dark matte stationery and poster set with neon accents and frosted glass texture.",
      image: "/art/design-brand.jpg",
      year: "2026",
    },
    {
      id: "d3",
      title: "Night City Collage",
      category: "Photoshop Art",
      tool: "Photoshop",
      description:
        "Mixed composite with glitch scanlines, chrome shapes and a green-violet grade.",
      image: "/art/design-collage.jpg",
      year: "2026",
    },
  ],
  settings: {
    adminPin: "cybersenki",
    showGitHub: true,
    snakeEnabled: true,
    footerNote: "Designed and built by CYBERSENKI.",
  },
};

export const skillCategories = ["All", "Development", "AI", "Design", "Creative"];
export const projectCategories = [
  "All",
  "Web App",
  "AI Agent",
  "Automation",
  "Design",
  "Open Source",
];
