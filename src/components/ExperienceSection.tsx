import type { Experience } from "../data/profile"

interface ExperienceSectionProps {
  experience: Experience[]
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <div className="lg:col-span-5 flex flex-col">
      <div className="px-6 sm:px-8 py-4 border-b border-(--border)">
        <h2 className="font-mono-code text-xs text-(--fg-muted)">
          Experience
        </h2>
      </div>

      <ol className="flex-1 divide-y divide-(--border)">
        {experience.map((exp) => (
          <li
            key={`${exp.company}-${exp.role}`}
            className="px-6 sm:px-8 py-6 flex flex-col gap-2"
          >
            <span className="font-mono-code text-xs text-(--fg-muted) tabular-nums">
              {exp.period}
            </span>

            <span className="text-base font-medium tracking-[-0.015em] text-(--fg)">
              {exp.role}
            </span>

            <span className="text-sm text-(--fg-secondary)">
              {exp.company}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
