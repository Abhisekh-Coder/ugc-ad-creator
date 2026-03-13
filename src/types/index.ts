export interface VideoSettings {
  dimension: { width: number; height: number }
  caption: boolean
  voice_id: string
  duration_limit: number
}

export interface FormPayload {
  product_name: string
  product_photo: string // full data URI
  avatar: string
  features: string[]
  video_settings: VideoSettings
}

export interface SuccessData {
  video_url: string
  thumbnail_url: string
  product_name: string
  video_id: string
  script: string
}

export type ErrorCode =
  | 'VIDEO_GENERATION_FAILED'
  | 'VIDEO_GENERATION_TIMEOUT'
  | 'WORKFLOW_ERROR'
  | 'NETWORK_ERROR'

export interface AppError {
  code: ErrorCode
  message: string
  video_id?: string
  details?: string
}

export type AppState =
  | { screen: 'form' }
  | { screen: 'processing'; formData: FormPayload; startedAt: number }
  | { screen: 'result'; data: SuccessData }
  | { screen: 'error'; error: AppError; formData: FormPayload }

export interface Avatar {
  id: string
  name: string
  role: string
  gender: 'female' | 'male'
}
