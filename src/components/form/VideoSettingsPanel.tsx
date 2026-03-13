import { useState } from 'react'
import type { VideoSettings } from '../../types'
import { PORTRAIT_DIMENSION, LANDSCAPE_DIMENSION } from '../../constants/avatars'
import { Toggle } from '../ui/Toggle'
import { Input, Label } from '../ui/Input'
import { cn } from '../../utils/cn'

interface VideoSettingsPanelProps {
  settings: VideoSettings
  onChange: (patch: Partial<VideoSettings>) => void
}

export function VideoSettingsPanel({ settings, onChange }: VideoSettingsPanelProps) {
  const [open, setOpen] = useState(false)
  const isPortrait = settings.dimension.width < settings.dimension.height

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 bg-surface-2 hover:bg-surface transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-muted">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
          </svg>
          <span className="text-sm font-medium text-text">Video Settings</span>
          <span className="text-xs text-muted">
            {isPortrait ? '9:16 Portrait' : '16:9 Landscape'} · {settings.duration_limit}s
          </span>
        </div>
        <svg
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className={cn('text-muted transition-transform', open && 'rotate-180')}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="px-4 py-4 bg-surface space-y-5 border-t border-border animate-fade-in">
          {/* Dimension */}
          <div>
            <Label>Format</Label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onChange({ dimension: PORTRAIT_DIMENSION })}
                className={cn(
                  'flex-1 flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-all',
                  isPortrait
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-surface-2 text-muted hover:border-border-focus hover:text-text'
                )}
              >
                <svg width="12" height="18" viewBox="0 0 12 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="1" y="1" width="10" height="16" rx="2" />
                </svg>
                9:16 Portrait
              </button>
              <button
                type="button"
                onClick={() => onChange({ dimension: LANDSCAPE_DIMENSION })}
                className={cn(
                  'flex-1 flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-all',
                  !isPortrait
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-surface-2 text-muted hover:border-border-focus hover:text-text'
                )}
              >
                <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="1" y="1" width="16" height="10" rx="2" />
                </svg>
                16:9 Landscape
              </button>
            </div>
          </div>

          {/* Caption */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text">Captions</p>
              <p className="text-xs text-muted">Auto-generate subtitles on video</p>
            </div>
            <Toggle
              checked={settings.caption}
              onChange={v => onChange({ caption: v })}
              id="caption-toggle"
            />
          </div>

          {/* Duration */}
          <div>
            <Label htmlFor="duration">Max Duration: {settings.duration_limit}s</Label>
            <input
              id="duration"
              type="range"
              min={15}
              max={120}
              step={15}
              value={settings.duration_limit}
              onChange={e => onChange({ duration_limit: Number(e.target.value) })}
              className="w-full h-1.5 appearance-none bg-border rounded-full accent-accent cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-muted mt-1">
              <span>15s</span><span>30s</span><span>45s</span><span>60s</span><span>90s</span><span>120s</span>
            </div>
          </div>

          {/* Voice ID */}
          <div>
            <Label htmlFor="voice-id">Voice ID <span className="normal-case font-normal">(optional)</span></Label>
            <Input
              id="voice-id"
              placeholder="e.g. 1bd001e7e50f421d891986aad5158bc8"
              value={settings.voice_id}
              onChange={e => onChange({ voice_id: e.target.value })}
            />
            <p className="mt-1.5 text-xs text-muted">Leave blank to use the avatar's default voice</p>
          </div>
        </div>
      )}
    </div>
  )
}
