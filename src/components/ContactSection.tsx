import { useEffect, useRef, useState } from "react"
import type { SocialLink } from "../data/profile"

interface ContactSectionProps {
  email: string
  socialLinks: SocialLink[]
}

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to execCommand fallback
    }
  }

  try {
    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.setAttribute("readonly", "")
    textarea.style.position = "fixed"
    textarea.style.top = "-9999px"
    textarea.style.left = "-9999px"
    textarea.style.opacity = "0"
    document.body.appendChild(textarea)
    textarea.focus()
    textarea.select()
    textarea.setSelectionRange(0, text.length)
    const ok = document.execCommand("copy")
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export function ContactSection({ email, socialLinks }: ContactSectionProps) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  async function handleCopyEmail() {
    const ok = await copyText(email)
    if (!ok) return
    setCopied(true)
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false)
      timerRef.current = null
    }, 1800)
  }

  return (
    <div className="flex flex-col gap-5 text-(--mac-label)">
      <div className="rounded-xl bg-(--mac-control-bg) border border-(--mac-separator) p-4 flex flex-col gap-3">
        <p className="text-sm text-(--mac-secondary-label) leading-relaxed">
          Reach out directly by email or connect on any platform below.
        </p>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center justify-center h-9 px-4 rounded-xl bg-(--mac-cta-bg) text-(--mac-cta-fg) text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            {email}
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center h-9 px-3.5 rounded-xl bg-(--mac-control-bg) hover:bg-(--mac-control-hover) border border-(--mac-separator) text-xs font-medium text-(--mac-label) transition-colors cursor-pointer"
          >
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {socialLinks.map((social) => (
          <li key={social.name}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-9 rounded-xl bg-(--mac-control-bg) hover:bg-(--mac-control-hover) border border-(--mac-separator) hover:border-(--mac-border-strong) text-xs font-medium text-(--mac-label) transition-colors"
            >
              {social.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
