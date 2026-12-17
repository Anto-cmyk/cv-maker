import type { LetterData } from '../types/letter'

interface CorporateExecutiveLetterProps {
  letter: LetterData
}

function CorporateExecutiveLetter({
  letter,
}: CorporateExecutiveLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-12 py-12 text-black"
    >
      <header className="pb-8 mb-12 border-b-4 border-slate-800">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-tighter text-black">
              {applicant.fullName || 'EXECUTIVE CANDIDATE'}
            </h1>
            <div className="mt-2 h-1 w-20 bg-black" />
            <p className="mt-3 text-lg font-medium text-slate-600">
              {applicant.jobTitle || 'Senior Executive'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-black">
              {letterData.date || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </header>

      <section className="mb-10">
        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
              Applicant
            </p>
            <p className="text-sm text-slate-700">
              {applicant.fullName}<br />
              {applicant.email}<br />
              {applicant.phone}<br />
              {applicant.address}, {applicant.city}, {applicant.country}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
              Recipient
            </p>
            <p className="text-sm text-slate-700 text-right">
              {recipient.name}<br />
              {recipient.company}<br />
              {recipient.address}
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <p className="text-sm font-bold uppercase tracking-wider text-slate-600 mb-3">
          Re: {letterData.subject || 'Executive Position Application'}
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

      <section className="mb-12">
        <p className="text-sm leading-7 text-slate-700 text-justify" data-letter-entry>
          {letterData.closingParagraph || ''}
        </p>
      </section>

      <section className="mb-16">
        <p className="text-sm text-slate-700 mb-2">
          {letterData.signOff || 'Respectfully,'}
        </p>
        <div className="h-16" />
        <div className="flex items-baseline gap-4">
          <div className="border-b border-black w-48" />
          <p className="text-sm font-bold text-black">
            {applicant.fullName || 'Applicant Name'}
          </p>
        </div>
      </section>
    </div>
  )
}

export default CorporateExecutiveLetter
