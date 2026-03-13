import { useEffect, useRef, useCallback } from 'react'
import type { AppState, FormPayload } from '../types'
import { generateUGCAd } from '../services/webhookService'

const TIMEOUT_MS = 11 * 60 * 1000 // 11 minutes

export function useVideoGeneration(
  state: AppState,
  onStateChange: (next: AppState) => void
) {
  const abortRef = useRef<AbortController | null>(null)

  const run = useCallback(
    async (formData: FormPayload, _startedAt: number) => {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller

      // Set a hard timeout
      const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)

      const result = await generateUGCAd(formData, controller.signal)
      clearTimeout(timeoutId)

      if (controller.signal.aborted) return

      if (result.success) {
        onStateChange({ screen: 'result', data: result.data })
      } else {
        onStateChange({ screen: 'error', error: result.error, formData })
      }
    },
    [onStateChange]
  )

  useEffect(() => {
    if (state.screen !== 'processing') return
    run(state.formData, state.startedAt)
    return () => {
      abortRef.current?.abort()
    }
  }, [state, run])
}
