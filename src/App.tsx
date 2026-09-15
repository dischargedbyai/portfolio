import { profileData } from './data/profile'

export default function App() {
  return (
    <main className="min-h-screen bg-[#111111] text-[#ededed] flex justify-center pb-16 pt-10 px-4 sm:px-8 font-sans">
      <div className="w-full max-w-xl flex flex-col gap-12 sm:gap-14">
        {/* Profile Section */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-4 mb-2">
            <img
              src={profileData.imageUrl}
              alt={profileData.name}
              width={48}
              height={48}
              className="w-12 h-12 rounded-md border border-[#262626] grayscale object-cover"
            />
            <div className="flex flex-col">
              <h1 className="text-xl font-medium tracking-tight text-[#ededed]">
                {profileData.name}
              </h1>
              <span className="text-sm text-[#888888]">
                {profileData.whoami}
              </span>
            </div>
          </div>
          <p className="text-[#888888] leading-relaxed max-w-xl">
            {profileData.about}
          </p>
        </section>

        {/* Experience */}
        <section className="flex flex-col gap-6">
          <h2 className="text-base font-semibold text-[#888888]">Experience</h2>
          <div className="flex flex-col gap-6">
            {profileData.experience.map((exp, idx) => (
              <div key={idx} className="flex justify-between items-baseline gap-4">
                <div className="flex flex-col">
                  <span className="font-medium text-[#ededed]">
                    {exp.company}
                  </span>
                  <span className="text-sm text-[#888888] max-w-50 sm:max-w-none truncate sm:whitespace-normal">
                    {exp.role}
                  </span>
                </div>
                <span className="text-xs sm:text-sm text-[#888888] whitespace-nowrap font-mono mt-1 sm:mt-0">
                  {exp.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="flex flex-col gap-6">
          <h2 className="text-base font-semibold text-[#888888]">Skills</h2>
          <ul className="flex flex-wrap gap-2">
            {profileData.skills.map((skill) => (
              <li
                key={skill}
                className="inline-flex items-center rounded-md bg-[#222222] border border-[#2a2a2a] px-2.5 py-0.5 text-sm font-normal text-[#a3a3a3] transition-colors"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {/* Projects */}
        <section className="flex flex-col gap-6">
          <h2 className="text-base font-semibold text-[#888888]">Projects</h2>
          <div className="flex flex-col gap-8">
            {profileData.projects.map((project) => (
              <div key={project.name} className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-[#ededed]">
                    {project.name}
                  </span>
                  <div className="flex gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#888888] hover:text-[#ededed] hover:underline"
                      >
                        [{link.name}]
                      </a>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#888888] leading-relaxed">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-1.5 mt-1">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="inline-flex items-center rounded-md border border-[#262626] px-2 py-0.5 text-xs font-normal text-[#888888] tracking-wider"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* VS Code Extensions */}
        <section className="flex flex-col gap-6">
          <h2 className="text-base font-semibold text-[#888888]">
            VS Code Extensions
          </h2>
          <div className="flex flex-col gap-6">
            {profileData.vsCodeExtensions.map((ext) => (
              <div key={ext.name} className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-[#ededed]">{ext.name}</span>
                  <div className="flex gap-2">
                    {ext.links.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#888888] hover:text-[#ededed] hover:underline"
                      >
                        [{link.name}]
                      </a>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#888888] leading-relaxed">
                  {ext.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Links */}
        <section className="flex flex-col gap-10 pb-16">
          <div className="flex flex-col gap-2">
            <h2 className="text-base font-semibold text-[#888888] mb-2">Contact</h2>
            <a
              href={`mailto:${profileData.email}`}
              className="text-sm text-[#ededed] hover:text-[#888888] transition-colors underline underline-offset-4 w-fit"
            >
              {profileData.email}
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-base font-semibold text-[#888888]">Links</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {profileData.socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#888888] hover:text-[#ededed] underline decoration-transparent hover:decoration-[#262626] transition-colors underline-offset-4"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  )
}
