export interface WallpaperPreset {
  id: string
  name: string
  src: string
}

export const WALLPAPERS: WallpaperPreset[] = [
  {
    id: "ventura-night",
    name: "Ventura Night",
    src: "/wallpapers/ventura-dark.webp",
  },
  {
    id: "monterey-noir",
    name: "Monterey Noir",
    src: "/wallpapers/monterey-dark.webp",
  },
  {
    id: "mojave-nord",
    name: "Mojave Nord",
    src: "/wallpapers/mojave-nord.webp",
  },
  {
    id: "sonoma-dusk",
    name: "Sonoma Dusk",
    src: "/wallpapers/sonoma-dark.webp",
  },
  {
    id: "whitesur-mono",
    name: "Slate Wave",
    src: "/wallpapers/whitesur-dark.webp",
  },
  {
    id: "whitesur-nord",
    name: "Nord Horizon",
    src: "/wallpapers/whitesur-nord.webp",
  },
  {
    id: "monterey-violet",
    name: "Monterey Violet",
    src: "/wallpapers/monterey-light.webp",
  },
  {
    id: "sonoma-day",
    name: "Sonoma Day",
    src: "/wallpapers/sonoma-light.webp",
  },
]
