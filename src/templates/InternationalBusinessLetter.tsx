import type { LetterData } from '../types/letter'

interface InternationalBusinessLetterProps {
  letter: LetterData
}

function InternationalBusinessLetter({
  letter,
}: InternationalBusinessLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-12 py-12 text-slate-900"
    >
      <header className="pb-12 mb-12 border-b-4 border-slate-700">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">
              {applicant.fullName || 'Your Name'}
            </h1>
            <p className="mt-2 text-lg font-medium text-slate-600 uppercase tracking-wide">
              {applicant.jobTitle || 'International Candidate'}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
              {applicant.email && <span>{applicant.email}</span>}
              {applicant.phone && <span>| {applicant.phone}</span>}
              {applicant.city && <span>| {applicant.city}, {applicant.country}</span>}
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-slate-700">
              {letterData.date || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </header>

      <section className="mb-10">
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
              Sender
            </p>
            <p className="text-sm text-slate-700">
              {applicant.fullName}<br />
              {applicant.address}, {applicant.city}, {applicant.country}<br />
              {applicant.email}<br />
              {applicant.phone}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
              Recipient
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
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
          Subject: {letterData.subject || 'International Position Application'}
        </p>
      </section>

      <section className="mb-10">
        <p className="text-sm text-slate-700 mb-2">
          {letterData.salutation || 'Dear Sir or Madam,'}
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
          {letterData.signOff || 'Yours sincerely,'}
        </p>
        <p className="text-sm font-bold text-slate-900">
          {applicant.fullName || 'Your Name'}
        </p>
      </section>
    </div>
  )
}

export default InternationalBusinessLetter
