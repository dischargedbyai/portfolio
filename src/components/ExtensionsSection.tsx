import type { Extension } from "../data/profile"

interface ExtensionsSectionProps {
  extensions: Extension[]
}

export function ExtensionsSection({ extensions }: ExtensionsSectionProps) {
  return (
    <section
      id="extensions"
      aria-label="VS Code Extensions"
      className="animate-fade-up [animation-delay:80ms] motion-reduce:animate-none flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold tracking-tight text-(--fg)">
        VS Code Extensions
      </h2>

      <div className="flex flex-col gap-2.5">
        {extensions.map((ext) => {
          const primaryLink = ext.links[0]
          return (
            <a
              key={ext.name}
              href={primaryLink?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group -mx-3.5 px-3.5 py-3.5 rounded-lg hover:bg-(--surface) transition-colors flex flex-col gap-1.5"
            >
              <h3 className="text-base font-medium text-(--fg) group-hover:text-(--accent) transition-colors">
                {ext.name}
              </h3>

              <p className="text-sm sm:text-[15px] text-(--fg-secondary) leading-relaxed">
                {ext.description}
              </p>
            </a>
          )
        })}
      </div>
    </section>
  )
}
