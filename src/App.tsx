import { useState, useCallback } from 'react'
import type { AppState, FormPayload } from './types'
import { useVideoGeneration } from './hooks/useVideoGeneration'
import { UGCForm } from './components/form/UGCForm'
import { ProcessingView } from './components/processing/ProcessingView'
import { ResultView } from './components/result/ResultView'
import { ErrorView } from './components/error/ErrorView'
import { PORTRAIT_DIMENSION } from './constants/avatars'

export default function App() {
  const [appState, setAppState] = useState<AppState>({ screen: 'form' })

  const handleStateChange = useCallback((next: AppState) => {
    setAppState(next)
  }, [])

  useVideoGeneration(appState, handleStateChange)

  const handleFormSubmit = useCallback((payload: FormPayload) => {
    setAppState({ screen: 'processing', formData: payload, startedAt: Date.now() })
  }, [])

  const handleRetry = useCallback((formData: FormPayload) => {
    setAppState({ screen: 'processing', formData, startedAt: Date.now() })
  }, [])

  const handleBack = useCallback(() => {
    setAppState({ screen: 'form' })
  }, [])

  const handleCreateAnother = useCallback(() => {
    setAppState({ screen: 'form' })
  }, [])

  const portrait =
    appState.screen === 'processing'
      ? appState.formData.video_settings.dimension === PORTRAIT_DIMENSION ||
        appState.formData.video_settings.dimension.height > appState.formData.video_settings.dimension.width
      : true

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border bg-surface/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-accent flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-text">UGC Studio</span>
          </div>
          <div className="flex items-center gap-2">
            {appState.screen === 'processing' && (
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                Generating…
              </div>
            )}
            {appState.screen === 'result' && (
              <div className="flex items-center gap-1.5 text-xs text-success">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10zm-2-14.5l6 4.5-6 4.5v-9z" />
                </svg>
                Ready
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-2xl mx-auto px-4 py-10 pb-20">
        {appState.screen === 'form' && (
          <UGCForm onSubmit={handleFormSubmit} />
        )}
        {appState.screen === 'processing' && (
          <ProcessingView
            startedAt={appState.startedAt}
            productName={appState.formData.product_name}
          />
        )}
        {appState.screen === 'result' && (
          <ResultView
            data={appState.data}
            isPortrait={portrait}
            onCreateAnother={handleCreateAnother}
          />
        )}
        {appState.screen === 'error' && (
          <ErrorView
            error={appState.error}
            formData={appState.formData}
            onRetry={handleRetry}
            onBack={handleBack}
          />
        )}
      </main>
    </div>
  )
}
