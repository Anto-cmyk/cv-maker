import html2pdf from 'html2pdf.js'
import type { ResumeData } from '../types/resume'

interface DownloadResumePDFOptions {
  resume: ResumeData
  selectedTemplate?: string
  fileName?: string
}

const replaceOklch = (value: string): string => {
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
    // Apply to all color-relevant properties
    temp.style.color = value
    temp.style.backgroundColor = value
    temp.style.borderColor = value

    const convertedColor =
      window.getComputedStyle(temp).color

    if (
      convertedColor &&
      !convertedColor.includes('oklch')
    ) {
      return convertedColor
    }
  } catch {
    // Ignore conversion errors.
  } finally {
    temp.remove()
  }

  return value
}

/**
 * Wait for all fonts to load before rendering.
 */
const waitForFonts = async (): Promise<void> => {
  if (document.fonts && 'ready' in document.fonts) {
    try {
      await document.fonts.ready
    } catch {
      // Fonts may not be ready; proceed anyway.
    }
  }
}

/**
 * Wait for all images in the element (and its children) to load.
 */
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
        img.addEventListener('load', () => resolve(), { once: true })
        img.addEventListener('error', () => resolve(), { once: true })
      })
    })
  )
}

const createPdfClone = (source: HTMLElement): HTMLElement => {
  const clone = source.cloneNode(true) as HTMLElement

  clone.id = 'resume-pdf-clone'
  clone.removeAttribute('id') // avoid duplicate id on clone itself
  clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))

  // Position the clone visibly but fixed at top-left with A4 width.
  // html2canvas renders what it can see; we keep it in-flow sized.
  clone.style.position = 'absolute'
  clone.style.left = '0'
  clone.style.top = '0'
  clone.style.width = '210mm' // A4 width
  clone.style.maxWidth = '210mm'
  clone.style.minWidth = '210mm'
  clone.style.overflow = 'visible'
  clone.style.backgroundColor = '#ffffff'
  clone.style.color = '#000000'
  clone.style.zIndex = '9999'

  // Copy computed layout properties from source elements to the clone,
  // but KEEP the Tailwind classes so grid/flex/responsive styles work.
  const sourceElements = [
    source,
    ...Array.from(source.querySelectorAll<HTMLElement>('*')),
  ]

  const cloneElements = [
    clone,
    ...Array.from(clone.querySelectorAll<HTMLElement>('*')),
  ]

  const properties = [
    'color',
    'backgroundColor',
    'borderTopColor',
    'borderRightColor',
    'borderBottomColor',
    'borderLeftColor',
    'outlineColor',
    'textDecorationColor',
    'fontFamily',
    'fontSize',
    'fontWeight',
    'fontStyle',
    'lineHeight',
    'letterSpacing',
    'textAlign',
    'textTransform',
    'textDecoration',
    'display',
    'position',
    'width',
    'height',
    'minWidth',
    'maxWidth',
    'minHeight',
    'maxHeight',
    'paddingTop',
    'paddingRight',
    'paddingBottom',
    'paddingLeft',
    'marginTop',
    'marginRight',
    'marginBottom',
    'marginLeft',
    'gap',
    'columnGap',
    'rowGap',
    'gridTemplateColumns',
    'gridTemplateRows',
    'flexDirection',
    'flexWrap',
    'justifyContent',
    'alignItems',
    'alignContent',
    'borderTopWidth',
    'borderRightWidth',
    'borderBottomWidth',
    'borderLeftWidth',
    'borderTopStyle',
    'borderRightStyle',
    'borderBottomStyle',
    'borderLeftStyle',
    'borderRadius',
    'boxSizing',
    'whiteSpace',
    'overflow',
    'textOverflow',
  ] as const

  cloneElements.forEach((cloneElement, index) => {
    const sourceElement = sourceElements[index]

    if (!sourceElement) {
      return
    }

    const computed = window.getComputedStyle(sourceElement)

    properties.forEach((property) => {
      let value = computed[property]

      if (!value) {
        return
      }

      value = replaceOklch(value)

      if (value.includes('oklch(')) {
        return
      }

      try {
        ;(cloneElement.style as unknown as Record<string, string>)[property] = value
      } catch {
        // Ignore unsupported properties.
      }
    })
  })

  document.body.appendChild(clone)

  return clone
}

/**
 * Inject a print stylesheet into the clone for page-break handling
 * and A4 page sizing.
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

    /* Page-break control for sections */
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

    /* Avoid orphans/widows in text */
    p, li, h1, h2, h3, h4, h5, h6 {
      orphans: 2;
      widows: 2;
    }

    /* Ensure images don't overflow */
    img {
      max-width: 100%;
      height: auto;
    }

    /* Links keep their color in print */
    a {
      color: inherit;
      text-decoration: none;
    }
  `;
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

  safeFilename = safeFilename.replace(
    /[<>:"/\\|?*]+/g,
    ''
  )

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
  await waitForFonts()
  await waitForImages(preview)

  let pdfClone: HTMLElement | null = null

  try {
    pdfClone = createPdfClone(preview)

    // Inject print CSS into the clone for page-break handling.
    injectPrintStyles(pdfClone)

    // Allow the browser to paint the clone with styles applied.
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          resolve()
        })
      })
    })

    const options = {
      margin: 0,
      filename: safeFilename,
      image: {
        type: 'jpeg' as const,
        quality: 0.98,
      },
      html2canvas: {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: 794,
        windowWidth: 794,
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait' as const,
        compress: true,
      },
      pagebreak: {
        mode: ['css', 'legacy'],
      },
    }

    await html2pdf()
      .set(options)
      .from(pdfClone)
      .save()

    console.log(
      'PDF generated successfully:',
      safeFilename
    )
  } catch (error) {
    console.error(
      'Failed to generate HTML PDF:',
      error
    )

    throw error
  } finally {
    if (pdfClone) {
      pdfClone.remove()
    }
  }
}
