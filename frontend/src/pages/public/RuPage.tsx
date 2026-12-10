import { ArrowRight, BarChart3, CalendarCheck, Check, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { TargetMark } from '../../shared/ui/Logo'
import { InstagramIcon, Kicker, TelegramIcon } from './bits'
import { RU } from './ru'
import { INSTAGRAM, PHONE, PHONE_TEXT, PLAN, TARGET, TELEGRAM, TIERS } from './site'
import { useSiteChrome } from './useSiteChrome'
import '../landing/landing.css'

// Ruscha sahifa: Farg‘onada ruscha qidiradiganlar uchun bitta to'liq sahifa (xizmatlar, tariflar, savollar, aloqa).
// Matnlar ru.ts da. O'zbekcha bosh sahifa bilan hreflang orqali bog'langan (scripts/prerender.mjs).

const TG = `${TELEGRAM}?text=${encodeURIComponent(RU.telegramText)}`

function H2({ kicker, children, sub }: { kicker: string; children: ReactNode; sub?: string }) {
  return (
    <div className="mb-7 max-w-[720px]">
      <Kicker>{kicker}</Kicker>
      <h2 className="display text-[clamp(28px,7.4vw,52px)]">{children}</h2>
      {sub && <p className="mt-3 text-[16px] leading-relaxed text-text-2">{sub}</p>}
    </div>
  )
}

export function RuPage() {
  useSiteChrome('/ru/')
  return (
    <div lang="ru" className="landing min-h-screen bg-paper pb-[76px] text-ink lg:pb-0">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line-soft bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex h-[60px] max-w-[1240px] items-center justify-between gap-2 pr-3 pl-4 sm:px-8">
          <a href="/ru/" aria-label="OBRO AGENCY" className="flex min-h-11 items-center gap-2 font-display text-[12.5px] font-bold whitespace-nowrap sm:text-[14px]"><TargetMark size={24} color="#121210" />OBRO AGENCY</a>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Меню">
            {[['#uslugi', 'Услуги'], ['#tarify', 'Тарифы'], ['#voprosy', 'Вопросы'], ['#kontakty', 'Контакты']].map(([href, label]) => <a key={href} href={href} className="text-[14px] font-bold text-text-2 hover:text-ink">{label}</a>)}
          </nav>
          <div className="flex items-center gap-1.5">
            <a href="/" hrefLang="uz" lang="uz" className="inline-flex min-h-11 items-center rounded-[14px] bg-ivory px-3.5 text-[13.5px] font-extrabold">{RU.uzLink}</a>
            <a href={TG} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-[14px] bg-ink px-3.5 text-[13.5px] font-extrabold text-ivory sm:px-5"><TelegramIcon size={16} /><span className="hidden sm:inline">Telegram</span></a>
          </div>
        </div>
      </header>

      <main>
        <section className="relative isolate overflow-hidden bg-gold text-ink">
          <TargetMark size={460} color="#121210" className="pointer-events-none absolute -top-24 -right-44 -z-10 opacity-[0.07] sm:-right-24" />
          <div className="mx-auto max-w-[1240px] px-5 pt-[calc(env(safe-area-inset-top)+92px)] pb-12 sm:px-8 lg:pt-[calc(env(safe-area-inset-top)+124px)] lg:pb-16">
            <Kicker>{RU.kicker}</Kicker>
            <h1 className="display max-w-[980px] text-[clamp(32px,8.2vw,68px)]">{RU.h1}</h1>
            <p className="mt-4 max-w-[640px] text-[16.5px] leading-[1.5] font-semibold sm:text-[19px]">{RU.lead}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href={TG} target="_blank" rel="noreferrer" className="inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-ink px-6 text-[15.5px] font-extrabold text-ivory"><TelegramIcon size={18} />{RU.ctaTelegram}</a>
              <a href="#tarify" className="inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-white px-6 text-[15.5px] font-extrabold">{RU.ctaPrices}</a>
            </div>
          </div>
        </section>

        <section id="uslugi" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-12 sm:px-8 lg:py-20">
          <H2 kicker="Услуги">{RU.servicesTitle}</H2>
          <div className="grid gap-3 md:grid-cols-2">
            {RU.services.map((service) => (
              <article key={service.title} className="rounded-[22px] bg-white p-5 shadow-card sm:p-6">
                <h3 className="font-display text-[20px] font-bold">{service.title}</h3>
                <ul className="mt-3 space-y-2 text-[15.5px] leading-relaxed">
                  {service.items.map((item) => <li key={item} className="flex gap-2.5"><Check size={18} className="mt-1 shrink-0 text-ok" />{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-ivory py-12 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <H2 kicker="Процесс" sub={RU.team}>{RU.stepsTitle}</H2>
            <ol className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {RU.steps.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink font-display text-[15px] font-bold text-gold">{i + 1}</span>
                  <span><b className="block font-display text-[17px] leading-snug">{title}</b><span className="mt-0.5 block text-[15px] leading-relaxed text-text-2">{text}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="tarify" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-12 sm:px-8 lg:py-20">
          <H2 kicker="Пакеты на месяц" sub={RU.tariffsSub}>{RU.tariffsTitle}</H2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TIERS.map((tier) => {
              const best = tier.name === 'Standard'
              const tags = [...tier.extras.filter((e) => e !== TARGET && e !== PLAN).map((e) => RU.extras[e] ?? e), ...(tier.studio ? [RU.studio] : [])]
              return (
                <article key={tier.name} className={`relative flex flex-col rounded-[22px] p-5 ${best ? 'bg-ink text-ivory ring-4 ring-gold' : 'bg-white shadow-card'}`}>
                  <span className={`text-[12.5px] font-semibold ${best ? 'text-ivory/70' : 'text-text-2'}`}>{RU.tiers[tier.name].stage}</span>
                  <h3 className="font-display text-[20px] font-bold">{tier.name}</h3>
                  {best && <span className="absolute top-4 right-4 rounded-full bg-gold px-2.5 py-1 text-[11px] font-extrabold text-ink">{RU.recommended}</span>}
                  <div className="mt-2"><span className="display text-[30px]">${tier.price}</span><span className={`text-[13px] font-bold ${best ? 'text-ivory/70' : 'text-text-2'}`}> {RU.perMonth}</span></div>
                  <p className="mt-2 text-[14.5px] font-bold">{tier.reels} Reels · {tier.post} постов · {tier.stories} сторис</p>
                  {tags.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">{tags.map((tag) => <span key={tag} className={`rounded-full px-2.5 py-1 text-[12px] font-bold ${best ? 'bg-gold text-ink' : 'bg-gold-soft'}`}>{tag}</span>)}</div>}
                  <p className={`mt-3 text-[14px] leading-relaxed ${best ? 'text-ivory/80' : 'text-text-2'}`}>{RU.tiers[tier.name].forWhom}</p>
                  <div className="mt-auto pt-4"><a href={TG} target="_blank" rel="noreferrer" className={`flex min-h-11 items-center justify-center gap-1.5 rounded-full px-3 text-[13.5px] font-extrabold ${best ? 'bg-gold text-ink' : 'bg-ink text-ivory'}`}>{RU.choose}<ArrowRight size={15} /></a></div>
                </article>
              )
            })}
          </div>
          <p className="mt-4 rounded-2xl bg-gold-soft p-4 text-[14px] leading-relaxed font-semibold">{RU.notIncluded}</p>
        </section>

        <section className="bg-ivory py-12 lg:py-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <H2 kicker="Наше отличие" sub={RU.cabinetSub}>{RU.cabinetTitle}</H2>
            <ul className="grid gap-3 md:grid-cols-3">
              {RU.cabinet.map(([title, text], i) => (
                <li key={title} className="flex gap-4 rounded-[22px] bg-white p-5 shadow-card">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-soft">{[<CalendarCheck key="c" size={20} />, <Check key="t" size={20} />, <BarChart3 key="h" size={20} />][i]}</span>
                  <span><b className="block font-display text-[17px]">{title}</b><span className="text-[15px] leading-relaxed text-text-2">{text}</span></span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <H2 kicker="Сферы">{RU.audienceTitle}</H2>
              <div className="grid gap-3 md:grid-cols-3">
                {RU.audience.map(([title, items]) => (
                  <div key={title} className="rounded-[22px] bg-white p-5 shadow-card">
                    <h3 className="font-display text-[18px] font-bold">{title}</h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5">{items.map((item) => <li key={item} className="rounded-full bg-gold-soft px-3 py-1.5 text-[14px] font-bold">{item}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="voprosy" className="mx-auto max-w-[900px] scroll-mt-24 px-5 py-12 sm:px-8 lg:py-20">
          <H2 kicker="FAQ">{RU.faqTitle}</H2>
          <div className="space-y-2">
            {RU.faq.map(([q, a]) => (
              <details key={q} className="group rounded-2xl bg-white px-5 shadow-card">
                <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-[15.5px] font-bold">{q}<span aria-hidden className="faq-plus text-[22px] leading-none">+</span></summary>
                <p className="pb-4 text-[15px] leading-relaxed text-text-2">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="kontakty" className="relative isolate scroll-mt-24 overflow-hidden bg-gold py-12 text-ink lg:py-20">
          <TargetMark size={520} color="#121210" className="pointer-events-none absolute -right-48 -bottom-48 -z-10 opacity-10" />
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <Kicker>Контакты</Kicker>
            <h2 className="display max-w-[860px] text-[clamp(30px,8vw,64px)]">{RU.contactTitle}</h2>
            <p className="mt-3 max-w-[640px] text-[17px] font-bold">{RU.contactSub}</p>
            <a href={`tel:${PHONE}`} className="num mt-5 block font-display text-[clamp(24px,6.6vw,56px)] leading-tight font-bold tracking-[-0.03em] whitespace-nowrap">{PHONE_TEXT}</a>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
              <a href={TG} target="_blank" rel="noreferrer" className="flex min-h-[68px] items-center gap-3.5 rounded-2xl bg-ink p-4 text-ivory"><TelegramIcon /><span><b className="block text-[15px]">@im_ibrokhimov</b><span className="text-[12.5px] text-ivory/70">Telegram</span></span></a>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="flex min-h-[68px] items-center gap-3.5 rounded-2xl bg-white p-4"><InstagramIcon /><span><b className="block text-[15px]">@obroagency</b><span className="text-[12.5px] text-text-2">Instagram</span></span></a>
              <span className="flex min-h-[68px] items-center gap-3.5 rounded-2xl bg-white p-4"><MapPin size={20} /><span><b className="block text-[15px]">{RU.place}</b></span></span>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-ivory/70">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 text-[14px] sm:px-8">
          <span className="max-w-[520px]"><b className="font-display text-ivory">OBRO AGENCY</b> — {RU.footerAbout}</span>
          <span className="flex items-center gap-4"><a href="/" hrefLang="uz" lang="uz" className="flex min-h-11 items-center hover:text-ivory">{RU.uzLink}</a><span>© {__BUILD_YEAR__} OBRO AGENCY</span></span>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-line-soft bg-white/95 p-2.5 pb-[max(10px,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <a href={`tel:${PHONE}`} className="flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] bg-gold text-[15px] font-extrabold"><Phone size={17} />{RU.call}</a>
        <a href={TG} target="_blank" rel="noreferrer" className="flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] bg-ink text-[15px] font-extrabold text-ivory"><TelegramIcon size={18} />Telegram</a>
      </div>
    </div>
  )
}
