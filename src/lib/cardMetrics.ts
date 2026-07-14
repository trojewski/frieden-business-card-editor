/** Full export / edit canvas including bleed (inches). */
export const CARD_WIDTH_IN = 3.66
export const CARD_HEIGHT_IN = 2.16

/** Raster density for layout + PDF export. */
export const EXPORT_DPI = 300

export const CARD_WIDTH_PX = Math.round(CARD_WIDTH_IN * EXPORT_DPI)
export const CARD_HEIGHT_PX = Math.round(CARD_HEIGHT_IN * EXPORT_DPI)

export const BRAND_BLUE = '#3c4d69'

export type CardSide = 'front' | 'back'

export type CardContent = {
  name: string
  title: string
  body: string
}

/** Editable type + inset (applied on the 300 DPI canvas). */
export type TypeSettings = {
  nameSizePt: number
  nameLeadingPt: number
  titleSizePt: number
  titleLeadingPt: number
  bodySizePt: number
  bodyLeadingPt: number
  /** Horizontal inset from left/right card edges (% of card width). */
  padXPct: number
  /** Vertical inset from top/bottom card edges (% of card height). */
  padYPct: number
}

export const DEFAULT_TYPE: TypeSettings = {
  nameSizePt: 16,
  nameLeadingPt: 20,
  titleSizePt: 9,
  titleLeadingPt: 14,
  bodySizePt: 9,
  bodyLeadingPt: 14,
  padXPct: 10,
  padYPct: 16,
}

export const TYPE_LIMITS = {
  sizeMin: 6,
  sizeMax: 48,
  leadingMin: 6,
  leadingMax: 64,
  padMin: 2,
  padMax: 30,
} as const

export const DEFAULT_CONTENT: CardContent = {
  name: 'Elana Quinn Porter',
  title: 'General Manager',
  body: [
    'elana@stayfrieden.com',
    'M. (616) 521-0576',
    'T. (231) 867-5309',
    'stayfrieden.com',
  ].join('\n'),
}

/** CSS custom properties for a card using the given type settings. */
export function typeSettingsToCssVars(
  type: TypeSettings,
): Record<string, string> {
  return {
    '--name-size-pt': String(type.nameSizePt),
    '--name-leading-pt': String(type.nameLeadingPt),
    '--title-size-pt': String(type.titleSizePt),
    '--title-leading-pt': String(type.titleLeadingPt),
    '--body-size-pt': String(type.bodySizePt),
    '--body-leading-pt': String(type.bodyLeadingPt),
    '--pad-x': `${type.padXPct}%`,
    '--pad-y': `${type.padYPct}%`,
  }
}
