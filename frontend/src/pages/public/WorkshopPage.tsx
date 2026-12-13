import { ArrowRight, CalendarDays, Check, Clock, Gift, LoaderCircle, MapPin, MessagesSquare, Search, Sparkles, Target, Timer, Users } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'
import { ApiError, post } from '../../shared/api/client'
import { TargetMark } from '../../shared/ui/Logo'
import { Kicker, TelegramIcon } from './bits'
import { initPixel, trackPixel } from './metaPixel'
import { PHONE, PHONE_TEXT, TELEGRAM } from './site'
import { useSiteChrome } from './useSiteChrome'
import { WORKSHOP as W, WORKSHOP_BUSINESS } from './workshop'
import '../landing/landing.css'

// Bepul workshop landingi: target reklamadan kelgan odam ro'yxatdan o'tadi (CRM'ga lid bo'lib tushadi),
// keyin workshop Telegram guruhiga qo'shiladi. Matnlar workshop taqdimoti va reklama videolaridagi va'dalardan.

const GAINS: [string, string, string][] = [
  ['01', 'Nimalarni o‘zgartirish', 'Mijozni yo‘qotadigan 4 ta xato: auditoriya, kontent, profil va direkt. Qaysi biri sizda borligini o‘sha yerning o‘zida bilib olasiz.'],
  ['02', 'Qayerdan boshlash', 'Profilni 3 daqiqada tekshiradigan ro‘yxat, bio formulasi va direkt uchun 3 xabarlik skript — ertasi kuni qo‘llaysiz.'],
  ['03', 'Qanday rivojlanish', 'Haftalik kontent rejasi va reklamani kichik byudjetdan, 7 kunlik test bilan boshlash tartibi.'],
]

const PROGRAM: [string, string, number][] = [
  ['4 ta xato', 'Sahifa bor, lekin mijoz kelmayaptimi? Sababini qidiramiz.', 20],
  ['Jonli tahlil', 'Ikki biznesning Instagram sahifasini birga ochamiz: nima ishladi, nima ishlamadi.', 15],
  ['Tizim', 'Profil, bio, kontent, reklama va hisob-kitob — bitta zanjir.', 20],
  ['Savollar', 'Sizning biznesingiz bo‘yicha.', 10],
  ['Bepul audit', 'Ishtirokchilar uchun maxsus taklif.', 5],
]

const FAQ: [string, string][] = [
  ['Workshop pullikmi?', 'Yo‘q, tadbirkorlar uchun bepul. Faqat oldindan ro‘yxatdan o‘tish kerak — joylar soni cheklangan.'],
  ['O‘zim bilan nima olib kelay?', 'Telefoningiz va Instagram sahifangiz. Amaliy qismda o‘z sahifangizni o‘sha yerning o‘zida tekshirasiz.'],
  ['Qayerda bo‘ladi?', W.address ? `${W.place}: ${W.address}.` : `${W.place}. Aniq manzil va mo‘ljalni ro‘yxatdan o‘tganlarga yuboramiz.`],
  ['SMM bilan endi shug‘ullanyapman. Menga to‘g‘ri keladimi?', 'Ha. Workshop Instagram’da mijozi bor biznes egalari va sahifasini o‘zi yuritayotganlar uchun: oddiy tilda, misollar bilan.'],
  ['Workshopdan keyin nima bo‘ladi?', 'Materiallar workshop Telegram guruhida bo‘ladi. Ishtirokchilar uchun bepul audit va SMM xizmatlariga maxsus taklif bor.'],
]

// Server bilan bir xil qoida: 9 raqam (90 123 45 67), 998 bilan aniq 12 raqam yoki chet el raqami (11–15 raqam).
function phoneOk(value: string) {
  const digits = value.replace(/\D/g, '')
  if (digits.length === 9) return true
  return digits.startsWith('998') ? digits.length === 12 : digits.length >= 11 && digits.length <= 15
}

function scrollToForm() {
  document.getElementById('royxat')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function Fact({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <li className="flex min-h-11 items-center gap-2 rounded-2xl bg-white/75 px-3.5 py-2 text-[14.5px] font-bold">{icon}{children}</li>
}

type Errors = Partial<Record<'full_name' | 'phone' | 'business' | 'detail', string>>

function fieldError(data: unknown, key: string) {
  const value = (data as Record<string, unknown>)?.[key]
  return Array.isArray(value) ? value.join(' ') : typeof value === 'string' ? value : undefined
}

function RegisterForm({ onDone }: { onDone: () => void }) {
  const [form, setForm] = useState({ full_name: '', phone: '', business: '', website: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [ready, setReady] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)
  const set = (key: 'full_name' | 'phone' | 'website') => (e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: e.target.value })

  // Forma tayyor HTML bilan JavaScript'dan oldin ko'rinadi: shu paytda yozilganlar yo'qolmasin.
  useEffect(() => {
    const el = formRef.current
    if (el) {
      const data = new FormData(el)
      const typed = (key: string) => String(data.get(key) ?? '')
      setForm((prev) => ({ ...prev, full_name: typed('full_name') || prev.full_name, phone: typed('phone') || prev.phone }))
    }
    setReady(true)
  }, [])
  useEffect(() => { if (done) doneRef.current?.focus() }, [done])
  // Xato bo'lsa birinchi xato maydonga o'tamiz: telefonda klaviatura ostida qolib ketmasin, ekran o'qiydigan dastur ham aytsin.
  useEffect(() => {
    const first = (['full_name', 'phone', 'business'] as const).find((key) => errors[key])
    if (first === 'business') formRef.current?.querySelector<HTMLButtonElement>('fieldset button')?.focus()
    else if (first) document.getElementById(`ws-${first}`)?.focus()
  }, [errors])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const local: Errors = {}
    if (!form.full_name.trim()) local.full_name = 'Ismingizni yozing.'
    if (!phoneOk(form.phone)) local.phone = 'Telefon raqamini to‘liq yozing, masalan 90 123 45 67.'
    if (!form.business) local.business = 'Biznesingiz turini tanlang.'
    setErrors(local)
    if (Object.keys(local).length) return
    setSending(true)
    try {
      await post('/public/workshop/', form)
      trackPixel('Lead')
      setDone(true)
      onDone()
    } catch (error) {
      if (error instanceof ApiError && error.status === 400) {
        setErrors({ full_name: fieldError(error.data, 'full_name'), phone: fieldError(error.data, 'phone'), business: fieldError(error.data, 'business'), detail: fieldError(error.data, 'detail') })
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
      <div role="status" className="rounded-[26px] bg-white p-6 text-center shadow-[0_24px_60px_-30px_rgb(18_18_16/0.45)] ring-2 ring-gold sm:p-8">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold"><Check size={30} strokeWidth={3} /></span>
        <h3 ref={doneRef} tabIndex={-1} className="mt-4 font-display text-[23px] leading-tight font-bold outline-none">Joyingiz band, {form.full_name.trim()}!</h3>
        {W.telegramUrl ? (
          <>
            <p className="mt-2 text-[15.5px] leading-relaxed text-text-2">Oxirgi qadam: workshop Telegram guruhiga qo‘shiling. Eslatmalar va materiallar o‘sha yerda bo‘ladi.</p>
            <a href={W.telegramUrl} target="_blank" rel="noreferrer" onClick={() => trackPixel('Contact')}
              className="mt-5 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-ink px-5 text-[16px] font-extrabold text-ivory active:scale-[0.98]">
              <TelegramIcon size={19} />Guruhga qo‘shilish
            </a>
          </>
        ) : (
          <p className="mt-2 text-[15.5px] leading-relaxed text-text-2">{W.dateText}, soat {W.timeText}, {W.place}. Workshop oldidan siz bilan bog‘lanamiz. Savol bo‘lsa: <a href={TELEGRAM} className="font-bold text-bronze underline">Telegram</a> yoki <a href={`tel:${PHONE}`} className="font-bold text-bronze underline">{PHONE_TEXT}</a>.</p>
        )}
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="relative rounded-[26px] bg-white p-5 shadow-[0_24px_60px_-30px_rgb(18_18_16/0.45)] ring-2 ring-gold sm:p-7">
      <b className="block font-display text-[21px] leading-tight">Joy band qilish</b>
      <span className="mt-1 block text-[14.5px] text-text-2">Ism, telefon va biznes turi. {W.telegramUrl ? 'Keyin Telegram guruh havolasi chiqadi.' : 'Keyin siz bilan bog‘lanamiz.'}</span>
      <div className="mt-5 space-y-3.5">
        <label className="block">
          <span className="mb-1.5 block text-[13.5px] font-bold">Ismingiz</span>
          <input id="ws-full_name" name="full_name" autoComplete="name" placeholder="Ismingiz" value={form.full_name} onChange={set('full_name')}
            aria-invalid={Boolean(errors.full_name)} aria-describedby={errors.full_name ? 'ws-full_name-error' : undefined}
            className={`min-h-[54px] w-full rounded-2xl border-2 bg-ivory px-4 text-[16px] font-semibold outline-none placeholder:font-medium placeholder:text-muted focus:border-ink focus:bg-white ${errors.full_name ? 'border-bad' : 'border-transparent'}`} />
          {errors.full_name && <span id="ws-full_name-error" className="mt-1 block text-[13px] font-semibold text-bad">{errors.full_name}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13.5px] font-bold">Telefon</span>
          <input id="ws-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+998 90 123 45 67" value={form.phone} onChange={set('phone')}
            aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'ws-phone-error' : undefined}
            className={`min-h-[54px] w-full rounded-2xl border-2 bg-ivory px-4 text-[16px] font-semibold outline-none placeholder:font-medium placeholder:text-muted focus:border-ink focus:bg-white ${errors.phone ? 'border-bad' : 'border-transparent'}`} />
          {errors.phone && <span id="ws-phone-error" className="mt-1 block text-[13px] font-semibold text-bad">{errors.phone}</span>}
        </label>
        <fieldset aria-describedby={errors.business ? 'ws-business-error' : undefined}>
          <legend className="mb-1.5 block text-[13.5px] font-bold">Biznesingiz</legend>
          <div className="flex flex-wrap gap-1.5">
            {WORKSHOP_BUSINESS.map(([value, label]) => {
              const on = form.business === value
              return (
                <button key={value} type="button" aria-pressed={on} onClick={() => setForm({ ...form, business: value })}
                  className={`min-h-11 rounded-full px-3.5 text-[14px] font-bold transition-colors ${on ? 'bg-ink text-ivory' : 'bg-ivory text-ink'}`}>{label}</button>
              )
            })}
          </div>
          {errors.business && <span id="ws-business-error" className="mt-1 block text-[13px] font-semibold text-bad">{errors.business}</span>}
        </fieldset>
      </div>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Sayt<input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label>
      </div>
      {errors.detail && <p role="alert" className="mt-3 rounded-xl bg-bad-soft px-3 py-2 text-[13.5px] font-semibold text-bad">{errors.detail}</p>}
      <button type="submit" disabled={sending || !ready} className="mt-5 inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-ink text-[16px] font-extrabold text-ivory active:scale-[0.98] disabled:opacity-70">
        {sending ? <><LoaderCircle size={18} className="animate-spin" />Yuborilmoqda…</> : <>Ro‘yxatdan o‘tish<ArrowRight size={18} /></>}
      </button>
      <p className="mt-3 text-center text-[12.5px] leading-snug text-muted">Raqamingiz workshop haqida xabar berish va OBRO AGENCY jamoasi siz bilan bog‘lanishi uchun ishlatiladi. Uchinchi shaxslarga berilmaydi.</p>
    </form>
  )
}

export function WorkshopPage() {
  const [registered, setRegistered] = useState(false)
  const [formInView, setFormInView] = useState(false)
  useSiteChrome(W.path)
  useEffect(() => { initPixel(W.pixelId) }, [])
  // Forma ekranning yuqori 60% qismida bo'lsa, pastki doimiy tugma yashirinadi: formaning o'z tugmasini yopib qo'ymasin.
  useEffect(() => {
    const el = document.getElementById('royxat')
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting), { rootMargin: '0px 0px -40% 0px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="landing min-h-screen bg-paper pb-[84px] text-ink lg:pb-0">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line-soft bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex h-[60px] max-w-[1120px] items-center justify-between gap-2 px-4 sm:px-8">
          <a href="/" className="flex min-h-11 items-center gap-2 font-display text-[13px] font-bold whitespace-nowrap sm:text-[14px]"><TargetMark size={24} color="#121210" />OBRO AGENCY</a>
          <button type="button" onClick={scrollToForm} className="hidden min-h-11 items-center gap-1.5 rounded-[14px] bg-ink px-5 text-[13.5px] font-extrabold text-ivory sm:inline-flex">Ro‘yxatdan o‘tish<ArrowRight size={15} /></button>
        </div>
      </header>

      <main>
        <section className="relative isolate overflow-hidden bg-gold text-ink">
          <TargetMark size={460} color="#121210" className="pointer-events-none absolute -top-24 -right-44 -z-10 opacity-[0.07] sm:-right-24" />
          <div className="mx-auto grid max-w-[1120px] gap-8 px-5 pt-[calc(env(safe-area-inset-top)+84px)] pb-10 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:pt-[calc(env(safe-area-inset-top)+116px)] lg:pb-16">
            <div>
              <Kicker>Bepul workshop · Tadbirkorlar uchun</Kicker>
              <h1 className="display text-[clamp(38px,10.5vw,80px)]">Instagram orqali <span className="serif text-[1.12em]">mijoz</span> topish</h1>
              <p className="mt-4 max-w-[560px] text-[17px] leading-[1.5] font-semibold sm:text-[19px]">Quruq nazariya emas — amaliy bilim. Ikki biznesning Instagram sahifasini jonli tahlil qilamiz va ertadan ishlaydigan tizimni beramiz.</p>
              <ul className="mt-5 grid max-w-[560px] grid-cols-2 gap-2">
                <Fact icon={<CalendarDays size={18} className="shrink-0" />}>{W.dateText}</Fact>
                <Fact icon={<Clock size={18} className="shrink-0" />}>Soat {W.timeText}</Fact>
                <Fact icon={<MapPin size={18} className="shrink-0" />}>{W.place}</Fact>
                <Fact icon={<Timer size={18} className="shrink-0" />}>{W.minutes} daqiqa</Fact>
              </ul>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[14px] font-extrabold text-gold"><Users size={16} />Bepul · joylar soni cheklangan</p>
            </div>
            <div id="royxat" className="scroll-mt-24"><RegisterForm onDone={() => setRegistered(true)} /></div>
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8 lg:py-20">
          <Kicker>Workshop davomida</Kicker>
          <h2 className="display text-[clamp(28px,7.6vw,52px)]">Siz o‘z biznesingizda <span className="mark">bilib olasiz</span></h2>
          <ol className="mt-7 grid gap-3 md:grid-cols-3">
            {GAINS.map(([n, title, text]) => (
              <li key={n} className="rounded-[22px] bg-white p-5 shadow-card">
                <span className="font-display text-[15px] font-bold text-bronze">{n}</span>
                <b className="mt-1 block font-display text-[20px] leading-snug">{title}</b>
                <p className="mt-2 text-[15px] leading-relaxed text-text-2">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-ivory py-12 lg:py-20">
          <div className="mx-auto grid max-w-[1120px] gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <Kicker>Dastur · {W.minutes} daqiqa</Kicker>
              <h2 className="display text-[clamp(28px,7.6vw,52px)]">Nima <span className="serif text-[1.12em]">bo‘ladi</span></h2>
              <ol className="mt-6 space-y-3">
                {PROGRAM.map(([title, text, min], i) => (
                  <li key={title} className="flex gap-4 rounded-2xl bg-white p-4 shadow-card">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink font-display text-[14px] font-bold text-gold">{i + 1}</span>
                    <span className="min-w-0 flex-1"><b className="block font-display text-[17px]">{title}</b><span className="text-[15px] leading-relaxed text-text-2">{text}</span></span>
                    <span className="shrink-0 self-center text-[13px] font-bold text-text-2">{min} daq</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col gap-3">
              <div className="rounded-[26px] bg-ink p-6 text-ivory">
                <span className="inline-flex items-center gap-2 text-[13px] font-bold text-gold"><Search size={16} />Jonli tahlildan bir misol</span>
                <p className="mt-3 font-display text-[22px] leading-snug font-bold">Haqiqiy lahza tushirilgan Reels mahsulot reklama-roligidan <span className="text-gold">340 baravar</span> ko‘p ko‘rildi.</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="rounded-2xl bg-white/10 p-3"><b className="num block font-display text-[26px]">97 200</b><span className="text-[13px] text-ivory/75">haqiqiy lahza</span></div>
                  <div className="rounded-2xl bg-white/10 p-3"><b className="num block font-display text-[26px]">283</b><span className="text-[13px] text-ivory/75">reklama-rolik</span></div>
                </div>
                <p className="mt-3 text-[13.5px] text-ivory/70">Bitta kafe sahifasi, ko‘rishlar soni. Nega shunday bo‘lganini workshopda ko‘rsatamiz.</p>
              </div>
              <div className="rounded-[26px] bg-white p-6 shadow-card">
                <span className="inline-flex items-center gap-2 text-[13px] font-bold text-bronze"><Gift size={16} />Ishtirokchilar uchun</span>
                <ul className="mt-3 space-y-2 text-[15.5px] leading-relaxed">
                  <li className="flex gap-2.5"><Check size={18} className="mt-1 shrink-0 text-ok" /><span><b>Bepul audit:</b> sahifangizni tekshirib, birinchi tuzatiladigan 3 ta ishni aytamiz — 15-yanvargacha ariza qoldirgan birinchi 5 ta biznesga.</span></li>
                  <li className="flex gap-2.5"><Check size={18} className="mt-1 shrink-0 text-ok" /><span><b>SMM xizmatlariga maxsus taklif</b> — faqat workshop ishtirokchilariga.</span></li>
                  <li className="flex gap-2.5"><Check size={18} className="mt-1 shrink-0 text-ok" /><span><b>Materiallar:</b> tekshiruv ro‘yxati, bio formulasi, direkt skripti va kontent rejasi namunasi.</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <Kicker>Kimlar uchun</Kicker>
              <h2 className="display text-[clamp(28px,7.6vw,48px)]">Mijozi Instagram’da bo‘lgan <span className="mark">biznes egalari</span></h2>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {['Kafe va restoran', 'O‘quv markaz', 'Go‘zallik saloni', 'Klinika', 'Do‘kon va savdo', 'Xizmat ko‘rsatish', 'Sahifasini o‘zi yuritayotganlar'].map((item) => (
                  <li key={item} className="rounded-full bg-gold-soft px-3.5 py-2 text-[14.5px] font-bold">{item}</li>
                ))}
              </ul>
              <ul className="mt-6 space-y-2.5 text-[15.5px] leading-relaxed">
                <li className="flex gap-2.5"><Target size={19} className="mt-0.5 shrink-0" />Har kuni post joylayapsiz, lekin murojaat kam</li>
                <li className="flex gap-2.5"><Sparkles size={19} className="mt-0.5 shrink-0" />Reklamaga pul sarflayapsiz, lekin natijani o‘lchay olmaysiz</li>
                <li className="flex gap-2.5"><MessagesSquare size={19} className="mt-0.5 shrink-0" />Qayerdan boshlashni bilmayapsiz</li>
              </ul>
            </div>
            <div className="rounded-[26px] bg-white p-6 shadow-card">
              <Kicker>Spiker</Kicker>
              <div className="flex items-center gap-4">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gold font-display text-[22px] font-bold" aria-hidden>{W.speaker.split(' ').map((p) => p[0]).join('')}</span>
                <span><b className="block font-display text-[20px] leading-tight">{W.speaker}</b><span className="text-[14.5px] text-text-2">{W.speakerRole}</span></span>
              </div>
              <p className="mt-4 text-[15.5px] leading-relaxed">Jonli tahlilda boshqalarni tanqid qilish o‘rniga o‘z kafesining sahifasini ham ochib ko‘rsatadi: nima ishladi, nima ishlamadi va nimani tuzatadi.</p>
            </div>
          </div>
        </section>

        <section className="bg-ivory py-12 lg:py-20">
          <div className="mx-auto max-w-[820px] px-5 sm:px-8">
            <Kicker>Savollar</Kicker>
            <h2 className="display mb-6 text-[clamp(28px,7.6vw,48px)]">Ko‘p <span className="serif text-[1.12em]">so‘rashadi</span></h2>
            <div className="space-y-2">
              {FAQ.map(([q, a]) => (
                <details key={q} className="group rounded-2xl bg-white px-5 shadow-card">
                  <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-[15.5px] font-bold">{q}<span aria-hidden className="faq-plus text-[22px] leading-none">+</span></summary>
                  <p className="pb-4 text-[15px] leading-relaxed text-text-2">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-gold py-12 text-ink lg:py-16">
          <TargetMark size={440} color="#121210" className="pointer-events-none absolute -right-40 -bottom-40 -z-10 opacity-10" />
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <h2 className="display max-w-[760px] text-[clamp(30px,8vw,60px)]">Joylar soni <span className="serif text-[1.12em]">cheklangan</span></h2>
            <p className="mt-3 text-[17px] font-bold">{W.dateText} · soat {W.timeText} · {W.place} · bepul</p>
            <button type="button" onClick={scrollToForm} className="mt-6 inline-flex min-h-[56px] items-center gap-2.5 rounded-full bg-ink px-7 text-[16px] font-extrabold text-ivory active:scale-[0.97]">Ro‘yxatdan o‘tish<ArrowRight size={18} /></button>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-ivory/70">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-7 text-[13.5px] sm:px-8">
          <a href="/" className="flex min-h-11 items-center gap-2 font-display text-[13px] font-bold text-ivory"><TargetMark size={22} />OBRO AGENCY</a>
          <span className="flex flex-wrap items-center gap-x-4"><a href={`tel:${PHONE}`} className="num min-h-11 content-center hover:text-ivory">{PHONE_TEXT}</a><a href={TELEGRAM} target="_blank" rel="noreferrer" className="min-h-11 content-center hover:text-ivory">Telegram: @im_ibrokhimov</a></span>
        </div>
      </footer>

      {/* Telefonda doim ko'rinadigan tugma: ro'yxatdan oldin — formaga, keyin — Telegram guruhga. */}
      {!formInView && (!registered || W.telegramUrl) && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line-soft bg-white/95 p-2.5 pb-[max(10px,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
          {registered ? (
            <a href={W.telegramUrl} target="_blank" rel="noreferrer" onClick={() => trackPixel('Contact')} className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[16px] bg-ink text-[16px] font-extrabold text-ivory active:scale-[0.98]"><TelegramIcon size={19} />Guruhga qo‘shilish</a>
          ) : (
            <button type="button" onClick={scrollToForm} className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[16px] bg-ink text-[16px] font-extrabold text-ivory active:scale-[0.98]">Ro‘yxatdan o‘tish · bepul<ArrowRight size={18} /></button>
          )}
        </div>
      )}
    </div>
  )
}
