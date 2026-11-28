type Props = { className?: string }

// TODO: trocar pelo svg do logo exportado do figma
export const Logo = ({ className = '' }: Props) => (
  <span
    className={`inline-flex flex-col font-display text-[15px] leading-[0.85] font-bold tracking-[0.08em] lowercase ${className}`}
  >
    <span>use</span>
    <span>dev</span>
  </span>
)
