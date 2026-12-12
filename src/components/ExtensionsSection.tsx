import type { Extension } from "../data/profile"

interface ExtensionsSectionProps {
  extensions: Extension[]
}

export function ExtensionsSection({ extensions }: ExtensionsSectionProps) {
  return (
    <section
      id="extensions"
      aria-label="VS Code Extensions"
      className="animate-fade-up [animation-delay:100ms] motion-reduce:animate-none flex flex-col gap-6"
    >
      <h2 className="text-base font-semibold tracking-[-0.02em] text-(--fg)">
        VS Code Extensions
      </h2>

      <div className="flex flex-col gap-7">
        {extensions.map((ext) => {
          const primaryLink = ext.links[0]
          return (
            <a
              key={ext.name}
              href={primaryLink?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-1.5"
            >
              <h3 className="text-[15px] font-medium tracking-[-0.015em] text-(--fg) group-hover:text-white transition-colors">
                {ext.name}
              </h3>

              <p className="text-sm text-(--fg-secondary) leading-relaxed">
                {ext.description}
              </p>
            </a>
          )
        })}
      </div>
    </section>
  )
}
