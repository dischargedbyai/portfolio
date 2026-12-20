import { useState } from "react"
import type { SocialLink } from "../data/profile"

interface ContactSectionProps {
  email: string
  socialLinks: SocialLink[]
}

export function ContactSection({ email, socialLinks }: ContactSectionProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="contact"
      aria-label="Contact and links"
      className="animate-fade-up [animation-delay:180ms] motion-reduce:animate-none flex flex-col gap-4"
    >
      <h2 className="text-lg font-semibold tracking-tight text-(--fg)">
        Contact
      </h2>

      <p className="text-sm sm:text-[15px] text-(--fg-secondary) leading-relaxed">
        Reach me at{" "}
        <a
          href={`mailto:${email}`}
          className="text-(--fg) hover:text-(--accent) transition-colors"
        >
          {email}
        </a>{" "}
        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
          className="text-xs sm:text-sm text-(--fg-muted) hover:text-(--accent) transition-colors cursor-pointer"
        >
          ({copied ? "copied" : "copy"})
        </button>
      </p>

      <ul className="flex flex-wrap gap-2">
        {socialLinks.map((social) => (
          <li key={social.name}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md bg-white/8 hover:bg-white/12 border border-(--border) px-3 py-1.5 text-[13px] text-neutral-200 hover:text-(--accent) transition-colors"
            >
              {social.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
