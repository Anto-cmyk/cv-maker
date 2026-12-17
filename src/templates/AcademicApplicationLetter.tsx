import type { LetterData } from '../types/letter'

interface AcademicApplicationLetterProps {
  letter: LetterData
}

function AcademicApplicationLetter({
  letter,
}: AcademicApplicationLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-14 py-14 text-black"
    >
      <header className="pb-10 mb-12 border-b-4 border-black">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight uppercase">
              {applicant.fullName || 'APPLICANT NAME'}
            </h1>
            <p className="mt-2 text-lg font-medium text-slate-600">
              {applicant.jobTitle || 'Academic Candidate'}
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
              From
            </p>
            <p className="text-sm text-black">
              {applicant.fullName}<br />
              {applicant.email}<br />
              {applicant.phone}<br />
              {applicant.address}, {applicant.city}, {applicant.country}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
              To
            </p>
            <p className="text-sm text-black">
              {recipient.name}<br />
              {recipient.company}<br />
              {recipient.address}
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <p className="text-sm font-bold uppercase tracking-wider text-slate-600 mb-3">
          Subject: {letterData.subject || 'Academic Position Application'}
        </p>
      </section>

      <section className="mb-10">
        <p className="text-sm text-black mb-2">
          {letterData.salutation || 'Dear Selection Committee,'}
        </p>
      </section>

      <section className="space-y-6 mb-12">
        {letterData.paragraphs.map((p) => (
          <p
            key={p.id}
            className="text-sm leading-7 text-black text-justify"
            data-letter-entry
          >
            {p.content}
          </p>
        ))}
        <p className="text-sm leading-7 text-black text-justify" data-letter-entry>
          {letterData.skills}
        </p>
        <p className="text-sm leading-7 text-black text-justify" data-letter-entry>
          {letterData.experience}
        </p>
        <p className="text-sm leading-7 text-black text-justify" data-letter-entry>
          {letterData.reasonForApplying}
        </p>
      </section>

      <section className="mb-12">
        <p className="text-sm leading-7 text-black text-justify" data-letter-entry>
          {letterData.closingParagraph || ''}
        </p>
      </section>

      <section className="mb-16">
        <p className="text-sm text-black mb-2">
          {letterData.signOff || 'Yours faithfully,'}
        </p>
        <div className="h-12" />
        <p className="text-sm font-bold text-black">
          {applicant.fullName || 'Applicant Name'}
        </p>
      </section>
    </div>
  )
}

export default AcademicApplicationLetter
