import { useState, useEffect } from 'react'
import { StepIndicator } from './StepIndicator'
import { formatDuration } from '../../utils/formatDuration'

interface ProcessingViewProps {
  startedAt: number
  productName: string
}

export function ProcessingView({ startedAt, productName }: ProcessingViewProps) {
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    setElapsed(Math.floor((Date.now() - startedAt) / 1000))
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000))
    }, 1000)
    return () => clearInterval(id)
  }, [startedAt])

  const isAlmostDone = elapsed >= 9 * 60

  return (
    <div className="w-full max-w-lg mx-auto animate-fade-in">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 border border-accent/20 mb-4 mx-auto">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
            <polygon points="23 7 16 12 23 17 23 7" />
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-text tracking-tight">
          Creating Your Ad
        </h2>
        <p className="text-sm text-muted mt-1">
          <span className="text-accent font-medium">{productName}</span> — HeyGen is rendering your video
        </p>
      </div>

      {/* Steps */}
      <StepIndicator elapsed={elapsed} />

      {/* Timer */}
      <div className="mt-6 flex items-center justify-between rounded-xl bg-surface border border-border px-4 py-3">
        <div className="flex items-center gap-2 text-sm text-muted">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          Elapsed
        </div>
        <div className="font-mono text-sm font-medium text-text">
          {formatDuration(elapsed)}
        </div>
      </div>

      {/* Status message */}
      <p className={`mt-4 text-center text-xs transition-all ${isAlmostDone ? 'text-warning' : 'text-muted'}`}>
        {isAlmostDone
          ? '⏳ Almost done — just a little longer…'
          : 'Video generation typically takes 5–10 minutes. Please keep this tab open.'}
      </p>
    </div>
  )
}
