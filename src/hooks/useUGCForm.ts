import { useState, useCallback } from 'react'
import type { FormPayload, VideoSettings } from '../types'
import { DEFAULT_AVATAR, PORTRAIT_DIMENSION } from '../constants/avatars'

interface FormState {
  product_name: string
  avatar: string
  features: string[]
  video_settings: VideoSettings
}

const DEFAULT_STATE: FormState = {
  product_name: '',
  avatar: DEFAULT_AVATAR,
  features: [],
  video_settings: {
    dimension: PORTRAIT_DIMENSION,
    caption: true,
    voice_id: '',
    duration_limit: 60,
  },
}

export function useUGCForm() {
  const [form, setForm] = useState<FormState>(DEFAULT_STATE)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})

  const setProductName = useCallback((v: string) => {
    setForm(s => ({ ...s, product_name: v }))
    if (v.trim()) setErrors(e => ({ ...e, product_name: undefined }))
  }, [])

  const setAvatar = useCallback((id: string) => {
    setForm(s => ({ ...s, avatar: id }))
  }, [])

  const addFeature = useCallback((feature: string) => {
    const trimmed = feature.trim()
    if (!trimmed) return
    setForm(s => {
      if (s.features.length >= 8 || s.features.includes(trimmed)) return s
      const next = [...s.features, trimmed]
      if (next.length > 0) setErrors(e => ({ ...e, features: undefined }))
      return { ...s, features: next }
    })
  }, [])

  const removeFeature = useCallback((idx: number) => {
    setForm(s => ({ ...s, features: s.features.filter((_, i) => i !== idx) }))
  }, [])

  const updateVideoSettings = useCallback((patch: Partial<VideoSettings>) => {
    setForm(s => ({ ...s, video_settings: { ...s.video_settings, ...patch } }))
  }, [])

  const validate = useCallback(
    (photo: string | null): boolean => {
      const errs: typeof errors = {}
      if (!form.product_name.trim()) errs.product_name = 'Product name is required.'
      if (!photo) {
        // signal to parent to show image error
      }
      if (form.features.length === 0) errs.features = 'Add at least one feature.'
      setErrors(errs)
      return Object.keys(errs).length === 0 && !!photo
    },
    [form]
  )

  const buildPayload = useCallback(
    (photo: string): FormPayload => ({
      product_name: form.product_name.trim(),
      product_photo: photo,
      avatar: form.avatar,
      features: form.features,
      video_settings: {
        ...form.video_settings,
        voice_id: form.video_settings.voice_id || '',
      },
    }),
    [form]
  )

  const reset = useCallback(() => {
    setForm(DEFAULT_STATE)
    setErrors({})
  }, [])

  const isSubmittable = (photo: string | null) =>
    !!form.product_name.trim() && !!photo && form.features.length > 0

  return {
    form,
    errors,
    setProductName,
    setAvatar,
    addFeature,
    removeFeature,
    updateVideoSettings,
    validate,
    buildPayload,
    reset,
    isSubmittable,
  }
}
