import { ArrowRight, BarChart3, CalendarCheck, Check, ChevronDown, Clapperboard, Clock, Copy, FileText, GraduationCap, HeartPulse, Image, LoaderCircle, LogIn, MapPin, Menu, Play, Plus, RotateCcw, ShieldCheck, Sparkles, Store, Target, UserRound, Video, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { ChangeEvent, CSSProperties, FormEvent, ReactNode } from 'react'
import { Link } from 'react-router'
import { ApiError, post } from '../../shared/api/client'
import { useAuth } from '../../shared/auth/AuthProvider'
import { InstallApp } from '../../shared/InstallApp'
import { TargetMark } from '../../shared/ui/Logo'
import { ContactDock, InstagramIcon, Kicker, SectionTitle, SiteFooter, TelegramIcon, TierCard } from '../public/bits'
import { useSiteChrome } from '../public/useSiteChrome'
import { AUDIENCE_GROUPS, EXTRA_TEXTS, FAQ_ITEMS, INSTAGRAM, MAP, PHONE, PHONE_TEXT, STEP_TEXTS, TELEGRAM, TIERS } from '../public/site'
import type { TierName } from '../public/site'
import './landing.css'

// Mijozga havola qilib yuboriladigan sahifa: telefonda oddiy, uzun, pastga suriladigan sahifa (slayd emas).
// Narx va xizmatlar tijoriy taklifdan (public/site.ts). Mijozlar soni yoki sharh kabi tasdiqlanmagan raqam yozilmaydi.

// Uchinchi qiymat: kompyuterdagi yuqori menyuda ham ko'rinadimi (joy tor, telefon menyusida hammasi bor).
const NAV: [string, string, boolean][] = [['#audit', 'Bepul audit', true], ['#tariflar', 'Tariflar', true], ['#xizmatlar', 'Nima qilamiz', true], ['#ishlar', 'Ishlarimiz', true], ['#kabinet', 'Kabinet', true], ['#savollar', 'Savollar', true], ['#aloqa', 'Aloqa', false], ['/blog/', 'Blog', false], ['/ru/', 'На русском', false]]

const STEP_ICONS = [<Target key="1" size={22} />, <Clapperboard key="2" size={22} />, <Sparkles key="3" size={22} />, <BarChart3 key="4" size={22} />]
const STEPS: [string, string, ReactNode][] = STEP_TEXTS.map(([title, text], i) => [title, text, STEP_ICONS[i]])

const EXTRA_ICONS = [<Video key="v" size={20} />, <UserRound key="m" size={20} />, <MapPin key="l" size={20} />, <Sparkles key="d" size={20} />]
const EXTRAS: { title: string; text: string; icon: ReactNode }[] = EXTRA_TEXTS.map(([title, text], i) => ({ title, text, icon: EXTRA_ICONS[i] }))

const FAQ: [string, string][] = [FAQ_ITEMS.basis, FAQ_ITEMS.budget, FAQ_ITEMS.shoot, FAQ_ITEMS.guarantee, FAQ_ITEMS.cabinet, FAQ_ITEMS.timing]

// Bepul audit: sahifa 5 yo'nalishda tekshiriladi.
const AUDIT_AREAS = ['Profil', 'Kontent', 'Faollik', 'Reklama', 'Sotuvga yo‘l']

const AUDIENCE_ICONS = [<GraduationCap key="t" size={22} />, <HeartPulse key="s" size={22} />, <Store key="x" size={22} />]
const AUDIENCE: { title: string; items: string[]; icon: ReactNode }[] = AUDIENCE_GROUPS.map(([title, items], i) => ({ title, items, icon: AUDIENCE_ICONS[i] }))

// Ishlarimiz. Faqat tasdiqlangan raqam yoziladi: null yoki bo'sh qiymat saytda ko'rinmaydi.
// Raqamlar aniq bo'lganda shu yerni to'ldiring (masalan reach: ['8 000', '42 000'], inquiries: 37).
interface CaseStudy {
  name: string
  meta: string
  task: string
  reels: number | null
  done: string[]
  reach: [string, string] | null
  inquiries: number | null
  followers: number | null
}

const CASES: CaseStudy[] = [
  { name: 'Yuksalish maktabi', meta: 'Farg‘ona · Basic tarif', task: '', reels: null, done: ['Kontent-reja', 'Target reklama'], reach: null, inquiries: null, followers: null },
]

function Hero() {
  const standard = TIERS.find((t) => t.name === 'Standard')!
  return (
    <section id="bosh" className="relative isolate overflow-hidden bg-gold text-ink">
      <TargetMark size={460} color="#121210" className="pointer-events-none absolute -top-24 -right-40 -z-10 opacity-[0.07] sm:-right-24" />
      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-5 pt-[calc(env(safe-area-inset-top)+80px)] pb-4 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pt-[calc(env(safe-area-inset-top)+120px)] lg:pb-16">
        <div>
          <h1 className="mono mb-3 text-[11px] tracking-[0.16em] uppercase sm:text-[12px]">SMM agentlik · Farg‘ona</h1>
          <p className="display text-[clamp(38px,11vw,96px)]">Mijozingiz<br /><span className="serif text-[1.14em]">nishonda.</span></p>
          <p className="mt-3 max-w-[520px] text-[16.5px] leading-[1.42] font-semibold sm:text-[19px]">
            Instagram uchun kontent, target reklama va tahlil — bitta tizimda. Har bir ishni telefoningizdagi shaxsiy kabinetda ko‘rib, tasdiqlab turasiz.
          </p>
          <ul className="mt-4 grid max-w-[520px] grid-cols-3 gap-2 text-center">
            {[['4 ta', 'tarif'], ['$500', 'dan, oyiga'], ['Shaxsiy', 'kabinet — har tarifda']].map(([big, small]) => (
              <li key={big} className="rounded-2xl bg-white/70 px-2 py-2.5">
                <b className="block font-display text-[clamp(15px,4.6vw,19px)] leading-none sm:text-[22px]">{big}</b>
                <span className="mt-1 block text-[12px] leading-tight font-semibold text-text-2">{small}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a href="#audit" className="inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-ink px-6 text-[15.5px] font-extrabold text-ivory active:scale-[0.97]">
              Bepul audit olish<ArrowRight size={18} />
            </a>
            <a href="#tariflar" className="inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-white px-5 text-[15.5px] font-extrabold active:scale-[0.97]">
              Tarif va narxlar
            </a>
          </div>
        </div>

        {/* Bir oy qanday ko'rinishi: aniq raqamlar bilan kichik kartochka */}
        <div className="hidden rounded-[28px] bg-white p-6 shadow-[0_24px_60px_-28px_rgb(18_18_16/0.45)] lg:block">
          <div className="flex items-center justify-between">
            <span className="font-display text-[15px] font-bold">Standard · 1 oy</span>
            <span className="rounded-full bg-ink px-3 py-1 text-[12px] font-bold text-gold">${standard.price}</span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {([['Reels', standard.reels, <Clapperboard key="r" size={18} />], ['Post', standard.post, <Image key="p" size={18} />], ['Stories', standard.stories, <Play key="s" size={18} />]] as [string, number, ReactNode][]).map(([label, n, icon]) => (
              <div key={label} className="rounded-2xl bg-ivory p-3">
                <span className="text-text-2">{icon}</span>
                <b className="mt-2 block font-display text-[30px] leading-none">{n}</b>
                <span className="text-[13px] font-semibold text-text-2">{label}</span>
              </div>
            ))}
          </div>
          <ul className="mt-4 space-y-2 text-[14px] font-semibold">
            {['Target reklama sozlamalari', 'Profilni optimallashtirish', 'Kabinetda tasdiqlash va hisobot'].map((line) => (
              <li key={line} className="flex items-center gap-2"><Check size={16} className="text-ok" />{line}</li>
            ))}
          </ul>
        </div>
      </div>
      <a href="#audit" className="scroll-cue mx-auto flex min-h-11 w-max items-center gap-1 pb-3 text-[13px] font-bold text-ink/75 lg:pb-8" aria-label="Pastga surib bepul audit haqida o‘qish">
        Pastga suring<ChevronDown size={20} />
      </a>
    </section>
  )
}

// Bepul audit formasi: so'rov CRM'ga «Yangi» bosqichdagi potensial mijoz bo'lib tushadi, rahbarlarga xabar boradi.
type AuditField = 'full_name' | 'phone' | 'instagram'
type AuditErrors = Partial<Record<AuditField | 'detail', string>>

const AUDIT_FIELDS: { key: AuditField; label: string; placeholder: string; type: string; inputMode?: 'tel' | 'text'; autoComplete: string; handle?: boolean }[] = [
  { key: 'full_name', label: 'Ismingiz', placeholder: 'Ismingiz', type: 'text', autoComplete: 'name' },
  { key: 'phone', label: 'Telefon', placeholder: '+998 90 123 45 67', type: 'tel', inputMode: 'tel', autoComplete: 'tel' },
  { key: 'instagram', label: 'Instagram sahifangiz', placeholder: '@sahifa_nomi', type: 'text', autoComplete: 'off', handle: true },
]

function fieldError(data: unknown, key: string) {
  const value = (data as Record<string, unknown>)?.[key]
  return Array.isArray(value) ? value.join(' ') : typeof value === 'string' ? value : undefined
}

export function AuditForm() {
  const [form, setForm] = useState({ full_name: '', phone: '', instagram: '', website: '' })
  const [errors, setErrors] = useState<AuditErrors>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [ready, setReady] = useState(false)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const set = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: e.target.value })

  // Forma tayyor HTML bilan JavaScript'dan oldin ko'rinadi. Shu paytda yozilgan qiymatlar yo'qolmasin:
  // sahifa «jonlanganda» ular formadan olinadi, tugma esa shundan keyingina ishlaydi.
  useEffect(() => {
    const el = formRef.current
    if (el) {
      const data = new FormData(el)
      const typed = (key: keyof typeof form) => String(data.get(key) ?? '')
      setForm((prev) => ({ full_name: typed('full_name') || prev.full_name, phone: typed('phone') || prev.phone, instagram: typed('instagram') || prev.instagram, website: typed('website') || prev.website }))
    }
    setReady(true)
  }, [])

  // Ekran o'qiydigan dastur uchun: xato bo'lsa birinchi xato maydonga, yuborilgach sarlavhaga o'tamiz.
  useEffect(() => {
    const first = AUDIT_FIELDS.find((field) => errors[field.key])
    if (first) document.getElementById(`audit-${first.key}`)?.focus()
  }, [errors])
  useEffect(() => { if (done) doneRef.current?.focus() }, [done])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const local: AuditErrors = {}
    if (!form.full_name.trim()) local.full_name = 'Ismingizni yozing.'
    if (form.phone.replace(/\D/g, '').length < 9) local.phone = 'Telefon raqamini to‘liq yozing.'
    if (!form.instagram.trim()) local.instagram = 'Instagram sahifangizni yozing.'
    setErrors(local)
    if (Object.keys(local).length) return
    setSending(true)
    try {
      await post('/public/audit/', form)
      setDone(true)
    } catch (error) {
      if (error instanceof ApiError && error.status === 400) {
        setErrors({ full_name: fieldError(error.data, 'full_name'), phone: fieldError(error.data, 'phone'),
          instagram: fieldError(error.data, 'instagram'), detail: fieldError(error.data, 'detail') })
      } else if (error instanceof ApiError && error.status === 429) {
        setErrors({ detail: 'So‘rov ko‘p bo‘lib ketdi. Birozdan keyin urinib ko‘ring yoki qo‘ng‘iroq qiling.' })
      } else {
        setErrors({ detail: 'Yuborib bo‘lmadi. Internetni tekshirib qayta urinib ko‘ring yoki qo‘ng‘iroq qiling.' })
      }
    } finally {
      setSending(false)
    }
  }

  if (done) {
    return (
      <div role="status" className="rounded-[26px] bg-white p-6 text-center shadow-card ring-2 ring-gold sm:p-8">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold"><Check size={30} strokeWidth={3} /></span>
        <h3 ref={doneRef} tabIndex={-1} className="mt-4 font-display text-[23px] leading-tight font-bold outline-none">So‘rovingiz qabul qilindi!</h3>
        <p className="mt-2 text-[15.5px] leading-relaxed text-text-2">
          {form.full_name.trim()}, 2 ish kuni ichida sahifangizni tekshirib, <b className="num whitespace-nowrap text-ink">{form.phone}</b> raqamiga bog‘lanamiz.
        </p>
        <a href={TELEGRAM} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-extrabold text-ivory">
          <TelegramIcon size={18} />Savol bo‘lsa, Telegram’da yozing
        </a>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="relative rounded-[26px] bg-white p-5 shadow-[0_24px_60px_-30px_rgb(18_18_16/0.45)] ring-2 ring-gold sm:p-7">
      <div className="mb-5 flex items-center gap-4">
        <span className="grid h-[68px] w-[68px] shrink-0 place-items-center rounded-full border-[6px] border-gold bg-gold-soft" aria-hidden>
          <span className="font-display text-[20px] leading-none font-bold">?<span className="text-[12px] text-text-2">/100</span></span>
        </span>
        <div>
          <b className="block font-display text-[20px] leading-tight">Sahifangiz necha ball oladi?</b>
          <span className="text-[14px] text-text-2">3 qatorni to‘ldiring — qolganini o‘zimiz qilamiz.</span>
        </div>
      </div>
      <div className="space-y-3.5">
        {AUDIT_FIELDS.map((field) => (
          <label key={field.key} className="block">
            <span className="mb-1.5 block text-[13.5px] font-bold">{field.label}</span>
            <input id={`audit-${field.key}`} name={field.key} type={field.type} inputMode={field.inputMode} autoComplete={field.autoComplete} placeholder={field.placeholder}
              autoCapitalize={field.handle ? 'none' : undefined} autoCorrect={field.handle ? 'off' : undefined} spellCheck={field.handle ? false : undefined}
              value={form[field.key]} onChange={set(field.key)} aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key] ? `audit-${field.key}-error` : undefined}
              className={`min-h-[54px] w-full rounded-2xl border-2 bg-ivory px-4 text-[16px] font-semibold outline-none placeholder:font-medium placeholder:text-muted focus:border-ink focus:bg-white ${errors[field.key] ? 'border-bad' : 'border-transparent'}`} />
            {errors[field.key] && <span id={`audit-${field.key}-error`} className="mt-1 block text-[13px] font-semibold text-bad">{errors[field.key]}</span>}
          </label>
        ))}
      </div>
      {/* Botlar uchun tuzoq: odam ko'rmaydi va to'ldirmaydi. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Sayt<input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label>
      </div>
      {errors.detail && <p role="alert" className="mt-3 rounded-xl bg-bad-soft px-3 py-2 text-[13.5px] font-semibold text-bad">{errors.detail}</p>}
      <button type="submit" disabled={sending || !ready} className="mt-5 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-extrabold text-ivory active:scale-[0.98] disabled:opacity-70">
        {sending ? <><LoaderCircle size={18} className="animate-spin" />Yuborilmoqda…</> : <>Auditni olish<ArrowRight size={18} /></>}
      </button>
    </form>
  )
}

function FreeAudit() {
  const perks: [ReactNode, string][] = [[<Clock key="c" size={18} />, '2 ish kunida tayyor'], [<FileText key="f" size={18} />, '1 betlik aniq hisobot'], [<ShieldCheck key="s" size={18} />, 'Hech qanday majburiyat yo‘q']]
  return (
    <section id="audit" className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
      <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <SectionTitle kicker="Bepul audit" sub="Instagram sahifangizni 5 yo‘nalishda tekshiramiz: profil, kontent, faollik, reklama va sotuvga yo‘l. 100 ballik baho, 3 ta asosiy muammo va 3 ta tezkor yechimni bepul beramiz.">
            Sahifangiz mijoz <span className="mark">olib kelyaptimi</span> yoki yo‘qotyaptimi?
          </SectionTitle>
          <ol className="grid grid-cols-5 gap-1.5 sm:gap-2" aria-label="Tekshiriladigan 5 yo‘nalish">
            {AUDIT_AREAS.map((area, i) => (
              <li key={area} className="flex min-w-0 flex-col items-center gap-1.5 rounded-2xl bg-white px-1 py-2.5 text-center shadow-card">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-gold font-display text-[13px] font-bold">{i + 1}</span>
                <span className="text-[11.5px] leading-tight font-bold sm:text-[13px]">{area}</span>
              </li>
            ))}
          </ol>
          <ul className="mt-5 grid gap-2 sm:grid-cols-3">
            {perks.map(([icon, text]) => (
              <li key={text} className="flex min-h-[52px] items-center gap-2.5 rounded-2xl bg-gold-soft px-3.5 text-[14.5px] font-bold">{icon}{text}</li>
            ))}
          </ul>
          <p className="mt-4 text-[14.5px] leading-relaxed text-text-2">Farg‘onadagi 53 ta biznes sahifasini tahlil qildik: <a href="/tadqiqot/fargona-instagram-2026/" className="font-bold text-bronze underline underline-offset-2">tadqiqot natijalari</a>.</p>
        </div>
        <AuditForm />
      </div>
    </section>
  )
}

function Audience() {
  return (
    <section id="kimlar" className="bg-ivory py-12 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionTitle kicker="Kimlar uchun">Mijozi Instagram’da bo‘lgan <span className="serif text-[1.12em]">har bir</span> biznes uchun</SectionTitle>
        <div className="grid gap-3 md:grid-cols-3">
          {AUDIENCE.map((group) => (
            <article key={group.title} className="rounded-[22px] bg-white p-5 shadow-card">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold">{group.icon}</span>
                <h3 className="font-display text-[19px] leading-tight font-bold">{group.title}</h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => <li key={item} className="rounded-full bg-gold-soft px-3 py-1.5 text-[14px] font-bold">{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const WEEK = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya']

function spread(count: number, offset: number) {
  return new Set(Array.from({ length: count }, (_, i) => Math.floor(((i + offset) * 30) / count) % 30))
}

// «Bir oyingiz qanday ko'rinadi»: tanlangan tarifda 30 kunda Reels, post va stories qaysi kunlarga tushadi.
function MonthCalendar({ name, onChange }: { name: TierName; onChange: (name: TierName) => void }) {
  const tier = TIERS.find((t) => t.name === name) ?? TIERS[0]
  const days = useMemo(() => {
    const reels = spread(tier.reels, 0.3)
    const posts = spread(tier.post, 0.6)
    const stories = spread(tier.stories, 0.1)
    return Array.from({ length: 30 }, (_, day) => ({ day: day + 1, reel: reels.has(day), post: posts.has(day), story: stories.has(day) }))
  }, [tier])
  return (
    <div id="kalendar" className="mt-10 scroll-mt-24 rounded-[26px] bg-white p-4 shadow-card sm:p-7">
      <h3 className="display text-[clamp(24px,6.6vw,40px)]">Bir oyingiz <span className="mark">qanday ko‘rinadi?</span></h3>
      <p className="mt-2 text-[15px] leading-relaxed text-text-2">Tarifni tanlang: kontent oy davomida shunday taqsimlanadi.</p>
      <div role="tablist" aria-label="Tarif tanlash" className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {TIERS.map((t) => {
          const on = t.name === name
          return (
            <button key={t.name} type="button" role="tab" aria-selected={on} onClick={() => onChange(t.name)}
              className={`flex min-h-[52px] min-w-0 flex-col items-center justify-center rounded-xl px-2 transition-colors ${on ? 'bg-ink text-ivory' : 'bg-ivory text-ink'}`}>
              <span className="font-display text-[14.5px] leading-tight font-bold">{t.name}</span>
              <span className={`num text-[12.5px] font-bold ${on ? 'text-gold' : 'text-text-2'}`}>${t.price}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[14px] font-semibold">
        <span className="font-bold">Jami {tier.reels + tier.post + tier.stories} ta:</span>
        <span className="flex items-center gap-1.5"><i className="h-3.5 w-3.5 rounded-[4px] bg-gold-deep" />{tier.reels} Reels</span>
        <span className="flex items-center gap-1.5"><i className="h-3.5 w-3.5 rounded-[4px] bg-ink" />{tier.post} post</span>
        <span className="flex items-center gap-1.5"><i className="h-3.5 w-3.5 rounded-full border-2 border-text-2" />{tier.stories} stories</span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1 sm:gap-1.5" key={name}>
        {WEEK.map((w) => <div key={w} className="pb-1 text-center text-[11.5px] font-bold tracking-wide text-text-2 uppercase">{w}</div>)}
        {days.map((d) => (
          <div key={d.day} className="flex aspect-square min-w-0 flex-col rounded-[10px] bg-ivory p-1 sm:aspect-auto sm:h-[68px] sm:p-2">
            <div className="num text-[12.5px] leading-none font-bold text-text-2 sm:text-[13.5px]">{d.day}</div>
            <div className="mt-auto flex flex-wrap gap-[3px] sm:gap-1">
              {d.reel && <i className="day-mark block h-3 w-3 rounded-[3px] bg-gold-deep sm:h-4 sm:w-4" style={{ '--d': `${d.day * 12}ms` } as CSSProperties} />}
              {d.post && <i className="day-mark block h-3 w-3 rounded-[3px] bg-ink sm:h-4 sm:w-4" style={{ '--d': `${d.day * 12}ms` } as CSSProperties} />}
              {d.story && <i className="day-mark block h-3 w-3 rounded-full border-2 border-text-2 sm:h-4 sm:w-4" style={{ '--d': `${d.day * 12}ms` } as CSSProperties} />}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[12.5px] text-muted">Namuna. Aniq kunlar har oy kontent-rejada birga kelishiladi.</p>
    </div>
  )
}

function Tariffs() {
  const [selected, setSelected] = useState<TierName>('Standard')
  const showCalendar = (name: TierName) => {
    setSelected(name)
    document.getElementById('kalendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  return (
    <section id="tariflar" className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
      <SectionTitle kicker="Oylik paketlar" sub="Narx — oyiga. Hamma tarifda: 1 oylik kontent-reja, target reklama sozlamalari va shaxsiy kabinet.">
        Tariflar va <span className="mark">narxlar</span>
      </SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{TIERS.map((t) => <TierCard key={t.name} tier={t} onCalendar={() => showCalendar(t.name)} />)}</div>
      <p className="mt-4 rounded-2xl bg-gold-soft p-4 text-[14px] leading-relaxed font-semibold">
        Reklama budjeti, alohida suratga olish kunlari, model va lokatsiya paket narxiga kirmaydi — alohida kelishiladi.{' '}
        <a href="/narxlar/" className="font-extrabold text-bronze underline underline-offset-2">Tariflarni solishtirish</a>
      </p>
      <MonthCalendar name={selected} onChange={setSelected} />
    </section>
  )
}

function Services() {
  return (
    <section id="xizmatlar" className="bg-ivory py-12 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionTitle kicker="Nima qilamiz" sub="Kontent, dizayn va reklamani bitta tizimda boshqaramiz: alohida strategiya, oldindan tuzilgan reja va doimiy tahlil.">
          4 qadamda <span className="serif text-[1.12em]">natijaga</span>
        </SectionTitle>
        <ol className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text, icon], i) => (
            <li key={title} className="flex gap-4">
              <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold">
                {icon}
                <span className="absolute -top-1.5 -right-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink font-display text-[10.5px] font-bold text-ivory">{i + 1}</span>
              </span>
              <span>
                <b className="block font-display text-[17px] leading-snug">{title}</b>
                <span className="mt-0.5 block text-[15px] leading-relaxed text-text-2">{text}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[15px] leading-relaxed font-semibold">
          Jamoa: SMM menejer (SMM va target), videograf-mobilograf va dizayner-montajyor.
        </p>
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:max-w-[760px]">
          <a href="/xizmatlar/smm-xizmati/" className="flex min-h-[60px] items-center justify-between gap-3 rounded-2xl bg-white px-5 font-display text-[16px] font-bold shadow-card">SMM xizmati: Instagram’ni yuritish<ArrowRight size={18} className="shrink-0" /></a>
          <a href="/xizmatlar/target-reklama/" className="flex min-h-[60px] items-center justify-between gap-3 rounded-2xl bg-white px-5 font-display text-[16px] font-bold shadow-card">Target reklama<ArrowRight size={18} className="shrink-0" /></a>
        </div>
      </div>
    </section>
  )
}

function CaseCard({ item }: { item: CaseStudy }) {
  const done = [...(item.reels ? [`${item.reels} ta Reels`] : []), ...item.done]
  const results = ([
    item.reach ? ['Qamrov', `${item.reach[0]} → ${item.reach[1]}`] : null,
    item.inquiries != null ? ['Murojaatlar', `${item.inquiries} ta`] : null,
    item.followers != null ? ['Obunachilar', `+${item.followers}`] : null,
  ] as ([string, string] | null)[]).filter((row): row is [string, string] => row !== null)
  const label = 'mono block text-[11px] tracking-[0.14em] text-text-2 uppercase'
  return (
    <article className="flex flex-col rounded-[22px] bg-white p-5 shadow-card sm:p-6">
      <h3 className="font-display text-[22px] leading-tight font-bold">{item.name}</h3>
      <span className="mt-0.5 text-[14px] font-semibold text-text-2">{item.meta}</span>
      {item.task && <div className="mt-4"><b className={label}>Vazifa</b><p className="mt-1 text-[15px] leading-relaxed">{item.task}</p></div>}
      {done.length > 0 && (
        <div className="mt-4">
          <b className={label}>Qilingan ishlar</b>
          <ul className="mt-2 flex flex-wrap gap-1.5">{done.map((d) => <li key={d} className="rounded-full bg-ivory px-3 py-1.5 text-[14px] font-bold">{d}</li>)}</ul>
        </div>
      )}
      {results.length > 0 && (
        <div className="mt-4">
          <b className={label}>Natija</b>
          <dl className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {results.map(([name, value]) => (
              <div key={name} className="flex flex-col-reverse rounded-2xl bg-gold-soft p-3"><dt className="text-[12.5px] font-semibold text-text-2">{name}</dt><dd className="num font-display text-[20px] leading-tight font-bold">{value}</dd></div>
            ))}
          </dl>
        </div>
      )}
      <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-ink px-4 text-[14px] font-extrabold text-ivory sm:mt-auto">
        <InstagramIcon size={17} />Ishlarni ko‘rish → @obroagency
      </a>
    </article>
  )
}

function Cases() {
  return (
    <section id="ishlar" className="bg-gold-soft py-12 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <SectionTitle kicker="Ishlarimiz" sub="Natijani faqat o‘lchangan raqam bilan ko‘rsatamiz.">Kim bilan <span className="mark">ishlayapmiz</span></SectionTitle>
        <div className="grid gap-3 md:grid-cols-2">
          {CASES.map((item) => <CaseCard key={item.name} item={item} />)}
          <a href="#audit" className="group relative isolate flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[22px] bg-gold p-5 sm:p-6">
            <TargetMark size={220} color="#121210" className="pointer-events-none absolute -right-16 -bottom-16 -z-10 opacity-10" />
            <b className="max-w-[320px] font-display text-[22px] leading-tight">Keyingi natija sizning biznesingizda bo‘lishi mumkin</b>
            <span className="mt-4 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-ink px-4 text-[14px] font-extrabold text-ivory group-active:scale-[0.97]">Bepul audit olish<ArrowRight size={16} /></span>
          </a>
        </div>
      </div>
    </section>
  )
}

function CrmDemo({ cabinet }: { cabinet: string }) {
  const start = [{ title: 'Reels: bahor aksiyasi', ok: false }, { title: 'Post: yangi xizmat', ok: false }, { title: 'Stories: kun taklifi', ok: true }]
  const [items, setItems] = useState(start)
  const left = items.filter((i) => !i.ok).length
  return (
    <div className="rounded-[26px] bg-ink p-5 text-ivory sm:p-7">
      <div className="mb-1 flex items-center justify-between gap-3">
        <h3 className="font-display text-[19px] leading-snug font-bold sm:text-[22px]">Sinab ko‘ring: kabinet namunasi</h3>
        <button type="button" onClick={() => setItems(start)} aria-label="Namunani qaytadan boshlash" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10"><RotateCcw size={16} /></button>
      </div>
      <p className="mb-4 text-[14.5px] leading-snug text-ivory/75">«Tasdiqlash» tugmasini bosib ko‘ring. Haqiqiy kabinetda ham xuddi shunday ishlaydi.</p>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={item.title} className="flex items-center justify-between gap-2 rounded-2xl bg-white/[0.08] py-2 pr-2 pl-4 text-[14px]">
            <span className="min-w-0 font-semibold">{item.title}</span>
            {item.ok
              ? <span className="flex min-h-11 shrink-0 items-center gap-1.5 px-2 text-[13px] font-bold text-gold"><Check size={15} strokeWidth={3} />Tasdiqlandi</span>
              : <button type="button" onClick={() => setItems(items.map((row, n) => (n === i ? { ...row, ok: true } : row)))} className="min-h-11 shrink-0 rounded-xl bg-gold px-3.5 text-[13px] font-extrabold text-ink active:scale-95">Tasdiqlash</button>}
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[14px]">
        <span className="font-semibold text-ivory/80" aria-live="polite">{left ? `${left} ta material tasdiq kutmoqda` : 'Hammasi tasdiqlandi, jamoaga xabar ketdi'}</span>
        <Link to={cabinet} className="flex min-h-11 items-center gap-1.5 font-extrabold text-gold">Kabinetga kirish<ArrowRight size={16} /></Link>
      </div>
    </div>
  )
}

function Cabinet({ cabinet }: { cabinet: string }) {
  const features: [string, string, ReactNode][] = [
    ['Kontent kalendari', 'Qaysi kuni nima chiqishi oldindan ko‘rinadi.', <CalendarCheck key="c" size={20} />],
    ['Tasdiqlash', 'Har bir video va dizaynni chiqishidan oldin o‘zingiz ko‘rib tasdiqlaysiz.', <Check key="t" size={20} />],
    ['Hisobot va natijalar', 'Oylik hisobot, ko‘rsatkichlar, reklama natijalari va lidlar.', <BarChart3 key="h" size={20} />],
  ]
  return (
    <section id="kabinet" className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
      <SectionTitle kicker="Bizning farqimiz" sub="Barcha tariflarda telefoningizda shaxsiy kabinet beriladi. Siz «jamoa nima qilyapti?» deb so‘rab yurmaysiz. Har bir video, post va reklama natijasi kabinetda — istalgan payt ochib ko‘rasiz.">
        Hammasi <span className="mark">ko‘z oldingizda</span>
      </SectionTitle>
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_1.1fr]">
        <ul className="space-y-4">
          {features.map(([title, text, icon]) => (
            <li key={title} className="flex gap-4 py-1">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-soft">{icon}</span>
              <span><b className="block font-display text-[17px]">{title}</b><span className="text-[15px] leading-relaxed text-text-2">{text}</span></span>
            </li>
          ))}
        </ul>
        <CrmDemo cabinet={cabinet} />
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="savollar" className="bg-ivory py-12 lg:py-20">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionTitle kicker="Shartlar">Ochiq <span className="serif text-[1.12em]">gaplashamiz</span></SectionTitle>
          <div className="space-y-2">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-2xl bg-white px-5">
                <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-[15.5px] font-bold">
                  {q}<Plus size={19} className="faq-plus shrink-0" />
                </summary>
                <p className="pb-4 text-[15px] leading-relaxed text-text-2">{a}</p>
              </details>
            ))}
          </div>
        </div>
        <div>
          <SectionTitle kicker="Alohida kelishuv asosida">Qo‘shimcha <span className="mark">xizmatlar</span></SectionTitle>
          <div className="grid grid-cols-2 gap-2">
            {EXTRAS.map((item) => (
              <div key={item.title} className="flex flex-col gap-2 rounded-2xl bg-white p-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-soft">{item.icon}</span>
                <span><b className="block font-display text-[15.5px] font-semibold">{item.title}</b><span className="text-[14px] text-text-2">{item.text}</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PHONE)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }
  return (
    <section id="aloqa" className="relative isolate overflow-hidden bg-gold py-12 text-ink lg:py-20">
      <TargetMark size={520} color="#121210" className="pointer-events-none absolute -right-48 -bottom-48 -z-10 opacity-10" />
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Kicker>Aloqa</Kicker>
        <h2 className="display max-w-[860px] text-[clamp(32px,8.6vw,72px)]">Qaysi tarif mos kelishini <span className="serif text-[1.12em]">birga</span> aniqlaymiz</h2>
        <p className="mt-3 text-[17px] font-bold sm:text-[20px]">Avval bepul audit — keyin aniq taklif.</p>
        <a href="#audit" className="mt-5 inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-ink px-6 text-[15.5px] font-extrabold text-ivory active:scale-[0.97]">
          Bepul audit olish<ArrowRight size={18} />
        </a>
        <div className="mt-5 flex items-center gap-2">
          <a href={`tel:${PHONE}`} className="num min-w-0 font-display text-[clamp(22px,6.6vw,60px)] leading-tight font-bold tracking-[-0.03em] whitespace-nowrap underline-offset-4 hover:underline">{PHONE_TEXT}</a>
          <button type="button" onClick={copy} aria-label={copied ? 'Raqam nusxalandi' : 'Raqamni nusxalash'} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink/10">{copied ? <Check size={17} /> : <Copy size={17} />}</button>
        </div>
        <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
          <a href={TELEGRAM} target="_blank" rel="noreferrer" className="flex min-h-[68px] items-center gap-3.5 rounded-2xl bg-ink p-4 text-ivory"><TelegramIcon /><span><b className="block text-[15px]">@im_ibrokhimov</b><span className="text-[12.5px] text-ivory/70">Telegram</span></span></a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="flex min-h-[68px] items-center gap-3.5 rounded-2xl bg-white p-4"><InstagramIcon /><span><b className="block text-[15px]">@obroagency</b><span className="text-[12.5px] text-text-2">Instagram: ishlarimiz</span></span></a>
          <a href={MAP} target="_blank" rel="noreferrer" className="flex min-h-[68px] items-center gap-3.5 rounded-2xl bg-white p-4"><MapPin size={20} /><span><b className="block text-[15px]">C-space coworking</b><span className="text-[12.5px] text-text-2">Farg‘ona</span></span></a>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-white/60 p-4">
          <img src="/icon-192.png" alt="" width="44" height="44" className="rounded-xl" />
          <div className="min-w-0 flex-1 basis-[calc(100%-60px)] sm:basis-0"><b className="block text-[15px]">OBRO ilovasi</b><span className="text-[13.5px] text-text-2">Kabinet telefoningizda alohida ilova bo‘lib ochiladi</span></div>
          <InstallApp look="dark" label="O‘rnatish" className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  )
}

export function LandingPage() {
  const { user } = useAuth()
  const [menu, setMenu] = useState(false)

  useSiteChrome('/')

  const cabinet = user ? (user.is_client ? '/portal' : '/app') : '/login'

  return (
    <div className="landing min-h-screen bg-paper pb-[76px] text-ink lg:pb-0">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line-soft bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex h-[60px] max-w-[1240px] items-center justify-between gap-2 pr-3 pl-4 sm:px-8">
          <a href="#bosh" aria-label="OBRO AGENCY, bosh sahifa" onClick={() => setMenu(false)} className="flex min-h-11 items-center gap-2 font-display text-[12.5px] font-bold whitespace-nowrap sm:text-[14px]">
            <TargetMark size={24} color="#121210" />OBRO AGENCY
          </a>
          <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Asosiy menyu">
            {NAV.filter(([, , desktop]) => desktop).map(([href, label]) => <a key={href} href={href} className="text-[14px] font-bold text-text-2 transition-colors hover:text-ink">{label}</a>)}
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
            {NAV.map(([href, label]) => <a key={href} href={href} onClick={() => setMenu(false)} className="flex min-h-12 items-center justify-between text-[16px] font-bold">{label}<ArrowRight size={16} /></a>)}
            <InstallApp look="dark" label="Ilovani o‘rnatish" className="my-2 w-full" />
          </nav>
        )}
      </header>

      <main>
        <Hero />
        <FreeAudit />
        <Audience />
        <Tariffs />
        <Services />
        <Cases />
        <Cabinet cabinet={cabinet} />
        <Faq />
        <Contact />
      </main>

      <SiteFooter />
      <ContactDock />
    </div>
  )
}
