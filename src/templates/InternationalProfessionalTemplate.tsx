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

interface InternationalProfessionalTemplateProps {
  resume: ResumeData
}

function InternationalProfessionalTemplate({
  resume,
}: InternationalProfessionalTemplateProps) {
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
      {/* HEADER — globally suitable, clean */}
      <header className="border-b-2 border-slate-700 pb-8">
        <div className="flex items-start gap-8">
          <div className="flex-1 min-w-0">
            {personal.photo && (
              <div className="mb-4 shrink-0">
                <img
                  src={personal.photo}
                  alt="Profile"
                  className="w-20 h-20 rounded-full object-cover border border-slate-200"
                />
              </div>
            )}
            <h1 className="text-3xl font-bold tracking-tight">
              {personal.fullName || 'YOUR NAME'}
            </h1>
            <p className="mt-2 text-lg font-medium text-slate-600">
              {personal.jobTitle || 'PROFESSIONAL PROFILE'}
            </p>
          </div>
          <div className="hidden md:block text-xs text-slate-500">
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
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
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
      <div className="px-0 py-8">
        {/* SUMMARY */}
        {summary && (
          <IntlSection title="Professional Summary">
            <p className="text-sm leading-6 text-slate-600 max-w-3xl">
              {summary}
            </p>
          </IntlSection>
        )}
        {/* EXPERIENCE */}
        {experience.length > 0 && (
          <IntlSection title="Work Experience">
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
          </IntlSection>
        )}
        {/* EDUCATION */}
        {education.length > 0 && (
          <IntlSection title="Education">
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
          </IntlSection>
        )}
        {/* SKILLS */}
        {skills.length > 0 && (
          <IntlSection title="Core Skills">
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
                </div>
              ))}
            </div>
          </IntlSection>
        )}
        {/* PROJECTS */}
        {projects.length > 0 && (
          <IntlSection title="Projects">
            <div className="space-y-5">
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
                    <p className="mt-1 text-[10px] text-slate-500 uppercase tracking-wider">
                      {project.technologies.join(' • ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </IntlSection>
        )}
        {/* CERTIFICATIONS */}
        {certifications.length > 0 && (
          <IntlSection title="Certifications">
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
          </IntlSection>
        )}
        {/* LANGUAGES */}
        {languages.length > 0 && (
          <IntlSection title="Languages">
            <div className="grid grid-cols-3 gap-5">
              {languages.map((lang) => (
                <div key={lang.id}>
                  <p className="text-sm font-semibold text-slate-700">
                    {lang.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{lang.level}</p>
                </div>
              ))}
            </div>
          </IntlSection>
        )}
        {/* REFERENCES */}
        {references.length > 0 && (
          <IntlSection title="Professional References">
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
          </IntlSection>
        )}
      </div>
    </div>
  )
}

interface IntlSectionProps {
  title: string
  children: ReactNode
}

function IntlSection({
  title,
  children,
}: IntlSectionProps) {
  return (
    <section className="mb-8" data-pdf-section>
      <h2 className="mb-4 border-b border-slate-700 pb-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-700" data-pdf-section-title>
        {title}
      </h2>
      {children}
    </section>
  )
}

export default InternationalProfessionalTemplate
