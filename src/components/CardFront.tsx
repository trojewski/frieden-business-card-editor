type CardFrontProps = {
  exportMode?: boolean
  className?: string
}

export function CardFront({ exportMode = false, className = '' }: CardFrontProps) {
  return (
    <div
      className={`card card-front ${exportMode ? 'card--export' : ''} ${className}`.trim()}
      aria-label="Business card front"
    >
      <img
        className="card-front__logo"
        src="/frieden-subline-logo-white.svg"
        alt="Frieden Saugatuck"
        draggable={false}
      />
    </div>
  )
}
