import { Outlet, ScrollRestoration, useNavigation } from 'react-router-dom'
import { ToastProvider } from '../../features/toast/ToastProvider'
import { Footer } from './Footer'
import { Header } from './Header'

export const Layout = () => {
  const navigation = useNavigation()

  return (
    <ToastProvider>
      <div className="flex min-h-dvh flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-lime focus:px-4 focus:py-2 focus:text-night"
        >
          Pular para o conteúdo
        </a>
        {navigation.state === 'loading' && (
          <div
            role="progressbar"
            aria-label="Carregando página"
            className="fixed inset-x-0 top-0 z-50 h-0.5 animate-pulse bg-gradient-to-r from-pink via-violet to-lime"
          />
        )}
        <Header />
        <main id="conteudo" className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <ScrollRestoration />
      </div>
    </ToastProvider>
  )
}

export const PageBanner = () => <div aria-hidden="true" className="retro-grid h-20 md:h-28" />
