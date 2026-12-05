import type { Extension } from "../data/profile"
import { ArrowUpRightIcon } from "./Icons"

interface ExtensionsSectionProps {
  extensions: Extension[]
}

export function ExtensionsSection({ extensions }: ExtensionsSectionProps) {
  return (
    <div className="lg:col-span-7 flex flex-col">
      <div className="px-6 sm:px-8 py-4 border-b border-[var(--border)]">
        <h2 className="font-mono-code text-xs text-[var(--fg-muted)]">
          VS Code Extensions
        </h2>
      </div>

      <div className="flex-1 divide-y divide-[var(--border)]">
        {extensions.map((ext) => {
          const primaryLink = ext.links[0]
          return (
            <a
              key={ext.name}
              href={primaryLink?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block px-6 sm:px-8 py-5 hover:bg-[var(--surface)] transition-colors"
            >
              <div className="flex items-center justify-between gap-4 mb-1.5">
                <h3 className="text-base font-medium tracking-[-0.015em] text-[var(--fg)]">
                  {ext.name}
                </h3>
                <span className="inline-flex items-center gap-1 font-mono-code text-xs text-[var(--fg-muted)] group-hover:text-[var(--accent)] transition-colors shrink-0">
                  <span>{primaryLink?.name ?? "Marketplace"}</span>
                  <ArrowUpRightIcon />
                </span>
              </div>

              <p className="text-sm text-[var(--fg-secondary)] leading-relaxed">
                {ext.description}
              </p>
            </a>
          )
        })}
      </div>
    </div>
  )
}
