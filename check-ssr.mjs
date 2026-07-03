import { renderToString } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { RootLayout } from './src/layouts/RootLayout.tsx'
import { HomePage } from './src/pages/HomePage.tsx'

const router = createMemoryRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      children: [{ index: true, element: <HomePage /> }],
    },
  ],
  { initialEntries: ['/'] },
)

const html = renderToString(<RouterProvider router={router} />)
console.log('rendered:', JSON.stringify(html))
console.log('length:', html.length)
