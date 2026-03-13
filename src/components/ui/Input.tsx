import { cn } from '../../utils/cn'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string
}

export function Input({ className, error, ...props }: InputProps) {
  return (
    <div className="w-full">
      <input
        className={cn(
          'w-full rounded-lg bg-surface-2 border border-border px-3.5 py-2.5 text-sm text-text placeholder:text-muted',
          'transition-colors focus:outline-none focus:border-border-focus',
          error && 'border-error focus:border-error',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-error">{error}</p>}
    </div>
  )
}

interface LabelProps {
  htmlFor?: string
  required?: boolean
  children: React.ReactNode
  className?: string
}

export function Label({ htmlFor, required, children, className }: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn('block text-xs font-medium uppercase tracking-widest text-muted mb-2', className)}
    >
      {children}
      {required && <span className="ml-1 text-error">*</span>}
    </label>
  )
}
