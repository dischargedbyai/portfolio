import type { WindowId } from "../data/windows"
import { TechIcon } from "./TechIcon"

interface IconProps {
  className?: string
}

export function GitHubIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

export function MacAppIcon({
  id,
  className = "w-10 h-10",
}: {
  id: WindowId
  className?: string
}) {
  const baseTile = `${className} rounded-[22%] flex items-center justify-center border border-white/15 shadow-[0_4px_12px_rgba(0,0,0,0.35)] shrink-0`

  switch (id) {
    case "about":
      return (
        <div
          className={`${baseTile} bg-linear-to-b from-zinc-700 to-zinc-900 text-white`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
            <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="M5.5 19.5c.9-3.1 3.3-4.75 6.5-4.75s5.6 1.65 6.5 4.75"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )
    case "projects":
      return (
        <div
          className={`${baseTile} bg-linear-to-b from-sky-500 to-blue-600 text-white`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.75" />
            <ellipse cx="12" cy="12" rx="3.8" ry="8.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M4 9.2h16M4 14.8h16" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      )
    case "android":
      return (
        <div
          className={`${baseTile} bg-linear-to-b from-zinc-800 to-zinc-950`}
        >
          <TechIcon name="Android" className="w-6 h-6" />
        </div>
      )
    case "extensions":
      return (
        <div
          className={`${baseTile} bg-linear-to-b from-zinc-800 to-zinc-950`}
        >
          <TechIcon name="VS Code" className="w-6 h-6" />
        </div>
      )
    case "experience":
      return (
        <div
          className={`${baseTile} bg-linear-to-b from-amber-500 to-orange-600 text-white`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
            <rect x="3.5" y="7" width="17" height="12.5" rx="2" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </svg>
        </div>
      )
    case "skills":
      return (
        <div
          className={`${baseTile} bg-linear-to-b from-indigo-500 to-violet-600 text-white`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
            <path
              d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )
    case "contact":
      return (
        <div
          className={`${baseTile} bg-linear-to-b from-emerald-500 to-teal-600 text-white`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
            <rect x="3" y="5.5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="m4.5 7 7.5 5.5L19.5 7"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )
    case "settings":
      return (
        <div
          className={`${baseTile} bg-linear-to-b from-neutral-500 to-neutral-700 text-white`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="M19.4 13.5a7.6 7.6 0 0 0 .1-1.5 7.6 7.6 0 0 0-.1-1.5l1.8-1.4-1.7-3-2.2.85a7.3 7.3 0 0 0-2.5-1.45L14.4 3h-4.8l-.4 2.5a7.3 7.3 0 0 0-2.5 1.45L4.5 6.1l-1.7 3 1.8 1.4a7.6 7.6 0 0 0-.1 1.5c0 .5.03 1 .1 1.5l-1.8 1.4 1.7 3 2.2-.85a7.3 7.3 0 0 0 2.5 1.45L9.6 21h4.8l.4-2.5a7.3 7.3 0 0 0 2.5-1.45l2.2.85 1.7-3-1.8-1.4Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )
  }
}
