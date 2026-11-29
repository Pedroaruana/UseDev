import { Navigate, isRouteErrorResponse, useLocation, useRouteError } from 'react-router-dom'
import { PageBanner } from '../components/layout/Layout'
import { ButtonLink } from '../components/ui/Button'
import { formatPrice, plural } from '../lib/format'
import type { Address } from '../services/cep'

type Order = { id: string; total: number; count: number; address: Address | null }

const isOrder = (value: unknown): value is Order =>
  typeof value === 'object' && value !== null && 'id' in value && 'total' in value

export const OrderConfirmedPage = () => {
  const { state } = useLocation()
  if (!isOrder(state)) return <Navigate to="/" replace />

  return (
    <>
      <title>Pedido confirmado | UseDev</title>
      <PageBanner />
      <div className="mx-auto max-w-lg px-5 py-14 text-center">
        <p className="font-display text-sm font-semibold text-violet">{'> build succeeded'}</p>
        <h1 className="mt-3 text-2xl font-semibold md:text-3xl">Pedido confirmado!</h1>
        <p className="mt-4 text-sm">
          Pedido <strong className="font-display">{state.id}</strong> com {plural(state.count, 'item', 'itens')},
          total de <strong>{formatPrice(state.total)}</strong>
          {state.address && ` para ${state.address.city}/${state.address.uf}`}.
        </p>
        <p className="mt-2 text-xs text-navy/60">Projeto fictício: nenhum pagamento foi processado.</p>
        <ButtonLink to="/" className="mt-8">
          Voltar para a loja
        </ButtonLink>
      </div>
    </>
  )
}

export const ErrorPage = () => {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404
  const message = isRouteErrorResponse(error) ? String(error.data) : 'Algo deu errado por aqui.'

  return (
    <>
      <title>{notFound ? 'Não encontrado | UseDev' : 'Erro | UseDev'}</title>
      <section className="retro-grid flex min-h-[60vh] flex-col items-center justify-center px-5 py-20 text-center text-white">
        <p className="font-display text-7xl font-bold text-pink md:text-8xl">{notFound ? '404' : '500'}</p>
        <h1 className="mt-4 text-xl text-lime">{notFound ? message : 'Exception não tratada'}</h1>
        <p className="mt-2 max-w-sm text-sm text-white/70">
          {notFound
            ? 'Essa página foi pro limbo junto com aquele boné. Mas a loja continua de pé.'
            : 'Tente recarregar a página. Se persistir, a culpa é do cache.'}
        </p>
        <ButtonLink to="/" className="mt-8">
          Voltar para o início
        </ButtonLink>
      </section>
    </>
  )
}
