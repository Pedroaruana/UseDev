import { useState, type ReactNode } from 'react'

type Props = {
  src: string
  alt: string
  className?: string
  eager?: boolean
  fallback?: ReactNode
}

// se a imagem nao carregar mostra as iniciais no lugar
export const ProductImage = ({ src, alt, className = '', eager = false, fallback }: Props) => {
  const [failed, setFailed] = useState(false)

  if (failed) {
    const initials = alt
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
    return (
      <div
        {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
        className={`grid place-items-center bg-night font-display text-3xl font-bold text-lime ${className}`}
      >
        {fallback ?? <span aria-hidden="true">{initials}</span>}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
