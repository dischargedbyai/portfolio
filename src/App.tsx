import { AndroidAppsSection } from "./components/AndroidAppsSection"
import { ContactSection } from "./components/ContactSection"
import { ExperienceSection } from "./components/ExperienceSection"
import { ExtensionsSection } from "./components/ExtensionsSection"
import { ProfileHeader } from "./components/ProfileHeader"
import { ProjectsSection } from "./components/ProjectsSection"
import { SkillsSection } from "./components/SkillsSection"
import { profileData } from "./data/profile"

export default function App() {
  return (
    <main
      id="top"
      className="min-h-screen bg-(--bg) text-(--fg) px-4 sm:px-6 pt-8 pb-16 sm:pt-12 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-3xl flex flex-col gap-12">
        <ProfileHeader
          name={profileData.name}
          whoami={profileData.whoami}
          about={profileData.about}
          imageUrl={profileData.imageUrl}
          email={profileData.email}
        />

        <ProjectsSection projects={profileData.projects} />

        <AndroidAppsSection apps={profileData.androidApps} />

        <ExtensionsSection extensions={profileData.vsCodeExtensions} />

        <ExperienceSection experience={profileData.experience} />

        <SkillsSection skills={profileData.skills} />

        <ContactSection
          email={profileData.email}
          socialLinks={profileData.socialLinks}
        />
      </div>
    </main>
  )
}
