import type { ReactNode } from 'react'

import {
  Mail,
  Phone,
  MapPin,
  Link,
} from 'lucide-react'

import type { ResumeData } from '../types/resume'

interface CorporateTemplateProps {
  resume: ResumeData
}

function CorporateTemplate({
  resume,
}: CorporateTemplateProps) {
  const {
    personal,
    summary,
    experience,
    education,
    skills,
    certifications,
    languages,
    references,
  } = resume

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-12 py-12 text-slate-900"
    >
      <header className="border-b-4 border-slate-800 pb-8">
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
            <h1 className="text-4xl font-bold tracking-tight">
              {personal.fullName || 'Your Name'}
            </h1>
            <p className="mt-2 text-lg font-medium text-slate-600">
              {personal.jobTitle || 'Professional Title'}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-slate-500">
              {personal.email && (
                <ContactItem icon={<Mail size={12} />} value={personal.email} />
              )}
              {personal.phone && (
                <ContactItem icon={<Phone size={12} />} value={personal.phone} />
              )}
              {personal.location && (
                <ContactItem icon={<MapPin size={12} />} value={personal.location} />
              )}
              {personal.linkedin && (
                <ContactItem icon={<Link size={12} />} value={personal.linkedin} />
              )}
            </div>
          </div>
        </div>
      </header>
      <div className="px-2 py-10">
        {summary && (
          <CorpSection title="Professional Summary">
            <p className="text-sm leading-6 text-slate-600 max-w-3xl">
              {summary}
            </p>
          </CorpSection>
        )}
        {experience.length > 0 && (
          <CorpSection title="Professional Experience">
            <div className="space-y-8">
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
          </CorpSection>
        )}
        {education.length > 0 && (
          <CorpSection title="Education">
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
          </CorpSection>
        )}
        {skills.length > 0 && (
          <CorpSection title="Core Skills">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <span className="text-sm text-slate-700">
                    {skill.name}
                  </span>
                  {skill.level && (
                    <span className="text-[10px] text-slate-400">
                      {skill.level}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </CorpSection>
        )}
        {certifications.length > 0 && (
          <CorpSection title="Certifications">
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
          </CorpSection>
        )}
        {languages.length > 0 && (
          <CorpSection title="Languages">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {languages.map((lang) => (
                <div key={lang.id}>
                  <p className="text-sm text-slate-700">{lang.name}</p>
                  <p className="text-xs text-slate-500">{lang.level}</p>
                </div>
              ))}
            </div>
          </CorpSection>
        )}
        {references.length > 0 && (
          <CorpSection title="References">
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
          </CorpSection>
        )}
      </div>
    </div>
  )
}

interface CorpSectionProps {
  title: string
  children: ReactNode
}

function CorpSection({
  title,
  children,
}: CorpSectionProps) {
  return (
    <section className="mb-10" data-pdf-section>
      <h2 className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-700" data-pdf-section-title>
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

export default CorporateTemplate
