import { AVATARS } from '../../constants/avatars'
import { cn } from '../../utils/cn'

interface AvatarSelectorProps {
  selected: string
  onChange: (id: string) => void
}

const roleColors: Record<string, string> = {
  Lifestyle: 'text-violet-400',
  Beauty: 'text-pink-400',
  Wellness: 'text-emerald-400',
  Tech: 'text-blue-400',
  Fitness: 'text-orange-400',
  Fashion: 'text-rose-400',
}

const genderInitials: Record<string, string> = {
  female: 'F',
  male: 'M',
}

export function AvatarSelector({ selected, onChange }: AvatarSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {AVATARS.map(avatar => {
        const isSelected = selected === avatar.id
        return (
          <button
            key={avatar.id}
            type="button"
            onClick={() => onChange(avatar.id)}
            className={cn(
              'relative flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              isSelected
                ? 'border-accent bg-accent/10 shadow-[0_0_0_1px_theme(colors.accent)]'
                : 'border-border bg-surface-2 hover:border-border-focus hover:bg-surface'
            )}
            aria-pressed={isSelected}
          >
            {/* Avatar placeholder circle */}
            <div
              className={cn(
                'h-10 w-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors',
                isSelected ? 'border-accent bg-accent/20 text-accent' : 'border-border bg-surface text-muted'
              )}
            >
              {avatar.name[0]}
              <span className="text-[8px] ml-0.5 opacity-60">{genderInitials[avatar.gender]}</span>
            </div>
            <div>
              <p className="text-xs font-medium text-text leading-none">{avatar.name}</p>
              <p className={cn('text-[10px] mt-0.5 font-medium', roleColors[avatar.role] ?? 'text-muted')}>
                {avatar.role}
              </p>
            </div>
            {isSelected && (
              <div className="absolute top-1.5 right-1.5 h-3.5 w-3.5 rounded-full bg-accent flex items-center justify-center">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="white">
                  <path d="M1 4l2 2 4-4" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div>
            )}
          </button>
        )
      })}
    </div>
  )
}
