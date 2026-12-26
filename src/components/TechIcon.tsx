import { TECH_ICONS } from "../data/techIcons"

interface TechIconProps {
  name: string
  className?: string
}

export function TechIcon({ name, className = "w-3.5 h-3.5" }: TechIconProps) {
  const icon = TECH_ICONS[name]
  if (!icon) return null

  return (
    <svg
      viewBox={icon.v}
      className={`${className} shrink-0`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icon.b }}
    />
  )
}
