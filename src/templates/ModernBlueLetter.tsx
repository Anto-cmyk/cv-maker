import type { LetterData } from '../types/letter'

interface ModernBlueLetterProps {
  letter: LetterData
}

function ModernBlueLetter({
  letter,
}: ModernBlueLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-14 py-14 text-slate-900"
    >
      <header className="pb-10 mb-12 border-b-4 border-blue-600">
        <div className="flex items-start gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-2 w-2 rounded-full bg-blue-600" />
              <h1 className="text-3xl font-bold tracking-tight text-blue-800">
                {applicant.fullName || 'Your Name'}
              </h1>
            </div>
            <p className="text-lg font-medium text-blue-700">
              {applicant.jobTitle || 'Professional Candidate'}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
              {applicant.email && <span>{applicant.email}</span>}
              {applicant.phone && <span>| {applicant.phone}</span>}
              {applicant.address && <span>| {applicant.address}</span>}
            </div>
          </div>
          <div className="text-right hidden sm:block mt-4">
            <p className="text-sm font-medium text-blue-600">
              {letterData.date || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </header>

      <section className="mb-10">
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-100">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
            Addressee
          </p>
          <p className="text-sm text-slate-700">
            {recipient.name}<br />
            {recipient.company}<br />
            {recipient.address}
          </p>
        </div>
      </section>

      <section className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">
          Re: {letterData.subject || 'Job Application'}
        </p>
        <p className="text-sm text-slate-700 mb-4">
          {letterData.salutation || 'Dear Hiring Manager,'}
        </p>
      </section>

      <section className="space-y-6 mb-12">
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
          {letterData.skills}
        </p>
        <p className="text-sm leading-7 text-slate-700" data-letter-entry>
          {letterData.experience}
        </p>
        <p className="text-sm leading-7 text-slate-700" data-letter-entry>
          {letterData.reasonForApplying}
        </p>
      </section>

      <section className="mb-12 pt-6 border-t border-blue-100">
        <p className="text-sm leading-7 text-slate-700" data-letter-entry>
          {letterData.closingParagraph || ''}
        </p>
      </section>

      <section className="mt-16 space-y-1">
        <p className="text-sm font-medium text-blue-700">
          {letterData.signOff || 'Best regards,'}
        </p>
        <p className="text-sm font-bold text-slate-900">
          {applicant.fullName || 'Your Name'}
        </p>
      </section>
    </div>
  )
}

export default ModernBlueLetter
