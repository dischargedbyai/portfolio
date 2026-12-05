import { ArrowUpRightIcon } from "./Icons"

interface ProfileHeaderProps {
  name: string
  whoami: string
  about: string
  imageUrl: string
  email: string
  githubUrl: string
  currentCompany: string
}

export function ProfileHeader({
  name,
  whoami,
  about,
  imageUrl,
  email,
  githubUrl,
  currentCompany,
}: ProfileHeaderProps) {
  const specs = [
    { key: "role", value: whoami },
    { key: "aka", value: "Unsafezero" },
    { key: "github", value: "dischargedbyai" },
    { key: "org", value: currentCompany },
  ]

  return (
    <header className="frame-node border-t border-(--border) grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-(--border)">
      <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between gap-8">
        <div className="flex flex-col gap-5">
          <span className="font-mono-code text-xs text-(--fg-muted)">
            {whoami}
          </span>

          <h1 className="text-[clamp(36px,5.4vw,56px)] font-semibold tracking-[-0.03em] leading-[1.07] text-(--fg)">
            {name}
          </h1>

          <p className="text-base sm:text-[17px] text-(--fg-secondary) leading-[1.47] tracking-[-0.022em] max-w-2xl">
            {about}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 h-9 px-4 rounded-none bg-(--fg) text-(--bg) text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <span>Get in touch</span>
            <ArrowUpRightIcon />
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-none border border-(--border-strong) bg-(--surface) text-(--fg) text-xs font-medium hover:bg-(--surface-raised) transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>

      <aside className="lg:col-span-4 bg-(--surface) p-6 sm:p-8 flex flex-col justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <img
            src={imageUrl}
            alt={name}
            width={52}
            height={52}
            className="w-13 h-13 rounded-lg border border-(--border-strong) object-cover"
          />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-(--fg)">
              Unsafezero
            </span>
            <span className="font-mono-code text-xs text-(--fg-muted)">
              {email}
            </span>
          </div>
        </div>

        <dl className="divide-y divide-(--border) border-t border-(--border)">
          {specs.map((spec) => (
            <div
              key={spec.key}
              className="py-2.5 flex items-center justify-between gap-4 font-mono-code text-xs"
            >
              <dt className="text-(--fg-muted)">{spec.key}</dt>
              <dd className="text-(--fg-secondary) text-right">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </aside>
    </header>
  )
}
