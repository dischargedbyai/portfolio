import type { Experience } from "../data/profile"

interface ExperienceSectionProps {
  experience: Experience[]
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="animate-fade-up [animation-delay:120ms] motion-reduce:animate-none flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold tracking-tight text-(--fg)">
        Experience
      </h2>

      <ol className="flex flex-col gap-4">
        {experience.map((exp) => (
          <li
            key={`${exp.company}-${exp.role}`}
            className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
          >
            <div className="flex flex-wrap items-baseline gap-x-3">
              <span className="text-base font-medium text-(--fg)">
                {exp.role}
              </span>
              <span className="text-sm text-(--fg-secondary)">
                {exp.company}
              </span>
            </div>

            <span className="text-xs sm:text-sm text-(--fg-muted) tabular-nums shrink-0">
              {exp.period}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
