import { useState } from "react"
import type { SocialLink } from "../data/profile"
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "./Icons"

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
      aria-label="Contact and links"
      className="frame-node border-y border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]"
    >
      <div className="lg:col-span-5 p-6 sm:p-8 bg-[var(--surface)] flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="font-mono-code text-xs text-[var(--fg-muted)]">
            Contact
          </h2>
          <p className="text-xl font-medium tracking-[-0.025em] text-[var(--fg)]">
            Available for engineering work & collaborations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-none bg-[var(--fg)] text-[var(--bg)] font-mono-code text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <span>{email}</span>
            <ArrowUpRightIcon />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-none border border-[var(--border-strong)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-raised)] font-mono-code text-xs transition-colors cursor-pointer"
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>

      <ul className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3">
        {socialLinks.map((social) => (
          <li
            key={social.name}
            className="border-b border-r border-[var(--border)] -mb-px -mr-px"
          >
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full px-5 py-4 flex items-center justify-between gap-2 text-sm text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface)] transition-colors"
            >
              <span>{social.name}</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 text-[var(--fg-muted)] group-hover:text-[var(--accent)] transition-colors" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
