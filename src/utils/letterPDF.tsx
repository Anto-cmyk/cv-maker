import type { LetterData } from '../types/letter'

interface DownloadLetterPDFOptions {
  letter: LetterData
  selectedTemplate?: string
  fileName?: string
}

export const downloadLetterPDF = async ({
  letter,
  selectedTemplate = 'classic-professional',
  fileName = '',
}: DownloadLetterPDFOptions): Promise<void> => {
  const preview = document.getElementById('letter-preview')

  if (!preview) {
    throw new Error(
      'Letter preview was not found. Make sure the letter preview has id="letter-preview".'
    )
  }

  let safeFilename = fileName.trim()

  safeFilename = safeFilename.replace(/[<>:"/\\|?*]+/g, '')

  if (!safeFilename) {
    const fullName = letter.applicant.fullName?.trim()
    safeFilename = fullName
      ? fullName.replace(/[<>:"/\\|?*]+/g, '')
      : 'application-letter'
  }

  if (!safeFilename.toLowerCase().endsWith('.pdf')) {
    safeFilename += '.pdf'
  }

  console.log('[PDF] Opening print dialog:', {
    filename: safeFilename,
    template: selectedTemplate,
  })

  // Add printing class to hide non-essential UI during print
  document.body.classList.add('printing')

  // Store filename on body for potential use in print stylesheet
  document.body.dataset.pdfFilename = safeFilename

  // Trigger browser print dialog - user can "Save as PDF"
  window.print()

  // Clean up after print dialog closes
  setTimeout(() => {
    document.body.classList.remove('printing')
    delete document.body.dataset.pdfFilename
  }, 1000)
}
