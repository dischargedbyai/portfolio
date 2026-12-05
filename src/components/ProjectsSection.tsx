import type { Project } from "../data/profile"
import { ArrowUpRightIcon } from "./Icons"

interface ProjectsSectionProps {
  projects: Project[]
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return url
  }
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [featured, ...rest] = projects

  return (
    <section
      aria-label="Projects"
      className="frame-node border-t border-[var(--border)]"
    >
      <div className="px-6 sm:px-10 py-4 border-b border-[var(--border)]">
        <h2 className="font-mono-code text-xs text-[var(--fg-muted)]">
          Projects
        </h2>
      </div>

      {featured && (
        <a
          href={featured.links[0]?.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group block border-b border-[var(--border)] p-6 sm:p-10 bg-[var(--bg)] hover:bg-[var(--surface)] transition-colors"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono-code text-[11px] text-[var(--accent)]">
                  Featured
                </span>
                <span className="text-[var(--fg-muted)]">·</span>
                <span className="font-mono-code text-xs text-[var(--fg-muted)]">
                  {featured.links[0] ? getHostname(featured.links[0].url) : ""}
                </span>
              </div>

              <h3 className="text-2xl sm:text-[28px] font-semibold tracking-[-0.024em] leading-[1.14] text-[var(--fg)] group-hover:text-white transition-colors">
                {featured.name}
              </h3>

              <p className="text-sm sm:text-[15px] text-[var(--fg-secondary)] leading-relaxed max-w-2xl">
                {featured.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col lg:items-end justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[var(--fg-secondary)] group-hover:text-[var(--accent)] transition-colors">
                <span>Visit project</span>
                <ArrowUpRightIcon />
              </span>

              <ul className="flex flex-wrap lg:justify-end gap-1.5">
                {featured.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono-code text-[11px] text-[var(--fg-secondary)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 rounded-none"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </a>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
        {rest.map((project) => {
          const primaryLink = project.links[0]
          return (
            <a
              key={project.name}
              href={primaryLink?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 sm:p-8 bg-[var(--bg)] hover:bg-[var(--surface)] transition-colors flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-code text-xs text-[var(--fg-muted)]">
                    {primaryLink ? getHostname(primaryLink.url) : ""}
                  </span>
                  <ArrowUpRightIcon className="w-4 h-4 text-[var(--fg-muted)] group-hover:text-[var(--accent)] transition-colors shrink-0" />
                </div>

                <h3 className="text-[21px] font-semibold tracking-[-0.022em] leading-[1.19] text-[var(--fg)]">
                  {project.name}
                </h3>

                <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">
                  {project.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono-code text-[11px] text-[var(--fg-secondary)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 rounded-none"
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
