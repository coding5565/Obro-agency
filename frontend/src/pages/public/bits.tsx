import { ArrowRight, CalendarCheck, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { TargetMark } from '../../shared/ui/Logo'
import { FOOTER_LINKS, INSTAGRAM, PHONE, PHONE_TEXT, PLACE, PLAN, TARGET, TELEGRAM, telegramFor } from './site'
import type { Tier } from './site'

// Landing va ichki ommaviy sahifalar uchun umumiy bo'laklar.

export function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function TelegramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
      <path d="M21.5 4 2.8 11.2c-.6.2-.6 1 0 1.2l4.7 1.6 1.8 5.6c.2.5.8.6 1.1.3l2.7-2.5 4.8 3.5c.5.3 1.1.1 1.2-.5L22.3 4.8c.1-.6-.4-1-.8-.8Z" />
      <path d="m7.5 14 10-6.5-7 7.8" />
    </svg>
  )
}

export function Kicker({ children }: { children: ReactNode }) {
  return <div className="mono mb-3 text-[11.5px] tracking-[0.16em] text-text-2 uppercase">{children}</div>
}

export function SectionTitle({ kicker, children, sub }: { kicker: string; children: ReactNode; sub?: string }) {
  return (
    <div className="mb-7 max-w-[680px]">
      <Kicker>{kicker}</Kicker>
      <h2 className="display text-[clamp(30px,8vw,56px)]">{children}</h2>
      {sub && <p className="mt-3 text-[16px] leading-relaxed text-text-2">{sub}</p>}
    </div>
  )
}

// Pastki qism: nom, manzil va telefon oddiy matn bo'lib turadi (qidiruv tizimlari shuni o'qiydi).
export function SiteFooter() {
  return (
    <footer className="bg-ink text-ivory/70">
      <div className="mx-auto grid max-w-[1240px] gap-7 px-5 py-9 text-[14px] sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <a href="/" className="flex min-h-11 items-center gap-2 font-display text-[14px] font-bold text-ivory"><TargetMark size={22} />OBRO AGENCY</a>
          <p className="mt-2 leading-relaxed">SMM agentlik, Farg‘ona. Instagram uchun kontent, target reklama va tahlil.</p>
        </div>
        <nav aria-label="Sahifalar">
          <b className="mb-2 block font-display text-[13px] text-ivory">Sahifalar</b>
          <ul className="grid grid-cols-2 gap-x-4 md:grid-cols-1">
            {FOOTER_LINKS.map(([href, label]) => <li key={href}><a href={href} className="flex min-h-10 items-center hover:text-ivory">{label}</a></li>)}
          </ul>
        </nav>
        <address className="not-italic">
          <b className="mb-2 block font-display text-[13px] text-ivory">Aloqa</b>
          <a href={`tel:${PHONE}`} className="num flex min-h-10 items-center font-bold text-ivory">{PHONE_TEXT}</a>
          <a href={TELEGRAM} target="_blank" rel="noreferrer" className="flex min-h-10 items-center hover:text-ivory">Telegram: @im_ibrokhimov</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="flex min-h-10 items-center hover:text-ivory">Instagram: @obroagency</a>
          <span className="flex min-h-10 items-center">{PLACE}</span>
        </address>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-white/10 px-5 py-4 text-[13px] sm:px-8">
        <span>© {__BUILD_YEAR__} OBRO AGENCY</span>
        <Link to="/jamoa" className="flex min-h-11 items-center hover:text-ivory">Jamoa uchun</Link>
      </div>
    </footer>
  )
}

// Telefonda doim ko'rinadigan aloqa paneli va kompyuterdagi Telegram tugmasi.
export function ContactDock() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-line-soft bg-white/95 p-2.5 pb-[max(10px,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <a href={`tel:${PHONE}`} className="flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] bg-gold text-[15px] font-extrabold active:scale-[0.98]"><Phone size={17} />Qo‘ng‘iroq</a>
        <a href={TELEGRAM} target="_blank" rel="noreferrer" className="flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] bg-ink text-[15px] font-extrabold text-ivory active:scale-[0.98]"><TelegramIcon size={18} />Telegram</a>
      </div>
      <a href={TELEGRAM} target="_blank" rel="noreferrer" aria-label="Telegram’da yozish" className="fixed right-6 bottom-6 z-30 hidden h-14 w-14 place-items-center rounded-full bg-gold text-ink ring-2 ring-ink/15 shadow-[0_14px_32px_-10px_rgb(18_18_16/0.6)] transition-transform duration-200 hover:scale-105 lg:grid">
        <TelegramIcon size={22} />
      </a>
    </>
  )
}

// Tarif kartochkasi: ixcham. Hamma tarifda bor narsalar bir marta, bo'lim tagida yoziladi.
export function TierCard({ tier, onCalendar }: { tier: Tier; onCalendar?: () => void }) {
  const best = tier.name === 'Standard'
  const tags = [...tier.extras.map((e) => (e === TARGET ? 'Target sozlash' : e === PLAN ? 'Kontent-reja' : e)), ...(tier.studio ? ['Bonus: studiya'] : [])]
  return (
    <article className={`relative flex flex-col rounded-[22px] p-4 sm:p-5 ${best ? 'bg-ink text-ivory ring-4 ring-gold' : 'bg-white shadow-card'}`}>
      <div className="flex items-start justify-between gap-3 sm:flex-col sm:gap-2">
        <div className="min-w-0">
          <span className={`block text-[12px] font-semibold ${best ? 'text-ivory/70' : 'text-text-2'}`}>{tier.stage}</span>
          <h3 className="font-display text-[20px] leading-tight font-bold">{tier.name}</h3>
        </div>
        <div className="shrink-0 text-right sm:text-left">
          {best && <span className="mb-1 inline-block rounded-full bg-gold px-2.5 py-1 text-[11px] font-extrabold text-ink sm:absolute sm:top-4 sm:right-4 sm:mb-0">Tavsiya etamiz</span>}
          <div><span className="display text-[30px]">${tier.price}</span><span className={`text-[13px] font-bold ${best ? 'text-ivory/70' : 'text-text-2'}`}> /oy</span></div>
        </div>
      </div>
      <div className={`mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[14.5px] font-bold ${best ? '' : 'text-ink'}`}>
        <span>{tier.reels} Reels</span><span className="opacity-40">·</span>
        <span>{tier.post} post</span><span className="opacity-40">·</span>
        <span>{tier.stories} stories</span>
      </div>
      {tags.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span key={tag} className={`rounded-full px-2.5 py-1 text-[12px] font-bold ${best ? 'bg-gold text-ink' : 'bg-gold-soft'}`}>{tag}</span>
          ))}
        </div>
      )}
      <div className={`mt-4 grid gap-2 sm:mt-auto sm:pt-4 ${onCalendar ? 'grid-cols-2 lg:grid-cols-1' : 'grid-cols-1'}`}>
        {onCalendar && (
          <button type="button" onClick={onCalendar}
            className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-3 text-[13.5px] font-bold whitespace-nowrap ${best ? 'bg-white/10 text-ivory' : 'bg-ivory'}`}>
            <CalendarCheck size={15} />Oyni ko‘rish
          </button>
        )}
        <a href={telegramFor(tier.name)} target="_blank" rel="noreferrer"
          className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-3 text-[13.5px] font-extrabold active:scale-[0.97] ${best ? 'bg-gold text-ink' : 'bg-ink text-ivory'}`}>
          Tanlash<ArrowRight size={15} />
        </a>
      </div>
    </article>
  )
}
