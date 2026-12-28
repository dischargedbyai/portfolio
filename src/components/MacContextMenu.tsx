import { useEffect, useRef } from "react"

interface MacContextMenuProps {
  x: number
  y: number
  theme: "dark" | "light"
  onClose: () => void
  onOpenAbout: () => void
  onNextWallpaper: () => void
  onToggleTheme: () => void
  onArrangeWindows: () => void
  onCloseAllWindows: () => void
  onOpenSettings: () => void
}

export function MacContextMenu({
  x,
  y,
  theme,
  onClose,
  onOpenAbout,
  onNextWallpaper,
  onToggleTheme,
  onArrangeWindows,
  onCloseAllWindows,
  onOpenSettings,
}: MacContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClose(e: MouseEvent | KeyboardEvent) {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return
      if (
        e instanceof MouseEvent &&
        menuRef.current?.contains(e.target as Node)
      ) {
        return
      }
      onClose()
    }

    document.addEventListener("mousedown", handleClose)
    document.addEventListener("keydown", handleClose)
    return () => {
      document.removeEventListener("mousedown", handleClose)
      document.removeEventListener("keydown", handleClose)
    }
  }, [onClose])

  const clampedX = Math.min(x, window.innerWidth - 216)
  const clampedY = Math.min(y, window.innerHeight - 260)

  const itemClass =
    "w-full px-3 py-1.5 rounded-md text-left text-xs text-(--mac-label) hover:bg-(--mac-accent) hover:text-white transition-colors cursor-pointer"

  return (
    <div
      ref={menuRef}
      role="menu"
      aria-label="Desktop context menu"
      style={{ top: Math.max(34, clampedY), left: Math.max(8, clampedX) }}
      className="fixed z-9999 mac-glass-menu border border-(--mac-border-strong) rounded-xl p-1.5 w-52 shadow-[0_18px_48px_rgba(0,0,0,0.35)] mac-no-select flex flex-col gap-0.5"
    >
      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onOpenAbout()
          onClose()
        }}
        className={itemClass}
      >
        Open About Me
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onArrangeWindows()
          onClose()
        }}
        className={itemClass}
      >
        Arrange Windows
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onCloseAllWindows()
          onClose()
        }}
        className={itemClass}
      >
        Close All Windows
      </button>

      <div className="my-1 mx-1.5 h-px bg-(--mac-separator)" />

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onToggleTheme()
          onClose()
        }}
        className={itemClass}
      >
        Switch to {theme === "dark" ? "Light" : "Dark"} Mode
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onNextWallpaper()
          onClose()
        }}
        className={itemClass}
      >
        Next Wallpaper
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onOpenSettings()
          onClose()
        }}
        className={`${itemClass} font-medium`}
      >
        Change Wallpaper...
      </button>
    </div>
  )
}
