import { useCallback, useEffect, useState } from "react"
import { AsciiStage } from "./components/AsciiStage"
import { TechIcon } from "./components/TechIcon"
import { profileData } from "./data/profile"

const SHORT_SUMMARIES: Record<string, string> = {
  Clockedin: "Coding time tracker with language breakdowns.",
  Unexpanse: "Personal expense tracker with analytics.",
  Iconly: "Theme-aware developer SVG icon library.",
  MoggKit: "Deterministic pixelated avatar URL generator.",
  KagazKit: "Offline PDF, image, and document toolkit.",
  FeedCut: "Native Android focus app to stop doomscrolling.",
  "Unexpanse-apk": "Offline Android expense and budget tracker.",
  Roll35: "Offline 35mm GPU film camera with 8 stocks.",
  Strip: "Offline multi-slide carousel canvas maker.",
  WakeLog: "Offline Android permission and wakeup auditor.",
  "Unsafe Dark": "Matte black dark theme for VS Code.",
  "ClockedIn Time Tracker": "VS Code coding time, streaks, and leaderboards.",
  "PDF & Word Viewer": "Lightweight offline PDF and .docx viewer.",
}

export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return true
    const saved = window.localStorage.getItem("ascii-theme")
    if (saved) return saved === "dark"
    return true
  })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", dark)
    window.localStorage.setItem("ascii-theme", dark ? "dark" : "light")
  }, [dark])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profileData.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profileData.email}`
    }
  }, [])

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <main className="mx-auto max-w-[720px] px-6 pt-8 pb-16 sm:pt-12 sm:pb-20">
        {/* Header & Intro */}
        <header className="animate-enter" style={{ animationDelay: "0ms" }}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={profileData.imageUrl}
                alt={profileData.name}
                width={40}
                height={40}
                className="h-10 w-10 rounded-md object-cover"
              />
              <div>
                <h1 className="text-[22px] leading-snug font-semibold tracking-[-0.02em] text-[var(--fg)] sm:text-[24px]">
                  {profileData.name}
                </h1>
                <p className="font-mono text-[12.5px] leading-snug text-[var(--fg-subtle)]">
                  @unsafezero
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              className="cursor-pointer font-mono text-[12px] text-[var(--fg-subtle)] transition-colors hover:text-[var(--fg)]"
            >
              [{dark ? "light" : "dark"}]
            </button>
          </div>

          <p className="mt-6 text-[15px] leading-[1.68] text-[var(--fg-muted)]">
            Software Engineer building software that works cleanly and
            efficiently across web apps, offline Android tools, and VS Code
            extensions.
          </p>

          {/* Single borderless interactive ASCII canvas */}
          <AsciiStage dark={dark} />
        </header>

        {/* Web */}
        <section
          aria-label="Web"
          className="animate-enter mt-14"
          style={{ animationDelay: "60ms" }}
        >
          <h2 className="mb-3.5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-[21px]">
            Web projects
          </h2>

          <div className="flex flex-col gap-0.5">
            {profileData.projects.map((project) => (
              <a
                key={project.name}
                href={project.links[0]?.url}
                target="_blank"
                rel="noreferrer"
                className="hover-card-row -mx-3 flex flex-col justify-between gap-1 px-3 py-2.5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="shrink-0 font-mono text-[14px] font-medium tracking-[-0.005em] text-[var(--fg)]">
                  {project.name}
                </span>
                <span className="text-[13.5px] text-[var(--fg-muted)] sm:text-right">
                  {SHORT_SUMMARIES[project.name] ?? project.description}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Android apps */}
        <section
          aria-label="Android apps"
          className="animate-enter mt-14"
          style={{ animationDelay: "100ms" }}
        >
          <h2 className="mb-3.5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-[21px]">
            Android apps
          </h2>

          <div className="flex flex-col gap-0.5">
            {profileData.androidApps.map((app) => {
              const summaryKey =
                app.name === "Unexpanse" ? "Unexpanse-apk" : app.name
              return (
                <a
                  key={app.name}
                  href={app.downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-card-row -mx-3 flex flex-col justify-between gap-1 px-3 py-2.5 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="shrink-0 font-mono text-[14px] font-medium tracking-[-0.005em] text-[var(--fg)]">
                    {app.name}
                  </span>
                  <span className="text-[13.5px] text-[var(--fg-muted)] sm:text-right">
                    {SHORT_SUMMARIES[summaryKey] ?? app.description}
                  </span>
                </a>
              )
            })}
          </div>
        </section>

        {/* VS Code extensions */}
        <section
          aria-label="VS Code extensions"
          className="animate-enter mt-14"
          style={{ animationDelay: "140ms" }}
        >
          <h2 className="mb-3.5 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-[21px]">
            VS Code extensions
          </h2>

          <div className="flex flex-col gap-0.5">
            {profileData.vsCodeExtensions.map((ext) => (
              <a
                key={ext.name}
                href={ext.links[0]?.url}
                target="_blank"
                rel="noreferrer"
                className="hover-card-row -mx-3 flex flex-col justify-between gap-1 px-3 py-2.5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="shrink-0 font-mono text-[14px] font-medium tracking-[-0.005em] text-[var(--fg)]">
                  {ext.name}
                </span>
                <span className="text-[13.5px] text-[var(--fg-muted)] sm:text-right">
                  {SHORT_SUMMARIES[ext.name] ?? ext.description}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Work experience timeline */}
        <section
          aria-label="Work experience"
          className="animate-enter mt-14"
          style={{ animationDelay: "180ms" }}
        >
          <h2 className="mb-4 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-[21px]">
            Work experience
          </h2>

          <ol className="flex flex-col">
            {profileData.experience.map((exp, idx) => {
              const isCurrent = exp.period.toLowerCase().includes("present")
              const isLast = idx === profileData.experience.length - 1
              return (
                <li
                  key={`${exp.company}-${exp.role}`}
                  className="flex gap-4"
                >
                  {/* Pixel-aligned timeline rail */}
                  <div className="flex flex-col items-center pt-3.5">
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                        isCurrent
                          ? "bg-[var(--fg)]"
                          : "bg-[var(--fg-subtle)] opacity-55"
                      }`}
                    />
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="mt-2 w-px flex-1 bg-[var(--card-border)]"
                      />
                    )}
                  </div>

                  {/* Timeline entry */}
                  <div
                    className={`hover-card-row flex-1 px-3 py-2.5 ${
                      isLast ? "" : "mb-2"
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                      <span className="text-[14.5px] font-medium text-[var(--fg)]">
                        {exp.role}
                      </span>
                      <span className="font-mono text-[12px] text-[var(--fg-subtle)]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[13px] text-[var(--fg-muted)]">
                      {exp.company}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        {/* Tech stack */}
        <section
          aria-label="Tech stack"
          className="animate-enter mt-14"
          style={{ animationDelay: "220ms" }}
        >
          <h2 className="mb-4 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-[21px]">
            Tech stack
          </h2>

          <div className="flex flex-wrap gap-2">
            {profileData.skills.map((skill) => (
              <div
                key={skill}
                className="gd-card inline-flex items-center gap-2 !rounded-md px-3 py-1.5 text-[13px] text-[var(--fg-muted)]"
              >
                <TechIcon name={skill} className="h-3.5 w-3.5" />
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Connect */}
        <section
          aria-label="Connect"
          className="animate-enter mt-14"
          style={{ animationDelay: "260ms" }}
        >
          <h2 className="mb-3 text-[20px] font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-[21px]">
            Get in touch
          </h2>
          <p className="text-[14px] leading-[1.8] text-[var(--fg-muted)]">
            Reach me at{" "}
            <a
              href={`mailto:${profileData.email}`}
              className="editorial-link"
            >
              {profileData.email}
            </a>{" "}
            (
            <button
              type="button"
              onClick={handleCopyEmail}
              className="editorial-link cursor-pointer font-mono text-[12.5px]"
            >
              {copied ? "copied" : "copy"}
            </button>
            ), or find me on{" "}
            {profileData.socialLinks.map((social, idx) => {
              const isLast = idx === profileData.socialLinks.length - 1
              const isSecondLast = idx === profileData.socialLinks.length - 2
              return (
                <span key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link"
                  >
                    {social.name}
                  </a>
                  {isLast ? "." : isSecondLast ? ", and " : ", "}
                </span>
              )
            })}
          </p>
        </section>
      </main>
    </div>
  )
}
