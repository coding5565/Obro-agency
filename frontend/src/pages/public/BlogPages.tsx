import { ArrowRight, Clock } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { SectionTitle } from './bits'
import { AUTHOR } from './content'
import { POSTS } from './blogPosts'
import { getContent, loadContent } from './blogStore'
import { NotFoundPage } from './OtherPages'
import { ClosingCta, CtaLink, PageHero, PublicLayout } from './PublicLayout'
import { Blocks } from './RichText'
import { RESEARCH_PATH } from './research'

// Blog: Instagram va reklama bo'yicha foydali maqolalar. Maqolalar matni blogPosts.ts da.

const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']

function uzDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${y}-yil ${d}-${MONTHS[m - 1]}`
}

export function BlogIndexPage() {
  const path = '/blog/'
  const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published))
  return (
    <PublicLayout path={path}>
      <PageHero path={path} kicker="Blog · Instagram va reklama"
        title={<>Instagram orqali mijoz topish bo‘yicha <span className="serif text-[1.12em]">foydali</span> maqolalar</>}
        lead="Biznes egalari uchun oddiy tilda: profilni tekshirish, bio, kontent-reja, faollik va target reklama. Har bir maqola bizning ish jarayonimiz va tajribamiz asosida yozilgan." />
      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <ul className="grid gap-3 md:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug}>
              <a href={`/blog/${post.slug}/`} className="group flex h-full flex-col rounded-[22px] bg-white p-5 shadow-card sm:p-6">
                <span className="flex items-center gap-2 text-[13px] font-semibold text-text-2"><time dateTime={post.published}>{uzDate(post.published)}</time><span aria-hidden>·</span><Clock size={13} aria-hidden />{post.readMinutes} daqiqa</span>
                <h2 className="mt-2 font-display text-[20px] leading-snug font-bold group-hover:underline">{post.h1}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-text-2">{post.description}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-extrabold text-bronze">O‘qish<ArrowRight size={15} /></span>
              </a>
            </li>
          ))}
          <li>
            <a href={RESEARCH_PATH} className="group flex h-full flex-col rounded-[22px] bg-ink p-5 text-ivory sm:p-6">
              <span className="text-[13px] font-semibold text-gold">Tadqiqot</span>
              <h2 className="mt-2 font-display text-[20px] leading-snug font-bold group-hover:underline">Farg‘ona bizneslari Instagram’da: 53 ta sahifa tahlili</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ivory/75">Klinika, o‘quv markazi va restoranlarning sahifalari qanchalik faol, postlarda chaqiriq bormi — raqamlar bilan.</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-extrabold text-gold">Natijalarni ko‘rish<ArrowRight size={15} /></span>
            </a>
          </li>
        </ul>
      </section>
      <ClosingCta />
    </PublicLayout>
  )
}

export function BlogPostPage() {
  const { slug = '' } = useParams()
  const post = POSTS.find((p) => p.slug === slug)
  const [content, setContent] = useState(() => getContent(slug))
  // Odatda matn oldindan yuklangan (main.tsx). Bo'lmasa (sahifa ichidan o'tilganda) — shu yerda yuklanadi.
  useEffect(() => {
    if (!content && post) loadContent().then(() => setContent(getContent(slug))).catch(() => undefined)
  }, [content, post, slug])
  if (!post) return <NotFoundPage />
  const path = `/blog/${post.slug}/`
  if (!content) return <PublicLayout path={path}><PageHero path={path} kicker="Blog" title={post.h1} lead={post.lead} /></PublicLayout>
  return (
    <PublicLayout path={path}>
      <PageHero path={path} kicker="Blog" title={post.h1} lead={post.lead} />
      <article className="mx-auto max-w-[760px] px-5 py-10 sm:px-8 lg:py-14">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line pb-4 text-[14px] text-text-2">
          <a href={AUTHOR.url} className="font-bold text-ink underline-offset-2 hover:underline">{AUTHOR.name}</a>
          <span aria-hidden>·</span>
          <span>Chop etildi: <time dateTime={post.published}>{uzDate(post.published)}</time></span>
          {post.updated !== post.published && <><span aria-hidden>·</span><span>Yangilandi: <time dateTime={post.updated}>{uzDate(post.updated)}</time></span></>}
          <span aria-hidden>·</span>
          <span className="flex items-center gap-1"><Clock size={13} aria-hidden />{post.readMinutes} daqiqa</span>
        </div>
        <Blocks blocks={content.body} />
        {content.faq.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-3 font-display text-[clamp(22px,5.6vw,30px)] leading-tight font-bold">Ko‘p beriladigan savollar</h2>
            <div className="space-y-2">
              {content.faq.map(([q, a]) => (
                <details key={q} className="group rounded-2xl bg-white px-5 shadow-card">
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-[16px] font-bold">{q}<span aria-hidden className="faq-plus text-[22px] leading-none">+</span></summary>
                  <p className="pb-4 text-[16px] leading-relaxed text-text-2">{a}</p>
                </details>
              ))}
            </div>
          </section>
        )}
        <aside className="mt-12 rounded-[22px] bg-ivory p-5 sm:p-6">
          <b className="block font-display text-[16px]">Muallif: <a href={AUTHOR.url} className="underline-offset-2 hover:underline">{AUTHOR.name}</a></b>
          <p className="mt-1 text-[15px] leading-relaxed text-text-2">{AUTHOR.bio}</p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-text-2"><b className="text-ink">Qanday tayyorladik:</b> {AUTHOR.howMade}</p>
        </aside>
        {content.related.length > 0 && (
          <nav aria-label="Bog‘liq sahifalar" className="mt-10">
            <SectionTitle kicker="Davomi">Shu mavzuda</SectionTitle>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {content.related.map(([href, text]) => (
                <li key={href}><a href={href} className="flex min-h-[60px] items-center justify-between gap-3 rounded-2xl bg-white px-5 font-display text-[15.5px] font-bold shadow-card">{text}<ArrowRight size={17} className="shrink-0" /></a></li>
              ))}
            </ul>
          </nav>
        )}
        <div className="mt-10 flex flex-wrap gap-2.5">
          <CtaLink href="/#audit" dark>Sahifangizni bepul tekshirtiring<ArrowRight size={18} /></CtaLink>
          <CtaLink href="/blog/">Barcha maqolalar</CtaLink>
        </div>
      </article>
      <ClosingCta />
    </PublicLayout>
  )
}
