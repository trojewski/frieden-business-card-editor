import {
  DEFAULT_TYPE,
  TYPE_LIMITS,
  type TypeSettings,
} from '../lib/cardMetrics'

type TypeControlsProps = {
  type: TypeSettings
  onChange: (type: TypeSettings) => void
}

type FieldKey = keyof TypeSettings

const ROWS: { label: string; sizeKey: FieldKey; leadingKey: FieldKey }[] = [
  {
    label: 'Name',
    sizeKey: 'nameSizePt',
    leadingKey: 'nameLeadingPt',
  },
  {
    label: 'Job title',
    sizeKey: 'titleSizePt',
    leadingKey: 'titleLeadingPt',
  },
  {
    label: 'Bottom text',
    sizeKey: 'bodySizePt',
    leadingKey: 'bodyLeadingPt',
  },
]

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function fieldLimits(key: FieldKey): { min: number; max: number } {
  if (key === 'padXPct' || key === 'padYPct') {
    return { min: TYPE_LIMITS.padMin, max: TYPE_LIMITS.padMax }
  }
  if (key.includes('Leading')) {
    return { min: TYPE_LIMITS.leadingMin, max: TYPE_LIMITS.leadingMax }
  }
  return { min: TYPE_LIMITS.sizeMin, max: TYPE_LIMITS.sizeMax }
}

export function TypeControls({ type, onChange }: TypeControlsProps) {
  const setField = (key: FieldKey, raw: number) => {
    const { min, max } = fieldLimits(key)
    onChange({ ...type, [key]: clamp(raw, min, max) })
  }

  return (
    <section
      id="type-controls-panel"
      className="type-controls"
      aria-label="Type size controls"
    >
      <div className="type-controls__header">
        <h2 className="type-controls__title">Type sizes</h2>
        <button
          type="button"
          className="btn btn--ghost btn--small"
          onClick={() => onChange(DEFAULT_TYPE)}
        >
          Reset
        </button>
      </div>

      <div className="type-controls__grid">
        {ROWS.map(({ label, sizeKey, leadingKey }) => (
          <div className="type-controls__row" key={sizeKey}>
            <p className="type-controls__label">{label}</p>

            <label className="type-controls__field">
              <span>Size</span>
              <input
                type="range"
                min={TYPE_LIMITS.sizeMin}
                max={TYPE_LIMITS.sizeMax}
                step={0.5}
                value={type[sizeKey]}
                onChange={(e) => setField(sizeKey, Number(e.target.value))}
              />
              <input
                type="number"
                min={TYPE_LIMITS.sizeMin}
                max={TYPE_LIMITS.sizeMax}
                step={0.5}
                value={type[sizeKey]}
                onChange={(e) => setField(sizeKey, Number(e.target.value))}
                aria-label={`${label} size (pt)`}
              />
              <span className="type-controls__unit">pt</span>
            </label>

            <label className="type-controls__field">
              <span>Leading</span>
              <input
                type="range"
                min={TYPE_LIMITS.leadingMin}
                max={TYPE_LIMITS.leadingMax}
                step={0.5}
                value={type[leadingKey]}
                onChange={(e) => setField(leadingKey, Number(e.target.value))}
              />
              <input
                type="number"
                min={TYPE_LIMITS.leadingMin}
                max={TYPE_LIMITS.leadingMax}
                step={0.5}
                value={type[leadingKey]}
                onChange={(e) => setField(leadingKey, Number(e.target.value))}
                aria-label={`${label} leading (pt)`}
              />
              <span className="type-controls__unit">pt</span>
            </label>
          </div>
        ))}
      </div>

      <div className="type-controls__padding">
        <h2 className="type-controls__title">Padding</h2>

        <label className="type-controls__field">
          <span>Horizontal</span>
          <input
            type="range"
            min={TYPE_LIMITS.padMin}
            max={TYPE_LIMITS.padMax}
            step={0.5}
            value={type.padXPct}
            onChange={(e) => setField('padXPct', Number(e.target.value))}
          />
          <input
            type="number"
            min={TYPE_LIMITS.padMin}
            max={TYPE_LIMITS.padMax}
            step={0.5}
            value={type.padXPct}
            onChange={(e) => setField('padXPct', Number(e.target.value))}
            aria-label="Horizontal padding (percent)"
          />
          <span className="type-controls__unit">%</span>
        </label>

        <label className="type-controls__field">
          <span>Vertical</span>
          <input
            type="range"
            min={TYPE_LIMITS.padMin}
            max={TYPE_LIMITS.padMax}
            step={0.5}
            value={type.padYPct}
            onChange={(e) => setField('padYPct', Number(e.target.value))}
          />
          <input
            type="number"
            min={TYPE_LIMITS.padMin}
            max={TYPE_LIMITS.padMax}
            step={0.5}
            value={type.padYPct}
            onChange={(e) => setField('padYPct', Number(e.target.value))}
            aria-label="Vertical padding (percent)"
          />
          <span className="type-controls__unit">%</span>
        </label>
      </div>
    </section>
  )
}
