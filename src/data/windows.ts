export type WindowId =
  | "about"
  | "projects"
  | "android"
  | "extensions"
  | "experience"
  | "skills"
  | "contact"
  | "settings"

export interface WindowMeta {
  id: WindowId
  label: string
  title: string
  defaultWidth: number
  defaultX: number
  defaultY: number
}

export const WINDOW_META: Record<WindowId, WindowMeta> = {
  about: {
    id: "about",
    label: "About Me",
    title: "About Me",
    defaultWidth: 580,
    defaultX: 200,
    defaultY: 64,
  },
  projects: {
    id: "projects",
    label: "Web Projects",
    title: "Web Projects",
    defaultWidth: 680,
    defaultX: 230,
    defaultY: 78,
  },
  android: {
    id: "android",
    label: "Android Apps",
    title: "Android Apps",
    defaultWidth: 700,
    defaultX: 250,
    defaultY: 68,
  },
  extensions: {
    id: "extensions",
    label: "VS Code",
    title: "VS Code Extensions",
    defaultWidth: 580,
    defaultX: 270,
    defaultY: 92,
  },
  experience: {
    id: "experience",
    label: "Experience",
    title: "Experience",
    defaultWidth: 520,
    defaultX: 300,
    defaultY: 108,
  },
  skills: {
    id: "skills",
    label: "Skills",
    title: "Skills & Stack",
    defaultWidth: 560,
    defaultX: 240,
    defaultY: 112,
  },
  contact: {
    id: "contact",
    label: "Contact",
    title: "Contact",
    defaultWidth: 520,
    defaultX: 260,
    defaultY: 96,
  },
  settings: {
    id: "settings",
    label: "Settings",
    title: "System Settings",
    defaultWidth: 520,
    defaultX: 290,
    defaultY: 72,
  },
}

export const DOCK_ORDER: WindowId[] = [
  "about",
  "projects",
  "android",
  "extensions",
  "experience",
  "skills",
  "contact",
  "settings",
]
