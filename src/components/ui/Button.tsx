import type { ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type Variant = 'primary' | 'outline' | 'ghost'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-violet text-white hover:bg-violet-deep',
  outline: 'border-2 border-violet text-violet hover:bg-violet hover:text-white',
  ghost: 'text-violet hover:bg-violet/10',
}

const buttonClass = (variant: Variant = 'primary', extra = '') =>
  `${base} ${variants[variant]} ${extra}`

export const Button = ({
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) => (
  <button type={type} className={buttonClass(variant, className)} {...props} />
)

export const ButtonLink = ({
  variant = 'primary',
  className = '',
  ...props
}: LinkProps & { variant?: Variant }) => <Link className={buttonClass(variant, className)} {...props} />
