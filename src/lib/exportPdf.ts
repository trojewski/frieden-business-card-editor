import {
  CARD_HEIGHT_IN,
  CARD_HEIGHT_PX,
  CARD_WIDTH_IN,
  CARD_WIDTH_PX,
} from './cardMetrics'

/** Capture the 3.66" × 2.16" card node (already laid out at 300 DPI). */
export async function exportElementToPdf(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ])

  await document.fonts.ready

  const host = document.createElement('div')
  host.style.cssText = [
    'position:fixed',
    'left:0',
    'top:0',
    `width:${CARD_WIDTH_PX}px`,
    `height:${CARD_HEIGHT_PX}px`,
    'opacity:0',
    'pointer-events:none',
    'z-index:-1',
    'overflow:hidden',
  ].join(';')

  const clone = element.cloneNode(true) as HTMLElement
  host.appendChild(clone)
  document.body.appendChild(host)

  try {
    const canvas = await html2canvas(clone, {
      backgroundColor: '#3c4d69',
      scale: 1,
      useCORS: true,
      logging: false,
      width: CARD_WIDTH_PX,
      height: CARD_HEIGHT_PX,
    })

    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'in',
      format: [CARD_WIDTH_IN, CARD_HEIGHT_IN],
      compress: true,
    })

    pdf.addImage(
      canvas.toDataURL('image/png'),
      'PNG',
      0,
      0,
      CARD_WIDTH_IN,
      CARD_HEIGHT_IN,
      undefined,
      'FAST',
    )
    pdf.save(filename)
  } finally {
    host.remove()
  }
}
