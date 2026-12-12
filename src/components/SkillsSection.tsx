interface SkillsSectionProps {
  skills: string[]
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="animate-fade-up [animation-delay:170ms] motion-reduce:animate-none flex flex-col gap-5"
    >
      <h2 className="text-base font-semibold tracking-[-0.02em] text-(--fg)">
        Skills
      </h2>

      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="font-mono tracking-normal text-xs text-(--fg-secondary) bg-(--surface) border border-(--border) px-2.5 py-1 rounded-md"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}
