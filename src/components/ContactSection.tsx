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
      className="animate-fade-up [animation-delay:200ms] motion-reduce:animate-none flex flex-col gap-5"
    >
      <h2 className="text-base font-semibold tracking-[-0.02em] text-(--fg)">
        Contact
      </h2>

      <p className="text-sm text-(--fg-secondary) leading-relaxed">
        Available for engineering work and collaborations. Reach me directly at{" "}
        <a
          href={`mailto:${email}`}
          className="text-(--fg) hover:opacity-75 transition-opacity"
        >
          {email}
        </a>{" "}
        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
          className="font-mono tracking-normal text-xs text-(--fg-muted) hover:text-(--fg) transition-colors cursor-pointer ml-1"
        >
          ({copied ? "copied" : "copy"})
        </button>
        .
      </p>

      <ul className="pt-1 flex flex-wrap gap-x-5 gap-y-2.5">
        {socialLinks.map((social) => (
          <li key={social.name}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-(--fg-secondary) hover:text-(--fg) transition-colors"
            >
              {social.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
