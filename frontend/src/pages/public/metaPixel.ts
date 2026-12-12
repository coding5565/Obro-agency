// Meta (Facebook/Instagram) Pixel: faqat workshop landingida, ID berilgan bo'lsa. Reklama «Lid» natijasini
// shu orqali biladi va reklamani ro'yxatdan o'tadigan odamlarga ko'proq ko'rsatadi.
type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown }

declare global {
  interface Window { fbq?: Fbq; _fbq?: Fbq }
}

export function initPixel(pixelId: string) {
  if (!pixelId || typeof window === 'undefined' || window.fbq) return
  // Meta'ning rasmiy yuklash kodi (fbevents.js), TypeScript ko'rinishida.
  const fbq: Fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue!.push(args)
  } as Fbq
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  window.fbq = fbq
  window._fbq = fbq
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)
  fbq('init', pixelId)
  fbq('track', 'PageView')
}

export function trackPixel(event: 'Lead' | 'CompleteRegistration' | 'Contact') {
  window.fbq?.('track', event)
}
