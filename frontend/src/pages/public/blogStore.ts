import type { ArticleContent } from './content'

// Maqola matnlari alohida bo'lak (chunk) bo'lib yuklanadi. Tayyor HTML'ni «jonlantirishdan» oldin main.tsx uni
// yuklab qo'yadi, server (entry-server.tsx) esa to'g'ridan-to'g'ri ro'yxatdan o'tkazadi — birinchi chizish bir xil bo'ladi.
const cache = new Map<string, ArticleContent>()

export function registerContent(all: Record<string, ArticleContent>) {
  for (const [slug, content] of Object.entries(all)) cache.set(slug, content)
}

export function getContent(slug: string) {
  return cache.get(slug)
}

export async function loadContent() {
  const { CONTENT } = await import('./blogContent')
  registerContent(CONTENT)
}
