import type { LetterData } from '../types/letter'

interface FinanceProfessionalLetterProps {
  letter: LetterData
}

function FinanceProfessionalLetter({
  letter,
}: FinanceProfessionalLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-12 py-12 text-slate-900"
    >
      <header className="pb-10 mb-12 border-b-2 border-slate-800">
        <div className="flex items-start gap-6">
          <div className="flex-1">
            <h1 className="text-4xl font-bold tracking-tight">
              {applicant.fullName || 'Your Name'}
            </h1>
            <div className="mt-2 h-1 w-24 bg-slate-800" />
            <p className="mt-3 text-lg font-medium text-slate-600">
              {applicant.jobTitle || 'Finance Professional'}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
              {applicant.email && <span>{applicant.email}</span>}
              {applicant.phone && <span>| {applicant.phone}</span>}
              {applicant.address && <span>| {applicant.address}</span>}
            </div>
          </div>
          <div className="text-right hidden sm:block mt-6">
            <p className="text-sm font-medium text-slate-700">
              {letterData.date || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </header>

      <section className="mb-10">
        <div className="border-l-2 border-slate-800 pl-6">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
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
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
          Re: {letterData.subject || 'Finance Position Application'}
        </p>
        <p className="text-sm text-slate-700 mb-4">
          {letterData.salutation || 'Dear Hiring Manager,'}
        </p>
      </section>

      <section className="space-y-6 mb-12">
        {letterData.paragraphs.map((p) => (
          <p
            key={p.id}
            className="text-sm leading-7 text-slate-700 text-justify"
            data-letter-entry
          >
            {p.content}
          </p>
        ))}
        <p className="text-sm leading-7 text-slate-700 text-justify" data-letter-entry>
          {letterData.skills}
        </p>
        <p className="text-sm leading-7 text-slate-700 text-justify" data-letter-entry>
          {letterData.experience}
        </p>
        <p className="text-sm leading-7 text-slate-700 text-justify" data-letter-entry>
          {letterData.reasonForApplying}
        </p>
      </section>

      <section className="mb-12 pt-6 border-t border-slate-200">
        <p className="text-sm leading-7 text-slate-700 text-justify" data-letter-entry>
          {letterData.closingParagraph || ''}
        </p>
      </section>

      <section className="mt-16 space-y-1">
        <p className="text-sm text-slate-600">
          {letterData.signOff || 'Sincerely,'}
        </p>
        <div className="h-12" />
        <p className="text-sm font-bold text-slate-900">
          {applicant.fullName || 'Your Name'}
        </p>
      </section>
    </div>
  )
}

export default FinanceProfessionalLetter
