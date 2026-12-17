import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import type { LetterData } from '../types/letter'

interface DownloadLetterPDFOptions {
  letter: LetterData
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

const renderToCanvas = async (element: HTMLElement): Promise<HTMLCanvasElement> => {
  console.log('[PDF] Cloning element for PDF rendering...')

  // Clone the element so we don't modify the live preview.
  const clone = element.cloneNode(true) as HTMLElement

  // Remove any existing pdf clone IDs to avoid conflicts.
  clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))
  clone.id = 'letter-pdf-clone'

  // Bake computed styles as inline styles so html2canvas doesn't need to
  // parse CSS classes that contain oklch() values (unsupported by html2canvas).
  const walk = (node: HTMLElement): void => {
    const computed = window.getComputedStyle(node)
    const style = node.style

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
      if (value && value !== 'unset' && value !== 'initial' && value !== 'inherit') {
        try {
          ;(style as unknown as Record<string, string>)[prop] = value
        } catch {
          // Ignore unsupported properties.
        }
      }
    })

    // Layout properties to preserve positioning.
    const layoutProperties = [
      'display',
      'flexDirection',
      'flexWrap',
      'justifyContent',
      'alignItems',
      'alignContent',
      'gap',
      'columnGap',
      'rowGap',
      'gridTemplateColumns',
      'gridTemplateRows',
      'marginTop',
      'marginRight',
      'marginBottom',
      'marginLeft',
      'paddingTop',
      'paddingRight',
      'paddingBottom',
      'paddingLeft',
      'borderTopWidth',
      'borderRightWidth',
      'borderBottomWidth',
      'borderLeftWidth',
      'borderTopStyle',
      'borderRightStyle',
      'borderBottomStyle',
      'borderLeftStyle',
      'borderRadius',
      'fontFamily',
      'fontSize',
      'fontWeight',
      'fontStyle',
      'lineHeight',
      'letterSpacing',
      'textAlign',
      'textTransform',
      'textDecoration',
      'width',
      'height',
      'minWidth',
      'maxWidth',
      'minHeight',
      'maxHeight',
      'overflow',
      'visibility',
      'opacity',
      'zIndex',
      'position',
      'top',
      'left',
      'right',
      'bottom',
      'boxSizing',
      'whiteSpace',
      'textOverflow',
      'float',
      'clear',
    ]

    layoutProperties.forEach((prop) => {
      const value = computed[prop as keyof CSSStyleDeclaration] as string
      if (value && value !== 'unset' && value !== 'initial' && value !== 'inherit') {
        try {
          ;(style as unknown as Record<string, string>)[prop] = value
        } catch {
          // Ignore unsupported properties.
        }
      }
    })

    node.querySelectorAll<HTMLElement>('*').forEach(walk)
  }

  walk(clone)

  console.log('[PDF] Rendering clone to canvas...')
  const canvas = await html2canvas(clone, {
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

  console.log('[PDF] Generating PDF:', {
    filename: safeFilename,
    template: selectedTemplate,
  })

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
