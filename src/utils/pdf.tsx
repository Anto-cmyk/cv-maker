import type { ResumeData } from '../types/resume'

interface DownloadResumePDFOptions {
  resume: ResumeData
  selectedTemplate?: string
  fileName?: string
}

export const downloadResumePDF = async ({
  resume,
  selectedTemplate = 'modern',
  fileName = '',
}: DownloadResumePDFOptions): Promise<void> => {
  const preview = document.getElementById('resume-preview')

  if (!preview) {
    throw new Error(
      'Resume preview was not found. Make sure the resume preview has id="resume-preview".'
    )
  }

  let safeFilename = fileName.trim()

  safeFilename = safeFilename.replace(/[<>:"/\\|?*]+/g, '')

  if (!safeFilename) {
    const fullName = resume.personal.fullName?.trim()
    safeFilename = fullName
      ? fullName.replace(/[<>:"/\\|?*]+/g, '')
      : 'resume'
  }

  if (!safeFilename.toLowerCase().endsWith('.pdf')) {
    safeFilename += '.pdf'
  }

  console.log('[PDF] Opening print dialog:', { filename: safeFilename, template: selectedTemplate })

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
