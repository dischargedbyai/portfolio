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

export interface AndroidApp {
  name: string
  description: string
  stack: string[]
  downloadUrl: string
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
  androidApps: AndroidApp[]
  vsCodeExtensions: Extension[]
  experience: Experience[]
}

export const profileData: ProfileData = {
  name: "Priyanshu Chahar",
  whoami: "Software Engineer",
  email: "unsafezero@gmail.com",
  imageUrl: "https://avatars.githubusercontent.com/u/328284885?v=4",
  about:
    "Hi, I'm Priyanshu. I love building things that work cleanly and efficiently, always learning new things, and pushing myself to evolve with every project I ship.",
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Angular",
    "Tailwind CSS",
    "Kotlin",
    "Jetpack Compose",
    "React Query",
    "Node.js",
    "Bun",
    "Express",
    "Go",
    "C++",
    "AS400",
    "SQL",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Prisma",
    "Linux",
  ],
  socialLinks: [
    { name: "GitHub", url: "https://github.com/dischargedbyai" },
    { name: "LinkedIn", url: "https://linkedin.com/in/priyannxhuu" },
    { name: "LeetCode", url: "https://leetcode.com/unsafezero" },
    { name: "CodeChef", url: "https://www.codechef.com/users/unsafezero" },
    { name: "CodeForces", url: "https://codeforces.com/profile/unsafezero" },
    { name: "Twitter", url: "https://twitter.com/unsafezero" },
    { name: "Discord", url: "https://discord.com/users/unsafezero" },
    { name: "YouTube", url: "https://youtube.com/@unsafezero" },
  ],
  projects: [
    {
      name: "Clockedin",
      description:
        "Track coding activity across projects with detailed language breakdowns and daily and weekly time summaries.",
      stack: ["Next.js", "Tailwind CSS", "PostgreSQL", "VS Code", "NextAuth"],
      links: [{ name: "Website", url: "https://clockedin-dev.vercel.app/" }],
    },
    {
      name: "Unexpanse",
      description:
        "Expense tracker for managing all expenses with detailed analytics and breakdowns.",
      stack: ["Next.js", "Tailwind CSS", "MongoDB"],
      links: [{ name: "Website", url: "https://unexpanse.vercel.app/" }],
    },
    {
      name: "Iconly",
      description:
        "Browse, inspect, and download original developer SVG icons with automatic dark and light theme adaptation.",
      stack: ["Angular", "TypeScript", "Tailwind CSS"],
      links: [{ name: "Website", url: "https://iconly-dev.vercel.app/" }],
    },
    {
      name: "MoggKit",
      description:
        "Generate deterministic pixelated SVG and PNG avatars from a single URL with customizable palettes, sizes, and styles.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      links: [{ name: "Website", url: "https://moggkit.vercel.app/" }],
    },
  ],
  androidApps: [
    {
      name: "KagazKit",
      description:
        "100% offline Android toolkit for PDFs, images, and documents with compression, merging, signing, format conversion, and zero network permissions.",
      stack: ["Kotlin", "Jetpack Compose", "PDFBox"],
      downloadUrl:
        "https://github.com/dischargedbyai/android-releases/raw/main/apks/kagazkit.apk",
    },
    {
      name: "FeedCut",
      description:
        "Native Android app built to stop doomscrolling and help you stay focused.",
      stack: ["Kotlin", "Jetpack Compose", "Android"],
      downloadUrl:
        "https://github.com/dischargedbyai/android-releases/raw/main/apks/feedcut.apk",
    },
    {
      name: "Unexpanse",
      description:
        "100% offline personal expense, income, and budget tracker for Android with analytics charts, CSV import/export, and zero network access.",
      stack: ["Kotlin", "Jetpack Compose", "Room"],
      downloadUrl:
        "https://github.com/dischargedbyai/android-releases/raw/main/apks/unexpanse.apk",
    },
    {
      name: "Roll35",
      description:
        "Offline 35mm film camera for Android with real-time GPU film emulation across 8 film stocks, manual exposure controls, and contact sheet exports.",
      stack: ["Kotlin", "Jetpack Compose", "CameraX", "AGSL"],
      downloadUrl:
        "https://github.com/dischargedbyai/android-releases/raw/main/apks/roll35.apk",
    },
    {
      name: "Strip",
      description:
        "Offline-first Android multi-slide carousel maker with a continuous canvas, non-destructive layering, color adjustments, and tile-by-tile export.",
      stack: ["Kotlin", "Jetpack Compose", "Room", "DataStore"],
      downloadUrl:
        "https://github.com/dischargedbyai/android-releases/raw/main/apks/strip.apk",
    },
    {
      name: "WakeLog",
      description:
        "100% offline Android permission and background wakeup inspector with quiet-hours usage audits, sensitive permission checks, and zero network access.",
      stack: ["Kotlin", "Jetpack Compose", "Room", "WorkManager"],
      downloadUrl:
        "https://github.com/dischargedbyai/android-releases/raw/main/apks/wakelog.apk",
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
      ],
    },
    {
      name: "ClockedIn Time Tracker",
      description:
        "Track your coding time, maintain daily streaks, and compete on global developer leaderboards directly from VS Code.",
      links: [
        {
          name: "Marketplace",
          url: "https://marketplace.visualstudio.com/items?itemName=Unsafezero.clockedin",
        },
      ],
    },
    {
      name: "PDF & Word Viewer",
      description:
        "Fast, lightweight, and offline viewer for PDF and Word (.docx) documents in VS Code.",
      links: [
        {
          name: "Marketplace",
          url: "https://marketplace.visualstudio.com/items?itemName=Unsafezero.pdfword",
        },
      ],
    },
  ],
  experience: [
    {
      company: "programmers.ai",
      role: "Software Engineer",
      period: "Sep 2026 - Present",
    },
    {
      company: "programmers.ai",
      role: "Software Engineer Intern",
      period: "Jan 2026 - Aug 2026",
    },
  ],
}
