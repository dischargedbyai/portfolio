import type { Project } from "../data/profile"

interface ProjectsSectionProps {
  projects: Project[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="animate-fade-up [animation-delay:50ms] motion-reduce:animate-none flex flex-col gap-6"
    >
      <h2 className="text-base font-semibold tracking-[-0.02em] text-(--fg)">
        Projects
      </h2>

      <div className="flex flex-col gap-8">
        {projects.map((project) => {
          const primaryLink = project.links[0]
          return (
            <a
              key={project.name}
              href={primaryLink?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2"
            >
              <h3 className="text-[15px] font-medium tracking-[-0.015em] text-(--fg) group-hover:text-white transition-colors">
                {project.name}
              </h3>

              <p className="text-sm text-(--fg-secondary) leading-relaxed">
                {project.description}
              </p>

              <ul className="pt-1 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono tracking-normal text-[11px] text-(--fg-secondary) bg-(--surface) border border-(--border) px-2.5 py-0.5 rounded-md"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </a>
          )
        })}
      </div>
    </section>
  )
}
