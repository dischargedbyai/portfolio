import type { AndroidApp } from "../data/profile"

interface AndroidAppsSectionProps {
  apps: AndroidApp[]
}

export function AndroidAppsSection({ apps }: AndroidAppsSectionProps) {
  return (
    <section
      id="android-apps"
      aria-label="Android Applications"
      className="animate-fade-up [animation-delay:60ms] motion-reduce:animate-none flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold tracking-tight text-(--fg)">
        Android Apps
      </h2>

      <div className="flex flex-col gap-3">
        {apps.map((app) => (
          <a
            key={app.name}
            href={app.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group -mx-3.5 px-3.5 py-3.5 rounded-lg hover:bg-(--surface) transition-colors flex flex-col gap-2.5"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-base font-medium text-(--fg) group-hover:text-(--accent) transition-colors">
                {app.name}
              </h3>

              <span className="text-xs text-(--fg-muted) group-hover:text-(--accent) transition-colors shrink-0">
                Download APK
              </span>
            </div>

            <p className="text-sm sm:text-[15px] text-(--fg-secondary) leading-relaxed">
              {app.description}
            </p>

            <ul className="pt-0.5 flex flex-wrap gap-2">
              {app.stack.map((tech) => (
                <li
                  key={tech}
                  className="text-xs text-neutral-200 bg-white/8 group-hover:bg-white/12 border border-(--border) px-2.5 py-1 rounded-md transition-colors"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </a>
        ))}
      </div>
    </section>
  )
}
