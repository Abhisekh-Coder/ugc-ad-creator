import { cn } from '../../utils/cn'
import { Spinner } from '../ui/Spinner'

export interface Step {
  label: string
  sublabel: string
  activeAt: number  // seconds elapsed when this step becomes active
  doneAt: number    // seconds elapsed when this step becomes done
}

export const STEPS: Step[] = [
  { label: 'Uploading product image',  sublabel: 'Sending to HeyGen',           activeAt: 0,   doneAt: 8   },
  { label: 'Generating ad script',     sublabel: 'AI writing your UGC script',  activeAt: 8,   doneAt: 20  },
  { label: 'Creating avatar video',    sublabel: 'HeyGen rendering your ad',    activeAt: 20,  doneAt: 540 },
  { label: 'Finalizing your ad',       sublabel: 'Almost ready',                activeAt: 540, doneAt: 9999 },
]

interface StepIndicatorProps {
  elapsed: number // seconds
}

export function StepIndicator({ elapsed }: StepIndicatorProps) {
  return (
    <div className="w-full space-y-3">
      {STEPS.map((step, i) => {
        const isDone = elapsed >= step.doneAt
        const isActive = elapsed >= step.activeAt && !isDone
        const isPending = elapsed < step.activeAt

        return (
          <div
            key={i}
            className={cn(
              'flex items-center gap-4 rounded-xl border p-4 transition-all',
              isDone && 'border-success/30 bg-success/5',
              isActive && 'border-accent/40 bg-accent/5',
              isPending && 'border-border bg-surface opacity-40'
            )}
          >
            {/* Icon */}
            <div className="shrink-0">
              {isDone && (
                <div className="h-8 w-8 rounded-full bg-success/20 border border-success/40 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-success">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </div>
              )}
              {isActive && (
                <div className="h-8 w-8 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center animate-pulse-ring">
                  <Spinner size="sm" />
                </div>
              )}
              {isPending && (
                <div className="h-8 w-8 rounded-full bg-surface-2 border border-border flex items-center justify-center">
                  <span className="h-2 w-2 rounded-full bg-border" />
                </div>
              )}
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p className={cn(
                'text-sm font-medium leading-none',
                isDone ? 'text-success' : isActive ? 'text-text' : 'text-muted'
              )}>
                {step.label}
              </p>
              {isActive && (
                <p className="text-xs text-muted mt-1">{step.sublabel}</p>
              )}
              {isDone && (
                <p className="text-xs text-success/70 mt-1">Complete</p>
              )}
            </div>

            {/* Step number */}
            <span className={cn(
              'text-xs font-medium shrink-0',
              isDone ? 'text-success' : isActive ? 'text-accent' : 'text-muted/40'
            )}>
              {i + 1}/{STEPS.length}
            </span>
          </div>
        )
      })}
    </div>
  )
}
