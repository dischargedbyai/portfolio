import type { Experience } from "../data/profile"

interface ExperienceSectionProps {
  experience: Experience[]
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="animate-fade-up [animation-delay:140ms] motion-reduce:animate-none flex flex-col gap-6"
    >
      <h2 className="text-base font-semibold tracking-[-0.02em] text-(--fg)">
        Experience
      </h2>

      <ol className="flex flex-col gap-5">
        {experience.map((exp) => (
          <li
            key={`${exp.company}-${exp.role}`}
            className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
          >
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-[15px] font-medium tracking-[-0.015em] text-(--fg)">
                {exp.role}
              </span>
              <span className="text-sm text-(--fg-secondary)">
                at {exp.company}
              </span>
            </div>

            <span className="font-mono tracking-normal text-xs text-(--fg-muted) tabular-nums shrink-0">
              {exp.period}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}
