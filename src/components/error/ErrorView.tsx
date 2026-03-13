import type { AppError, FormPayload } from '../../types'

interface ErrorViewProps {
  error: AppError
  formData: FormPayload
  onRetry: (formData: FormPayload) => void
  onBack: () => void
}

const errorConfig: Record<AppError['code'], { icon: string; title: string; color: string }> = {
  VIDEO_GENERATION_TIMEOUT: {
    icon: '⏱',
    title: 'Generation Timed Out',
    color: 'warning',
  },
  VIDEO_GENERATION_FAILED: {
    icon: '⚠️',
    title: 'Video Generation Failed',
    color: 'error',
  },
  WORKFLOW_ERROR: {
    icon: '🔧',
    title: 'Workflow Error',
    color: 'error',
  },
  NETWORK_ERROR: {
    icon: '📡',
    title: 'Connection Error',
    color: 'error',
  },
}

export function ErrorView({ error, formData, onRetry, onBack }: ErrorViewProps) {
  const config = errorConfig[error.code]
  const isTimeout = error.code === 'VIDEO_GENERATION_TIMEOUT'
  const isNetwork = error.code === 'NETWORK_ERROR'
  const borderColor = config.color === 'warning' ? 'border-warning/30 bg-warning/5' : 'border-error/30 bg-error/5'
  const iconBg = config.color === 'warning' ? 'bg-warning/10 border-warning/20' : 'bg-error/10 border-error/20'
  const iconText = config.color === 'warning' ? 'text-warning' : 'text-error'

  return (
    <div className="w-full max-w-md mx-auto animate-slide-up">
      {/* Icon */}
      <div className="text-center mb-6">
        <div className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl border mb-4 mx-auto text-2xl ${iconBg}`}>
          {config.icon}
        </div>
        <h2 className="text-xl font-bold text-text tracking-tight">{config.title}</h2>
      </div>

      {/* Message card */}
      <div className={`rounded-xl border p-4 mb-6 ${borderColor}`}>
        <p className={`text-sm ${iconText} font-medium mb-1`}>{error.message}</p>
        {isTimeout && error.video_id && (
          <p className="text-xs text-muted mt-2">
            Your video may still be processing on HeyGen's servers.
            Video ID: <code className="font-mono text-text">{error.video_id}</code>
          </p>
        )}
        {error.details && (
          <pre className="mt-2 text-xs text-muted font-mono bg-surface-2 rounded-lg p-2 overflow-auto max-h-24">
            {error.details}
          </pre>
        )}
        {isNetwork && (
          <p className="text-xs text-muted mt-2">
            Make sure n8n is running: <code className="font-mono text-text">docker compose up -d</code>
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => onRetry(formData)}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-hover text-white py-3 text-sm font-semibold transition-all"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1 4 1 10 7 10" />
            <path d="M3.51 15a9 9 0 102.13-9.36L1 10" />
          </svg>
          Try Again
        </button>
        <button
          type="button"
          onClick={onBack}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-surface border border-border hover:border-border-focus text-muted hover:text-text py-3 text-sm font-medium transition-all"
        >
          ← Back to Form
        </button>
      </div>
    </div>
  )
}
