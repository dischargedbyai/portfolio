import { useEffect, useRef } from "react"

interface AsciiStageProps {
  dark: boolean
}

const RAMP = " .·:-=+*#%@"

export function AsciiStage({ dark }: AsciiStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0.5, y: 0.5, active: false })

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    let rafId = 0
    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    const cellW = 8.5
    const cellH = 14

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(300, Math.floor(rect.width))
      height = Math.max(210, Math.floor(rect.height))
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `500 12px "Geist Mono", "SFMono-Regular", Menlo, monospace`
      ctx.textBaseline = "top"
      cols = Math.floor(width / cellW)
      rows = Math.floor(height / cellH)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(container)

    const bgColor = dark ? "#0a0a0a" : "#ffffff"
    const baseRgb = dark ? [205, 205, 205] : [64, 64, 64]
    const accentRgb = dark ? [255, 255, 255] : [17, 17, 17]

    let t = 0
    let smoothMx = 0.5
    let smoothMy = 0.5

    const renderFrame = (dt: number) => {
      if (!prefersReducedMotion) {
        t += dt
      }

      const targetMx = mouseRef.current.active ? mouseRef.current.x : 0.5
      const targetMy = mouseRef.current.active ? mouseRef.current.y : 0.5
      smoothMx += (targetMx - smoothMx) * 0.08
      smoothMy += (targetMy - smoothMy) * 0.08

      ctx.fillStyle = bgColor
      ctx.fillRect(0, 0, width, height)

      const offsetX = (width - cols * cellW) * 0.5
      const offsetY = (height - rows * cellH) * 0.5

      const zBuf = new Float32Array(cols * rows)
      const lBuf = new Float32Array(cols * rows)

      const A = t * 0.72 + (smoothMy - 0.5) * 1.6
      const B = t * 0.44 + (smoothMx - 0.5) * 2.2
      const cosA = Math.cos(A)
      const sinA = Math.sin(A)
      const cosB = Math.cos(B)
      const sinB = Math.sin(B)

      const R1 = 1.0
      const R2 = 2.15
      const K2 = 5.6
      const scale = Math.min(cols * 0.58, rows * 1.15)
      const K1x = scale * 1.75
      const K1y = scale * 0.92

      for (let theta = 0; theta < 6.283; theta += 0.075) {
        const cost = Math.cos(theta)
        const sint = Math.sin(theta)
        for (let phi = 0; phi < 6.283; phi += 0.03) {
          const cosp = Math.cos(phi)
          const sinp = Math.sin(phi)

          const circleX = R2 + R1 * cost
          const circleY = R1 * sint

          const x =
            circleX * (cosB * cosp + sinA * sinB * sinp) -
            circleY * cosA * sinB
          const y =
            circleX * (sinB * cosp - sinA * cosB * sinp) +
            circleY * cosA * cosB
          const z = K2 + cosA * circleX * sinp + circleY * sinA
          const ooz = 1 / z

          const xp = Math.floor(cols * 0.5 + K1x * ooz * x)
          const yp = Math.floor(rows * 0.5 - K1y * ooz * y)

          if (xp >= 0 && xp < cols && yp >= 0 && yp < rows) {
            const L =
              cosp * cost * sinB -
              cosA * cost * sinp -
              sinA * sint +
              cosB * (cosA * sint - cost * sinA * sinp)

            const idx = xp + yp * cols
            if (ooz > zBuf[idx]) {
              zBuf[idx] = ooz
              lBuf[idx] = Math.max(0.08, (L + 1.35) / 2.7)
            }
          }
        }
      }

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = c + r * cols
          const lum = lBuf[idx]
          if (lum <= 0) continue

          const charIdx = Math.min(
            RAMP.length - 1,
            Math.floor(lum * (RAMP.length - 1)),
          )
          const ch = RAMP[charIdx]
          if (ch === " ") continue

          const nx = c / cols
          const ny = r / rows
          const dist = Math.hypot(nx - smoothMx, (ny - smoothMy) * 0.6)
          const cursorInfluence = mouseRef.current.active
            ? Math.max(0, 1 - dist * 3.4)
            : 0

          const accentMix = Math.min(
            1,
            Math.max(0, (lum - 0.72) * 2.2) + cursorInfluence * 0.75,
          )

          const cr = Math.round(
            baseRgb[0] + (accentRgb[0] - baseRgb[0]) * accentMix,
          )
          const cg = Math.round(
            baseRgb[1] + (accentRgb[1] - baseRgb[1]) * accentMix,
          )
          const cb = Math.round(
            baseRgb[2] + (accentRgb[2] - baseRgb[2]) * accentMix,
          )
          const alpha = Math.min(1, 0.22 + lum * 0.78)

          ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(2)})`
          ctx.fillText(ch, offsetX + c * cellW, offsetY + r * cellH)
        }
      }
    }

    let lastTime = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      renderFrame(dt)
      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [dark])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    }
  }

  const handlePointerLeave = () => {
    mouseRef.current.active = false
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="mt-6 h-[220px] w-full cursor-crosshair overflow-hidden select-none sm:h-[250px]"
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D ASCII torus"
        className="block h-full w-full"
      />
    </div>
  )
}
