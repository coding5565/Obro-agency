import { ArrowRight, BarChart3, Camera, Clapperboard, Palette, ShieldCheck, Target } from 'lucide-react'
import type { ReactNode } from 'react'
import { SectionTitle } from './bits'
import { ClosingCta, CtaLink, PageHero, PublicLayout } from './PublicLayout'
import { INCLUDED, RESEARCH_PATH } from './research'
import { ABOUT_PATH, STEP_TEXTS } from './site'

// «Biz haqimizda»: kim, qanday va nima uchun ishlaydi (Google'ning «Who, How, Why» tavsiyasi).
// Jamoa a'zolarining ismlari va rasmlari egasi ruxsat bergach qo'shiladi; hozircha rollar bilan.

const ROLES: [ReactNode, string, string][] = [
  [<Target key="s" size={22} />, 'SMM menejer', 'Strategiya, kontent-reja, matnlar va target reklama. Mijoz bilan asosiy aloqa va oylik hisobot.'],
  [<Clapperboard key="v" size={22} />, 'Videograf-mobilograf', 'Reels va videolar uchun syomka: biznesingiz jarayoni, jamoasi va mahsuloti.'],
  [<Palette key="d" size={22} />, 'Dizayner-montajyor', 'Post va stories dizayni, video montaj — hammasi brendingizga mos.'],
]

export function AboutPage() {
  const path = ABOUT_PATH
  return (
    <PublicLayout path={path}>
      <PageHero path={path} kicker="Biz haqimizda · Farg‘ona"
        title={<>OBRO AGENCY — Farg‘onadagi <span className="serif text-[1.12em]">SMM</span> agentlik</>}
        lead="Bizneslarga Instagram orqali mijoz topishga yordam beramiz: kontent, target reklama va tahlil — bitta tizimda. Har bir ish mijozning telefonidagi shaxsiy kabinetda ko‘rinib turadi.">
        <CtaLink href="/#audit" dark>Bepul audit olish<ArrowRight size={18} /></CtaLink>
        <CtaLink href="/aloqa/">Aloqa</CtaLink>
      </PageHero>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <SectionTitle kicker="Kim" sub="Har bir mijoz bilan uch kishilik jamoa ishlaydi.">Jamoa</SectionTitle>
        <ul className="grid gap-3 md:grid-cols-3">
          {ROLES.map(([icon, title, text]) => (
            <li key={title} className="rounded-[22px] bg-white p-5 shadow-card">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold">{icon}</span>
              <h2 className="mt-4 font-display text-[19px] font-bold">{title}</h2>
              <p className="mt-1 text-[15px] leading-relaxed text-text-2">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ivory py-12 lg:py-20">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle kicker="Qanday">Ish jarayoni</SectionTitle>
            <ol className="space-y-4">
              {STEP_TEXTS.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink font-display text-[14px] font-bold text-gold">{i + 1}</span>
                  <span><b className="block font-display text-[16.5px]">{title}</b><span className="text-[15px] leading-relaxed text-text-2">{text}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionTitle kicker="Nima uchun">Qoidalarimiz</SectionTitle>
            <ul className="space-y-3 text-[15.5px] leading-relaxed">
              <li className="flex gap-3"><ShieldCheck size={20} className="mt-0.5 shrink-0" /><span><b>Tasdiqlanmagan raqam yozmaymiz.</b> Saytda ham, hisobotda ham faqat o‘lchangan natija. Savdo sonini kafolatlamaymiz — murojaatlar oqimi va narxini ochiq ko‘rsatamiz.</span></li>
              <li className="flex gap-3"><Camera size={20} className="mt-0.5 shrink-0" /><span><b>Har bir material sizning ruxsatingiz bilan chiqadi.</b> Video va dizaynni kabinetda ko‘rib tasdiqlaysiz.</span></li>
              <li className="flex gap-3"><BarChart3 size={20} className="mt-0.5 shrink-0" /><span><b>O‘zimiz o‘rganamiz.</b> {INCLUDED} ta Farg‘ona biznesining Instagram sahifasini tahlil qildik — <a href={RESEARCH_PATH} className="font-bold text-bronze underline underline-offset-2">tadqiqot natijalari</a>.</span></li>
            </ul>
            <div className="mt-8 rounded-[22px] bg-white p-5 shadow-card">
              <b className="block font-display text-[16px]">Blog va tadqiqot qanday tayyorlanadi</b>
              <p className="mt-1 text-[15px] leading-relaxed text-text-2">Maqolalar jamoamizning ish materiallari (seminar, audit, ish jarayoni) asosida yoziladi. Matnni tayyorlashda sun’iy intellekt yordamidan foydalanamiz; har bir raqam va da’vo manbasi bilan tekshiriladi. Xato topsangiz, <a href="/aloqa/" className="font-bold text-bronze underline underline-offset-2">bizga yozing</a> — tuzatamiz.</p>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </PublicLayout>
  )
}
