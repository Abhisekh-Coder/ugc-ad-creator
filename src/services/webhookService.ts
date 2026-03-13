import type { AppError, FormPayload, SuccessData } from '../types'

type WebhookResult =
  | { success: true; data: SuccessData }
  | { success: false; error: AppError }

const MOCK_RESULT: WebhookResult = {
  success: true,
  data: {
    video_url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail_url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
    product_name: 'Demo Product',
    video_id: 'mock-video-id-001',
    script:
      "I've been searching for the perfect solution, and I finally found it. This product completely changed my routine — the results are incredible. Whether you're at home or on the go, it just works. Seriously, do yourself a favour and try it. You'll thank me later. Link in bio!",
  },
}

export async function generateUGCAd(
  payload: FormPayload,
  signal: AbortSignal
): Promise<WebhookResult> {
  // Mock mode for UI testing without real API calls
  if (import.meta.env.VITE_MOCK_API === 'true') {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, 5000)
      signal.addEventListener('abort', () => {
        clearTimeout(timer)
        reject(new DOMException('Aborted', 'AbortError'))
      })
    })
    return MOCK_RESULT
  }

  const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL
  if (!webhookUrl) {
    return {
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message: 'VITE_N8N_WEBHOOK_URL is not configured. Check your .env file.',
      },
    }
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    })

    const json = await response.json()

    if (response.status === 408) {
      return {
        success: false,
        error: {
          code: 'VIDEO_GENERATION_TIMEOUT',
          message: json.message ?? 'Video generation timed out after 10 minutes.',
          video_id: json.error?.video_id,
        },
      }
    }

    if (!response.ok || !json.success) {
      const code = json.error?.code === 'VIDEO_GENERATION_FAILED'
        ? 'VIDEO_GENERATION_FAILED'
        : 'WORKFLOW_ERROR'
      return {
        success: false,
        error: {
          code,
          message: json.message ?? 'An error occurred while processing your request.',
          video_id: json.error?.video_id,
          details: json.error?.details,
        },
      }
    }

    return { success: true, data: json.data as SuccessData }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return {
        success: false,
        error: { code: 'NETWORK_ERROR', message: 'Request was cancelled.' },
      }
    }
    return {
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message: `Could not reach the server. Check that n8n is running and accessible at: ${webhookUrl}`,
      },
    }
  }
}
