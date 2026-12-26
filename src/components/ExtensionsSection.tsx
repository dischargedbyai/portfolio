import type { Extension } from "../data/profile"

interface ExtensionsSectionProps {
  extensions: Extension[]
}

export function ExtensionsSection({ extensions }: ExtensionsSectionProps) {
  return (
    <div className="flex flex-col gap-3">
      {extensions.map((ext) => {
        const primaryLink = ext.links[0]
        return (
          <a
            key={ext.name}
            href={primaryLink?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl bg-(--mac-control-bg) hover:bg-(--mac-control-hover) border border-(--mac-separator) hover:border-(--mac-border-strong) p-4 flex flex-col gap-1.5 transition-colors"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm sm:text-[15px] font-semibold text-(--mac-label-strong)">
                {ext.name}
              </h3>

              <span className="text-[11px] font-medium text-(--mac-secondary-label) group-hover:text-(--mac-label-strong) bg-(--mac-control-bg) border border-(--mac-separator) px-2 py-0.5 rounded-md transition-colors shrink-0">
                Marketplace
              </span>
            </div>

            <p className="text-xs sm:text-[13px] text-(--mac-secondary-label) leading-relaxed">
              {ext.description}
            </p>
          </a>
        )
      })}
    </div>
  )
}
