import { MinusIcon, PlusIcon } from './icons'

type Props = {
  value: number
  max: number
  onChange: (value: number) => void
  label: string
}

const stepClass =
  'grid size-6 place-items-center rounded-full border border-navy/40 text-navy transition-colors hover:border-violet hover:text-violet disabled:opacity-30 disabled:hover:border-navy/40 disabled:hover:text-navy'

export const QuantityStepper = ({ value, max, onChange, label }: Props) => (
  <div role="group" aria-label={label} className="flex items-center gap-2">
    <button
      type="button"
      className={stepClass}
      onClick={() => onChange(value - 1)}
      disabled={value <= 1}
      aria-label="Diminuir quantidade"
    >
      <MinusIcon size={12} />
    </button>
    <output aria-live="polite" className="w-7 border border-line bg-white text-center text-xs leading-6">
      {value}
    </output>
    <button
      type="button"
      className={stepClass}
      onClick={() => onChange(value + 1)}
      disabled={value >= max}
      aria-label="Aumentar quantidade"
    >
      <PlusIcon size={12} />
    </button>
  </div>
)
