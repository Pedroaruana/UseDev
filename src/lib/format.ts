const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export const formatPrice = (value: number) => brl.format(value)

export const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`
