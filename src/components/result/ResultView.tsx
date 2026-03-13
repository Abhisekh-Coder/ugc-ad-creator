import type { SuccessData } from '../../types'
import { VideoPlayer } from './VideoPlayer'
import { ScriptDisplay } from './ScriptDisplay'

interface ResultViewProps {
  data: SuccessData
  isPortrait: boolean
  onCreateAnother: () => void
}

export function ResultView({ data, isPortrait, onCreateAnother }: ResultViewProps) {
  const handleDownload = () => {
    const a = document.createElement('a')
    a.href = data.video_url
    a.download = `${data.product_name.replace(/\s+/g, '-').toLowerCase()}-ugc-ad.mp4`
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <div className="w-full max-w-xl mx-auto animate-slide-up space-y-6">
      {/* Success header */}
      <div className="text-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10 border border-success/20 mb-4 mx-auto">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-text tracking-tight">Your Ad is Ready!</h2>
        <p className="text-sm text-muted mt-1">
          <span className="text-accent font-medium">{data.product_name}</span> UGC ad generated successfully
        </p>
      </div>

      {/* Video */}
      <VideoPlayer data={data} isPortrait={isPortrait} />

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-hover text-white py-3 text-sm font-semibold transition-all shadow-[0_0_20px_theme(colors.accent/25%)]"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download MP4
        </button>
        <button
          type="button"
          onClick={onCreateAnother}
          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-surface border border-border hover:border-border-focus text-text py-3 text-sm font-semibold transition-all"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1 4 1 10 7 10" />
            <path d="M3.51 15a9 9 0 102.13-9.36L1 10" />
          </svg>
          Create Another
        </button>
      </div>

      {/* Script */}
      <ScriptDisplay script={data.script} />

      {/* Video ID */}
      <p className="text-center text-[10px] text-muted/50">
        Video ID: {data.video_id}
      </p>
    </div>
  )
}
