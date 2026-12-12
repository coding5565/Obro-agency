import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { lazy, Suspense } from 'react'
import type { ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { LandingPage } from './pages/landing/Landing'
import { AboutPage } from './pages/public/AboutPage'
import { BlogIndexPage, BlogPostPage } from './pages/public/BlogPages'
import { ContactPage, NotFoundPage, PricesPage } from './pages/public/OtherPages'
import { ResearchPage } from './pages/public/ResearchPage'
import { RuPage } from './pages/public/RuPage'
import { WorkshopPage } from './pages/public/WorkshopPage'
import { SmmServicePage, TargetServicePage } from './pages/public/ServicePages'
import { isPanelPath } from './pages/public/site'
import { AuthProvider } from './shared/auth/AuthProvider'
import { Spinner } from './shared/ui'

// Panel kodi alohida yuklanadi: landing tez ochilishi uchun tashrif buyuruvchi uni umuman yuklab olmaydi.
const PanelRoutes = lazy(() => import('./PanelRoutes'))

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 20_000, retry: 1, refetchOnWindowFocus: false } },
})

// Ommaviy sahifalar build paytida tayyor HTML bo'lib chiqadi (scripts/prerender.mjs), shuning uchun ular
// lazy emas: serverdagi va brauzerdagi birinchi chizish bir xil bo'lishi kerak.
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{children}</AuthProvider>
    </QueryClientProvider>
  )
}

// Panel manzillari (login, app, portal…) — panelga; boshqa noma'lum manzil — «Sahifa topilmadi».
function CatchAll() {
  const { pathname } = useLocation()
  if (!isPanelPath(pathname)) return <NotFoundPage />
  return <Suspense fallback={<Spinner />}><PanelRoutes /></Suspense>
}

export function AppRoutes() {
  return (
    <Routes>
      {/* caseSensitive: nginx ham katta-kichik harfni farqlaydi (/Narxlar/ — 404), brauzer ham shunday qilsin. */}
      <Route path="/" element={<LandingPage />} />
      <Route caseSensitive path="/xizmatlar/smm-xizmati" element={<SmmServicePage />} />
      <Route caseSensitive path="/xizmatlar/target-reklama" element={<TargetServicePage />} />
      <Route caseSensitive path="/narxlar" element={<PricesPage />} />
      <Route caseSensitive path="/aloqa" element={<ContactPage />} />
      <Route caseSensitive path="/blog" element={<BlogIndexPage />} />
      <Route caseSensitive path="/blog/:slug" element={<BlogPostPage />} />
      <Route caseSensitive path="/tadqiqot/fargona-instagram-2026" element={<ResearchPage />} />
      <Route caseSensitive path="/ru" element={<RuPage />} />
      <Route caseSensitive path="/biz-haqimizda" element={<AboutPage />} />
      <Route caseSensitive path="/workshop" element={<WorkshopPage />} />
      <Route path="*" element={<CatchAll />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProviders>
  )
}
