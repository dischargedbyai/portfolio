import type { Project } from "../data/profile"

interface ProjectsSectionProps {
  projects: Project[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="animate-fade-up [animation-delay:40ms] motion-reduce:animate-none flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold tracking-tight text-(--fg)">
        Projects
      </h2>

      <div className="flex flex-col gap-3">
        {projects.map((project) => {
          const primaryLink = project.links[0]
          return (
            <a
              key={project.name}
              href={primaryLink?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group -mx-3.5 px-3.5 py-3.5 rounded-lg hover:bg-(--surface) transition-colors flex flex-col gap-2.5"
            >
              <h3 className="text-base font-medium text-(--fg) group-hover:text-(--accent) transition-colors">
                {project.name}
              </h3>

              <p className="text-sm sm:text-[15px] text-(--fg-secondary) leading-relaxed">
                {project.description}
              </p>

              <ul className="pt-0.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="text-xs text-neutral-200 bg-white/8 group-hover:bg-white/12 border border-(--border) px-2.5 py-1 rounded-md transition-colors"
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
