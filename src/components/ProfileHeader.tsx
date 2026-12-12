interface ProfileHeaderProps {
  name: string
  whoami: string
  about: string
  imageUrl: string
  email: string
}

export function ProfileHeader({
  name,
  whoami,
  about,
  imageUrl,
  email,
}: ProfileHeaderProps) {
  return (
    <header className="animate-fade-up motion-reduce:animate-none flex flex-col gap-7">
      <div className="flex items-center gap-4">
        <img
          src={imageUrl}
          alt={name}
          width={48}
          height={48}
          className="w-12 h-12 rounded-md object-cover border border-(--border) brightness-90 shrink-0 block"
        />

        <div className="flex flex-col gap-0.5">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-(--fg) leading-tight">
            {name}
          </h1>
          <p className="text-sm text-(--fg-secondary)">{whoami}</p>
        </div>
      </div>

      <p className="text-[15px] sm:text-base text-(--fg-secondary) leading-[1.72] tracking-[-0.012em]">
        {about}
      </p>

      <div>
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center h-9 px-4 rounded-md bg-white text-black text-xs font-medium hover:opacity-90 active:translate-y-px transition-all"
        >
          Get in touch
        </a>
      </div>
    </header>
  )
}
