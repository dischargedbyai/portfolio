import type { Project } from "../data/profile"
import { TechIcon } from "./TechIcon"

interface ProjectsSectionProps {
  projects: Project[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      {projects.map((project) => {
        const primaryLink = project.links[0]
        return (
          <a
            key={project.name}
            href={primaryLink?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl bg-(--mac-control-bg) hover:bg-(--mac-control-hover) border border-(--mac-separator) hover:border-(--mac-border-strong) p-4 flex flex-col justify-between gap-4 transition-colors"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm sm:text-[15px] font-semibold text-(--mac-label-strong)">
                  {project.name}
                </h3>
                <span className="text-[11px] font-medium text-(--mac-secondary-label) group-hover:text-(--mac-label-strong) bg-(--mac-control-bg) border border-(--mac-separator) px-2 py-0.5 rounded-md transition-colors shrink-0">
                  Open
                </span>
              </div>

              <p className="text-xs sm:text-[13px] text-(--mac-secondary-label) leading-relaxed">
                {project.description}
              </p>
            </div>

            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-1.5 text-[11px] text-(--mac-label) bg-(--mac-control-bg) border border-(--mac-separator) px-2 py-0.5 rounded-md"
                >
                  <TechIcon name={tech} className="w-3 h-3" />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </a>
        )
      })}
    </div>
  )
}
