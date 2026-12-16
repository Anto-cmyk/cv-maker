import type { ReactNode } from 'react'

import {
  Mail,
  Phone,
  MapPin,
  Link,
} from 'lucide-react'

import type { ResumeData } from '../types/resume'

interface ProjectManagerTemplateProps {
  resume: ResumeData
}

function ProjectManagerTemplate({
  resume,
}: ProjectManagerTemplateProps) {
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
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-12 py-12 text-slate-900"
    >
      {/* HEADER — achievement-focused */}
      <header className="border-b-2 border-slate-700 pb-8">
        <div className="flex items-start gap-6">
          {personal.photo && (
            <div className="shrink-0">
              <img
                src={personal.photo}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border border-slate-200"
              />
            </div>
          )}

          <div className="flex-1 min-w-0">
            <h1 className="text-3xl font-bold tracking-tight">
              {personal.fullName || 'Your Name'}
            </h1>

            <p className="mt-2 text-lg font-medium text-slate-600">
              {personal.jobTitle || 'Project Manager'}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
              {personal.email && (
                <ContactItem icon={<Mail size={13} />} value={personal.email} />
              )}
              {personal.phone && (
                <ContactItem icon={<Phone size={13} />} value={personal.phone} />
              )}
              {personal.location && (
                <ContactItem icon={<MapPin size={13} />} value={personal.location} />
              )}
              {personal.linkedin && (
                <ContactItem icon={<Link size={13} />} value={personal.linkedin} />
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="px-0 py-8">

        {/* PROFESSIONAL SUMMARY */}
        {summary && (
          <PMSection title="Professional Summary">
            <p className="text-sm leading-6 text-slate-600 max-w-3xl">
              {summary}
            </p>
          </PMSection>
        )}

        {/* KEY PROJECTS & ACHIEVEMENTS */}
        {projects.length > 0 && (
          <PMSection title="Key Projects & Achievements">
            <div className="space-y-5">
              {projects.map((project) => (
                <div key={project.id} data-pdf-entry>
                  <div className="flex justify-between gap-4">
                    <h3 className="text-sm font-bold text-slate-900">
                      {project.name}
                    </h3>
                    {project.link && (
                      <span className="shrink-0 text-xs text-blue-600">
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
                    <p className="mt-2 text-xs font-medium text-slate-500 uppercase tracking-wide">
                      Tools: {project.technologies.join(', ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </PMSection>
        )}

        {/* PROFESSIONAL EXPERIENCE */}
        {experience.length > 0 && (
          <PMSection title="Professional Experience">
            <div className="space-y-7">
              {experience.map((item) => (
                <div key={item.id} data-pdf-entry>
                  <div className="grid grid-cols-[1fr_auto] gap-6">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.position}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-slate-600">
                        {item.company}
                      </p>
                      {item.location && (
                        <p className="mt-0.5 text-xs text-slate-400">
                          {item.location}
                        </p>
                      )}
                    </div>
                    <p className="text-right text-xs font-medium text-slate-500">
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
          </PMSection>
        )}

        {/* EDUCATION */}
        {education.length > 0 && (
          <PMSection title="Education">
            <div className="space-y-5">
              {education.map((item) => (
                <div key={item.id} data-pdf-entry className="grid grid-cols-[1fr_auto] gap-6">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {item.degree}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-slate-600">
                      {item.institution}
                    </p>
                    {item.field && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.field}
                      </p>
                    )}
                  </div>
                  <p className="text-right text-xs text-slate-500">
                    {item.startDate}
                    {item.startDate && ' – '}
                    {item.endDate}
                  </p>
                </div>
              ))}
            </div>
          </PMSection>
        )}

        {/* SKILLS */}
        {skills.length > 0 && (
          <PMSection title="Core Skills">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {skills.map((skill) => (
                <div key={skill.id} className="border-b border-slate-100 pb-2">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-slate-700">
                      {skill.name}
                    </span>
                    {skill.level && (
                      <span className="text-[10px] text-slate-400">
                        {skill.level}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </PMSection>
        )}

        {/* CERTIFICATIONS */}
        {certifications.length > 0 && (
          <PMSection title="Certifications">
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
          </PMSection>
        )}

        {/* LANGUAGES */}
        {languages.length > 0 && (
          <PMSection title="Languages">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {languages.map((lang) => (
                <div key={lang.id}>
                  <p className="text-sm text-slate-700">{lang.name}</p>
                  <p className="text-xs text-slate-500">{lang.level}</p>
                </div>
              ))}
            </div>
          </PMSection>
        )}

        {/* REFERENCES */}
        {references.length > 0 && (
          <PMSection title="Professional References">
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
          </PMSection>
        )}
      </div>
    </div>
  )
}

interface PMSectionProps {
  title: string
  children: ReactNode
}

function PMSection({
  title,
  children,
}: PMSectionProps) {
  return (
    <section className="mb-8" data-pdf-section>
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-slate-200" />
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900" data-pdf-section-title>
          {title}
        </h2>
        <span className="h-px flex-1 bg-slate-200" />
      </div>
      {children}
    </section>
  )
}

interface ContactItemProps {
  icon: ReactNode
  value: string
}

function ContactItem({
  icon,
  value,
}: ContactItemProps) {
  return (
    <span className="flex items-center gap-1.5">
      {icon}
      {value}
    </span>
  )
}

export default ProjectManagerTemplate
