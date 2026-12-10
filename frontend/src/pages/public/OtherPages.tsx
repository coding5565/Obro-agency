import { ArrowRight, Check, MapPin, Minus } from 'lucide-react'
import { AuditForm } from '../landing/Landing'
import { EXTRA_TEXTS, INSTAGRAM, MAP, NOT_INCLUDED, PHONE, PHONE_TEXT, PLACE, PLAN, TARGET, TELEGRAM, TIERS } from './site'
import { InstagramIcon, SectionTitle, TelegramIcon, TierCard } from './bits'
import { ClosingCta, CtaLink, FaqList, PageHero, PublicLayout } from './PublicLayout'

// Narxlar, aloqa va «sahifa topilmadi». Narxlar tijoriy taklifdan (site.ts, TIERS).

type Cell = number | boolean | string

const ROWS: [string, (name: (typeof TIERS)[number]) => Cell][] = [
  ['Reels', (t) => t.reels],
  ['Post', (t) => t.post],
  ['Stories', (t) => t.stories],
  ['1 oylik kontent-reja', (t) => t.extras.includes(PLAN)],
  ['Target reklama sozlamalari', (t) => t.extras.includes(TARGET)],
  // Taklifda Standard'ga «Profilni optimallashtirish», Premium'ga «Profil va brend tahlili» yozilgan: bitta qatorda.
  ['Profil bilan ishlash', (t) => (t.extras.includes('Profil va brend tahlili') ? 'Profil va brend tahlili' : t.extras.includes('Profilni optimallashtirish') ? 'Optimallashtirish' : false)],
  ['Studiya (bonus)', (t) => t.studio],
  ['Shaxsiy kabinet', () => true],
]

function CellView({ value }: { value: Cell }) {
  if (value === true) return <><Check size={18} strokeWidth={3} className="mx-auto text-ok" aria-hidden /><span className="sr-only">bor</span></>
  if (value === false) return <><Minus size={18} className="mx-auto text-muted" aria-hidden /><span className="sr-only">yo‘q</span></>
  if (typeof value === 'string') return <span className="text-[13.5px] leading-snug font-bold">{value}</span>
  return <span className="num font-display text-[17px] font-bold">{value}</span>
}

export function PricesPage() {
  const path = '/narxlar/'
  return (
    <PublicLayout path={path}>
      <PageHero path={path} kicker="Oylik paketlar" lead="Narx — oyiga. Hamma tarifda: 1 oylik kontent-reja, target reklama sozlamalari va shaxsiy kabinet."
        title={<>SMM xizmati narxlari va <span className="serif text-[1.12em]">tariflar</span></>}>
        <CtaLink href="/#audit" dark>Bepul audit olish<ArrowRight size={18} /></CtaLink>
      </PageHero>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{TIERS.map((t) => <TierCard key={t.name} tier={t} />)}</div>
        <p className="mt-4 rounded-2xl bg-gold-soft p-4 text-[14px] leading-relaxed font-semibold">{NOT_INCLUDED}</p>
      </section>

      <section className="bg-ivory py-12 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <SectionTitle kicker="Solishtirish">Tariflar <span className="mark">yonma-yon</span></SectionTitle>
          <div className="relative overflow-x-auto rounded-[22px] bg-white shadow-card">
            <table className="w-full min-w-[620px] border-collapse text-[14.5px]">
              <caption className="sr-only">SMM tariflarini solishtirish: oyiga nechta Reels, post va stories, nima kiradi</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-4 text-left font-display text-[13px] font-bold text-text-2">Oyiga</th>
                  {TIERS.map((t) => (
                    <th key={t.name} scope="col" className={`p-4 text-center ${t.name === 'Standard' ? 'bg-gold-soft' : ''}`}>
                      <span className="block font-display text-[16px] font-bold">{t.name}</span>
                      <span className="num block text-[14px] font-bold text-text-2">${t.price}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, get]) => (
                  <tr key={label} className="border-b border-line-soft last:border-0">
                    <th scope="row" className="p-4 text-left font-semibold">{label}</th>
                    {TIERS.map((t) => <td key={t.name} className={`p-4 text-center ${t.name === 'Standard' ? 'bg-gold-soft/60' : ''}`}><CellView value={get(t)} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <SectionTitle kicker="Narx nimaga bog‘liq">Narxni nima <span className="serif text-[1.12em]">belgilaydi</span></SectionTitle>
        <ul className="mb-14 grid gap-3 md:grid-cols-3">
          <li className="rounded-[22px] bg-white p-5 shadow-card"><b className="block font-display text-[17px]">Kontent hajmi</b><span className="mt-1 block text-[15px] leading-relaxed text-text-2">Oyiga nechta Reels, post va stories chiqishi: Lite’da {TIERS[0].reels} ta Reels, Premium’da {TIERS[TIERS.length - 1].reels} ta.</span></li>
          <li className="rounded-[22px] bg-white p-5 shadow-card"><b className="block font-display text-[17px]">Qo‘shimcha ishlar</b><span className="mt-1 block text-[15px] leading-relaxed text-text-2">Profilni optimallashtirish (Standard), profil va brend tahlili (Premium), studiya bonusi (Standard va Premium).</span></li>
          <li className="rounded-[22px] bg-white p-5 shadow-card"><b className="block font-display text-[17px]">Alohida xarajatlar</b><span className="mt-1 block text-[15px] leading-relaxed text-text-2">Reklama budjeti to‘g‘ridan-to‘g‘ri Meta’ga to‘lanadi va narxga kirmaydi. Alohida syomka kuni, model va lokatsiya — kelishuv bo‘yicha.</span></li>
        </ul>
        <SectionTitle kicker="Qaysi biri sizga mos">Tarif <span className="serif text-[1.12em]">kimlar</span> uchun</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2">
          {TIERS.map((t) => (
            <li key={t.name} className="rounded-[22px] bg-white p-5 shadow-card">
              <span className="block text-[12.5px] font-semibold text-text-2">{t.stage}</span>
              <b className="block font-display text-[19px]">{t.name} — <span className="num">${t.price}</span> /oy</b>
              <p className="mt-2 text-[15px] leading-relaxed text-text-2">{t.forWhom}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ivory py-12 lg:py-20">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle kicker="Alohida kelishuv asosida">Qo‘shimcha <span className="mark">xizmatlar</span></SectionTitle>
            <ul className="grid grid-cols-2 gap-2">
              {EXTRA_TEXTS.map(([title, text]) => (
                <li key={title} className="rounded-2xl bg-white p-4"><b className="block font-display text-[15.5px] font-semibold">{title}</b><span className="text-[14px] text-text-2">{text}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <SectionTitle kicker="Savollar">Narx haqida <span className="serif text-[1.12em]">ochiq</span></SectionTitle>
            <FaqList keys={['basis', 'budget', 'shoot']} />
          </div>
        </div>
      </section>

      <ClosingCta />
    </PublicLayout>
  )
}

export function ContactPage() {
  const path = '/aloqa/'
  return (
    <PublicLayout path={path}>
      <PageHero path={path} kicker="Aloqa · Farg‘ona" lead="Qo‘ng‘iroq qiling yoki Telegram’da yozing. Bepul audit uchun formani to‘ldirsangiz, 2 ish kuni ichida sahifangizni tekshirib bog‘lanamiz."
        title={<>Biz bilan <span className="serif text-[1.12em]">bog‘lanish</span></>} />

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <h2 className="display text-[clamp(26px,6.4vw,40px)]">OBRO AGENCY</h2>
            <p className="mt-2 text-[15.5px] leading-relaxed text-text-2">SMM agentlik, Farg‘ona. Instagram uchun kontent, target reklama va tahlil.</p>
            <a href={`tel:${PHONE}`} className="num mt-5 block font-display text-[clamp(26px,7vw,44px)] leading-tight font-bold tracking-[-0.03em] whitespace-nowrap underline-offset-4 hover:underline">{PHONE_TEXT}</a>
            <ul className="mt-5 grid gap-2.5">
              <li><a href={TELEGRAM} target="_blank" rel="noreferrer" className="flex min-h-[68px] items-center gap-3.5 rounded-2xl bg-ink p-4 text-ivory"><TelegramIcon /><span><b className="block text-[15px]">@im_ibrokhimov</b><span className="text-[12.5px] text-ivory/70">Telegram</span></span></a></li>
              <li><a href={INSTAGRAM} target="_blank" rel="noreferrer" className="flex min-h-[68px] items-center gap-3.5 rounded-2xl bg-white p-4 shadow-card"><InstagramIcon /><span><b className="block text-[15px]">@obroagency</b><span className="text-[12.5px] text-text-2">Instagram: ishlarimiz</span></span></a></li>
              <li><a href={MAP} target="_blank" rel="noreferrer" className="flex min-h-[68px] items-center gap-3.5 rounded-2xl bg-white p-4 shadow-card"><MapPin size={20} /><span><b className="block text-[15px]">{PLACE}</b><span className="text-[12.5px] text-text-2">Xaritada ochish</span></span></a></li>
            </ul>
          </div>
          <div id="audit" className="scroll-mt-24">
            <h2 className="mb-4 font-display text-[22px] leading-tight font-bold">Bepul audit uchun so‘rov</h2>
            <AuditForm />
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}

export function NotFoundPage() {
  return (
    <PublicLayout path="/404/">
      <PageHero path="/404/" kicker="404" lead="Bu manzilda sahifa yo‘q yoki u ko‘chirilgan. Quyidagi sahifalardan birini oching."
        title={<>Sahifa <span className="serif text-[1.12em]">topilmadi</span></>}>
        <CtaLink href="/" dark>Bosh sahifa<ArrowRight size={18} /></CtaLink>
        <CtaLink href="/narxlar/">Narxlar</CtaLink>
        <CtaLink href="/xizmatlar/smm-xizmati/">SMM xizmati</CtaLink>
        <CtaLink href="/aloqa/">Aloqa</CtaLink>
      </PageHero>
      <ClosingCta />
    </PublicLayout>
  )
}
