import type { Experience } from "../data/profile"

interface ExperienceSectionProps {
  experience: Experience[]
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <ol className="flex flex-col gap-3">
      {experience.map((exp, index) => (
        <li
          key={`${exp.company}-${exp.role}`}
          className="rounded-xl bg-(--mac-control-bg) border border-(--mac-separator) p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
        >
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-[15px] font-semibold text-(--mac-label-strong)">
                {exp.role}
              </span>
              {index === 0 && (
                <span className="text-[10px] font-medium text-(--mac-label) bg-(--mac-control-hover) px-2 py-0.5 rounded-full">
                  Current
                </span>
              )}
            </div>
            <span className="text-xs sm:text-sm text-(--mac-secondary-label)">
              {exp.company}
            </span>
          </div>

          <span className="font-mono text-xs text-(--mac-tertiary-label) tabular-nums shrink-0">
            {exp.period}
          </span>
        </li>
      ))}
    </ol>
  )
}
