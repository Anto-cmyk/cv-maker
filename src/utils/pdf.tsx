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

const A4_WIDTH_MM = 210
const A4_HEIGHT_MM = 297

/**
 * Convert oklch() color values to rgb() by letting the browser compute them.
 * Creates a hidden div, sets the color property, reads back the computed value.
 */
const convertOklch = (value: string): string => {
  if (!value || !value.includes('oklch(')) {
    return value
  }

  const temp = document.createElement('div')
  temp.style.position = 'absolute'
  temp.style.visibility = 'hidden'
  temp.style.pointerEvents = 'none'
  temp.style.width = '0'
  temp.style.height = '0'

  document.body.appendChild(temp)

  try {
    temp.style.color = value
    const computed = window.getComputedStyle(temp).color

    if (computed && !computed.includes('oklch')) {
      return computed
    }
  } catch {
    // Ignore conversion errors.
  } finally {
    temp.remove()
  }

  return value
}

/**
 * Recursively walk all elements and convert oklch color values to rgb()
 * inline styles so html2canvas can parse them.
 */
const normalizeColors = (element: HTMLElement): void => {
  const walk = (node: HTMLElement): void => {
    const computed = window.getComputedStyle(node)
    const style = node.style

    // List of CSS properties that may contain color values
    const colorProperties = [
      'color',
      'backgroundColor',
      'borderColor',
      'borderTopColor',
      'borderRightColor',
      'borderBottomColor',
      'borderLeftColor',
      'outlineColor',
      'textDecorationColor',
    ]

    colorProperties.forEach((prop) => {
      const value = computed[prop as keyof CSSStyleDeclaration] as string
      if (value && value.includes('oklch(')) {
        const converted = convertOklch(value)
        try {
          ;(style as unknown as Record<string, string>)[prop] = converted
        } catch {
          // Ignore unsupported properties.
        }
      }
    })

    node.querySelectorAll<HTMLElement>('*').forEach(walk)
  }

  walk(element)
}

const renderToCanvas = async (element: HTMLElement): Promise<HTMLCanvasElement> => {
  console.log('[PDF] Normalizing oklch colors...')
  normalizeColors(element)

  console.log('[PDF] Rendering element to canvas...')
  const canvas = await html2canvas(element, {
    scale: 1,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#ffffff',
    logging: false,
  })

  if (!canvas || canvas.width === 0 || canvas.height === 0) {
    throw new Error('html2canvas produced an empty canvas')
  }

  console.log('[PDF] Canvas rendered:', { width: canvas.width, height: canvas.height })
  return canvas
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

  console.log('[PDF] Generating PDF:', { filename: safeFilename, template: selectedTemplate })

  await waitForFonts()
  await waitForImages(preview)
  await yieldToMain()

  try {
    const canvas = await renderToCanvas(preview)

    const pdf = new jsPDF({
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
      compress: true,
    })

    const imgWidth = A4_WIDTH_MM
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    const pageHeight = A4_HEIGHT_MM
    let remainingHeight = imgHeight
    let position = 0

    const imgData = canvas.toDataURL('image/jpeg', 0.92)

    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight)
    remainingHeight -= pageHeight

    while (remainingHeight > 0) {
      pdf.addPage()
      position -= pageHeight
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight)
      remainingHeight -= pageHeight
    }

    pdf.save(safeFilename)

    console.log('[PDF] Saved:', safeFilename)
  } catch (error) {
    console.error('[PDF] Failed:', error)
    throw error
  } finally {
    await yieldToMain()
  }
}
