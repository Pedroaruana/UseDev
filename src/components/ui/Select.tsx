import type { SelectHTMLAttributes } from 'react'
import { ChevronDownIcon } from './icons'

type Props = SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean; compact?: boolean }

export const Select = ({ invalid, compact, className = '', children, ...props }: Props) => (
  <div className={`relative inline-flex ${className}`}>
    <select
      aria-invalid={invalid || undefined}
      className={`w-full appearance-none rounded-full border bg-white font-semibold focus:ring-2 focus:ring-violet focus:outline-none ${
        compact ? 'py-1 pr-7 pl-3 text-xs' : 'py-2 pr-10 pl-4 text-sm'
      } ${invalid ? 'border-pink' : 'border-navy/50'}`}
      {...props}
    >
      {children}
    </select>
    <ChevronDownIcon
      size={compact ? 12 : 14}
      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${compact ? 'right-2' : 'right-4'}`}
    />
  </div>
)
