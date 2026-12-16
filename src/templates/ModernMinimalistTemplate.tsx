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

interface ModernMinimalistTemplateProps {
  resume: ResumeData
}

function ModernMinimalistTemplate({
  resume,
}: ModernMinimalistTemplateProps) {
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
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-16 py-16 text-slate-800"
    >
      {/* HEADER — generous whitespace, clean typography */}
      <header className="pb-12 border-b border-slate-100">
        <div className="flex items-start gap-8">
          {personal.photo && (
            <div className="shrink-0">
              <img
                src={personal.photo}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border border-slate-200"
              />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h1 className="text-5xl font-light tracking-tight text-slate-900 leading-none">
              {personal.fullName || 'Your Name'}
            </h1>
            <p className="mt-3 text-xl font-light text-slate-500">
              {personal.jobTitle || 'Professional Title'}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
              {personal.email && (
                <ContactItem icon={<Mail size={14} />} value={personal.email} />
              )}
              {personal.phone && (
                <ContactItem icon={<Phone size={14} />} value={personal.phone} />
              )}
              {personal.location && (
                <ContactItem icon={<MapPin size={14} />} value={personal.location} />
              )}
              {personal.website && (
                <ContactItem icon={<Globe size={14} />} value={personal.website} />
              )}
              {personal.linkedin && (
                <ContactItem icon={<Link size={14} />} value={personal.linkedin} />
              )}
              {personal.github && (
                <ContactItem icon={<Code2 size={14} />} value={personal.github} />
              )}
            </div>
          </div>
        </div>
      </header>
      <div className="px-2 py-10">
        {/* SUMMARY */}
        {summary && (
          <MinSection title="Profile">
            <p className="text-sm leading-7 text-slate-600 max-w-[80%]">
              {summary}
            </p>
          </MinSection>
        )}
        {/* EXPERIENCE */}
        {experience.length > 0 && (
          <MinSection title="Experience">
            <div className="space-y-8">
              {experience.map((item) => (
                <div key={item.id} data-pdf-entry>
                  <div className="flex justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-slate-900">
                        {item.position}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-500">
                        {item.company}
                      </p>
                      {item.location && (
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          {item.location}
                        </p>
                      )}
                    </div>
                    <p className="shrink-0 text-[11px] font-medium text-slate-400">
                      {item.startDate}
                      {item.startDate && ' — '}
                      {item.current ? 'Present' : item.endDate}
                    </p>
                  </div>
                  {item.description && (
                    <p className="mt-2.5 whitespace-pre-line text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </MinSection>
        )}
        {/* EDUCATION */}
        {education.length > 0 && (
          <MinSection title="Education">
            <div className="space-y-7">
              {education.map((item) => (
                <div key={item.id} data-pdf-entry>
                  <div className="flex justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-slate-900">
                        {item.degree}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-500">
                        {item.institution}
                      </p>
                      {item.field && (
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          {item.field}
                        </p>
                      )}
                    </div>
                    <p className="shrink-0 text-[11px] text-slate-400">
                      {item.startDate}
                      {item.startDate && ' — '}
                      {item.endDate}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </MinSection>
        )}
        {/* SKILLS */}
        {skills.length > 0 && (
          <MinSection title="Skills">
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-medium text-slate-600"
                >
                  {skill.name}
                  {skill.level && ` · ${skill.level}`}
                </span>
              ))}
            </div>
          </MinSection>
        )}
        {/* PROJECTS */}
        {projects.length > 0 && (
          <MinSection title="Projects">
            <div className="space-y-6">
              {projects.map((project) => (
                <div key={project.id} data-pdf-entry>
                  <h3 className="text-sm font-medium text-slate-900">
                    {project.name}
                  </h3>
                  {project.description && (
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {project.description}
                    </p>
                  )}
                  {project.technologies.length > 0 && (
                    <p className="mt-2 text-[11px] text-slate-400">
                      {project.technologies.join(' · ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </MinSection>
        )}
        {/* CERTIFICATIONS */}
        {certifications.length > 0 && (
          <MinSection title="Certifications">
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div key={cert.id} data-pdf-entry>
                  <p className="text-sm text-slate-800">
                    {cert.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {cert.issuer} {cert.date && `· ${cert.date}`}
                  </p>
                </div>
              ))}
            </div>
          </MinSection>
        )}
        {/* LANGUAGES */}
        {languages.length > 0 && (
          <MinSection title="Languages">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {languages.map((lang) => (
                <div key={lang.id}>
                  <p className="text-sm text-slate-700">{lang.name}</p>
                  <p className="text-xs text-slate-500">{lang.level}</p>
                </div>
              ))}
            </div>
          </MinSection>
        )}
        {/* REFERENCES */}
        {references.length > 0 && (
          <MinSection title="References">
            <div className="grid grid-cols-2 gap-x-10 gap-y-6">
              {references.map((ref) => (
                <div key={ref.id} data-pdf-entry>
                  <h3 className="text-sm font-medium text-slate-900">
                    {ref.name}
                  </h3>
                  {ref.position && (
                    <p className="mt-0.5 text-xs text-slate-500">
                      {ref.position}
                    </p>
                  )}
                  {ref.company && (
                    <p className="text-xs text-slate-500">{ref.company}</p>
                  )}
                </div>
              ))}
            </div>
          </MinSection>
        )}
      </div>
    </div>
  )
}

interface MinSectionProps {
  title: string
  children: ReactNode
}

function MinSection({
  title,
  children,
}: MinSectionProps) {
  return (
    <section className="mb-10" data-pdf-section>
      <h2 className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400" data-pdf-section-title>
        {title}
      </h2>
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
    <span className="flex items-center gap-2">
      {icon}
      {value}
    </span>
  )
}

export default ModernMinimalistTemplate
