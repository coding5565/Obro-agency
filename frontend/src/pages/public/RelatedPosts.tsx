import { ArrowRight } from 'lucide-react'
import { SectionTitle } from './bits'
import { POSTS } from './blogPosts'
import { RESEARCH_PATH } from './research'

// Xizmat sahifasi ostidagi «Foydali maqolalar»: shu xizmatga bog'liq blog maqolalari va tadqiqot.
export function RelatedPosts({ hub }: { hub: 'smm' | 'target' }) {
  const posts = POSTS.filter((post) => post.hub === hub)
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-16">
      <SectionTitle kicker="Blog">Foydali <span className="mark">maqolalar</span></SectionTitle>
      <ul className="grid gap-2.5 md:grid-cols-2">
        {posts.map((post) => (
          <li key={post.slug}><a href={`/blog/${post.slug}/`} className="flex min-h-[64px] items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3 font-display text-[15.5px] leading-snug font-bold shadow-card">{post.h1}<ArrowRight size={17} className="shrink-0" /></a></li>
        ))}
        <li><a href={RESEARCH_PATH} className="flex min-h-[64px] items-center justify-between gap-3 rounded-2xl bg-ink px-5 py-3 font-display text-[15.5px] leading-snug font-bold text-ivory">Tadqiqot: Farg‘ona bizneslari Instagram’da (53 ta sahifa)<ArrowRight size={17} className="shrink-0" /></a></li>
      </ul>
    </section>
  )
}
