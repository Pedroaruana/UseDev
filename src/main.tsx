import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { CartProvider } from './features/cart/CartProvider'
import { FavoritesProvider } from './features/favorites/FavoritesProvider'
import { SessionProvider } from './features/session/SessionProvider'
import { router } from './router'
import './index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Elemento #root não encontrado')

createRoot(root).render(
  <StrictMode>
    <SessionProvider>
      <FavoritesProvider>
        <CartProvider>
          <RouterProvider router={router} />
        </CartProvider>
      </FavoritesProvider>
    </SessionProvider>
  </StrictMode>,
)
