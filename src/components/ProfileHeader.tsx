import type { WindowId } from "../data/windows"

interface ProfileHeaderProps {
  name: string
  whoami: string
  about: string
  imageUrl: string
  email: string
  onOpenWindow: (id: WindowId) => void
}

export function ProfileHeader({
  name,
  whoami,
  about,
  imageUrl,
  email,
  onOpenWindow,
}: ProfileHeaderProps) {
  return (
    <div className="flex flex-col gap-6 text-(--mac-label)">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={imageUrl}
            alt={name}
            width={64}
            height={64}
            fetchPriority="high"
            decoding="async"
            className="w-16 h-16 rounded-2xl object-cover border border-(--mac-border-strong) shadow-md shrink-0 block"
          />

          <div className="flex flex-col gap-0.5">
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-(--mac-label-strong) leading-tight">
              {name}
            </h1>
            <p className="text-sm text-(--mac-secondary-label)">{whoami}</p>
          </div>
        </div>

        <a
          href={`mailto:${email}`}
          className="inline-flex items-center justify-center self-start sm:self-auto h-9 px-4 rounded-xl bg-(--mac-cta-bg) text-(--mac-cta-fg) text-xs font-semibold hover:opacity-90 active:scale-98 transition-all shrink-0"
        >
          Get in touch
        </a>
      </div>

      <p className="text-sm sm:text-[15px] text-(--mac-secondary-label) leading-relaxed">
        {about}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {(
          [
            { id: "projects", label: "Web Projects" },
            { id: "android", label: "Android Apps" },
            { id: "extensions", label: "VS Code" },
            { id: "experience", label: "Experience" },
            { id: "skills", label: "Skills" },
            { id: "settings", label: "Settings" },
          ] as Array<{ id: WindowId; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenWindow(item.id)}
            className="h-9 px-3 rounded-xl bg-(--mac-control-bg) hover:bg-(--mac-control-hover) border border-(--mac-separator) hover:border-(--mac-border-strong) text-xs font-medium text-(--mac-label) transition-colors cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}
