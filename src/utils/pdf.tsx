import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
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

const A4_WIDTH_MM = 210
const A4_HEIGHT_MM = 297

/**
 * Render the preview element to a canvas using html2canvas.
 * The element is rendered in place (no cloning/repositioning) so html2canvas
 * gets accurate bounding rect coordinates.
 */
const renderToCanvas = async (element: HTMLElement): Promise<HTMLCanvasElement> => {
  console.log('Rendering element to canvas...')

  const canvas = (await withTimeout(
    html2canvas(element, {
      scale: 1.5,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      width: element.scrollWidth,
      height: element.scrollHeight,
    }),
    30000,
    'html2canvas rendering timed out'
  )) as HTMLCanvasElement

  console.log('Canvas rendered:', { width: canvas.width, height: canvas.height })
  return canvas
}

/**
 * Convert a tall canvas into multiple A4 pages and add them to a PDF.
 */
const addCanvasToPDF = (
  pdf: jsPDF,
  canvas: HTMLCanvasElement,
  imgType: 'JPEG' | 'PNG' = 'JPEG',
  quality = 0.92
): void => {
  const imgWidth = A4_WIDTH_MM
  const imgHeight = (canvas.height * imgWidth) / canvas.width
  const pageHeight = A4_HEIGHT_MM
  let remainingHeight = imgHeight
  let position = 0

  const imgData = canvas.toDataURL(`image/${imgType.toLowerCase()}`, quality)

  // First page
  pdf.addImage(imgData, imgType, 0, position, imgWidth, imgHeight)
  remainingHeight -= pageHeight

  // Additional pages
  while (remainingHeight > 0) {
    pdf.addPage()
    position -= pageHeight
    pdf.addImage(imgData, imgType, 0, position, imgWidth, imgHeight)
    remainingHeight -= pageHeight
  }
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

  console.log('Generating PDF:', { filename: safeFilename, template: selectedTemplate })

  // Wait for fonts and images before rendering.
  await withTimeout(waitForFonts(), 5000, 'Font loading timed out')
  await withTimeout(waitForImages(preview), 10000, 'Image loading timed out')
  await yieldToMain()

  try {
    const canvas = await renderToCanvas(preview)

    const pdf = new jsPDF({
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
      compress: true,
    })

    addCanvasToPDF(pdf, canvas, 'JPEG', 0.92)

    pdf.save(safeFilename)

    console.log('PDF saved successfully:', safeFilename)
  } catch (error) {
    console.error('Failed to generate PDF:', error)
    throw error
  } finally {
    await yieldToMain()
  }
}
