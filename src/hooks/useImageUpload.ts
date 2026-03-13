import { useState, useCallback } from 'react'
import { fileToBase64 } from '../utils/fileToBase64'

interface ImageUploadState {
  preview: string | null
  base64: string | null
  error: string | null
  isDragging: boolean
}

export function useImageUpload() {
  const [state, setState] = useState<ImageUploadState>({
    preview: null,
    base64: null,
    error: null,
    isDragging: false,
  })

  const processFile = useCallback(async (file: File) => {
    setState(s => ({ ...s, error: null }))
    try {
      const dataUri = await fileToBase64(file)
      setState(s => ({ ...s, preview: dataUri, base64: dataUri, error: null }))
      return dataUri
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to process image.'
      setState(s => ({ ...s, error: msg, preview: null, base64: null }))
      return null
    }
  }, [])

  const onDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault()
      setState(s => ({ ...s, isDragging: false }))
      const file = e.dataTransfer.files[0]
      if (file) return processFile(file)
      return null
    },
    [processFile]
  )

  const onFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) return processFile(file)
      return null
    },
    [processFile]
  )

  const onDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setState(s => ({ ...s, isDragging: true }))
  }, [])

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setState(s => ({ ...s, isDragging: false }))
  }, [])

  const clear = useCallback(() => {
    setState({ preview: null, base64: null, error: null, isDragging: false })
  }, [])

  return { ...state, onDrop, onFileChange, onDragEnter, onDragOver, onDragLeave, clear }
}
