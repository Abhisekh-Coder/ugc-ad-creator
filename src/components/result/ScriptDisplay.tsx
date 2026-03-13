import { useState } from 'react'

interface ScriptDisplayProps {
  script: string
}

export function ScriptDisplay({ script }: ScriptDisplayProps) {
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  const lines = script.split('\n').filter(Boolean)
  const preview = lines.slice(0, 3).join('\n')
  const needsExpand = lines.length > 3

  const handleCopy = async () => {
    await navigator.clipboard.writeText(script)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
          <span className="text-xs font-medium text-muted uppercase tracking-widest">Generated Script</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md bg-surface-2 border border-border px-2.5 py-1 text-xs font-medium text-muted hover:text-text transition-colors"
        >
          {copied ? (
            <>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-success">
                <path d="M5 12l5 5L20 7" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
      <div className="px-4 py-3">
        <p className="text-sm text-text/80 leading-relaxed font-mono whitespace-pre-wrap">
          {expanded || !needsExpand ? script : preview + '…'}
        </p>
        {needsExpand && (
          <button
            type="button"
            onClick={() => setExpanded(e => !e)}
            className="mt-2 text-xs text-accent hover:text-accent-hover transition-colors"
          >
            {expanded ? 'Show less' : 'Show full script'}
          </button>
        )}
      </div>
    </div>
  )
}
