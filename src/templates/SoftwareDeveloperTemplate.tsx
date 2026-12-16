import type { ReactNode } from 'react'

import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Link,
  Code2,
} from 'lucide-react'

import type { ResumeData } from '../types/resume'

interface SoftwareDeveloperTemplateProps {
  resume: ResumeData
}

function SoftwareDeveloperTemplate({
  resume,
}: SoftwareDeveloperTemplateProps) {
  const {
    personal,
    summary,
    experience,
    education,
    skills,
    projects,
    certifications,
    languages,
    references,
  } = resume

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-12 py-10 text-slate-900"
    >
      {/* HEADER — dark sidebar with tech accent */}
      <header className="bg-slate-950 px-12 py-10 border-b-4 border-indigo-600">
        <div className="flex items-start gap-8">
          <div className="flex-1 min-w-0">
            {personal.photo && (
              <div className="mb-4 shrink-0">
                <img
                  src={personal.photo}
                  alt="Profile"
                  className="w-20 h-20 rounded-lg object-cover border border-indigo-500"
                />
              </div>
            )}

            <div className="flex items-center gap-2 mb-2">
              <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                Available for hire
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight">
              {personal.fullName || 'Your Name'}
            </h1>

            <p className="mt-2 text-lg font-medium text-indigo-300">
              {personal.jobTitle || 'Software Developer'}
            </p>
          </div>

          <div className="hidden md:block text-xs text-slate-400">
            {personal.email && (
              <p className="flex items-center gap-1.5">
                <Mail size={12} /> {personal.email}
              </p>
            )}
            {personal.phone && (
              <p className="mt-1 flex items-center gap-1.5">
                <Phone size={12} /> {personal.phone}
              </p>
            )}
            {personal.location && (
              <p className="mt-1 flex items-center gap-1.5">
                <MapPin size={12} /> {personal.location}
              </p>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
          {personal.website && (
            <span className="flex items-center gap-1.5">
              <Globe size={13} /> {personal.website}
            </span>
          )}
          {personal.linkedin && (
            <span className="flex items-center gap-1.5">
              <Link size={13} /> {personal.linkedin}
            </span>
          )}
          {personal.github && (
            <span className="flex items-center gap-1.5">
              <Code2 size={13} /> {personal.github}
            </span>
          )}
        </div>
      </header>

      <div className="px-12 py-10">

        {/* SUMMARY */}
        {summary && (
          <DevSection title="Professional Summary">
            <p className="text-sm leading-6 text-slate-600 max-w-3xl">
              {summary}
            </p>
          </DevSection>
        )}

        {/* TECHNICAL SKILLS — prominent */}
        {skills.length > 0 && (
          <DevSection title="Technical Skills">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between border-b border-slate-100 pb-2"
                >
                  <span className="text-sm font-medium text-slate-700">
                    {skill.name}
                  </span>
                  {skill.level && (
                    <span className="text-[10px] font-bold uppercase tracking-wide text-indigo-600">
                      {skill.level}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </DevSection>
        )}

        {/* PROJECTS — prominent for developers */}
        {projects.length > 0 && (
          <DevSection title="Projects">
            <div className="space-y-5">
              {projects.map((project) => (
                <div key={project.id} data-pdf-entry>
                  <div className="flex justify-between gap-4">
                    <h3 className="text-sm font-bold text-slate-900">
                      {project.name}
                    </h3>
                    {project.link && (
                      <span className="shrink-0 text-xs text-indigo-600">
                        {project.link}
                      </span>
                    )}
                  </div>
                  {project.description && (
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {project.description}
                    </p>
                  )}
                  {project.technologies.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-indigo-50 px-2 py-1 text-[9px] font-medium text-indigo-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </DevSection>
        )}

        {/* EXPERIENCE */}
        {experience.length > 0 && (
          <DevSection title="Work Experience">
            <div className="space-y-6">
              {experience.map((item) => (
                <div key={item.id} data-pdf-entry>
                  <div className="flex justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.position}
                      </h3>
                      <p className="mt-0.5 text-sm text-indigo-600">
                        {item.company}
                      </p>
                      {item.location && (
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.location}
                        </p>
                      )}
                    </div>
                    <p className="shrink-0 text-xs text-slate-500">
                      {item.startDate}
                      {item.startDate && ' – '}
                      {item.current ? 'Present' : item.endDate}
                    </p>
                  </div>
                  {item.description && (
                    <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </DevSection>
        )}

        {/* EDUCATION */}
        {education.length > 0 && (
          <DevSection title="Education">
            <div className="space-y-5">
              {education.map((item) => (
                <div key={item.id} data-pdf-entry>
                  <div className="flex justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.degree}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {item.institution}
                      </p>
                      {item.field && (
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.field}
                        </p>
                      )}
                    </div>
                    <p className="shrink-0 text-xs text-slate-500">
                      {item.startDate}
                      {item.startDate && ' – '}
                      {item.endDate}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </DevSection>
        )}

        {/* CERTIFICATIONS */}
        {certifications.length > 0 && (
          <DevSection title="Certifications">
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div key={cert.id} data-pdf-entry>
                  <h3 className="text-sm font-bold text-slate-900">
                    {cert.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {cert.issuer}
                    {cert.date && ` · ${cert.date}`}
                  </p>
                </div>
              ))}
            </div>
          </DevSection>
        )}

        {/* LANGUAGES */}
        {languages.length > 0 && (
          <DevSection title="Languages">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {languages.map((lang) => (
                <div key={lang.id}>
                  <p className="text-sm text-slate-700">{lang.name}</p>
                  <p className="text-xs text-slate-500">{lang.level}</p>
                </div>
              ))}
            </div>
          </DevSection>
        )}

        {/* REFERENCES */}
        {references.length > 0 && (
          <DevSection title="References">
            <div className="grid grid-cols-2 gap-x-10 gap-y-6">
              {references.map((ref) => (
                <div key={ref.id} data-pdf-entry>
                  <h3 className="text-sm font-bold text-slate-900">
                    {ref.name}
                  </h3>
                  {ref.position && (
                    <p className="mt-0.5 text-xs text-slate-600">
                      {ref.position}, {ref.company}
                    </p>
                  )}
                  <p className="text-xs text-slate-500">
                    {ref.email} · {ref.phone}
                  </p>
                </div>
              ))}
            </div>
          </DevSection>
        )}
      </div>
    </div>
  )
}

interface DevSectionProps {
  title: string
  children: ReactNode
}

function DevSection({
  title,
  children,
}: DevSectionProps) {
  return (
    <section className="mb-8" data-pdf-section>
      <div className="mb-4 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-indigo-600" />
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-900" data-pdf-section-title>
          {title}
        </h2>
        <div className="h-px flex-1 bg-slate-200" />
      </div>
      {children}
    </section>
  )
}

export default SoftwareDeveloperTemplate
