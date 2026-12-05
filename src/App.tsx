import { ContactSection } from "./components/ContactSection"
import { ExperienceSection } from "./components/ExperienceSection"
import { ExtensionsSection } from "./components/ExtensionsSection"
import { ProfileHeader } from "./components/ProfileHeader"
import { ProjectsSection } from "./components/ProjectsSection"
import { SkillsSection } from "./components/SkillsSection"
import { profileData } from "./data/profile"

export default function App() {
  const githubUrl =
    profileData.socialLinks.find((link) => link.name === "GitHub")?.url ??
    "https://github.com/dischargedbyai"

  const currentCompany = profileData.experience[0]?.company ?? ""

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--fg)] px-4 sm:px-8 py-8 sm:py-12">
      <div className="w-full max-w-[1060px] mx-auto border-x border-[var(--border)]">
        <ProfileHeader
          name={profileData.name}
          whoami={profileData.whoami}
          about={profileData.about}
          imageUrl={profileData.imageUrl}
          email={profileData.email}
          githubUrl={githubUrl}
          currentCompany={currentCompany}
        />

        <ProjectsSection projects={profileData.projects} />

        <section
          aria-label="Experience and VS Code extensions"
          className="frame-node border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]"
        >
          <ExperienceSection experience={profileData.experience} />
          <ExtensionsSection extensions={profileData.vsCodeExtensions} />
        </section>

        <SkillsSection skills={profileData.skills} />

        <ContactSection
          email={profileData.email}
          socialLinks={profileData.socialLinks}
        />
      </div>
    </main>
  )
}
