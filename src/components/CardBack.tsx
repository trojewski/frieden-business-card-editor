import type { CSSProperties } from 'react'
import {
  type CardContent,
  type TypeSettings,
  typeSettingsToCssVars,
} from '../lib/cardMetrics'
import { EditableField } from './EditableField'

type CardBackProps = {
  content: CardContent
  type: TypeSettings
  onChange: (content: CardContent) => void
  exportMode?: boolean
  className?: string
}

export function CardBack({
  content,
  type,
  onChange,
  exportMode = false,
  className = '',
}: CardBackProps) {
  const style = typeSettingsToCssVars(type) as CSSProperties

  return (
    <div
      className={`card card-back ${exportMode ? 'card--export' : ''} ${className}`.trim()}
      style={style}
      aria-label="Business card back"
    >
      <div className="card-back__top">
        <EditableField
          className="card-back__name"
          value={content.name}
          onChange={(name) => onChange({ ...content, name })}
          placeholder="Name"
          aria-label="Name"
          exportMode={exportMode}
        />
        <EditableField
          className="card-back__title"
          value={content.title}
          onChange={(title) => onChange({ ...content, title })}
          placeholder="Job title"
          aria-label="Job title"
          exportMode={exportMode}
        />
      </div>

      <div className="card-back__body-dock">
        <EditableField
          className="card-back__body"
          value={content.body}
          onChange={(body) => onChange({ ...content, body })}
          placeholder="Contact details"
          aria-label="Contact details"
          multiline
          exportMode={exportMode}
        />
      </div>
    </div>
  )
}
