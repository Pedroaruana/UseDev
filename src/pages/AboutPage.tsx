import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { PageBanner } from '../components/layout/Layout'
import { FREE_SHIPPING_FROM } from '../lib/pricing'
import { formatPrice } from '../lib/format'

const sections = [
  {
    id: 'quem-somos',
    title: 'Quem somos',
    body: 'A UseDev nasceu de um grupo de devs que cansou de vestir camiseta de evento. Criamos produtos para quem passa o dia entre commits, cafés e bugs, sem perder o bom humor.',
  },
  {
    id: 'entregas',
    title: 'Entregas',
    body: `Enviamos para todo o Brasil. O frete é calculado pelo CEP no carrinho e é grátis em compras a partir de ${formatPrice(FREE_SHIPPING_FROM)}.`,
  },
  {
    id: 'trocas',
    title: 'Trocas, devoluções e garantia',
    body: 'Você tem 7 dias após o recebimento para devolver e 30 dias para trocar por tamanho ou defeito. Todos os produtos têm 90 dias de garantia.',
  },
  {
    id: 'privacidade',
    title: 'Privacidade e LGPD',
    body: 'Seus dados ficam só no seu navegador: carrinho, favoritos e login de demonstração são salvos no localStorage e nunca saem do seu dispositivo.',
  },
  {
    id: 'contato',
    title: 'Contato',
    body: 'Fale com a gente de segunda a sexta, das 8h às 18h, pelo sac@usedev.com.br ou 0800 541 320.',
  },
]

export const AboutPage = () => {
  const { hash } = useLocation()

  // rola ate a secao quando vem com #ancora de outra pagina
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <>
      <title>Sobre nós | UseDev</title>
      <PageBanner />
      <div className="mx-auto max-w-3xl px-5 py-10 md:py-14">
        <h1 className="text-2xl font-semibold md:text-3xl">Sobre nós</h1>
        <div className="mt-8 space-y-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
              <h2 id={`${s.id}-title`} className="flex items-baseline gap-3 text-lg font-semibold">
                <span className="font-display text-xs text-violet">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy/80">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
