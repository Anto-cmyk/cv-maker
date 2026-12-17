import type { LetterData } from '../types/letter'

interface SoftwareDeveloperLetterProps {
  letter: LetterData
}

function SoftwareDeveloperLetter({
  letter,
}: SoftwareDeveloperLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-slate-50 px-12 py-12 text-slate-900"
    >
      <header className="pb-10 mb-12 border-b-4 border-slate-900 bg-white rounded-xl p-6 shadow-sm">
        <div className="flex items-start gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                {applicant.fullName || 'Developer Name'}
              </h1>
            </div>
            <p className="text-lg font-medium text-blue-600 uppercase tracking-wide">
              {applicant.jobTitle || 'Software Developer'}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
              {applicant.email && <span>{applicant.email}</span>}
              {applicant.phone && <span>| {applicant.phone}</span>}
            </div>
          </div>
          <div className="text-right hidden sm:block mt-4">
            <p className="text-sm font-medium text-slate-700">
              {letterData.date || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </header>

      <section className="mb-10">
        <div className="bg-indigo-50 rounded-lg p-6 border border-indigo-100">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">
            Hiring Manager
          </p>
          <p className="text-sm text-slate-700">
            {recipient.name}<br />
            {recipient.company}<br />
            {recipient.address}
          </p>
        </div>
      </section>

      <section className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
          Re: {letterData.subject || 'Software Developer Position'}
        </p>
        <p className="text-sm text-slate-700 mb-4">
          {letterData.salutation || 'Dear Engineering Team,'}
        </p>
      </section>

      <section className="space-y-6 mb-12 bg-white rounded-lg p-6 border border-slate-100">
        {letterData.paragraphs.map((p) => (
          <p
            key={p.id}
            className="text-sm leading-7 text-slate-700"
            data-letter-entry
          >
            {p.content}
          </p>
        ))}
        <p className="text-sm leading-7 text-slate-700" data-letter-entry>
          <strong>Technical Skills:</strong> {letterData.skills}
        </p>
        <p className="text-sm leading-7 text-slate-700" data-letter-entry>
          <strong>Experience:</strong> {letterData.experience}
        </p>
        <p className="text-sm leading-7 text-slate-700" data-letter-entry>
          {letterData.reasonForApplying}
        </p>
      </section>

      <section className="mb-12 pt-6 border-t border-slate-100 bg-white rounded-xl p-6">
        <p className="text-sm leading-7 text-slate-700" data-letter-entry>
          {letterData.closingParagraph || ''}
        </p>
      </section>

      <section className="mt-16 space-y-1">
        <p className="text-sm font-medium text-blue-600">
          {letterData.signOff || 'Code regards,'}
        </p>
        <p className="text-sm font-bold text-slate-900">
          {applicant.fullName || 'Your Name'}
        </p>
      </section>
    </div>
  )
}

export default SoftwareDeveloperLetter
