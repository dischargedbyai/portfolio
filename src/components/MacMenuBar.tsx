import { useEffect, useRef, useState } from "react"
import { WINDOW_META, type WindowId } from "../data/windows"

export type ThemePreference = "dark" | "light" | "system"

interface MacMenuBarProps {
  name: string
  avatarUrl: string
  activeWindow: WindowId | null
  themePreference: ThemePreference
  use24HourClock: boolean
  onOpenWindow: (id: WindowId) => void
  onArrangeWindows: () => void
  onNextWallpaper: () => void
  onSelectTheme: (theme: ThemePreference) => void
}

const THEME_OPTIONS: Array<{ id: ThemePreference; label: string }> = [
  { id: "dark", label: "Dark" },
  { id: "light", label: "Light" },
  { id: "system", label: "System" },
]

function formatMacClock(use24Hour: boolean): string {
  const now = new Date()
  const datePart = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(now)
  const timePart = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: !use24Hour,
  }).format(now)
  return `${datePart}  ${timePart}`
}

export function MacMenuBar({
  name,
  avatarUrl,
  activeWindow,
  themePreference,
  use24HourClock,
  onOpenWindow,
  onArrangeWindows,
  onNextWallpaper,
  onSelectTheme,
}: MacMenuBarProps) {
  const [, setTick] = useState(0)
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 30_000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (!themeMenuOpen) return
    function handleDismiss(e: MouseEvent | KeyboardEvent) {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return
      if (
        e instanceof MouseEvent &&
        dropdownRef.current?.contains(e.target as Node)
      ) {
        return
      }
      setThemeMenuOpen(false)
    }
    document.addEventListener("mousedown", handleDismiss)
    document.addEventListener("keydown", handleDismiss)
    return () => {
      document.removeEventListener("mousedown", handleDismiss)
      document.removeEventListener("keydown", handleDismiss)
    }
  }, [themeMenuOpen])

  const activeTitle = activeWindow ? WINDOW_META[activeWindow].title : "Finder"
  const activeThemeLabel =
    THEME_OPTIONS.find((opt) => opt.id === themePreference)?.label ?? "Dark"

  return (
    <header className="fixed top-0 inset-x-0 h-7 z-9998 mac-glass-bar border-b border-(--mac-separator) px-4 flex items-center justify-between text-xs text-(--mac-label) mac-no-select">
      <div className="flex items-center gap-4 min-w-0">
        <button
          type="button"
          onClick={() => onOpenWindow("about")}
          aria-label={`About ${name}`}
          className="inline-flex items-center justify-center rounded-sm hover:opacity-80 transition-opacity cursor-pointer shrink-0"
        >
          <img
            src={avatarUrl}
            alt={name}
            width={18}
            height={18}
            decoding="async"
            className="w-4.5 h-4.5 rounded-sm object-cover block"
          />
        </button>

        <span className="font-medium text-(--mac-label) truncate">
          {activeTitle}
        </span>

        <div className="hidden sm:flex items-center gap-3.5 text-(--mac-secondary-label)">
          <button
            type="button"
            onClick={onArrangeWindows}
            className="hover:text-(--mac-label-strong) transition-colors cursor-pointer"
          >
            Arrange
          </button>
          <button
            type="button"
            onClick={onNextWallpaper}
            className="hover:text-(--mac-label-strong) transition-colors cursor-pointer"
          >
            Wallpaper
          </button>
          <button
            type="button"
            onClick={() => onOpenWindow("settings")}
            className="hover:text-(--mac-label-strong) transition-colors cursor-pointer"
          >
            Settings
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {/* Custom macOS Theme Dropdown */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={themeMenuOpen}
            onClick={() => setThemeMenuOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
              themeMenuOpen
                ? "bg-(--mac-accent) text-white"
                : "bg-(--mac-control-bg) hover:bg-(--mac-control-hover) text-(--mac-label)"
            }`}
          >
            <span>{activeThemeLabel}</span>
            <svg
              viewBox="0 0 12 12"
              fill="none"
              className={`w-2.5 h-2.5 transition-transform duration-150 ${
                themeMenuOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            >
              <path
                d="M3 4.5 6 7.5 9 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {themeMenuOpen && (
            <div
              role="menu"
              aria-label="Appearance"
              className="absolute right-0 top-7 w-36 mac-glass-menu border border-(--mac-border-strong) rounded-xl p-1 shadow-[0_16px_40px_rgba(0,0,0,0.4)] flex flex-col gap-0.5"
            >
              {THEME_OPTIONS.map((opt) => {
                const isSelected = themePreference === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => {
                      onSelectTheme(opt.id)
                      setThemeMenuOpen(false)
                    }}
                    className="w-full px-2.5 py-1.5 rounded-md flex items-center justify-between gap-2 text-left text-xs text-(--mac-label) hover:bg-(--mac-accent) hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{opt.label}</span>
                    {isSelected && (
                      <svg
                        viewBox="0 0 12 12"
                        fill="none"
                        className="w-3 h-3 shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d="M2.5 6.2 5 8.7 9.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <span className="text-xs font-medium text-(--mac-label) tabular-nums">
          {formatMacClock(use24HourClock)}
        </span>
      </div>
    </header>
  )
}
