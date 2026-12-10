import { ArrowRight, ChevronRight, LogIn, Menu, Plus, X } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../../shared/auth/AuthProvider'
import { TargetMark } from '../../shared/ui/Logo'
import { FAQ_ITEMS, PHONE, PHONE_TEXT, TELEGRAM, pageMeta } from './site'
import type { FaqKey } from './site'
import { ContactDock, Kicker, SiteFooter, TelegramIcon } from './bits'
import { useSiteChrome } from './useSiteChrome'
import '../landing/landing.css'

// Ichki ommaviy sahifalar (xizmatlar, narxlar, aloqa) uchun umumiy ramka: landing bilan bir xil uslub.
// Sahifalar orasidagi havolalar oddiy <a>: har sahifa o'zining tayyor HTML'i va sarlavhasi bilan ochiladi.
const NAV: [string, string][] = [
  ['/xizmatlar/smm-xizmati/', 'SMM xizmati'],
  ['/xizmatlar/target-reklama/', 'Target reklama'],
  ['/narxlar/', 'Narxlar'],
  ['/aloqa/', 'Aloqa'],
]

export function PublicLayout({ path, children }: { path: string; children: ReactNode }) {
  const { user } = useAuth()
  const [menu, setMenu] = useState(false)
  useSiteChrome(path)
  const cabinet = user ? (user.is_client ? '/portal' : '/app') : '/login'
  return (
    <div className="landing min-h-screen bg-paper pb-[76px] text-ink lg:pb-0">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line-soft bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex h-[60px] max-w-[1240px] items-center justify-between gap-2 pr-3 pl-4 sm:px-8">
          <a href="/" aria-label="OBRO AGENCY, bosh sahifa" className="flex min-h-11 items-center gap-2 font-display text-[12.5px] font-bold whitespace-nowrap sm:text-[14px]">
            <TargetMark size={24} color="#121210" />OBRO AGENCY
          </a>
          <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Asosiy menyu">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} aria-current={href === path ? 'page' : undefined}
                className={`text-[14px] font-bold transition-colors hover:text-ink ${href === path ? 'text-ink underline decoration-gold decoration-[3px] underline-offset-[6px]' : 'text-text-2'}`}>{label}</a>
            ))}
            <a href="/#audit" className="text-[14px] font-bold text-text-2 transition-colors hover:text-ink">Bepul audit</a>
          </nav>
          <div className="flex items-center gap-1.5">
            <a href={`tel:${PHONE}`} className="num hidden min-h-11 items-center px-3 text-[14px] font-bold xl:flex">{PHONE_TEXT}</a>
            <Link to={cabinet} className="inline-flex min-h-11 items-center gap-1.5 rounded-[14px] bg-ink px-3.5 text-[13.5px] font-extrabold text-ivory active:scale-[0.97] sm:px-5">
              <LogIn size={15} />{user ? 'Kabinet' : 'Login'}
            </Link>
            <button type="button" onClick={() => setMenu(!menu)} aria-label={menu ? 'Menyuni yopish' : 'Menyuni ochish'} aria-expanded={menu} className="grid h-11 w-11 place-items-center rounded-[14px] bg-ivory lg:hidden">
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="border-t border-line-soft px-5 py-1.5 sm:px-8 lg:hidden" aria-label="Mobil menyu">
            {[['/', 'Bosh sahifa'], ...NAV, ['/#audit', 'Bepul audit']].map(([href, label]) => (
              <a key={href} href={href} className="flex min-h-12 items-center justify-between text-[16px] font-bold">{label}<ArrowRight size={16} /></a>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <SiteFooter />
      <ContactDock />
    </div>
  )
}

// Sahifa boshi: non yo'li (breadcrumb), sarlavha va qisqa izoh.
export function PageHero({ path, kicker, title, lead, children }: { path: string; kicker: string; title: ReactNode; lead: string; children?: ReactNode }) {
  const crumb = pageMeta(path).crumb
  const parent = path.startsWith('/xizmatlar/') ? 'Xizmatlar' : null
  return (
    <section className="relative isolate overflow-hidden bg-gold text-ink">
      <TargetMark size={420} color="#121210" className="pointer-events-none absolute -top-24 -right-44 -z-10 opacity-[0.07] sm:-right-24" />
      <div className="mx-auto max-w-[1240px] px-5 pt-[calc(env(safe-area-inset-top)+84px)] pb-10 sm:px-8 lg:pt-[calc(env(safe-area-inset-top)+116px)] lg:pb-16">
        <nav aria-label="Siz shu yerdasiz" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1 text-[13px] font-bold text-ink/70">
            <li><a href="/" className="underline-offset-2 hover:underline">Bosh sahifa</a></li>
            {parent && <li className="flex items-center gap-1"><ChevronRight size={14} aria-hidden /><a href="/#xizmatlar" className="underline-offset-2 hover:underline">{parent}</a></li>}
            {crumb && <li className="flex items-center gap-1 text-ink" aria-current="page"><ChevronRight size={14} aria-hidden />{crumb}</li>}
          </ol>
        </nav>
        <Kicker>{kicker}</Kicker>
        <h1 className="display max-w-[900px] text-[clamp(32px,8.4vw,72px)]">{title}</h1>
        <p className="mt-4 max-w-[640px] text-[16.5px] leading-[1.5] font-semibold sm:text-[19px]">{lead}</p>
        {children && <div className="mt-6 flex flex-wrap gap-2.5">{children}</div>}
      </div>
    </section>
  )
}

export function CtaLink({ href, dark, children }: { href: string; dark?: boolean; children: ReactNode }) {
  return (
    <a href={href} className={`inline-flex min-h-[54px] items-center gap-2.5 rounded-full px-6 text-[15.5px] font-extrabold active:scale-[0.97] ${dark ? 'bg-ink text-ivory' : 'bg-white text-ink'}`}>
      {children}
    </a>
  )
}

export function FaqList({ keys }: { keys: FaqKey[] }) {
  return (
    <div className="space-y-2">
      {keys.map((key) => {
        const [q, a] = FAQ_ITEMS[key]
        return (
          <details key={key} className="group rounded-2xl bg-white px-5">
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-[15.5px] font-bold">
              {q}<Plus size={19} className="faq-plus shrink-0" />
            </summary>
            <p className="pb-4 text-[15px] leading-relaxed text-text-2">{a}</p>
          </details>
        )
      })}
    </div>
  )
}

// Sahifa oxiridagi chaqiriq: avval bepul audit, keyin aniq taklif.
export function ClosingCta() {
  return (
    <section className="relative isolate overflow-hidden bg-gold py-12 text-ink lg:py-16">
      <TargetMark size={440} color="#121210" className="pointer-events-none absolute -right-40 -bottom-40 -z-10 opacity-10" />
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <h2 className="display max-w-[760px] text-[clamp(28px,7.6vw,56px)]">Avval bepul audit — keyin <span className="serif text-[1.12em]">aniq</span> taklif</h2>
        <p className="mt-3 max-w-[620px] text-[16px] leading-relaxed font-semibold">Instagram sahifangizni 5 yo‘nalishda tekshiramiz: profil, kontent, faollik, reklama va sotuvga yo‘l. 2 ish kunida 1 betlik hisobot beramiz.</p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <CtaLink href="/#audit" dark>Bepul audit olish<ArrowRight size={18} /></CtaLink>
          <a href={TELEGRAM} target="_blank" rel="noreferrer" className="inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-white px-6 text-[15.5px] font-extrabold active:scale-[0.97]"><TelegramIcon size={18} />Telegram’da yozish</a>
        </div>
      </div>
    </section>
  )
}
