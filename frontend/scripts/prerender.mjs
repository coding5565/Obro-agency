// Build'dan keyin ommaviy sahifalarni tayyor HTML'ga aylantiradi (Google va Yandex matnni JavaScript'siz ko'rishi uchun).
// Ishga tushirish: npm run build (vite build → vite build --ssr → shu skript).
//
// Natija (dist/):
//   index.html, xizmatlar/…/index.html, narxlar/index.html, aloqa/index.html — tayyor HTML, har birida o'z sarlavhasi;
//   app.html — panel uchun bo'sh qobiq (nginx /login, /app, /portal … ga beradi, qidiruvdan yashirilgan);
//   404.html — «Sahifa topilmadi» (nginx 404 holati bilan beradi);
//   sitemap.xml — ommaviy sahifalar ro'yxati.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, PAGES, NOT_FOUND_META, SITE } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html ichida bo‘sh <div id="root"></div> topilmadi')

const OG_IMAGE = `${SITE}/og-image.png`
const ORG_ID = `${SITE}/#organization`

// Shablonni almashtirish: topilmasa build to'xtaydi (aks holda canonical/noindex jimgina tushib qolardi).
// Funksiya bilan almashtiriladi: matndagi «$» belgilari maxsus ma'no olmaydi.
function must(html, find, replacement) {
  const out = html.replace(find, () => replacement)
  if (out === html) throw new Error(`Shablonda topilmadi: ${find}`)
  return out
}

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

function setMeta(html, attr, key, value) {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`)
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`
  if (!re.test(html)) throw new Error(`Shablonda <meta ${attr}="${key}"> yo‘q`)
  return html.replace(re, () => tag)
}

function structuredData(page) {
  const url = SITE + page.path
  if (page.path === '/') {
    return jsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': ORG_ID,
          name: 'OBRO AGENCY',
          url: `${SITE}/`,
          logo: `${SITE}/icon-512.png`,
          image: OG_IMAGE,
          description: 'Farg‘onadagi SMM agentlik: Instagram uchun kontent, target reklama va tahlil.',
          telephone: '+998936444039',
          address: { '@type': 'PostalAddress', addressLocality: 'Farg‘ona', addressCountry: 'UZ' },
          areaServed: 'Farg‘ona',
          sameAs: ['https://www.instagram.com/obroagency/'],
        },
        { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'OBRO AGENCY', inLanguage: 'uz', publisher: { '@id': ORG_ID } },
      ],
    })
  }
  const graph = [{
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Bosh sahifa', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: page.crumb, item: url },
    ],
  }]
  if (page.path.startsWith('/xizmatlar/')) {
    graph.push({ '@type': 'Service', name: page.crumb, url, provider: { '@type': 'Organization', '@id': ORG_ID, name: 'OBRO AGENCY' }, areaServed: 'Farg‘ona' })
  }
  return jsonLd({ '@context': 'https://schema.org', '@graph': graph })
}

function buildHead(html, page, { indexable }) {
  const url = SITE + page.path
  let out = must(html, '<html lang="uz">', '<html lang="uz" class="landing-open">')
  out = must(out, /<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
  out = setMeta(out, 'name', 'theme-color', '#FFC21F')
  out = setMeta(out, 'name', 'description', page.description)
  out = setMeta(out, 'property', 'og:title', page.title)
  out = setMeta(out, 'property', 'og:description', page.description)
  out = setMeta(out, 'property', 'og:image', OG_IMAGE)
  const extra = indexable
    ? [
        `<link rel="canonical" href="${url}" />`,
        `<meta property="og:url" content="${url}" />`,
        '<meta property="og:site_name" content="OBRO AGENCY" />',
        '<meta property="og:locale" content="uz_UZ" />',
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        '<meta property="og:image:alt" content="OBRO AGENCY — SMM agentlik, Farg‘ona" />',
        '<meta name="twitter:card" content="summary_large_image" />',
        structuredData(page),
      ]
    : ['<meta name="robots" content="noindex" />']
  return must(out, '\n  </head>', `\n    ${extra.join('\n    ')}\n  </head>`)
}

function writePage(file, html) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

// 1) Panel uchun bo'sh qobiq — avval, chunki dist/index.html birozdan keyin landing bilan almashadi.
// og:image to'liq manzil bilan (kabinet/taklif havolasi Telegram'da ulashilganda rasm chiqishi uchun).
writePage(join(dist, 'app.html'), must(setMeta(template, 'property', 'og:image', OG_IMAGE), '\n  </head>', '\n    <meta name="robots" content="noindex, nofollow" />\n  </head>'))

// 2) Ommaviy sahifalar va 404.
const all = [...PAGES.map((page) => ({ page, indexable: true })), { page: NOT_FOUND_META, indexable: false }]
for (const { page, indexable } of all) {
  const body = render(page.path)
  if (!body.includes('<h1')) throw new Error(`${page.path}: tayyor HTML’da <h1> yo‘q`)
  const html = must(buildHead(template, page, { indexable }), '<div id="root"></div>', `<div id="root">${body}</div>`)
  const file = indexable ? join(dist, ...page.path.split('/').filter(Boolean), 'index.html') : join(dist, '404.html')
  writePage(file, html)
  console.log(`prerender: ${page.path} → ${file.slice(dist.length + 1)} (${Math.round(html.length / 1024)} KB)`)
}

// 3) sitemap.xml: faqat qidiruvda ko'rinishi kerak bo'lgan sahifalar.
const urls = PAGES.map((page) => `  <url><loc>${SITE}${page.path}</loc></url>`).join('\n')
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
console.log(`prerender: sitemap.xml (${PAGES.length} ta manzil)`)

rmSync(ssrDir, { recursive: true, force: true })
