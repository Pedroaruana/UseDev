export type Address = {
  cep: string
  city: string
  uf: string
}

type ViaCepResponse = {
  cep?: string
  localidade?: string
  uf?: string
  erro?: boolean | string
}

export const sanitizeCep = (value: string) => value.replace(/\D/g, '').slice(0, 8)

export const formatCep = (value: string) => {
  const digits = sanitizeCep(value)
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits
}

export const lookupCep = async (cep: string, signal?: AbortSignal): Promise<Address> => {
  const digits = sanitizeCep(cep)
  if (digits.length !== 8) throw new Error('CEP precisa ter 8 dígitos')

  const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal })
  if (!res.ok) throw new Error('Não foi possível consultar o CEP agora')

  const data = (await res.json()) as ViaCepResponse
  if (data.erro || !data.uf || !data.localidade) throw new Error('CEP não encontrado')

  return { cep: formatCep(digits), city: data.localidade, uf: data.uf }
}
