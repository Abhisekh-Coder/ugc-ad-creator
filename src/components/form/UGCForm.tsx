import { useState } from 'react'
import type { FormPayload } from '../../types'
import { useUGCForm } from '../../hooks/useUGCForm'
import { ImageUploadZone } from './ImageUploadZone'
import { FeaturesInput } from './FeaturesInput'
import { AvatarSelector } from './AvatarSelector'
import { VideoSettingsPanel } from './VideoSettingsPanel'
import { Input, Label } from '../ui/Input'
import { Spinner } from '../ui/Spinner'
import { cn } from '../../utils/cn'

interface UGCFormProps {
  onSubmit: (payload: FormPayload) => void
}

export function UGCForm({ onSubmit }: UGCFormProps) {
  const [photo, setPhoto] = useState<string | null>(null)
  const [photoError, setPhotoError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const {
    form, errors, setProductName, setAvatar, addFeature, removeFeature,
    updateVideoSettings, validate, buildPayload, isSubmittable,
  } = useUGCForm()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!photo) setPhotoError('Product photo is required.')
    const valid = validate(photo)
    if (!valid) return
    setPhotoError(null)
    setSubmitting(true)
    const payload = buildPayload(photo!)
    onSubmit(payload)
  }

  const canSubmit = isSubmittable(photo) && !submitting

  return (
    <div className="w-full max-w-xl mx-auto animate-slide-up">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-surface border border-border px-3 py-1 text-xs text-muted mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          AI-Powered UGC Creator
        </div>
        <h1 className="text-3xl font-bold text-text tracking-tight">
          Create Your Ad
        </h1>
        <p className="mt-2 text-sm text-muted">
          Fill in your product details and get a professional video ad in minutes.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Product Name */}
        <div className="rounded-xl bg-surface border border-border p-4 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <SectionNumber n={1} />
            <h2 className="text-sm font-semibold text-text">Product Info</h2>
          </div>
          <div>
            <Label htmlFor="product-name" required>Product Name</Label>
            <Input
              id="product-name"
              placeholder="e.g. ProGlow Serum"
              value={form.product_name}
              onChange={e => setProductName(e.target.value)}
              error={errors.product_name}
              autoComplete="off"
            />
          </div>
          <div>
            <Label required>Product Photo</Label>
            <ImageUploadZone
              onUpload={b64 => { setPhoto(b64); setPhotoError(null) }}
              onClear={() => { setPhoto(null) }}
              error={photoError ?? undefined}
            />
          </div>
        </div>

        {/* Features */}
        <div className="rounded-xl bg-surface border border-border p-4 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <SectionNumber n={2} />
            <h2 className="text-sm font-semibold text-text">Key Features</h2>
          </div>
          <Label required>What makes your product great?</Label>
          <FeaturesInput
            features={form.features}
            onAdd={addFeature}
            onRemove={removeFeature}
            error={errors.features}
          />
        </div>

        {/* Avatar */}
        <div className="rounded-xl bg-surface border border-border p-4 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <SectionNumber n={3} />
            <h2 className="text-sm font-semibold text-text">Choose Avatar</h2>
          </div>
          <AvatarSelector selected={form.avatar} onChange={setAvatar} />
        </div>

        {/* Video Settings */}
        <VideoSettingsPanel settings={form.video_settings} onChange={updateVideoSettings} />

        {/* Submit */}
        <button
          type="submit"
          disabled={!canSubmit}
          className={cn(
            'w-full flex items-center justify-center gap-2.5 rounded-xl py-3.5 text-sm font-semibold transition-all',
            canSubmit
              ? 'bg-accent hover:bg-accent-hover text-white shadow-[0_0_20px_theme(colors.accent/30%)] hover:shadow-[0_0_30px_theme(colors.accent/40%)]'
              : 'bg-surface-2 text-muted border border-border cursor-not-allowed'
          )}
        >
          {submitting ? (
            <>
              <Spinner size="sm" />
              Starting generation…
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Generate UGC Ad
            </>
          )}
        </button>

        {!isSubmittable(photo) && (
          <p className="text-center text-xs text-muted">
            Add product name, photo, and at least one feature to continue
          </p>
        )}
      </form>
    </div>
  )
}

function SectionNumber({ n }: { n: number }) {
  return (
    <span className="h-5 w-5 rounded-full bg-accent/15 border border-accent/30 text-accent text-[10px] font-bold flex items-center justify-center shrink-0">
      {n}
    </span>
  )
}
