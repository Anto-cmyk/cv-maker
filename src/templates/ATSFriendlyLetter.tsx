import type { LetterData } from '../types/letter'

interface ATSFriendlyLetterProps {
  letter: LetterData
}

function ATSFriendlyLetter({
  letter,
}: ATSFriendlyLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-14 py-14 text-black"
    >
      <header className="pb-10 mb-12 border-b-2 border-black">
        <div className="flex items-start gap-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">
              {applicant.fullName || 'APPLICANT NAME'}
            </h1>
            <p className="mt-1 text-sm text-black">
              {applicant.email || 'email@example.com'}
            </p>
            <p className="mt-1 text-sm text-black">
              {applicant.phone || 'Phone Number'}
            </p>
            <p className="mt-1 text-sm text-black">
              {applicant.address}, {applicant.city}, {applicant.country}
            </p>
          </div>
          <div className="text-right mt-6 hidden sm:block">
            <p className="text-sm text-black">
              {letterData.date || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </header>

      <section className="mb-10">
        <p className="text-sm text-black">
          {recipient.name}<br />
          {recipient.company}<br />
          {recipient.address}
        </p>
      </section>

      <section className="mb-10">
        <p className="text-sm font-bold text-black mb-2">
          {letterData.subject || 'JOB APPLICATION'}
        </p>
        <p className="text-sm text-black mb-4">
          {letterData.salutation || 'Dear Hiring Manager,'}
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

      <section className="mb-12 pt-6 border-t border-black">
        <p className="text-sm leading-7 text-black text-justify" data-letter-entry>
          {letterData.closingParagraph || ''}
        </p>
      </section>

      <section className="mt-16 space-y-1">
        <p className="text-sm text-black">
          {letterData.signOff || 'Sincerely,'}
        </p>
        <div className="h-12" />
        <p className="text-sm font-bold text-black uppercase tracking-wide">
          {applicant.fullName || 'APPLICANT NAME'}
        </p>
      </section>
    </div>
  )
}

export default ATSFriendlyLetter
