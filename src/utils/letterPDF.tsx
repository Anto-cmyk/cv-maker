import html2pdf from 'html2pdf.js'
import type { LetterData } from '../types/letter'

interface DownloadLetterPDFOptions {
  letter: LetterData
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

const waitForFonts = async (): Promise<void> => {
  if (document.fonts && 'ready' in document.fonts) {
    try {
      await document.fonts.ready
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
        img.addEventListener('load', () => resolve(), { once: true })
        img.addEventListener('error', () => resolve(), { once: true })
      })
    })
  )
}

const createPdfClone = (source: HTMLElement): HTMLElement => {
  const clone = source.cloneNode(true) as HTMLElement

  clone.id = 'letter-pdf-clone'
  clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))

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
    'paddingTop',
    'paddingRight',
    'paddingBottom',
    'paddingLeft',
    'marginTop',
    'marginRight',
    'marginBottom',
    'marginLeft',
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

  clone.style.position = 'fixed'
  clone.style.left = '0'
  clone.style.top = '0'
  clone.style.width = '210mm'
  clone.style.maxWidth = '210mm'
  clone.style.minWidth = '210mm'
  clone.style.height = 'auto'
  clone.style.overflow = 'visible'
  clone.style.backgroundColor = '#ffffff'
  clone.style.color = '#000000'
  clone.style.zIndex = '9999'

  document.body.appendChild(clone)

  return clone
}

const injectPrintStyles = (clone: HTMLElement): void => {
  const style = document.createElement('style')
  style.textContent = `
    @page {
      size: A4;
      margin: 20mm 20mm 20mm 20mm;
    }

    #letter-pdf-clone {
      width: 210mm !important;
      min-width: 210mm !important;
      max-width: 210mm !important;
      margin: 0 !important;
      padding: 0 !important;
      background: #ffffff !important;
    }

    /* Page-break control for sections */
    .letter-section,
    [data-letter-section] {
      break-inside: auto !important;
      page-break-inside: auto !important;
    }

    .letter-section-title,
    [data-letter-section-title] {
      break-after: avoid !important;
      page-break-after: avoid !important;
    }

    .letter-entry,
    [data-letter-entry] {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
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

  safeFilename = safeFilename.replace(
    /[<>:"/\\|?*]+/g,
    ''
  )

  if (!safeFilename) {
    const fullName = letter.applicant.fullName?.trim()

    safeFilename = fullName
      ? fullName.replace(/[<>:"/\\|?*]+/g, '')
      : 'application-letter'
  }

  if (!safeFilename.toLowerCase().endsWith('.pdf')) {
    safeFilename += '.pdf'
  }

  console.log('Generating HTML PDF:', {
    filename: safeFilename,
    template: selectedTemplate,
  })

  await waitForFonts()
  await waitForImages(preview)

  let pdfClone: HTMLElement | null = null

  try {
    pdfClone = createPdfClone(preview)

    injectPrintStyles(pdfClone)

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
