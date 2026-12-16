import type { ReactNode } from 'react'

import {
  Mail,
  Phone,
  MapPin,
  Link,
  Code2,
} from 'lucide-react'

import type { ResumeData } from '../types/resume'

interface GraduateEntryLevelTemplateProps {
  resume: ResumeData
}

function GraduateEntryLevelTemplate({
  resume,
}: GraduateEntryLevelTemplateProps) {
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
      {/* HEADER — education-focused */}
      <header className="border-b-2 border-slate-800 pb-8">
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
            <p className="mt-2 text-lg font-medium text-blue-600">
              {personal.jobTitle || 'Recent Graduate'}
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
              {personal.github && (
                <ContactItem icon={<Code2 size={13} />} value={personal.github} />
              )}
            </div>
          </div>
        </div>
      </header>
      <div className="px-0 py-8">
        {/* OBJECTIVE / SUMMARY */}
        {summary && (
          <GradSection title="Professional Objective">
            <p className="text-sm leading-6 text-slate-600 max-w-3xl">
              {summary}
            </p>
          </GradSection>
        )}
        {/* EDUCATION — prominent for entry-level */}
        {education.length > 0 && (
          <GradSection title="Education">
            <div className="space-y-6">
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
                  {item.description && (
                    <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </GradSection>
        )}
        {/* PROJECTS — prominent for entry-level */}
        {projects.length > 0 && (
          <GradSection title="Academic & Personal Projects">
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
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-blue-50 px-2 py-1 text-[9px] font-medium text-blue-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </GradSection>
        )}
        {/* EXPERIENCE */}
        {experience.length > 0 && (
          <GradSection title="Experience">
            <div className="space-y-6">
              {experience.map((item) => (
                <div key={item.id} data-pdf-entry>
                  <div className="flex justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.position}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {item.company}
                      </p>
                      {item.location && (
                        <p className="mt-0.5 text-xs text-slate-400">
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
          </GradSection>
        )}
        {/* SKILLS */}
        {skills.length > 0 && (
          <GradSection title="Skills">
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700"
                >
                  {skill.name}
                  {skill.level && ` · ${skill.level}`}
                </span>
              ))}
            </div>
          </GradSection>
        )}
        {/* CERTIFICATIONS */}
        {certifications.length > 0 && (
          <GradSection title="Certifications">
            <div className="space-y-3">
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
          </GradSection>
        )}
        {/* LANGUAGES */}
        {languages.length > 0 && (
          <GradSection title="Languages">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {languages.map((lang) => (
                <div key={lang.id}>
                  <p className="text-sm text-slate-700">{lang.name}</p>
                  <p className="text-xs text-slate-500">{lang.level}</p>
                </div>
              ))}
            </div>
          </GradSection>
        )}
        {/* REFERENCES */}
        {references.length > 0 && (
          <GradSection title="References">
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
          </GradSection>
        )}
      </div>
    </div>
  )
}

interface GradSectionProps {
  title: string
  children: ReactNode
}

function GradSection({
  title,
  children,
}: GradSectionProps) {
  return (
    <section className="mb-8" data-pdf-section>
      <h2 className="mb-4 border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-900" data-pdf-section-title>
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
    <span className="flex items-center gap-1.5">
      {icon}
      {value}
    </span>
  )
}

export default GraduateEntryLevelTemplate
