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

interface CreativeTemplateProps {
  resume: ResumeData
}

function CreativeTemplate({
  resume,
}: CreativeTemplateProps) {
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
      {/* HEADER — creative with color accents */}
      <header className="border-b-4 border-blue-500 pb-8">
        <div className="flex items-start gap-6">
          {personal.photo && (
            <div className="shrink-0">
              <img
                src={personal.photo}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-blue-500"
              />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h1 className="text-5xl font-bold tracking-tight text-blue-700">
              {personal.fullName || 'Your Name'}
            </h1>
            <p className="mt-2 text-xl font-medium text-slate-600">
              {personal.jobTitle || 'Creative Professional'}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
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
        {summary && (
          <CreativeSection title="About Me">
            <p className="text-sm leading-7 text-slate-600 max-w-3xl">
              {summary}
            </p>
          </CreativeSection>
        )}
        {experience.length > 0 && (
          <CreativeSection title="Experience">
            <div className="space-y-8">
              {experience.map((item) => (
                <div key={item.id} data-pdf-entry>
                  <div className="flex justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.position}
                      </h3>
                      <p className="mt-0.5 text-sm text-blue-600">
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
          </CreativeSection>
        )}
        {education.length > 0 && (
          <CreativeSection title="Education">
            <div className="space-y-7">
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
          </CreativeSection>
        )}
        {skills.length > 0 && (
          <CreativeSection title="Skills">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {skills.map((skill) => (
                <div key={skill.id}>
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
                  <div className="h-1.5 bg-slate-200 rounded-full mt-1">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: skill.level === 'Expert' ? '100%' : skill.level === 'Advanced' ? '80%' : skill.level === 'Intermediate' ? '60%' : '40%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CreativeSection>
        )}
        {projects.length > 0 && (
          <CreativeSection title="Projects">
            <div className="space-y-6">
              {projects.map((project) => (
                <div key={project.id} data-pdf-entry>
                  <h3 className="text-sm font-bold text-slate-900">
                    {project.name}
                  </h3>
                  {project.description && (
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {project.description}
                    </p>
                  )}
                  {project.technologies.length > 0 && (
                    <p className="mt-2 text-[11px] text-slate-500 uppercase tracking-wider">
                      {project.technologies.join(' • ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </CreativeSection>
        )}
        {certifications.length > 0 && (
          <CreativeSection title="Certifications">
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
          </CreativeSection>
        )}
        {languages.length > 0 && (
          <CreativeSection title="Languages">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {languages.map((lang) => (
                <div key={lang.id}>
                  <p className="text-sm text-slate-700">{lang.name}</p>
                  <p className="text-xs text-slate-500">{lang.level}</p>
                </div>
              ))}
            </div>
          </CreativeSection>
        )}
        {references.length > 0 && (
          <CreativeSection title="References">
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
          </CreativeSection>
        )}
      </div>
    </div>
  )
}

interface CreativeSectionProps {
  title: string
  children: ReactNode
}

function CreativeSection({
  title,
  children,
}: CreativeSectionProps) {
  return (
    <section className="mb-10" data-pdf-section>
      <h2 className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-blue-700" data-pdf-section-title>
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

export default CreativeTemplate
