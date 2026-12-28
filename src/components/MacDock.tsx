import type { ProfileData } from "../data/profile"
import { DOCK_ORDER, WINDOW_META, type WindowId } from "../data/windows"
import { GitHubIcon, MacAppIcon } from "./MacAppIcons"

interface OpenWindowTab {
  id: WindowId
  minimized: boolean
}

interface MacDockProps {
  openWindows: OpenWindowTab[]
  profile: ProfileData
  githubUrl: string
  onDockClick: (id: WindowId) => void
}

function getPreviewSummary(
  id: WindowId,
  profile: ProfileData,
): { subtitle: string; detail: string } {
  switch (id) {
    case "about":
      return {
        subtitle: profile.name,
        detail: profile.whoami,
      }
    case "projects":
      return {
        subtitle: `${profile.projects.length} web apps`,
        detail: profile.projects.map((p) => p.name).join(", "),
      }
    case "android":
      return {
        subtitle: `${profile.androidApps.length} offline APKs`,
        detail: profile.androidApps
          .slice(0, 4)
          .map((a) => a.name)
          .join(", "),
      }
    case "extensions":
      return {
        subtitle: `${profile.vsCodeExtensions.length} published`,
        detail: profile.vsCodeExtensions.map((e) => e.name).join(", "),
      }
    case "experience":
      return {
        subtitle: profile.experience[0]?.role ?? "Experience",
        detail: profile.experience[0]?.company ?? "",
      }
    case "skills":
      return {
        subtitle: `${profile.skills.length} technologies`,
        detail: profile.skills.slice(0, 5).join(", "),
      }
    case "contact":
      return {
        subtitle: profile.email,
        detail: `${profile.socialLinks.length} social links`,
      }
    case "settings":
      return {
        subtitle: "Appearance & Display",
        detail: "Light/Dark mode, 8 wallpapers",
      }
  }
}

export function MacDock({
  openWindows,
  profile,
  githubUrl,
  onDockClick,
}: MacDockProps) {
  const openMap = new Map(openWindows.map((w) => [w.id, w]))

  return (
    <nav
      aria-label="Dock"
      onContextMenu={(e) => e.preventDefault()}
      className="hidden md:block fixed bottom-3 left-1/2 -translate-x-1/2 z-9998 max-w-[calc(100vw-1rem)] mac-no-select"
    >
      <div className="mac-glass-dock border border-(--mac-border-strong) rounded-2xl px-2.5 py-2 shadow-[0_18px_48px_rgba(0,0,0,0.35)] flex items-end gap-2 overflow-x-auto sm:overflow-visible">
        {DOCK_ORDER.map((id) => {
          const meta = WINDOW_META[id]
          const openState = openMap.get(id)
          const isOpen = Boolean(openState)
          const preview = getPreviewSummary(id, profile)

          return (
            <button
              key={id}
              type="button"
              aria-label={meta.label}
              onClick={() => onDockClick(id)}
              className="group relative flex flex-col items-center gap-1 cursor-pointer transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shrink-0"
            >
              {/* Hover Mini Preview Window */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:flex flex-col gap-1.5 absolute bottom-14 left-1/2 -translate-x-1/2 w-48 p-2.5 rounded-xl mac-glass-menu border border-(--mac-border-strong) shadow-[0_16px_40px_rgba(0,0,0,0.45)] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 text-left"
              >
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-(--mac-separator)">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                    <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                    <span className="w-2 h-2 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="text-[10px] font-semibold text-(--mac-label-strong) truncate">
                    {meta.label}
                  </span>
                </div>

                <div className="rounded-lg bg-(--mac-control-bg) border border-(--mac-separator) p-2 flex flex-col gap-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-(--mac-label-strong) truncate">
                      {preview.subtitle}
                    </span>
                    {openState && (
                      <span className="text-[9px] font-medium text-(--mac-secondary-label) shrink-0">
                        {openState.minimized ? "Min" : "Open"}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-(--mac-secondary-label) line-clamp-2 leading-snug">
                    {preview.detail}
                  </span>
                </div>
              </div>

              <MacAppIcon id={id} className="w-10 h-10 sm:w-11 sm:h-11" />

              <span
                aria-hidden="true"
                className={`w-1 h-1 rounded-full transition-opacity ${
                  isOpen ? "bg-(--mac-dot) opacity-100" : "opacity-0"
                }`}
              />
            </button>
          )
        })}

        <div
          aria-hidden="true"
          className="h-9 w-px bg-(--mac-separator) self-center mx-0.5 shrink-0"
        />

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="group relative flex flex-col items-center gap-1 transition-transform duration-150 hover:-translate-y-1.5 hover:scale-110 active:scale-95 shrink-0"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:flex flex-col gap-1.5 absolute bottom-14 left-1/2 -translate-x-1/2 w-44 p-2.5 rounded-xl mac-glass-menu border border-(--mac-border-strong) shadow-[0_16px_40px_rgba(0,0,0,0.45)] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 text-left"
          >
            <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-(--mac-separator)">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
                <span className="w-2 h-2 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-[10px] font-semibold text-(--mac-label-strong)">
                GitHub
              </span>
            </div>

            <div className="rounded-lg bg-(--mac-control-bg) border border-(--mac-separator) p-2 flex flex-col gap-0.5">
              <span className="text-[11px] font-medium text-(--mac-label-strong) truncate">
                @dischargedbyai
              </span>
              <span className="text-[10px] text-(--mac-secondary-label)">
                Open GitHub profile
              </span>
            </div>
          </div>

          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-[22%] bg-linear-to-b from-neutral-700 to-neutral-900 border border-white/15 shadow-[0_4px_12px_rgba(0,0,0,0.35)] flex items-center justify-center text-white">
            <GitHubIcon className="w-5 h-5" />
          </div>

          <span aria-hidden="true" className="w-1 h-1 opacity-0" />
        </a>
      </div>
    </nav>
  )
}
