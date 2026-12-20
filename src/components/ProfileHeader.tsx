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
    <header className="animate-fade-up motion-reduce:animate-none flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <img
          src={imageUrl}
          alt={name}
          width={56}
          height={56}
          className="w-14 h-14 rounded-md object-cover border border-(--border) shrink-0 block"
        />

        <div className="flex flex-col gap-1">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-(--fg) leading-tight">
            {name}
          </h1>
          <p className="text-sm text-(--fg-secondary)">{whoami}</p>
        </div>
      </div>

      <p className="text-[15px] sm:text-base text-(--fg-secondary) leading-[1.75]">
        {about}
      </p>

      <div>
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center justify-center h-9 px-4 rounded-md bg-white text-black text-sm font-medium hover:opacity-90 active:translate-y-px transition-all"
        >
          Get in touch
        </a>
      </div>
    </header>
  )
}
