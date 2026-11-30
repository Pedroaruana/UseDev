# UseDev - Loja geek

[![ci](https://github.com/Pedroaruana/UseDev/actions/workflows/ci.yml/badge.svg)](https://github.com/Pedroaruana/UseDev/actions/workflows/ci.yml)
![Node.js](https://img.shields.io/badge/Node.js-22-5fa04e?logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06b6d4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-ca4245?logo=reactrouter&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5-6e9f18?logo=vitest&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-d4a72c)

Aplicação front-end desenvolvida em React como parte do checkpoint do Nível 1 da carreira Dev do Futuro com IA (Alura).

A UseDev é um e-commerce de produtos para pessoas desenvolvedoras e fãs da cultura geek. O projeto transforma o [layout do Figma](https://www.figma.com/community/file/1541802903436741676/usedev-acervo-faca-uma-copia) em uma aplicação funcional, com estado compartilhado entre páginas e persistência local.

![Página inicial](docs/home.png)

## Telas

| Rota | Tela |
| --- | --- |
| `/` | Página inicial: banner, categorias e promoções |
| `/produto/:slug` | Detalhes do produto com escolha de cor, tamanho e quantidade |
| `/carrinho` | Carrinho com cupom, cálculo de frete por CEP e resumo |
| `/categoria/:slug` | Produtos de uma categoria |
| `/busca?q=` | Resultado da busca do cabeçalho |
| `/favoritos` | Produtos favoritados |
| `/sobre` | Institucional (entregas, trocas, privacidade, contato) |
| `/login` | Login de demonstração com validação |
| `/pedido-confirmado` | Confirmação após "Ir para pagamento" |

### Detalhes do produto

![Detalhes do produto](docs/produto.png)

### Carrinho

![Carrinho](docs/carrinho.png)

### Mobile

<p>
  <img src="docs/mobile-home.png" alt="Página inicial no celular" width="260" />
  &nbsp;&nbsp;
  <img src="docs/mobile-carrinho.png" alt="Carrinho no celular" width="260" />
</p>

## Além do Figma

- **Frete real por CEP** via [ViaCEP](https://viacep.com.br), com tabela por região e frete grátis acima de R$ 150
- **Cupons**: `GEEK10` (10% off), `HELLOWORLD` (R$ 15 off acima de R$ 60), `DEPLOYFREE` (frete grátis)
- **Carrinho persistente** no localStorage, com validação do que é lido, quantidade limitada ao estoque e troca de tamanho que junta linhas iguais
- **Favoritos**, busca que ignora acento e maiúscula, página por categoria, produto esgotado e aviso de últimas unidades
- **Rotas com loaders** do React Router e code splitting por página
- **Acessibilidade**: link "pular para o conteúdo", labels em todos os campos, `aria-live` nos avisos, foco visível e respeito a `prefers-reduced-motion`
- **Testes** do reducer do carrinho, das regras de preço e do fluxo de adicionar produto
- **CI** no GitHub Actions rodando lint, testes e build a cada push

## Tecnologias

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- React Router 7
- Vitest + Testing Library
- Oxlint

## Como rodar localmente

Requer Node 20.19 ou superior.

```bash
git clone https://github.com/Pedroaruana/UseDev.git
cd UseDev
npm install
npm run dev
```

Outros scripts:

```bash
npm test         # roda os testes
npm run lint     # lint
npm run build    # build de produção em dist/
```

## Estrutura

```
src/
  components/   layout (Header, Footer), ui (Button, Select...) e product (cards, grids)
  features/     cart, favorites, session, toast: estado global com Context + reducer
  pages/        uma página por rota, com seu loader
  services/     acesso a dados (catálogo e ViaCEP)
  lib/          regras puras: preço, frete, cupons, formatação, storage
public/
  api/catalog.json   catálogo mockado, consumido via fetch como se fosse uma API
  images/            imagens dos produtos
```

## Créditos

- Layout, banner e imagens das categorias: [Figma da UseDev](https://www.figma.com/community/file/1541802903436741676/usedev-acervo-faca-uma-copia) (Alura)
- Fotos dos produtos: [Unsplash](https://unsplash.com), sob a Unsplash License

## Licença

[MIT](LICENSE)
