export interface SocialLink {
  name: string
  url: string
}

export interface ProjectLink {
  name: string
  url: string
}

export interface Project {
  name: string
  description: string
  stack: string[]
  links: ProjectLink[]
}

export interface Extension {
  name: string
  description: string
  links: ProjectLink[]
}

export interface Experience {
  company: string
  role: string
  period: string
}

export interface ProfileData {
  name: string
  whoami: string
  email: string
  imageUrl: string
  about: string
  skills: string[]
  socialLinks: SocialLink[]
  projects: Project[]
  vsCodeExtensions: Extension[]
  experience: Experience[]
}

export const profileData: ProfileData = {
  name: "Priyanshu Chahar",
  whoami: "Software Engineer",
  email: "unsafezero@gmail.com",
  imageUrl: "https://avatars.githubusercontent.com/u/328284885?v=4",
  about:
    "Hey there! I'm Priyanshu aka Unsafezero, a Software Engineer skilled at building impactful solutions and learning new technologies. I specialize in full stack development using TypeScript, NextJS, NodeJS, ExpressJS, MongoDB, and PostgreSQL.",
  skills: [
    "JavaScript",
    "TypeScript",
    "ReactJS",
    "NextJS",
    "NextAuth",
    "NodeJS",
    "BunJS",
    "ExpressJS",
    "Fastify",
    "TailwindCSS",
    "Expo",
    "React Native",
    "React Query",
    "Prisma",
    "Redis",
    "PostgreSQL",
    "MongoDB",
    "Golang",
    "Gin",
    "GORM",
    "C++",
    "AS400",
    "RPGLE",
    "SQL",
    "DB2",
    "CLLE",
    "Git",
    "Github",
    "Postman",
    "Vercel",
    "Render",
    "Linux",
    "Ai SDK",
    "AI Providers",
    "AiML",
    "DSA",
  ],
  socialLinks: [
    { name: "Blogs", url: "https://blogs.priyanxhu.me" },
    { name: "GitHub", url: "https://github.com/dischargedbyai" },
    { name: "LinkedIn", url: "https://linkedin.com/in/priyannxhuu" },
    { name: "LeetCode", url: "https://leetcode.com/unsafezero" },
    { name: "CodeChef", url: "https://www.codechef.com/users/unsafezero" },
    { name: "CodeForces", url: "https://codeforces.com/profile/unsafezero" },
    { name: "Twitter", url: "https://twitter.com/unsafezero" },
    { name: "Discord", url: "https://discord.com/users/unsafezero" },
    { name: "Youtube", url: "https://youtube.com/@unsafezero" },
  ],
  projects: [
    {
      name: "CoreDump",
      description:
        "Track coding activity across projects with detailed language breakdowns and daily and weekly time summaries.",
      stack: ["NextJS", "TailwindCSS", "PostgreSQL", "VsCode", "NextAuth"],
      links: [
        { name: "Website", url: "https://coredump.vercel.app/" },
        { name: "Github", url: "https://github.com/unsafe0x0/CoreDump" },
      ],
    },
    {
      name: "Unexpanse",
      description:
        "Expense tracker for managing all expenses with detailed analytics and breakdowns.",
      stack: ["NextJS", "TailwindCSS", "MongoDB"],
      links: [
        { name: "Website", url: "https://unexpanse.vercel.app/" },
        { name: "Github", url: "https://github.com/unsafe0x0/unexpanse" },
      ],
    },
    {
      name: "Unsafezero",
      description: "Experimental creative web and one-page micro projects.",
      stack: ["NextJS", "TailwindCSS", "Required Libraries"],
      links: [
        { name: "Website", url: "https://unsafezero.vercel.app/" },
        { name: "Github", url: "https://github.com/unsafe0x0/Unsafezero" },
      ],
    },
    {
      name: "Ai SDK",
      description:
        "SDK to easily integrate AI models into your applications with support for multiple providers and models. Easy to use and lightweight.",
      stack: ["Golang", "AI Providers"],
      links: [
        { name: "Docs", url: "https://github.com/unsafe0x0/ai" },
        { name: "Github", url: "https://github.com/unsafe0x0/ai" },
      ],
    },
    {
      name: "Heloq",
      description:
        "A minimal, fast, type-safe token library with HMAC-SHA512 signing.",
      stack: ["TypeScript"],
      links: [{ name: "Github", url: "https://github.com/unsafe0x0/heloq" }],
    },
  ],
  vsCodeExtensions: [
    {
      name: "Unsafe Dark",
      description: "A matte black dark theme for VS Code.",
      links: [
        {
          name: "Marketplace",
          url: "https://marketplace.visualstudio.com/items?itemName=Unsafezero.unsafe-dark",
        },
        { name: "Github", url: "https://github.com/unsafe0x0/UnsafeDark" },
      ],
    },
    {
      name: "CoreDump",
      description: "VS Code extension companion for the CoreDump tracking project.",
      links: [
        {
          name: "Marketplace",
          url: "https://marketplace.visualstudio.com/items?itemName=Unsafezero.CoreDump",
        },
        {
          name: "Github",
          url: "https://github.com/unsafe0x0/CoreDump-extension",
        },
      ],
    },
  ],
  experience: [
    {
      company: "programmers.ai",
      role: "Software Engineer",
      period: "Sep 2026 — Present",
    },
    {
      company: "programmers.ai",
      role: "Software Engineer Intern",
      period: "Jan 2026 — Aug 2026",
    },
  ],
}
