import html2pdf from 'html2pdf.js'
import type { ResumeData } from '../types/resume'

interface DownloadResumePDFOptions {
  resume: ResumeData
  selectedTemplate?: string
  fileName?: string
}

const waitForFonts = async (): Promise<void> => {
  if (document.fonts && 'ready' in document.fonts) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => setTimeout(resolve, 5000)),
      ])
    } catch {
      // Fonts may not be ready; proceed anyway.
    }
  }
}

const waitForImages = async (element: HTMLElement): Promise<void> => {
  const images = Array.from(
    element.querySelectorAll<HTMLImageElement>('img')
  )

  if (images.length === 0) {
    return
  }

  await Promise.all(
    images.map((img) => {
      if (img.complete && img.naturalWidth !== 0) {
        return Promise.resolve()
      }

      return new Promise<void>((resolve) => {
        const timeout = setTimeout(resolve, 5000)
        img.addEventListener(
          'load',
          () => {
            clearTimeout(timeout)
            resolve()
          },
          { once: true }
        )
        img.addEventListener(
          'error',
          () => {
            clearTimeout(timeout)
            resolve()
          },
          { once: true }
        )
      })
    })
  )
}

const yieldToMain = (): Promise<void> =>
  new Promise((resolve) => requestAnimationFrame(() => resolve()))

const withTimeout = (
  promise: Promise<unknown>,
  ms: number,
  message: string
): Promise<unknown> =>
  Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(message)), ms)
    ),
  ])

const createPdfClone = (source: HTMLElement): HTMLElement => {
  const clone = source.cloneNode(true) as HTMLElement

  clone.id = 'resume-pdf-clone'
  clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))

  // Keep the clone in the viewport so html2canvas can render it properly,
  // but make it non-interactive so it does not block user actions.
  clone.style.position = 'fixed'
  clone.style.top = '0'
  clone.style.left = '0'
  clone.style.width = '210mm'
  clone.style.maxWidth = '210mm'
  clone.style.minWidth = '210mm'
  clone.style.height = 'auto'
  clone.style.overflow = 'visible'
  clone.style.backgroundColor = '#ffffff'
  clone.style.color = '#000000'
  clone.style.zIndex = '-1'
  clone.style.pointerEvents = 'none'
  clone.style.visibility = 'visible'

  document.body.appendChild(clone)

  return clone
}

/**
 * Inject print styles into the clone for A4 page sizing and breaks.
 */
const injectPrintStyles = (clone: HTMLElement): void => {
  const style = document.createElement('style')
  style.textContent = `
    @page {
      size: A4;
      margin: 0;
    }

    #resume-pdf-clone {
      width: 210mm !important;
      min-width: 210mm !important;
      max-width: 210mm !important;
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
    }

    .resume-section,
    [data-pdf-section] {
      break-inside: auto !important;
      page-break-inside: auto !important;
    }

    .resume-section-title,
    [data-pdf-section-title] {
      break-after: avoid !important;
      page-break-after: avoid !important;
    }

    .resume-entry,
    [data-pdf-entry] {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }

    .resume-entry-title,
    [data-pdf-entry-title] {
      break-after: avoid !important;
      page-break-after: avoid !important;
    }

    p, li, h1, h2, h3, h4, h5, h6 {
      orphans: 2;
      widows: 2;
    }

    img {
      max-width: 100%;
      height: auto;
    }

    a {
      color: inherit;
      text-decoration: none;
    }
  `
  clone.insertBefore(style, clone.firstChild)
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

  console.log('Generating HTML PDF:', {
    filename: safeFilename,
    template: selectedTemplate,
  })

  // Wait for fonts and images before cloning.
  await withTimeout(waitForFonts(), 5000, 'Font loading timed out')
  await withTimeout(waitForImages(preview), 10000, 'Image loading timed out')
  await yieldToMain()

  let pdfClone: HTMLElement | null = null

  try {
    console.log('Creating PDF clone...')
    pdfClone = createPdfClone(preview)
    injectPrintStyles(pdfClone)

    // Allow the browser to paint the clone with styles applied.
    await yieldToMain()
    await yieldToMain()

    const options = {
      margin: 0,
      filename: safeFilename,
      image: {
        type: 'jpeg' as const,
        quality: 0.92,
      },
      html2canvas: {
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        windowWidth: 210 * 3.78, // 210mm in px at 96dpi
        windowHeight: 297 * 3.78,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait' as const,
        compress: true,
      },
      pagebreak: {
        mode: ['css'],
      },
    }

    console.log('Rendering PDF with html2pdf...')
    await withTimeout(
      html2pdf()
        .set(options)
        .from(pdfClone)
        .save(),
      30000,
      'PDF rendering timed out'
    )

    console.log('PDF generated successfully:', safeFilename)
  } catch (error) {
    console.error('Failed to generate HTML PDF:', error)
    throw error
  } finally {
    if (pdfClone) {
      pdfClone.remove()
      pdfClone = null
    }
    await yieldToMain()
  }
}
