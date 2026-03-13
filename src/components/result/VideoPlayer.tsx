import type { SuccessData } from '../../types'
import { cn } from '../../utils/cn'

interface VideoPlayerProps {
  data: SuccessData
  isPortrait: boolean
}

export function VideoPlayer({ data, isPortrait }: VideoPlayerProps) {
  return (
    <div className={cn(
      'relative mx-auto overflow-hidden rounded-2xl bg-black border border-border shadow-2xl',
      isPortrait ? 'aspect-[9/16] max-w-[280px]' : 'aspect-video w-full'
    )}>
      <video
        src={data.video_url}
        poster={data.thumbnail_url || undefined}
        controls
        playsInline
        className="w-full h-full object-contain"
      />
    </div>
  )
}
