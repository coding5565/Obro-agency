// Build'dan keyin ommaviy sahifalarni tayyor HTML'ga aylantiradi (Google va Yandex matnni JavaScript'siz ko'rishi uchun).
// Ishga tushirish: npm run build (vite build → vite build --ssr → shu skript).
//
// Natija (dist/):
//   index.html, xizmatlar/…/index.html, narxlar/index.html, aloqa/index.html — tayyor HTML, har birida o'z sarlavhasi;
//   app.html — panel uchun bo'sh qobiq (nginx /login, /app, /portal … ga beradi, qidiruvdan yashirilgan);
//   404.html — «Sahifa topilmadi» (nginx 404 holati bilan beradi);
//   sitemap.xml — ommaviy sahifalar ro'yxati.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, PAGES, NOT_FOUND_META, SITE } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html ichida bo‘sh <div id="root"></div> topilmadi')

const OG_IMAGE = `${SITE}/og-image.png`
const ASSETS = readdirSync(join(dist, 'assets'))

function chunk(prefix) {
  const file = ASSETS.find((name) => name.startsWith(prefix) && name.endsWith('.js'))
  if (!file) throw new Error(`JS bo'lagi topilmadi: ${prefix}*.js`)
  return file
}

// Birinchi ekrandagi matn shriftlari: sarlavha (Unbounded 700) va asosiy matn (Manrope 600) oldindan yuklanadi.
function fontPreloads(lang) {
  const subset = lang === 'ru' ? 'cyrillic' : 'latin'
  return [`unbounded-${subset}-700-normal-`, `manrope-${subset}-600-normal-`].map((prefix) => {
    const file = ASSETS.find((name) => name.startsWith(prefix) && name.endsWith('.woff2'))
    if (!file) throw new Error(`Shrift fayli topilmadi: ${prefix}*.woff2`)
    return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`
  })
}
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

function breadcrumbs(page) {
  const items = [{ name: 'Bosh sahifa', item: `${SITE}/` }]
  // Oraliq bo'g'in faqat haqiqiy sahifa bo'lsa (masalan, Blog). '/#xizmatlar' kabi bo'lim — sahifa emas.
  if (page.parent && !page.parent[1].startsWith('/#')) items.push({ name: page.parent[0], item: SITE + page.parent[1] })
  items.push({ name: page.crumb, item: SITE + page.path })
  return { '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, ...it })) }
}

function structuredData(page) {
  const url = SITE + page.path
  if (page.event) {
    const e = page.event
    return jsonLd({
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: e.name,
      description: e.description,
      startDate: e.start,
      endDate: e.end,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      isAccessibleForFree: true,
      inLanguage: 'uz',
      url,
      image: SITE + (page.image ?? '/og-image.png'),
      location: { '@type': 'Place', name: e.place, address: { '@type': 'PostalAddress', addressLocality: 'Farg‘ona', addressCountry: 'UZ' } },
      organizer: { '@type': 'Organization', '@id': ORG_ID, name: 'OBRO AGENCY', url: `${SITE}/` },
      performer: { '@type': 'Person', name: e.performer },
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'UZS', availability: 'https://schema.org/InStock', url },
    })
  }
  if (page.path === '/ru/') {
    return jsonLd({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      url,
      name: page.title,
      inLanguage: 'ru',
      about: { '@id': ORG_ID },
      isPartOf: { '@id': `${SITE}/#website` },
    })
  }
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
        { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'OBRO AGENCY', alternateName: ['OBRO', 'Obro Agency'], inLanguage: 'uz', publisher: { '@id': ORG_ID } },
      ],
    })
  }
  const graph = [breadcrumbs(page)]
  if (page.article) {
    graph.push({
      '@type': page.parent?.[1] === '/blog/' ? 'BlogPosting' : 'Article',
      headline: page.title.replace(/ \| OBRO AGENCY$/, ''),
      description: page.description,
      // Sana + vaqt mintaqasi (Google tavsiyasi): Toshkent vaqti.
      datePublished: `${page.article.published}T09:00:00+05:00`,
      dateModified: `${page.article.updated}T09:00:00+05:00`,
      inLanguage: 'uz',
      image: OG_IMAGE,
      // Muallif — jamoa (alohida tugun); nashriyotchi — brend (bosh sahifadagi Organization @id).
      author: { '@type': 'Organization', name: 'OBRO AGENCY jamoasi', url: `${SITE}/biz-haqimizda/` },
      publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'OBRO AGENCY', logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png` } },
      mainEntityOfPage: url,
    })
  }
  if (page.path.startsWith('/xizmatlar/')) {
    graph.push({ '@type': 'Service', name: page.crumb, url, provider: { '@type': 'Organization', '@id': ORG_ID, name: 'OBRO AGENCY' }, areaServed: 'Farg‘ona' })
  }
  return jsonLd({ '@context': 'https://schema.org', '@graph': graph })
}

function buildHead(html, page, { indexable }) {
  const url = SITE + page.path
  const lang = page.lang ?? 'uz'
  let out = must(html, '<html lang="uz">', `<html lang="${lang}" class="landing-open">`)
  out = must(out, /<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
  out = setMeta(out, 'name', 'theme-color', '#FFC21F')
  out = setMeta(out, 'name', 'description', page.description)
  out = setMeta(out, 'property', 'og:title', page.title)
  out = setMeta(out, 'property', 'og:description', page.description)
  out = setMeta(out, 'property', 'og:image', page.image ? SITE + page.image : OG_IMAGE)
  out = setMeta(out, 'property', 'og:type', page.article ? 'article' : 'website')
  const extra = indexable
    ? [
        `<link rel="canonical" href="${url}" />`,
        `<meta property="og:url" content="${url}" />`,
        '<meta property="og:site_name" content="OBRO AGENCY" />',
        `<meta property="og:locale" content="${lang === 'ru' ? 'ru_RU' : 'uz_UZ'}" />`,
        ...(page.alternates
          ? [
              `<link rel="alternate" hreflang="uz" href="${SITE}${page.alternates.uz}" />`,
              `<link rel="alternate" hreflang="ru" href="${SITE}${page.alternates.ru}" />`,
              `<link rel="alternate" hreflang="x-default" href="${SITE}${page.alternates.uz}" />`,
            ]
          : []),
        ...(page.article ? [`<meta property="article:published_time" content="${page.article.published}" />`, `<meta property="article:modified_time" content="${page.article.updated}" />`] : []),
        ...fontPreloads(lang),
        // Maqola sahifasi: matn bo'lagini HTML bilan birga yuklay boshlaymiz (main.tsx uni hydrate'dan oldin kutadi).
        ...(page.parent?.[1] === '/blog/' ? [`<link rel="modulepreload" crossorigin href="/assets/${chunk('blogContent-')}" />`] : []),
        '<meta property="og:image:width" content="1200" />',
        '<meta property="og:image:height" content="630" />',
        `<meta property="og:image:alt" content="${escapeHtml(page.event ? `${page.event.name} · 19-dekabr, 14:00, Farg‘ona` : 'OBRO AGENCY — SMM agentlik, Farg‘ona')}" />`,
        '<meta name="twitter:card" content="summary_large_image" />',
        structuredData(page),
      ]
    : ['<meta name="robots" content="noindex" />', ...fontPreloads(lang)]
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
// lastmod faqat aniq ma'lum bo'lgan joyda (maqola yangilangan sana); boshqa sahifalarda qo'yilmaydi.
const urls = PAGES.map((page) => `  <url><loc>${SITE}${page.path}</loc>${page.article ? `<lastmod>${page.article.updated}</lastmod>` : ''}</url>`).join('\n')
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
console.log(`prerender: sitemap.xml (${PAGES.length} ta manzil)`)

rmSync(ssrDir, { recursive: true, force: true })
