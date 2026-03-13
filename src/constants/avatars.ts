import type { Avatar } from '../types'

// D-ID uses your product image as the talking face.
// The "avatar" selection here controls the Microsoft Azure voice used for narration.
export const AVATARS: Avatar[] = [
  { id: 'en-US-JennyNeural', name: 'Jenny', role: 'Friendly Female', gender: 'female' },
  { id: 'en-US-AriaNeural', name: 'Aria', role: 'Warm Female', gender: 'female' },
  { id: 'en-US-SaraNeural', name: 'Sara', role: 'Energetic Female', gender: 'female' },
  { id: 'en-US-GuyNeural', name: 'Guy', role: 'Casual Male', gender: 'male' },
  { id: 'en-US-DavisNeural', name: 'Davis', role: 'Professional Male', gender: 'male' },
  { id: 'en-US-TonyNeural', name: 'Tony', role: 'Confident Male', gender: 'male' },
]

export const DEFAULT_AVATAR = AVATARS[0].id

export const PORTRAIT_DIMENSION = { width: 1080, height: 1920 }
export const LANDSCAPE_DIMENSION = { width: 1920, height: 1080 }
