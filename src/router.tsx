import { createBrowserRouter } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { HomePage, homeLoader } from './pages/HomePage'
import { ErrorPage, OrderConfirmedPage } from './pages/StatusPages'

// home carrega direto, o resto e lazy
export const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage />, loader: homeLoader },
          {
            path: 'produto/:slug',
            lazy: () =>
              import('./pages/ProductPage').then((m) => ({ Component: m.ProductPage, loader: m.productLoader })),
          },
          {
            path: 'categoria/:slug',
            lazy: () =>
              import('./pages/ListingPages').then((m) => ({ Component: m.CategoryPage, loader: m.categoryLoader })),
          },
          {
            path: 'busca',
            lazy: () =>
              import('./pages/ListingPages').then((m) => ({ Component: m.SearchPage, loader: m.searchLoader })),
          },
          {
            path: 'favoritos',
            lazy: () =>
              import('./pages/ListingPages').then((m) => ({ Component: m.FavoritesPage, loader: m.favoritesLoader })),
          },
          { path: 'carrinho', lazy: () => import('./pages/CartPage').then((m) => ({ Component: m.CartPage })) },
          { path: 'sobre', lazy: () => import('./pages/AboutPage').then((m) => ({ Component: m.AboutPage })) },
          { path: 'login', lazy: () => import('./pages/LoginPage').then((m) => ({ Component: m.LoginPage })) },
          { path: 'pedido-confirmado', element: <OrderConfirmedPage /> },
          {
            path: '*',
            loader: () => {
              throw new Response('Página não encontrada', { status: 404 })
            },
          },
        ],
      },
    ],
  },
])
