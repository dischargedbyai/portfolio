import { useRef } from "react"
import { WALLPAPERS } from "../data/wallpapers"
import type { ThemePreference } from "./MacMenuBar"

interface SettingsSectionProps {
  theme: "dark" | "light"
  themePreference: ThemePreference
  wallpaperId: string
  customImageUrl: string
  use24HourClock: boolean
  onSelectTheme: (theme: ThemePreference) => void
  onSelectWallpaper: (id: string) => void
  onUploadCustomImage: (dataUrl: string) => void
  onToggle24HourClock: () => void
  onResetDesktop: () => void
}

export function SettingsSection({
  theme,
  themePreference,
  wallpaperId,
  customImageUrl,
  use24HourClock,
  onSelectTheme,
  onSelectWallpaper,
  onUploadCustomImage,
  onToggle24HourClock,
  onResetDesktop,
}: SettingsSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const activePreset = WALLPAPERS.find((w) => w.id === wallpaperId)
  const previewSrc =
    wallpaperId === "custom-image" && customImageUrl
      ? customImageUrl
      : (activePreset?.src ?? WALLPAPERS[0].src)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUploadCustomImage(reader.result)
      }
    }
    reader.readAsDataURL(file)
    e.target.value = ""
  }

  return (
    <div className="flex flex-col gap-5 text-(--mac-label) mac-no-select">
      {/* Appearance Switcher */}
      <div className="flex flex-col gap-2.5">
        <span className="text-xs font-medium text-(--mac-secondary-label)">
          Appearance
        </span>

        <div className="grid grid-cols-3 gap-2.5">
          {(
            [
              {
                id: "light",
                label: "Light",
                winBg: "bg-[#f6f6f6]",
                barBg: "bg-white/85",
                lineBg: "bg-black/15",
              },
              {
                id: "dark",
                label: "Dark",
                winBg: "bg-[#1e1e1e]",
                barBg: "bg-[#2c2c2e]",
                lineBg: "bg-white/20",
              },
              {
                id: "system",
                label: "System",
                winBg: "bg-[#1e1e1e]",
                barBg: "bg-neutral-500/35",
                lineBg: "bg-white/35",
              },
            ] as const
          ).map((mode) => {
            const isSelected = themePreference === mode.id
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onSelectTheme(mode.id)}
                className="flex flex-col items-start gap-1.5 cursor-pointer focus:outline-none"
              >
                <div
                  className={`relative overflow-hidden w-full h-16 rounded-xl p-2 flex flex-col justify-between border-2 transition-colors ${mode.winBg} ${
                    isSelected
                      ? "border-(--mac-accent)"
                      : "border-(--mac-separator)"
                  }`}
                >
                  {mode.id === "system" && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[#f6f6f6]"
                    />
                  )}
                  <div className="relative flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff5f57]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#febc2e]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#28c840]" />
                  </div>
                  <div
                    className={`relative h-5 rounded-md ${mode.barBg} p-1.5 flex items-center gap-1.5`}
                  >
                    <div className={`h-1.5 w-10 rounded-full ${mode.lineBg}`} />
                    <div className={`h-1.5 w-6 rounded-full ${mode.lineBg}`} />
                  </div>
                </div>
                <span
                  className={`text-xs ${
                    isSelected
                      ? "text-(--mac-label-strong) font-semibold"
                      : "text-(--mac-secondary-label)"
                  }`}
                >
                  {mode.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Live Desktop Preview */}
      <div className="relative h-32 w-full rounded-xl overflow-hidden border border-(--mac-separator) bg-[#080c18]">
        <img
          src={previewSrc}
          alt="Selected wallpaper preview"
          className="w-full h-full object-cover block"
        />
        <div
          className={`absolute top-0 inset-x-0 h-4 border-b border-white/10 ${
            theme === "dark" ? "bg-black/45" : "bg-white/60"
          }`}
        />
        <div
          className={`absolute bottom-2 left-1/2 -translate-x-1/2 h-4 w-24 rounded-md border border-white/20 ${
            theme === "dark" ? "bg-black/50" : "bg-white/65"
          }`}
        />
      </div>

      {/* SVG Wallpapers Grid */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-(--mac-secondary-label)">
            Wallpapers
          </span>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="h-7 px-3 rounded-lg bg-(--mac-control-bg) hover:bg-(--mac-control-hover) border border-(--mac-separator) text-xs font-medium text-(--mac-label) transition-colors cursor-pointer"
          >
            Upload Image...
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {WALLPAPERS.map((wp) => {
            const isSelected = wallpaperId === wp.id
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => onSelectWallpaper(wp.id)}
                className="group flex flex-col gap-1.5 text-left cursor-pointer focus:outline-none"
              >
                <div
                  className={`aspect-video w-full rounded-lg overflow-hidden border-2 transition-colors ${
                    isSelected
                      ? "border-(--mac-accent)"
                      : "border-(--mac-separator) group-hover:border-(--mac-border-strong)"
                  }`}
                >
                  <img
                    src={wp.src}
                    alt={wp.name}
                    className="w-full h-full object-cover block"
                  />
                </div>
                <span
                  className={`text-[11px] truncate ${
                    isSelected
                      ? "text-(--mac-label-strong) font-medium"
                      : "text-(--mac-secondary-label)"
                  }`}
                >
                  {wp.name}
                </span>
              </button>
            )
          })}

          {customImageUrl && (
            <button
              type="button"
              onClick={() => onSelectWallpaper("custom-image")}
              className="group flex flex-col gap-1.5 text-left cursor-pointer focus:outline-none"
            >
              <div
                className={`aspect-video w-full rounded-lg overflow-hidden border-2 transition-colors ${
                  wallpaperId === "custom-image"
                    ? "border-(--mac-accent)"
                    : "border-(--mac-separator) group-hover:border-(--mac-border-strong)"
                }`}
              >
                <img
                  src={customImageUrl}
                  alt="Custom wallpaper"
                  className="w-full h-full object-cover block"
                />
              </div>
              <span
                className={`text-[11px] truncate ${
                  wallpaperId === "custom-image"
                    ? "text-(--mac-label-strong) font-medium"
                    : "text-(--mac-secondary-label)"
                }`}
              >
                Custom Image
              </span>
            </button>
          )}
        </div>
      </div>

      {/* System Controls */}
      <div className="rounded-xl bg-(--mac-control-bg) border border-(--mac-separator) p-3.5 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={use24HourClock}
            aria-label="24-hour menu bar clock"
            onClick={onToggle24HourClock}
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-200 cursor-pointer ${
              use24HourClock
                ? "bg-(--mac-accent) border-transparent"
                : "bg-(--mac-control-hover) border-(--mac-separator)"
            }`}
          >
            <span
              aria-hidden="true"
              className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                use24HourClock ? "translate-x-4.5" : "translate-x-0.5"
              }`}
            />
          </button>
          <span
            onClick={onToggle24HourClock}
            className="text-xs text-(--mac-label) select-none cursor-pointer"
          >
            24-hour menu bar clock
          </span>
        </div>

        <button
          type="button"
          onClick={onResetDesktop}
          className="h-7 px-3 rounded-lg bg-(--mac-control-bg) hover:bg-(--mac-control-hover) border border-(--mac-separator) text-xs text-(--mac-label) transition-colors cursor-pointer shrink-0"
        >
          Reset Desktop
        </button>
      </div>
    </div>
  )
}
