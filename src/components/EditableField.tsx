import { useLayoutEffect, useRef } from 'react'

type EditableFieldProps = {
  value: string
  onChange: (value: string) => void
  placeholder: string
  className?: string
  multiline?: boolean
  exportMode?: boolean
  'aria-label': string
}

function readValue(el: HTMLElement, multiline: boolean): string {
  const raw = el.innerText.replace(/\u00a0/g, ' ')
  if (multiline) {
    return raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').replace(/\n+$/, '')
  }
  return raw.replace(/\s*\n+\s*/g, ' ').trimEnd()
}

export function EditableField({
  value,
  onChange,
  placeholder,
  className = '',
  multiline = false,
  exportMode = false,
  'aria-label': ariaLabel,
}: EditableFieldProps) {
  const ref = useRef<HTMLDivElement>(null)
  const focused = useRef(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || focused.current) return
    if (readValue(el, multiline) !== value) {
      el.textContent = value
    }
  }, [value, multiline])

  const isEmpty = value.trim().length === 0

  return (
    <div
      ref={ref}
      className={`editable ${isEmpty ? 'is-empty' : ''} ${className}`.trim()}
      contentEditable={!exportMode}
      suppressContentEditableWarning
      role={exportMode ? undefined : 'textbox'}
      aria-label={ariaLabel}
      aria-multiline={multiline || undefined}
      data-placeholder={placeholder}
      spellCheck={false}
      onFocus={() => {
        focused.current = true
      }}
      onBlur={(e) => {
        focused.current = false
        const next = readValue(e.currentTarget, multiline)
        if (next !== value) onChange(next)
        if (ref.current) ref.current.textContent = next
      }}
      onInput={(e) => {
        onChange(readValue(e.currentTarget, multiline))
      }}
      onKeyDown={(e) => {
        if (!multiline && e.key === 'Enter') {
          e.preventDefault()
          e.currentTarget.blur()
        }
      }}
    />
  )
}
