interface SkillsSectionProps {
  skills: string[]
}

interface SkillColumn {
  label: string
  items: string[]
}

const frontendSkills = new Set([
  "JavaScript",
  "TypeScript",
  "ReactJS",
  "NextJS",
  "NextAuth",
  "TailwindCSS",
  "Expo",
  "React Native",
  "React Query",
])

const backendSkills = new Set([
  "NodeJS",
  "BunJS",
  "ExpressJS",
  "Fastify",
  "Golang",
  "Gin",
  "GORM",
  "C++",
  "AS400",
  "RPGLE",
  "CLLE",
  "Ai SDK",
  "AI Providers",
  "AiML",
  "DSA",
])

export function SkillsSection({ skills }: SkillsSectionProps) {
  const columns: SkillColumn[] = [
    {
      label: "Frontend",
      items: skills.filter((skill) => frontendSkills.has(skill)),
    },
    {
      label: "Backend & Systems",
      items: skills.filter((skill) => backendSkills.has(skill)),
    },
    {
      label: "Data & Infrastructure",
      items: skills.filter(
        (skill) => !frontendSkills.has(skill) && !backendSkills.has(skill),
      ),
    },
  ]

  return (
    <section
      aria-label="Skills"
      className="frame-node border-t border-[var(--border)]"
    >
      <div className="px-6 sm:px-10 py-4 border-b border-[var(--border)]">
        <h2 className="font-mono-code text-xs text-[var(--fg-muted)]">
          Skills
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
        {columns.map((column) => (
          <div key={column.label} className="p-6 sm:p-8 flex flex-col gap-4">
            <span className="font-mono-code text-xs text-[var(--fg-muted)]">
              {column.label}
            </span>
            <ul className="flex flex-wrap gap-1.5">
              {column.items.map((skill) => (
                <li
                  key={skill}
                  className="font-mono-code text-xs text-[var(--fg-secondary)] bg-[var(--surface)] border border-[var(--border)] px-2.5 py-1 rounded-none"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
