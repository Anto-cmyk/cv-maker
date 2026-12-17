import type { LetterData } from '../types/letter'

interface CreativeProfessionalLetterProps {
  letter: LetterData
}

function CreativeProfessionalLetter({
  letter,
}: CreativeProfessionalLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-12 py-12 text-slate-900"
    >
      <header className="relative pb-12 mb-12 border-b-2 border-indigo-600">
        <div className="absolute top-0 left-0 h-4 w-full bg-indigo-600" />
        <div className="absolute -top-4 left-0 h-2 w-20 bg-indigo-500" />
        <div className="flex items-start gap-6">
          <div className="flex-1">
            <h1 className="text-5xl font-bold tracking-tight text-indigo-700 italic">
              {applicant.fullName || 'Your Name'}
            </h1>
            <div className="mt-2 h-1 w-32 rounded-full bg-indigo-100" />
            <p className="mt-3 text-lg font-medium text-indigo-600">
              {applicant.jobTitle || 'Creative Professional'}
            </p>
          </div>
          <div className="text-right hidden sm:block mt-6">
            <p className="text-sm font-medium text-indigo-600">
              {letterData.date || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </header>

      <section className="mb-10">
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-2">
              From
            </p>
            <p className="text-sm text-slate-700">
              {applicant.fullName}<br />
              {applicant.email}<br />
              {applicant.phone}<br />
              {applicant.address}, {applicant.city}, {applicant.country}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-2">
              To
            </p>
            <p className="text-sm text-slate-700">
              {recipient.name}<br />
              {recipient.company}<br />
              {recipient.address}
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-3">
          {letterData.subject || 'Application Letter'}
        </p>
        <p className="text-sm text-slate-700 mb-4">
          {letterData.salutation || 'Hello,'}
        </p>
      </section>

      <section className="space-y-6 mb-12">
        {letterData.paragraphs.map((p) => (
          <p
            key={p.id}
            className="text-sm leading-7 text-slate-600 italic"
            data-letter-entry
          >
            {p.content}
          </p>
        ))}
        <p className="text-sm leading-7 text-slate-600 italic" data-letter-entry>
          {letterData.skills}
        </p>
        <p className="text-sm leading-7 text-slate-600 italic" data-letter-entry>
          {letterData.experience}
        </p>
        <p className="text-sm leading-7 text-slate-600 italic" data-letter-entry>
          {letterData.reasonForApplying}
        </p>
      </section>

      <section className="mb-12 pt-6 border-t border-indigo-100">
        <p className="text-sm leading-7 text-slate-600 italic" data-letter-entry>
          {letterData.closingParagraph || ''}
        </p>
      </section>

      <section className="mt-16 space-y-1">
        <p className="text-sm font-medium text-indigo-600 italic">
          {letterData.signOff || 'Creative regards,'}
        </p>
        <p className="text-sm font-bold text-slate-900">
          {applicant.fullName || 'Your Name'}
        </p>
      </section>
    </div>
  )
}

export default CreativeProfessionalLetter
