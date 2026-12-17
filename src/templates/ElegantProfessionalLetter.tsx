import type { LetterData } from '../types/letter'

interface ElegantProfessionalLetterProps {
  letter: LetterData
}

function ElegantProfessionalLetter({
  letter,
}: ElegantProfessionalLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-12 py-12 text-slate-900"
    >
      <header className="pb-10 mb-12 border-b border-slate-300">
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1">
            <div className="h-[1px] w-24 bg-slate-700 mb-4" />
            <h1 className="text-4xl font-light tracking-tight text-slate-900 italic">
              {applicant.fullName || 'Your Name'}
            </h1>
            <p className="mt-2 text-sm font-light text-slate-500 uppercase tracking-wider">
              {applicant.jobTitle || 'Professional Candidate'}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400">
              {applicant.email && <span>{applicant.email}</span>}
              {applicant.phone && <span>| {applicant.phone}</span>}
              {applicant.address && <span>| {applicant.address}</span>}
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-xs text-slate-400 italic">
              {letterData.date || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </header>

      <section className="mb-10">
        <div className="border-l-2 border-slate-200 pl-6">
          <p className="text-sm text-slate-600 mb-2">
            {recipient.name}<br />
            {recipient.company}<br />
            {recipient.address}
          </p>
        </div>
      </section>

      <section className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
          {letterData.subject || 'Letter of Application'}
        </p>
        <p className="text-sm text-slate-600 mb-4">
          {letterData.salutation || 'Dear Hiring Manager,'}
        </p>
      </section>

      <section className="space-y-6 mb-12">
        {letterData.paragraphs.map((p) => (
          <p
            key={p.id}
            className="text-sm leading-7 text-slate-600"
            data-letter-entry
          >
            {p.content}
          </p>
        ))}
        <p className="text-sm leading-7 text-slate-600" data-letter-entry>
          {letterData.skills}
        </p>
        <p className="text-sm leading-7 text-slate-600" data-letter-entry>
          {letterData.experience}
        </p>
        <p className="text-sm leading-7 text-slate-600" data-letter-entry>
          {letterData.reasonForApplying}
        </p>
      </section>

      <section className="mb-12 pt-6 border-t border-slate-200">
        <p className="text-sm leading-7 text-slate-600" data-letter-entry>
          {letterData.closingParagraph || ''}
        </p>
      </section>

      <section className="mt-16 space-y-1">
        <p className="text-sm text-slate-500 italic">
          {letterData.signOff || 'Warm regards,'}
        </p>
        <p className="text-sm font-semibold text-slate-900">
          {applicant.fullName || 'Your Name'}
        </p>
      </section>
    </div>
  )
}

export default ElegantProfessionalLetter
