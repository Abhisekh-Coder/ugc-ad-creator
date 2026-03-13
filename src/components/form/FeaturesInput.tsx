import { useState, useRef } from 'react'
import { Badge } from '../ui/Badge'
import { cn } from '../../utils/cn'

interface FeaturesInputProps {
  features: string[]
  onAdd: (feature: string) => void
  onRemove: (idx: number) => void
  error?: string
}

export function FeaturesInput({ features, onAdd, onRemove, error }: FeaturesInputProps) {
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const commit = () => {
    const val = input.trim()
    if (val) {
      onAdd(val)
      setInput('')
    }
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      commit()
    }
    if (e.key === 'Backspace' && !input && features.length > 0) {
      onRemove(features.length - 1)
    }
  }

  const atMax = features.length >= 8

  return (
    <div>
      <div
        className={cn(
          'min-h-[48px] w-full rounded-lg border bg-surface-2 px-3 py-2 flex flex-wrap gap-2 items-center cursor-text transition-colors',
          error ? 'border-error/50' : 'border-border focus-within:border-border-focus'
        )}
        onClick={() => inputRef.current?.focus()}
      >
        {features.map((f, i) => (
          <Badge key={`${f}-${i}`} onRemove={() => onRemove(i)}>
            {f}
          </Badge>
        ))}
        {!atMax && (
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            onBlur={commit}
            placeholder={features.length === 0 ? 'Type a feature, press Enter…' : 'Add more…'}
            className="flex-1 min-w-[120px] bg-transparent text-sm text-text placeholder:text-muted outline-none"
          />
        )}
        {atMax && (
          <span className="text-xs text-muted ml-1">Max 8 features</span>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-error">{error}</p>}
      <p className="mt-1.5 text-xs text-muted">{features.length}/8 · Press Enter or comma to add</p>
    </div>
  )
}
