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

interface CorporateTwoColumnTemplateProps {
  resume: ResumeData
}

function CorporateTwoColumnTemplate({
  resume,
}: CorporateTwoColumnTemplateProps) {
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
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white text-slate-900"
    >
      <header className="border-b-2 border-slate-800 pb-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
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
            <h1 className="text-3xl font-bold uppercase tracking-wide">
              {personal.fullName || 'YOUR NAME'}
            </h1>
            <p className="mt-2 text-lg font-semibold uppercase tracking-wider text-slate-600">
              {personal.jobTitle || 'PROFESSIONAL TITLE'}
            </p>
          </div>
          <div className="text-right hidden md:block text-xs text-slate-500">
            {personal.email && (
              <p className="flex items-center justify-end gap-1.5">
                <Mail size={11} /> {personal.email}
              </p>
            )}
            {personal.phone && (
              <p className="mt-1 flex items-center justify-end gap-1.5">
                <Phone size={11} /> {personal.phone}
              </p>
            )}
            {personal.location && (
              <p className="mt-1 flex items-center justify-end gap-1.5">
                <MapPin size={11} /> {personal.location}
              </p>
            )}
          </div>
        </div>
        {(personal.website ||
          personal.linkedin ||
          personal.github) && (
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-200 pt-3 text-xs text-slate-500">
            {personal.website && (
              <span className="flex items-center gap-1.5">
                <Globe size={11} /> {personal.website}
              </span>
            )}
            {personal.linkedin && (
              <span className="flex items-center gap-1.5">
                <Link size={11} /> {personal.linkedin}
              </span>
            )}
            {personal.github && (
              <span className="flex items-center gap-1.5">
                <Code2 size={11} /> {personal.github}
              </span>
            )}
          </div>
        )}
      </header>
      <div className="px-0 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            {summary && (
              <TwoColSection title="Professional Summary">
                <p className="text-sm leading-6 text-slate-600">
                  {summary}
                </p>
              </TwoColSection>
            )}
            {experience.length > 0 && (
              <TwoColSection title="Professional Experience">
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
              </TwoColSection>
            )}
            {education.length > 0 && (
              <TwoColSection title="Education">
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
              </TwoColSection>
            )}
            {projects.length > 0 && (
              <TwoColSection title="Projects">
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
                        <p className="mt-1 text-[10px] text-slate-500">
                          {project.technologies.join(' • ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </TwoColSection>
            )}
          </div>
          <div className="lg:col-span-4 space-y-8">
            {skills.length > 0 && (
              <TwoColSection title="Core Skills">
                <div className="space-y-2">
                  {skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center justify-between border-b border-slate-100 pb-2"
                    >
                      <span className="text-sm text-slate-700">
                        {skill.name}
                      </span>
                      {skill.level && (
                        <span className="text-[10px] text-slate-500">
                          {skill.level}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </TwoColSection>
            )}
            {certifications.length > 0 && (
              <TwoColSection title="Certifications">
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
              </TwoColSection>
            )}
            {languages.length > 0 && (
              <TwoColSection title="Languages">
                <div className="space-y-3">
                  {languages.map((lang) => (
                    <div key={lang.id}>
                      <p className="text-sm text-slate-700">
                        {lang.name}
                      </p>
                      <p className="text-xs text-slate-500">{lang.level}</p>
                    </div>
                  ))}
                </div>
              </TwoColSection>
            )}
            {references.length > 0 && (
              <TwoColSection title="References">
                <div className="space-y-4">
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
              </TwoColSection>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

interface TwoColSectionProps {
  title: string
  children: ReactNode
}

function TwoColSection({
  title,
  children,
}: TwoColSectionProps) {
  return (
    <section className="mb-0" data-pdf-section>
      <h2 className="mb-4 border-b-2 border-slate-800 pb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-800" data-pdf-section-title>
        {title}
      </h2>
      {children}
    </section>
  )
}

export default CorporateTwoColumnTemplate
