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

interface CreativeDesignerTemplateProps {
  resume: ResumeData
}

function CreativeDesignerTemplate({
  resume,
}: CreativeDesignerTemplateProps) {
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
      <header className="relative overflow-hidden bg-slate-900 px-12 py-10 text-white">
        <div className="absolute top-0 left-0 w-4 h-full bg-blue-600" />
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-blue-600/20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="flex-1 min-w-0">
            {personal.photo && (
              <div className="mb-4 shrink-0">
                <img
                  src={personal.photo}
                  alt="Profile"
                  className="w-24 h-24 rounded object-cover border-4 border-white/30 shadow-xl rotate-3"
                />
              </div>
            )}
            <div className="mb-2 h-1 w-20 rounded-full bg-blue-500" />
            <h1 className="text-4xl font-bold tracking-tight">
              {personal.fullName || 'Your Name'}
            </h1>
            <p className="mt-2 text-xl font-medium text-blue-300">
              {personal.jobTitle || 'Creative Professional'}
            </p>
          </div>
          <div className="text-right hidden md:block text-xs text-slate-300">
            {personal.email && (
              <p className="flex items-center justify-end gap-1.5">
                <Mail size={12} /> {personal.email}
              </p>
            )}
            {personal.phone && (
              <p className="mt-1 flex items-center justify-end gap-1.5">
                <Phone size={12} /> {personal.phone}
              </p>
            )}
            {personal.location && (
              <p className="mt-1 flex items-center justify-end gap-1.5">
                <MapPin size={12} /> {personal.location}
              </p>
            )}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300">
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
      <main className="px-12 py-10">
        {summary && (
          <CreativeSection title="About Me">
            <p className="text-sm leading-7 text-slate-600 italic">
              {summary}
            </p>
          </CreativeSection>
        )}
        {skills.length > 0 && (
          <CreativeSection title="Skills & Tools">
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                >
                  <h3 className="text-sm font-bold text-slate-900">
                    {skill.name}
                  </h3>
                  {skill.level && (
                    <div className="mt-2 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600"
                        style={{ width: skillLevelWidth(skill.level) }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CreativeSection>
        )}
        {experience.length > 0 && (
          <CreativeSection title="Experience">
            <div className="relative space-y-8 pl-6">
              <div className="absolute inset-0 w-px bg-slate-200" />
              {experience.map((item) => (
                <div
                  key={item.id}
                  className="relative"
                  data-pdf-entry
                >
                  <div className="absolute -left-px top-1.5 h-3 w-3 rounded-full border-4 border-white bg-blue-600" />
                  <div className="flex justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.position}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-blue-600">
                        {item.company}
                      </p>
                      {item.location && (
                        <p className="mt-0.5 text-xs text-slate-400">
                          {item.location}
                        </p>
                      )}
                    </div>
                    <p className="shrink-0 text-[11px] text-slate-400">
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
        {projects.length > 0 && (
          <CreativeSection title="Featured Projects">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-slate-200 p-5"
                  data-pdf-entry
                >
                  <div className="mb-3 h-1 w-12 rounded-full bg-blue-500" />
                  <h3 className="text-sm font-bold text-slate-900">
                    {project.name}
                  </h3>
                  {project.description && (
                    <p className="mt-2 text-xs leading-5 text-slate-600">
                      {project.description}
                    </p>
                  )}
                  {project.technologies.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-slate-100 px-2 py-1 text-[9px] font-medium text-slate-500"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  {project.link && (
                    <p className="mt-3 text-[10px] font-medium text-blue-600">
                      {project.link}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </CreativeSection>
        )}
        {education.length > 0 && (
          <CreativeSection title="Education">
            <div className="grid grid-cols-2 gap-5">
              {education.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-slate-50 p-5"
                  data-pdf-entry
                >
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-600">
                    {item.institution}
                  </p>
                  {item.field && (
                    <p className="mt-1 text-xs text-slate-500">
                      {item.field}
                    </p>
                  )}
                  <p className="mt-3 text-[10px] text-slate-400">
                    {item.startDate}
                    {item.startDate && ' – '}
                    {item.endDate}
                  </p>
                </div>
              ))}
            </div>
          </CreativeSection>
        )}
        {certifications.length > 0 && (
          <CreativeSection title="Certifications">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {certifications.map((cert) => (
                <div key={cert.id} data-pdf-entry className="border-l-2 border-blue-500 pl-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    {cert.issuer} {cert.date && `· ${cert.date}`}
                  </p>
                </div>
              ))}
            </div>
          </CreativeSection>
        )}
        {languages.length > 0 && (
          <CreativeSection title="Languages">
            <div className="grid grid-cols-3 gap-4">
              {languages.map((lang) => (
                <div key={lang.id} className="rounded-lg border border-slate-200 px-4 py-3">
                  <p className="text-sm font-semibold text-slate-700">
                    {lang.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{lang.level}</p>
                </div>
              ))}
            </div>
          </CreativeSection>
        )}
        {references.length > 0 && (
          <CreativeSection title="References">
            <div className="grid grid-cols-2 gap-5">
              {references.map((ref) => (
                <div key={ref.id} data-pdf-entry className="rounded-xl border border-slate-200 p-4">
                  <h3 className="text-sm font-bold text-slate-900">
                    {ref.name}
                  </h3>
                  {ref.position && (
                    <p className="mt-1 text-xs font-medium text-blue-600">
                      {ref.position}
                    </p>
                  )}
                  {ref.company && (
                    <p className="text-xs text-slate-500">{ref.company}</p>
                  )}
                  {ref.email && (
                    <p className="mt-1 text-xs text-slate-500">{ref.email}</p>
                  )}
                </div>
              ))}
            </div>
          </CreativeSection>
        )}
      </main>
    </div>
  )
}

function skillLevelWidth(level?: string): string {
  switch (level) {
    case 'Expert':
      return '100%'
    case 'Advanced':
      return '85%'
    case 'Intermediate':
      return '70%'
    case 'Beginner':
      return '55%'
    default:
      return '70%'
  }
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
    <section className="mb-8" data-pdf-section>
      <div className="mb-4 flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-blue-600" />
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-800" data-pdf-section-title>
          {title}
        </h2>
        <div className="h-px flex-1 bg-slate-200" />
      </div>
      {children}
    </section>
  )
}
export default CreativeDesignerTemplate
