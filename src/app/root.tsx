import { PageLayout } from '@widgets/page-layout'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import type { Route } from './+types/root'

import './app.css'

export const links: Route.LinksFunction = () => [
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'icon', href: '/favicon-32x32.ico', sizes: '32x32' },
  { rel: 'icon', href: '/favicon-16x16.ico', sizes: '16x16' },
  { rel: 'apple-touch-icon', href: '/favicon-256x256.png' },
]

export function Layout(props: React.PropsWithChildren) {
  const { children } = props

  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>ИТ-Подполье - проектный офис разработки ПО</title>
        <meta
          name="description"
          content="Превращаем проекты в продукты. Мы организуем логичный и эффективный процесс разработки программного обеспечения. Дизайн, аналитика, мобильные/веб-приложения, серверные приложения, блокчейн и проекты в области искусственного интеллекта."
        />
        <meta property="og:title" content="ИТ-Подполье - проектный офис разработки ПО" />
        <meta
          property="og:description"
          content="Превращаем проекты в продукты. Мы организуем логичный и эффективный процесс разработки программного обеспечения. Дизайн, аналитика, мобильные/веб-приложения, серверные приложения, блокчейн и проекты в области искусственного интеллекта."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ит-подполье.рф" />
        <meta property="og:image" content="https://ит-подполье.рф/og-banner.jpg" />
        <Meta />
        <Links />
      </head>
      <body>
        <PageLayout>{children}</PageLayout>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = 'Oops!'
  let details = 'An unexpected error occurred.'
  let stack: string | undefined

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? '404' : 'Error'
    details = error.status === 404 ? 'The requested page could not be found.' : error.statusText || details
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message
    stack = error.stack
  }

  return (
    <main className="container mx-auto p-4 pt-16">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full overflow-x-auto p-4">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  )
}
