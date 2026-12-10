import { ArrowRight, BarChart3, CalendarCheck, Check, Clapperboard, LayoutDashboard, Palette, Sparkles, Target, UserRoundCog } from 'lucide-react'
import type { ReactNode } from 'react'
import { AUDIENCE_GROUPS, FAQ_ITEMS, NOT_INCLUDED, STEP_TEXTS, TEAM, TIERS } from './site'
import { SectionTitle } from './bits'
import { ClosingCta, CtaLink, FaqList, PageHero, PublicLayout } from './PublicLayout'
import { RelatedPosts } from './RelatedPosts'

// Xizmat sahifalari. Matnlar faqat tijoriy taklif va landingdagi ma'lumotlardan: yangi va'da yoki raqam qo'shilmaydi.

function range(values: number[]) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  return min === max ? `${min}` : `${min}–${max}`
}

const PRICE_FROM = Math.min(...TIERS.map((t) => t.price))
const PRICE_TO = Math.max(...TIERS.map((t) => t.price))

function FeatureGrid({ items }: { items: [ReactNode, string, ReactNode][] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([icon, title, text]) => (
        <li key={title} className="flex gap-4 rounded-[22px] bg-white p-5 shadow-card">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold">{icon}</span>
          <span>
            <b className="block font-display text-[17px] leading-snug">{title}</b>
            <span className="mt-1 block text-[15px] leading-relaxed text-text-2">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

function Steps() {
  return (
    <ol className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
      {STEP_TEXTS.map(([title, text], i) => (
        <li key={title} className="flex gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink font-display text-[15px] font-bold text-gold">{i + 1}</span>
          <span>
            <b className="block font-display text-[17px] leading-snug">{title}</b>
            <span className="mt-0.5 block text-[15px] leading-relaxed text-text-2">{text}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

function Audience() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {AUDIENCE_GROUPS.map(([title, items]) => (
        <div key={title} className="rounded-[22px] bg-white p-5 shadow-card">
          <h3 className="font-display text-[18px] font-bold">{title}</h3>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {items.map((item) => <li key={item} className="rounded-full bg-gold-soft px-3 py-1.5 text-[14px] font-bold">{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}

function PriceStrip() {
  return (
    <div className="flex flex-col gap-4 rounded-[26px] bg-ink p-6 text-ivory sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div>
        <span className="mono block text-[11.5px] tracking-[0.16em] text-ivory/60 uppercase">Narx</span>
        <b className="mt-1 block font-display text-[clamp(24px,6vw,36px)] leading-tight">Oyiga ${PRICE_FROM} dan ${PRICE_TO} gacha</b>
        <span className="mt-1 block text-[15px] text-ivory/75">{TIERS.length} ta tarif: {TIERS.map((t) => t.name).join(', ')}.</span>
      </div>
      <a href="/narxlar/" className="inline-flex min-h-[54px] shrink-0 items-center gap-2 self-start rounded-full bg-gold px-6 text-[15.5px] font-extrabold text-ink sm:self-auto">Tariflarni ko‘rish<ArrowRight size={18} /></a>
    </div>
  )
}

export function SmmServicePage() {
  const path = '/xizmatlar/smm-xizmati/'
  const items: [ReactNode, string, ReactNode][] = [
    [<CalendarCheck key="1" size={22} />, 'Oylik kontent-reja', 'Har oy qaysi kuni nima chiqishi oldindan rejalanadi. Oy oxirida hisobot va keyingi oy rejasini birga tasdiqlaymiz.'],
    [<Clapperboard key="2" size={22} />, 'Reels, post va stories', `Oyiga ${range(TIERS.map((t) => t.reels))} ta Reels, ${range(TIERS.map((t) => t.post))} ta post va ${range(TIERS.map((t) => t.stories))} ta stories — tarifga qarab.`],
    [<Sparkles key="3" size={22} />, 'Syomka va montaj', 'Paketdagi kontent uchun oddiy syomkalar kiradi. Video olish va montajni jamoamiz qiladi.'],
    [<Palette key="4" size={22} />, 'Dizayn va matn', 'Post, stories va Reels uchun dizayn va matn — hammasi brendingizga mos.'],
    [<UserRoundCog key="5" size={22} />, 'Profilni optimallashtirish', 'Standard tarifida profilni optimallashtirish, Premium tarifida profil va brend tahlili.'],
    [<Target key="6" size={22} />, 'Target reklama sozlamalari', <>Har bir tarifga kiradi. Batafsil: <a href="/xizmatlar/target-reklama/" className="font-bold text-bronze underline underline-offset-2">target reklama</a>.</>],
  ]
  return (
    <PublicLayout path={path}>
      <PageHero path={path} kicker="Xizmat · Farg‘ona" lead="Kontent-reja, Reels, post va stories, syomka, dizayn va matn — hammasini jamoamiz qiladi. Siz esa har bir materialni chiqishidan oldin telefoningizdagi shaxsiy kabinetda ko‘rib tasdiqlaysiz."
        title={<>SMM xizmati: Instagram sahifangizni <span className="serif text-[1.12em]">to‘liq</span> yuritamiz</>}>
        <CtaLink href="/#audit" dark>Bepul audit olish<ArrowRight size={18} /></CtaLink>
        <CtaLink href="/narxlar/">Narxlarni ko‘rish</CtaLink>
      </PageHero>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <SectionTitle kicker="Xizmatga nima kiradi">Bir oyda <span className="mark">nima qilamiz</span></SectionTitle>
        <FeatureGrid items={items} />
      </section>

      <section className="bg-ivory py-12 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <SectionTitle kicker="Jarayon" sub={TEAM}>4 qadamda <span className="serif text-[1.12em]">natijaga</span></SectionTitle>
          <Steps />
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <SectionTitle kicker="Bizning farqimiz" sub="Siz «jamoa nima qilyapti?» deb so‘rab yurmaysiz: hammasi telefoningizdagi kabinetda.">Hammasi <span className="mark">ko‘z oldingizda</span></SectionTitle>
        <ul className="grid gap-3 md:grid-cols-3">
          {[
            [<CalendarCheck key="c" size={20} />, 'Kontent kalendari', 'Qaysi kuni nima chiqishi oldindan ko‘rinadi.'],
            [<Check key="t" size={20} />, 'Tasdiqlash', 'Har bir video va dizaynni chiqishidan oldin o‘zingiz ko‘rib tasdiqlaysiz.'],
            [<BarChart3 key="h" size={20} />, 'Hisobot va natijalar', 'Oylik hisobot, ko‘rsatkichlar, reklama natijalari va lidlar.'],
          ].map(([icon, title, text]) => (
            <li key={title as string} className="flex gap-4 rounded-[22px] bg-gold-soft p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white">{icon}</span>
              <span><b className="block font-display text-[17px]">{title}</b><span className="text-[15px] leading-relaxed text-text-2">{text}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ivory py-12 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <SectionTitle kicker="Kimlar uchun">Mijozi Instagram’da bo‘lgan <span className="serif text-[1.12em]">har bir</span> biznes uchun</SectionTitle>
          <Audience />
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <PriceStrip />
        <div className="mt-12 max-w-[820px]">
          <SectionTitle kicker="Savollar">Ochiq <span className="serif text-[1.12em]">gaplashamiz</span></SectionTitle>
          <FaqList keys={['basis', 'shoot', 'cabinet', 'timing', 'guarantee']} />
        </div>
      </section>

      <RelatedPosts hub="smm" />
      <ClosingCta />
    </PublicLayout>
  )
}

export function TargetServicePage() {
  const path = '/xizmatlar/target-reklama/'
  const items: [ReactNode, string, ReactNode][] = [
    [<Target key="1" size={22} />, 'Reklamani sozlash', 'Instagram va Facebook’dagi reklamani biznesingiz va auditoriyangizga qarab sozlaymiz.'],
    [<Sparkles key="2" size={22} />, STEP_TEXTS[2][0], STEP_TEXTS[2][1]],
    [<BarChart3 key="3" size={22} />, STEP_TEXTS[3][0], STEP_TEXTS[3][1]],
    [<LayoutDashboard key="4" size={22} />, 'Natija kabinetda', 'Reklama natijalari, murojaatlar va oylik hisobot telefoningizdagi shaxsiy kabinetda ko‘rinadi.'],
  ]
  return (
    <PublicLayout path={path}>
      <PageHero path={path} kicker="Xizmat · Farg‘ona" lead="Reklamani sozlaymiz, turli kreativlarni sinab, eng samarali auditoriyani topamiz. Ko‘rishlar, murojaatlar va xarajatlarni kuzatib, natijani kabinetda ko‘rsatamiz."
        title={<>Target reklama: Instagram va Facebook’da <span className="serif text-[1.12em]">mijoz</span> topish</>}>
        <CtaLink href="/#audit" dark>Bepul audit olish<ArrowRight size={18} /></CtaLink>
        <CtaLink href="/narxlar/">Narxlarni ko‘rish</CtaLink>
      </PageHero>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <SectionTitle kicker="Nima qilamiz">Reklama — <span className="mark">tizim bilan</span></SectionTitle>
        <FeatureGrid items={items} />
      </section>

      <section className="bg-ivory py-12 lg:py-20">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionTitle kicker="Reklama budjeti">Pul to‘g‘ridan-to‘g‘ri <span className="mark">Meta’ga</span></SectionTitle>
            <p className="text-[16px] leading-relaxed">{FAQ_ITEMS.budget[1]}</p>
            <p className="mt-4 rounded-2xl bg-gold-soft p-4 text-[14.5px] leading-relaxed font-semibold">{NOT_INCLUDED}</p>
          </div>
          <div>
            <SectionTitle kicker="Qaysi tarifda">Target sozlamalari <span className="serif text-[1.12em]">har bir</span> tarifga kiradi</SectionTitle>
            <p className="text-[16px] leading-relaxed">Lite’dan Premium’gacha hamma tarifda target reklama sozlamalari bor. Kontent ham, reklama ham bitta jamoada: {TEAM.replace('Jamoa: ', '').replace(/\.$/, '')}.</p>
            <a href="/xizmatlar/smm-xizmati/" className="mt-5 inline-flex min-h-11 items-center gap-2 font-extrabold text-bronze underline underline-offset-2">SMM xizmati haqida<ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <SectionTitle kicker="Jarayon">4 qadamda <span className="serif text-[1.12em]">natijaga</span></SectionTitle>
        <Steps />
        <div className="mt-12"><PriceStrip /></div>
        <div className="mt-12 max-w-[820px]">
          <SectionTitle kicker="Savollar">Ochiq <span className="serif text-[1.12em]">gaplashamiz</span></SectionTitle>
          <FaqList keys={['guarantee', 'budget', 'timing', 'cabinet']} />
        </div>
      </section>

      <RelatedPosts hub="target" />
      <ClosingCta />
    </PublicLayout>
  )
}
