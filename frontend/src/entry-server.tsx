// Build paytida ommaviy sahifalarni tayyor HTML'ga aylantirish uchun (scripts/prerender.mjs ishlatadi).
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { AppProviders, AppRoutes } from './App'

export { NOT_FOUND_META, PAGES, SITE } from './pages/public/site'

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <AppProviders>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </AppProviders>
    </StrictMode>,
  )
}
