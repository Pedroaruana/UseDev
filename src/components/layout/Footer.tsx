import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { InstagramIcon, TiktokIcon, WhatsappIcon } from '../ui/icons'

const columns = [
  {
    title: 'Institucional',
    links: [
      { label: 'Sobre nós', to: '/sobre' },
      { label: 'Contato', to: '/sobre#contato' },
      { label: 'Política de Privacidade', to: '/sobre#privacidade' },
      { label: 'LGPD - Lei de proteção de dados', to: '/sobre#privacidade' },
    ],
  },
  {
    title: 'Informações',
    links: [
      { label: 'Entregas', to: '/sobre#entregas' },
      { label: 'Garantia', to: '/sobre#trocas' },
      { label: 'Trocas e devoluções', to: '/sobre#trocas' },
    ],
  },
]

const payments = ['Visa', 'Master', 'Elo', 'Boleto', 'Pix']

const socials = [
  { label: 'WhatsApp', href: 'https://wa.me/', Icon: WhatsappIcon },
  { label: 'Instagram', href: 'https://instagram.com/', Icon: InstagramIcon },
  { label: 'TikTok', href: 'https://tiktok.com/', Icon: TiktokIcon },
]

const heading = 'mb-3 font-display text-xs font-semibold tracking-wide text-white'

export const Footer = () => (
  <footer className="mt-auto bg-night text-white/80">
    <div className="mx-auto max-w-6xl px-5 pt-12 pb-8">
      <div className="grid gap-10 text-xs sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="text-lime" />
          <p className="mt-3 text-lime">Hora de abraçar seu lado geek!</p>
        </div>

        <div>
          <h2 className={heading}>Funcionamento</h2>
          <ul className="space-y-1.5">
            <li>Segunda a Sexta - 8h às 18h</li>
            <li>
              <a href="mailto:sac@usedev.com.br" className="hover:text-lime">
                sac@usedev.com.br
              </a>
            </li>
            <li>
              <a href="tel:0800541320" className="hover:text-lime">
                0800 541 320
              </a>
            </li>
          </ul>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className={heading}>{col.title}</h2>
            <ul className="space-y-1.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="hover:text-lime">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-lime/70 pt-6">
        <div>
          <h2 className={heading}>Formas de Pagamento</h2>
          <ul className="flex flex-wrap gap-2" aria-label="Formas de pagamento aceitas">
            {payments.map((p) => (
              <li key={p} className="rounded-sm bg-white px-1.5 py-0.5 text-[10px] font-semibold text-night">
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="text-right">
          <h2 className={heading}>Siga nossas redes:</h2>
          <ul className="flex justify-end gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="text-pink transition-colors hover:text-lime"
                >
                  <Icon size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
    <p className="bg-mist py-4 text-center text-[11px] text-navy">
      Desenvolvido por Alura. Projeto fictício sem fins comerciais.
    </p>
  </footer>
)
