import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { loadContent } from './pages/public/blogStore'
import { setupPwa } from './shared/pwa'

setupPwa()

// Ommaviy sahifalar tayyor HTML bilan keladi (prerender): ularni «jonlantiramiz» (hydrate).
// Panel sahifalari bo'sh qobiq (app.html) bilan keladi: oddiy chizamiz.
const root = document.getElementById('root')!
const app = <StrictMode><App /></StrictMode>
if (root.firstElementChild) {
  // Maqola sahifasi: matn bo'lagini avval yuklaymiz, shunda brauzer tayyor HTML bilan aynan bir xil chizadi.
  // Yuklanmasa (internet uzildi, deploy paytida eski fayl o'chdi) — tayyor HTML o'z holicha qoladi: havolalar oddiy <a>.
  const isPost = /^\/blog\/[^/]+\/?$/.test(location.pathname)
  const ready = isPost ? await loadContent().then(() => true, () => loadContent().then(() => true, () => false)) : true
  if (ready) hydrateRoot(root, app)
} else createRoot(root).render(app)
