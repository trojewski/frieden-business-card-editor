import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CARD_HEIGHT_PX, CARD_WIDTH_PX } from '../lib/cardMetrics'

type CardStageProps = {
  children: ReactNode
}

export function CardStage({ children }: CardStageProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return

    const update = () => {
      const { width, height } = frame.getBoundingClientRect()
      const next = Math.min(width / CARD_WIDTH_PX, height / CARD_HEIGHT_PX)
      setScale(next > 0 ? next : 1)
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="card-stage" ref={frameRef}>
      <div
        className="card-stage__scaler"
        style={{
          width: CARD_WIDTH_PX * scale,
          height: CARD_HEIGHT_PX * scale,
        }}
      >
        <div
          className="card-stage__card"
          style={{
            width: CARD_WIDTH_PX,
            height: CARD_HEIGHT_PX,
            transform: `scale(${scale})`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
