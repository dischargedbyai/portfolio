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
    <header className="frame-node border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
      <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between gap-8">
        <div className="flex flex-col gap-5">
          <span className="font-mono-code text-xs text-[var(--fg-muted)]">
            {whoami}
          </span>

          <h1 className="text-[clamp(36px,5.4vw,56px)] font-semibold tracking-[-0.03em] leading-[1.07] text-[var(--fg)]">
            {name}
          </h1>

          <p className="text-[16px] sm:text-[17px] text-[var(--fg-secondary)] leading-[1.47] tracking-[-0.022em] max-w-2xl">
            {about}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 h-9 px-4 rounded-none bg-[var(--fg)] text-[var(--bg)] text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <span>Get in touch</span>
            <ArrowUpRightIcon />
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-none border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] text-xs font-medium hover:bg-[var(--surface-raised)] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>

      <aside className="lg:col-span-4 bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <img
            src={imageUrl}
            alt={name}
            width={52}
            height={52}
            className="w-13 h-13 rounded-lg border border-[var(--border-strong)] object-cover"
          />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-[var(--fg)]">
              Unsafezero
            </span>
            <span className="font-mono-code text-xs text-[var(--fg-muted)]">
              {email}
            </span>
          </div>
        </div>

        <dl className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {specs.map((spec) => (
            <div
              key={spec.key}
              className="py-2.5 flex items-center justify-between gap-4 font-mono-code text-xs"
            >
              <dt className="text-[var(--fg-muted)]">{spec.key}</dt>
              <dd className="text-[var(--fg-secondary)] text-right">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </aside>
    </header>
  )
}
