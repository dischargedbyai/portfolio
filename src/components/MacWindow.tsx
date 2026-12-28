import { memo, useEffect, useRef, useState, type ReactNode } from "react"

interface MacWindowProps {
  title: string
  x: number
  y: number
  width: number
  zIndex: number
  isActive: boolean
  isMaximized: boolean
  onFocus: () => void
  onMove: (x: number, y: number) => void
  onMinimize: () => void
  onToggleMaximize: () => void
  onClose: () => void
  children: ReactNode
}

export const MacWindow = memo(function MacWindow({
  title,
  x,
  y,
  width,
  zIndex,
  isActive,
  isMaximized,
  onFocus,
  onMove,
  onMinimize,
  onToggleMaximize,
  onClose,
  children,
}: MacWindowProps) {
  const [dragging, setDragging] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false,
  )
  const dragRef = useRef<{
    startX: number
    startY: number
    origX: number
    origY: number
  } | null>(null)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (isMaximized) return
    if ((e.target as HTMLElement).closest("button")) return
    onFocus()
    setDragging(true)
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: x,
      origY: y,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return
    const dx = e.clientX - dragRef.current.startX
    const dy = e.clientY - dragRef.current.startY
    const renderedWidth = Math.min(width, window.innerWidth - 20)
    const nextX = Math.max(
      -renderedWidth + 120,
      Math.min(window.innerWidth - 120, dragRef.current.origX + dx),
    )
    const nextY = Math.max(
      32,
      Math.min(
        window.innerHeight - (isMobile ? 100 : 160),
        dragRef.current.origY + dy,
      ),
    )
    onMove(nextX, nextY)
  }

  function handlePointerUp() {
    dragRef.current = null
    setDragging(false)
  }

  const safeY = Math.max(32, y)
  const bottomClearance = isMobile ? 16 : 92

  const style: React.CSSProperties = isMaximized
    ? {
        top: 28,
        left: 0,
        width: "100vw",
        height: isMobile ? "calc(100dvh - 28px)" : "calc(100dvh - 108px)",
        transform: "translate3d(0, 0, 0)",
        boxShadow: isActive
          ? "var(--mac-shadow-active)"
          : "var(--mac-shadow-inactive)",
        zIndex,
      }
    : {
        top: 0,
        left: 0,
        width: `min(${width}px, calc(100vw - 20px))`,
        maxHeight: `calc(100dvh - ${safeY}px - ${bottomClearance}px)`,
        transform: `translate3d(${x}px, ${safeY}px, 0)`,
        willChange: dragging ? "transform" : undefined,
        boxShadow: isActive
          ? "var(--mac-shadow-active)"
          : "var(--mac-shadow-inactive)",
        zIndex,
      }

  return (
    <div
      role="dialog"
      aria-label={title}
      onMouseDown={onFocus}
      style={style}
      className={`fixed mac-glass animate-window-in motion-reduce:animate-none flex flex-col overflow-hidden border transition-shadow duration-200 ${
        isMaximized ? "rounded-none" : "rounded-2xl"
      } ${
        isActive
          ? "border-(--mac-border-strong)"
          : "border-(--mac-separator)"
      }`}
    >
      {/* Title Bar */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onDoubleClick={onToggleMaximize}
        className={`h-10 px-4 flex items-center justify-between border-b border-(--mac-separator) shrink-0 mac-no-select touch-none ${
          isMaximized ? "cursor-default" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        <div className="group/lights flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className={`w-3 h-3 rounded-full flex items-center justify-center border border-black/20 transition-colors cursor-pointer ${
              isActive
                ? "bg-[#ff5f57]"
                : "bg-(--mac-control-hover) group-hover/lights:bg-[#ff5f57]"
            }`}
          >
            <svg
              viewBox="0 0 8 8"
              fill="none"
              className="w-2 h-2 text-[#4d0000] opacity-0 group-hover/lights:opacity-100 transition-opacity duration-100"
              aria-hidden="true"
            >
              <path
                d="M1.75 1.75 6.25 6.25M6.25 1.75 1.75 6.25"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={onMinimize}
            aria-label={`Minimize ${title}`}
            className={`w-3 h-3 rounded-full flex items-center justify-center border border-black/20 transition-colors cursor-pointer ${
              isActive
                ? "bg-[#febc2e]"
                : "bg-(--mac-control-hover) group-hover/lights:bg-[#febc2e]"
            }`}
          >
            <svg
              viewBox="0 0 8 8"
              fill="none"
              className="w-2 h-2 text-[#995700] opacity-0 group-hover/lights:opacity-100 transition-opacity duration-100"
              aria-hidden="true"
            >
              <path
                d="M1.5 4h5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={onToggleMaximize}
            aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
            className={`w-3 h-3 rounded-full flex items-center justify-center border border-black/20 transition-colors cursor-pointer ${
              isActive
                ? "bg-[#28c840]"
                : "bg-(--mac-control-hover) group-hover/lights:bg-[#28c840]"
            }`}
          >
            <svg
              viewBox="0 0 8 8"
              fill="none"
              className="w-2 h-2 text-[#006500] opacity-0 group-hover/lights:opacity-100 transition-opacity duration-100"
              aria-hidden="true"
            >
              <path
                d="M1.75 4h4.5M4 1.75v4.5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <span className="text-xs font-medium text-(--mac-label) tracking-tight truncate px-3">
          {title}
        </span>

        <div className="w-13 shrink-0" aria-hidden="true" />
      </div>

      {/* Scrollable Body */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 select-text [-webkit-touch-callout:default]">
        {children}
      </div>
    </div>
  )
})
