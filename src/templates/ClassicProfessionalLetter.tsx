import type { LetterData } from '../types/letter'

interface ClassicProfessionalLetterProps {
  letter: LetterData
}

function ClassicProfessionalLetter({
  letter,
}: ClassicProfessionalLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-14 py-14 text-black"
    >
      <header className="border-b-4 border-black pb-8 mb-10">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">
              {applicant.fullName || 'APPLICANT NAME'}
            </h1>
            <p className="mt-1 text-sm uppercase tracking-widest text-slate-600">
              {applicant.email || 'email@example.com'}
            </p>
            <p className="mt-1 text-sm uppercase tracking-widest text-slate-600">
              {applicant.phone || 'phone number'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-600">
              {letterData.date || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </header>

      <section className="mb-8">
        <div>
          <p className="text-sm text-slate-700 mb-2">
            {recipient.name || 'Recipient Name'}<br />
            {recipient.company || 'Company Name'}<br />
            {recipient.address || 'Company Address'}
          </p>
        </div>
      </section>

      <section className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-black mb-2">
          RE: {letterData.subject || 'Job Application'}
        </p>
      </section>

      <section className="mb-6">
        <p className="text-sm text-slate-700 mb-2">
          {letterData.salutation || 'Dear Hiring Manager,'}
        </p>
      </section>

      <section className="space-y-6 mb-10">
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
          {letterData.skills || ''}
        </p>
        <p className="text-sm leading-7 text-slate-700 text-justify" data-letter-entry>
          {letterData.experience || ''}
        </p>
        <p className="text-sm leading-7 text-slate-700 text-justify" data-letter-entry>
          {letterData.reasonForApplying || ''}
        </p>
      </section>

      <section className="mb-10">
        <p className="text-sm leading-7 text-slate-700 text-justify" data-letter-entry>
          {letterData.closingParagraph || ''}
        </p>
      </section>

      <section className="mb-12">
        <p className="text-sm text-slate-700 mb-2">
          {letterData.signOff || 'Sincerely,'}
        </p>
        <div className="h-12" />
        <p className="text-sm font-bold text-black">
          {applicant.fullName || 'Applicant Name'}
        </p>
      </section>
    </div>
  )
}

export default ClassicProfessionalLetter
