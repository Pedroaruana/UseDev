import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import { CartProvider } from '../features/cart/CartProvider'
import { useCart } from '../features/cart/cartContext'
import { FavoritesProvider } from '../features/favorites/FavoritesProvider'
import { ToastProvider } from '../features/toast/ToastProvider'
import type { Catalog } from '../types/catalog'
import { ProductPage } from './ProductPage'

const catalog: Catalog = {
  categories: [{ slug: 'roupas', name: 'Roupas', image: '' }],
  products: [
    {
      id: 'p1',
      slug: 'camiseta-capy',
      name: 'Camiseta Capy',
      description: 'Camiseta 100% algodão.',
      details: 'detalhes',
      price: 28,
      category: 'roupas',
      image: '',
      colors: ['Bege', 'Cinza'],
      sizes: ['P', 'M'],
      stock: 3,
    },
  ],
}

const CartCount = () => <span data-testid="count">{useCart().count}</span>

const renderProduct = () => {
  const router = createMemoryRouter(
    [
      {
        path: '/produto/:slug',
        element: (
          <ToastProvider>
            <ProductPage />
            <CartCount />
          </ToastProvider>
        ),
        loader: () => ({ product: catalog.products[0], category: catalog.categories[0], related: [] }),
      },
    ],
    { initialEntries: ['/produto/camiseta-capy'] },
  )
  return render(
    <FavoritesProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </FavoritesProvider>,
  )
}

describe('ProductPage', () => {
  it('exige cor e tamanho antes de adicionar', async () => {
    const user = userEvent.setup()
    renderProduct()

    await user.click(await screen.findByRole('button', { name: /adicionar ao carrinho/i }))

    expect(screen.getByText('Escolha uma cor')).toBeInTheDocument()
    expect(screen.getByText('Escolha um tamanho')).toBeInTheDocument()
    expect(screen.getByTestId('count')).toHaveTextContent('0')
  })

  it('adiciona a variação escolhida e avisa', async () => {
    const user = userEvent.setup()
    renderProduct()

    await user.click(await screen.findByLabelText('Cinza'))
    await user.selectOptions(screen.getByLabelText('Tamanho'), 'M')
    await user.selectOptions(screen.getByLabelText('Quantidade'), '2')
    await user.click(screen.getByRole('button', { name: /adicionar ao carrinho/i }))

    expect(screen.getByTestId('count')).toHaveTextContent('2')
    expect(screen.getByRole('status')).toHaveTextContent('Camiseta Capy foi para o carrinho')
  })
})
