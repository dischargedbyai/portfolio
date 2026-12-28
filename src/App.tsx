import { useCallback, useEffect, useState } from "react"
import { AndroidAppsSection } from "./components/AndroidAppsSection"
import { ContactSection } from "./components/ContactSection"
import { ExperienceSection } from "./components/ExperienceSection"
import { ExtensionsSection } from "./components/ExtensionsSection"
import { GitHubIcon, MacAppIcon } from "./components/MacAppIcons"
import { MacContextMenu } from "./components/MacContextMenu"
import { MacDock } from "./components/MacDock"
import { MacMenuBar, type ThemePreference } from "./components/MacMenuBar"
import { MacWindow } from "./components/MacWindow"
import { ProfileHeader } from "./components/ProfileHeader"
import { ProjectsSection } from "./components/ProjectsSection"
import { SettingsSection } from "./components/SettingsSection"
import { SkillsSection } from "./components/SkillsSection"
import { profileData } from "./data/profile"
import { WALLPAPERS } from "./data/wallpapers"
import { DOCK_ORDER, WINDOW_META, type WindowId } from "./data/windows"

interface WindowState {
  id: WindowId
  x: number
  y: number
  zIndex: number
  minimized: boolean
  maximized: boolean
}

const STORAGE_KEYS = {
  theme: "macos-theme",
  wallpaperId: "macos-wallpaper-v2",
  customImage: "macos-custom-image",
  clock24h: "macos-clock-24h",
}

function readStorage(key: string, fallback: string): string {
  try {
    return window.localStorage.getItem(key) ?? fallback
  } catch {
    return fallback
  }
}

function getCenteredPosition(id: WindowId) {
  const meta = WINDOW_META[id]
  if (typeof window === "undefined") {
    return { x: meta.defaultX, y: meta.defaultY }
  }
  if (window.innerWidth < 768) {
    return { x: 10, y: 40 }
  }
  const x = Math.max(
    16,
    Math.round((window.innerWidth - meta.defaultWidth) / 2),
  )
  const y = Math.min(meta.defaultY, Math.max(44, window.innerHeight - 480))
  return { x, y }
}

export default function App() {
  const [contextMenu, setContextMenu] = useState<{
    x: number
    y: number
  } | null>(null)
  const [themePreference, setThemePreference] = useState<ThemePreference>(
    () => {
      const saved = readStorage(STORAGE_KEYS.theme, "dark")
      if (saved === "light" || saved === "dark" || saved === "system") {
        return saved
      }
      return "dark"
    },
  )
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : true,
  )

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  const theme: "dark" | "light" =
    themePreference === "system"
      ? systemDark
        ? "dark"
        : "light"
      : themePreference

  const [wallpaperId, setWallpaperId] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.wallpaperId, WALLPAPERS[0].id)
    const valid =
      saved === "custom-image" || WALLPAPERS.some((w) => w.id === saved)
    return valid ? saved : WALLPAPERS[0].id
  })
  const [customImageUrl, setCustomImageUrl] = useState(() =>
    readStorage(STORAGE_KEYS.customImage, ""),
  )
  const [use24HourClock, setUse24HourClock] = useState(
    () => readStorage(STORAGE_KEYS.clock24h, "false") === "true",
  )

  const [topZ, setTopZ] = useState(10)
  const [windows, setWindows] = useState<WindowState[]>(() => {
    const pos = getCenteredPosition("about")
    return [
      {
        id: "about",
        x: pos.x,
        y: pos.y,
        zIndex: 10,
        minimized: false,
        maximized: false,
      },
    ]
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, themePreference)
    } catch {
      // ignore storage errors
    }
  }, [theme, themePreference])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wallpaperId, wallpaperId)
    } catch {
      // ignore storage errors
    }
  }, [wallpaperId])

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.clock24h,
        String(use24HourClock),
      )
    } catch {
      // ignore storage errors
    }
  }, [use24HourClock])

  const githubUrl =
    profileData.socialLinks.find((link) => link.name === "GitHub")?.url ??
    "https://github.com/dischargedbyai"

  const openWindow = useCallback(
    (id: WindowId) => {
      const nextZ = topZ + 1
      setTopZ(nextZ)

      setWindows((prev) => {
        const existing = prev.find((w) => w.id === id)
        if (existing) {
          return prev.map((w) =>
            w.id === id ? { ...w, minimized: false, zIndex: nextZ } : w,
          )
        }
        const pos = getCenteredPosition(id)
        const offset = (prev.length % 5) * 20
        return [
          ...prev,
          {
            id,
            x: Math.min(pos.x + offset, Math.max(10, window.innerWidth - 340)),
            y: Math.min(pos.y + offset, Math.max(36, window.innerHeight - 280)),
            zIndex: nextZ,
            minimized: false,
            maximized: false,
          },
        ]
      })
    },
    [topZ],
  )

  const focusWindow = useCallback(
    (id: WindowId) => {
      const nextZ = topZ + 1
      setTopZ(nextZ)
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w)),
      )
    },
    [topZ],
  )

  const moveWindow = useCallback((id: WindowId, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)))
  }, [])

  const minimizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)),
    )
  }, [])

  const toggleMaximizeWindow = useCallback(
    (id: WindowId) => {
      const nextZ = topZ + 1
      setTopZ(nextZ)
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id ? { ...w, maximized: !w.maximized, zIndex: nextZ } : w,
        ),
      )
    },
    [topZ],
  )

  const closeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => prev.filter((w) => w.id !== id))
  }, [])

  const arrangeWindows = useCallback(() => {
    setWindows((prev) =>
      prev.map((w, idx) => ({
        ...w,
        minimized: false,
        maximized: false,
        x: Math.min(
          100 + idx * 28,
          Math.max(10, window.innerWidth - WINDOW_META[w.id].defaultWidth - 16),
        ),
        y: Math.min(48 + idx * 28, Math.max(36, window.innerHeight - 280)),
      })),
    )
  }, [])

  const closeAllWindows = useCallback(() => {
    setWindows([])
  }, [])

  const nextWallpaper = useCallback(() => {
    const idx = WALLPAPERS.findIndex((w) => w.id === wallpaperId)
    const next = WALLPAPERS[(idx + 1) % WALLPAPERS.length]
    if (next) setWallpaperId(next.id)
  }, [wallpaperId])

  const handleUploadCustomImage = useCallback((dataUrl: string) => {
    setCustomImageUrl(dataUrl)
    setWallpaperId("custom-image")
    try {
      window.localStorage.setItem(STORAGE_KEYS.customImage, dataUrl)
    } catch {
      // ignore quota errors for large custom images
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setThemePreference((prev) =>
      prev === "dark" || (prev === "system" && systemDark) ? "light" : "dark",
    )
  }, [systemDark])

  const resetDesktop = useCallback(() => {
    setThemePreference("dark")
    setWallpaperId(WALLPAPERS[0].id)
    setCustomImageUrl("")
    setUse24HourClock(false)
    try {
      window.localStorage.removeItem(STORAGE_KEYS.customImage)
      window.localStorage.removeItem(STORAGE_KEYS.wallpaperId)
    } catch {
      // ignore storage errors
    }
    const pos = getCenteredPosition("about")
    setTopZ(10)
    setWindows([
      {
        id: "about",
        x: pos.x,
        y: pos.y,
        zIndex: 10,
        minimized: false,
        maximized: false,
      },
    ])
  }, [])

  const activeWindow =
    windows
      .filter((w) => !w.minimized)
      .sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null

  const handleDockClick = useCallback(
    (id: WindowId) => {
      const target = windows.find((w) => w.id === id)
      if (!target) {
        openWindow(id)
        return
      }
      if (target.minimized || activeWindow !== id) {
        openWindow(id)
      } else {
        minimizeWindow(id)
      }
    },
    [activeWindow, minimizeWindow, openWindow, windows],
  )

  const activePreset = WALLPAPERS.find((w) => w.id === wallpaperId)
  const wallpaperSrc =
    wallpaperId === "custom-image" && customImageUrl
      ? customImageUrl
      : (activePreset?.src ?? WALLPAPERS[0].src)

  function renderWindowContent(id: WindowId) {
    switch (id) {
      case "about":
        return (
          <ProfileHeader
            name={profileData.name}
            whoami={profileData.whoami}
            about={profileData.about}
            imageUrl={profileData.imageUrl}
            email={profileData.email}
            onOpenWindow={openWindow}
          />
        )
      case "projects":
        return <ProjectsSection projects={profileData.projects} />
      case "android":
        return <AndroidAppsSection apps={profileData.androidApps} />
      case "extensions":
        return <ExtensionsSection extensions={profileData.vsCodeExtensions} />
      case "experience":
        return <ExperienceSection experience={profileData.experience} />
      case "skills":
        return <SkillsSection skills={profileData.skills} />
      case "contact":
        return (
          <ContactSection
            email={profileData.email}
            socialLinks={profileData.socialLinks}
          />
        )
      case "settings":
        return (
          <SettingsSection
            theme={theme}
            themePreference={themePreference}
            wallpaperId={wallpaperId}
            customImageUrl={customImageUrl}
            use24HourClock={use24HourClock}
            onSelectTheme={setThemePreference}
            onSelectWallpaper={setWallpaperId}
            onUploadCustomImage={handleUploadCustomImage}
            onToggle24HourClock={() => setUse24HourClock((prev) => !prev)}
            onResetDesktop={resetDesktop}
          />
        )
    }
  }

  return (
    <div
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setContextMenu(null)
      }}
      onContextMenu={(e) => {
        const target = e.target as HTMLElement
        if (target.closest("header, nav, [role='menu']")) {
          e.preventDefault()
          setContextMenu(null)
          return
        }
        if (target.closest('[role="dialog"]')) {
          return
        }
        e.preventDefault()
        window.getSelection()?.removeAllRanges()
        setContextMenu({ x: e.clientX, y: e.clientY })
      }}
      className="relative h-dvh w-screen overflow-hidden mac-no-select"
    >
      {/* Resolution-Independent SVG Wallpaper Layer */}
      <img
        src={wallpaperSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover select-none"
      />
      <div
        aria-hidden="true"
        style={{ backgroundColor: "var(--mac-scrim)" }}
        className="pointer-events-none fixed inset-0 z-0 transition-colors duration-300"
      />

      {/* Top macOS Menu Bar */}
      <MacMenuBar
        name={profileData.name}
        avatarUrl={profileData.imageUrl}
        activeWindow={activeWindow}
        themePreference={themePreference}
        use24HourClock={use24HourClock}
        onOpenWindow={openWindow}
        onArrangeWindows={arrangeWindows}
        onNextWallpaper={nextWallpaper}
        onSelectTheme={setThemePreference}
      />

      {/* Mobile Home Screen App Grid (Dock is hidden on mobile) */}
      <div
        aria-label="Desktop apps"
        className={`md:hidden relative z-10 h-full overflow-y-auto pt-12 pb-8 px-4 mac-no-select transition-opacity duration-200 ${
          activeWindow ? "opacity-20 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="grid grid-cols-4 gap-x-3 gap-y-5 max-w-sm mx-auto">
          {DOCK_ORDER.map((id) => {
            const meta = WINDOW_META[id]
            return (
              <button
                key={id}
                type="button"
                onClick={() => openWindow(id)}
                className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform cursor-pointer focus:outline-none mac-no-select"
              >
                <MacAppIcon id={id} className="w-13 h-13" />
                <span className="text-[11px] font-medium text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] text-center leading-tight">
                  {meta.label}
                </span>
              </button>
            )
          })}

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform mac-no-select"
          >
            <div className="w-13 h-13 rounded-[22%] bg-linear-to-b from-neutral-700 to-neutral-900 border border-white/15 shadow-[0_4px_12px_rgba(0,0,0,0.35)] flex items-center justify-center text-white">
              <GitHubIcon className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-medium text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] text-center leading-tight">
              GitHub
            </span>
          </a>
        </div>
      </div>

      {/* Open Windows */}
      <main aria-label="Desktop workspace" className="relative z-20">
        {windows
          .filter((w) => !w.minimized)
          .map((win) => {
            const meta = WINDOW_META[win.id]
            return (
              <MacWindow
                key={win.id}
                title={meta.title}
                x={win.x}
                y={win.y}
                width={meta.defaultWidth}
                zIndex={win.zIndex}
                isActive={activeWindow === win.id}
                isMaximized={win.maximized}
                onFocus={() => focusWindow(win.id)}
                onMove={(x, y) => moveWindow(win.id, x, y)}
                onMinimize={() => minimizeWindow(win.id)}
                onToggleMaximize={() => toggleMaximizeWindow(win.id)}
                onClose={() => closeWindow(win.id)}
              >
                {renderWindowContent(win.id)}
              </MacWindow>
            )
          })}
      </main>

      {/* Right-Click Context Menu */}
      {contextMenu && (
        <MacContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          theme={theme}
          onClose={() => setContextMenu(null)}
          onOpenAbout={() => openWindow("about")}
          onNextWallpaper={nextWallpaper}
          onToggleTheme={toggleTheme}
          onArrangeWindows={arrangeWindows}
          onCloseAllWindows={closeAllWindows}
          onOpenSettings={() => openWindow("settings")}
        />
      )}

      {/* Floating Glass Dock */}
      <MacDock
        openWindows={windows.map((w) => ({
          id: w.id,
          minimized: w.minimized,
        }))}
        profile={profileData}
        githubUrl={githubUrl}
        onDockClick={handleDockClick}
      />
    </div>
  )
}
