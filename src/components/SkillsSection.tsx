interface SkillsSectionProps {
  skills: string[]
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="animate-fade-up [animation-delay:150ms] motion-reduce:animate-none flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold tracking-tight text-(--fg)">
        Skills
      </h2>

      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="text-[13px] text-neutral-200 hover:text-white bg-white/8 hover:bg-white/12 border border-(--border) px-3 py-1.5 rounded-md transition-colors"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}
