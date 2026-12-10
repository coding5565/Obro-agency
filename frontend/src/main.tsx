import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { setupPwa } from './shared/pwa'

setupPwa()

// Ommaviy sahifalar tayyor HTML bilan keladi (prerender): ularni «jonlantiramiz» (hydrate).
// Panel sahifalari bo'sh qobiq (app.html) bilan keladi: oddiy chizamiz.
const root = document.getElementById('root')!
const app = <StrictMode><App /></StrictMode>
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
