import { useCallback, useRef, useState } from 'react'
import { CardBack } from './components/CardBack'
import { CardFront } from './components/CardFront'
import { CardStage } from './components/CardStage'
import { TypeControls } from './components/TypeControls'
import {
  DEFAULT_CONTENT,
  DEFAULT_TYPE,
  type CardContent,
  type CardSide,
  type TypeSettings,
} from './lib/cardMetrics'
import { exportElementToPdf } from './lib/exportPdf'
import './styles/card.css'
import './App.css'

export default function App() {
  const [side, setSide] = useState<CardSide>('back')
  const [content, setContent] = useState<CardContent>(DEFAULT_CONTENT)
  const [type, setType] = useState<TypeSettings>(DEFAULT_TYPE)
  const [typeControlsOpen, setTypeControlsOpen] = useState(false)
  const [exporting, setExporting] = useState<CardSide | null>(null)
  const exportFrontRef = useRef<HTMLDivElement>(null)
  const exportBackRef = useRef<HTMLDivElement>(null)

  const download = useCallback(async (target: CardSide) => {
    const node =
      target === 'front' ? exportFrontRef.current : exportBackRef.current
    if (!node) return

    setExporting(target)
    try {
      const label = target === 'front' ? 'Front' : 'Back'
      await exportElementToPdf(node, `Frieden-Business-Card-${label}.pdf`)
    } finally {
      setExporting(null)
    }
  }, [])

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__brand">
          <img
            className="app__logo"
            src="/frieden-horizontal.svg"
            alt="Frieden"
            draggable={false}
          />
          <h1 className="app__title">Business Card Editor</h1>
        </div>
      </header>

      <div className="app__toolbar">
        <div className="app__toolbar-left">
          <div className="segmented" role="tablist" aria-label="Card side">
            <button
              type="button"
              role="tab"
              aria-selected={side === 'front'}
              className={side === 'front' ? 'is-active' : undefined}
              onClick={() => setSide('front')}
            >
              Front
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={side === 'back'}
              className={side === 'back' ? 'is-active' : undefined}
              onClick={() => setSide('back')}
            >
              Back
            </button>
          </div>

          <button
            type="button"
            className={`btn btn--ghost${typeControlsOpen ? ' is-active' : ''}`}
            aria-expanded={typeControlsOpen}
            aria-controls="type-controls-panel"
            onClick={() => setTypeControlsOpen((open) => !open)}
          >
            Configure
          </button>
        </div>

        <div className="app__actions">
          <button
            type="button"
            className="btn btn--ghost"
            disabled={exporting !== null}
            onClick={() => download('front')}
          >
            {exporting === 'front' ? 'Preparing…' : 'Download Front PDF'}
          </button>
          <button
            type="button"
            className="btn"
            disabled={exporting !== null}
            onClick={() => download('back')}
          >
            {exporting === 'back' ? 'Preparing…' : 'Download Back PDF'}
          </button>
        </div>
      </div>

      {typeControlsOpen ? (
        <TypeControls type={type} onChange={setType} />
      ) : null}

      <main className="app__stage-wrap">
        <CardStage>
          {side === 'front' ? (
            <CardFront />
          ) : (
            <CardBack content={content} type={type} onChange={setContent} />
          )}
        </CardStage>
      </main>

      <div className="export-root" aria-hidden="true">
        <div ref={exportFrontRef}>
          <CardFront exportMode />
        </div>
        <div ref={exportBackRef}>
          <CardBack
            content={content}
            type={type}
            onChange={setContent}
            exportMode
          />
        </div>
      </div>
    </div>
  )
}
