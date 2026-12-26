import { TechIcon } from "./TechIcon"

interface SkillsSectionProps {
  skills: string[]
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
      {skills.map((skill) => (
        <li
          key={skill}
          className="rounded-xl bg-(--mac-control-bg) hover:bg-(--mac-control-hover) border border-(--mac-separator) px-3 py-2.5 flex items-center gap-2.5 text-xs sm:text-[13px] text-(--mac-label) transition-colors"
        >
          <TechIcon name={skill} className="w-4 h-4" />
          <span className="truncate">{skill}</span>
        </li>
      ))}
    </ul>
  )
}
