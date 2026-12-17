import type { LetterData } from '../types/letter'

interface ModernMinimalistLetterProps {
  letter: LetterData
}

function ModernMinimalistLetter({
  letter,
}: ModernMinimalistLetterProps) {
  const { applicant, recipient, letter: letterData } = letter

  return (
    <div
      className="mx-auto min-h-[1123px] w-full max-w-[794px] bg-white px-16 py-16 text-slate-900"
    >
      <header className="pb-12 mb-12 border-b border-slate-200">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h1 className="text-5xl font-light tracking-tight leading-none">
              {applicant.fullName || 'Your Name'}
            </h1>
            <p className="mt-2 text-base text-slate-500">
              {applicant.jobTitle || 'Professional'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-slate-500">
              {letterData.date || new Date().toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              From
            </p>
            <p className="text-sm text-slate-700">
              {applicant.email || 'email@example.com'}<br />
              {applicant.phone || 'Phone'}<br />
              {applicant.address || 'Address'}, {applicant.city || 'City'}
              , {applicant.country || 'Country'}
            </p>
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              To
            </p>
            <p className="text-sm text-slate-700">
              {recipient.name || 'Recipient'}<br />
              {recipient.company || 'Company'}<br />
              {recipient.address || 'Address'}
            </p>
          </div>
        </div>
      </header>

      <main className="space-y-8">
        <section className="mb-0">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
            {letterData.subject || 'Application'}
          </p>
          <p className="text-sm text-slate-600 mb-4">
            {letterData.salutation || 'Dear Hiring Team,'}
          </p>
        </section>

        <section className="space-y-5">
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

        <section className="pt-8 border-t border-slate-100">
          <p className="text-sm leading-7 text-slate-700" data-letter-entry>
            {letterData.closingParagraph || ''}
          </p>
        </section>

        <section className="mt-12 space-y-1">
          <p className="text-sm text-slate-600">
            {letterData.signOff || 'Best regards,'}
          </p>
          <p className="text-sm font-medium text-slate-900">
            {applicant.fullName || 'Your Name'}
          </p>
        </section>
      </main>
    </div>
  )
}

export default ModernMinimalistLetter
