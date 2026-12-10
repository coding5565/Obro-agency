import { ArrowRight } from 'lucide-react'
import { SectionTitle } from './bits'
import { ClosingCta, CtaLink, PageHero, PublicLayout } from './PublicLayout'
import { AUTHOR } from './content'
import { CHECKED, INCLUDED, RESEARCH_DATE, RESEARCH_PATH, SECTORS, TOTAL, num, pct } from './research'

// Agentlikning o'z tadqiqoti: Farg‘onadagi bizneslarning Instagram sahifalari. Raqamlar research.ts dan.

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col rounded-[22px] bg-white p-5 shadow-card">
      <b className="font-display text-[clamp(34px,9vw,48px)] leading-none">{value}</b>
      <span className="mt-2 text-[15px] leading-snug text-text-2">{label}</span>
    </div>
  )
}

function Bar({ label, part, whole }: { label: string; part: number; whole: number }) {
  const p = pct(part, whole)
  return (
    <li>
      <div className="flex items-baseline justify-between gap-3 text-[15px]"><span className="font-semibold">{label}</span><b className="num">{p}% <span className="font-semibold text-text-2">({part} / {whole})</span></b></div>
      <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-ivory" aria-hidden><div className="h-full rounded-full bg-gold-deep" style={{ width: `${p}%` }} /></div>
    </li>
  )
}

export function ResearchPage() {
  const path = RESEARCH_PATH
  const t = TOTAL
  return (
    <PublicLayout path={path}>
      <PageHero path={path} kicker={`Tadqiqot · ${RESEARCH_DATE}`}
        title={<>Farg‘ona bizneslari Instagram’da: {INCLUDED} ta sahifa <span className="serif text-[1.12em]">tahlili</span></>}
        lead={`Farg‘onadagi ${CHECKED} ta klinika, o‘quv markazi va restoranning Instagram sahifasini tekshirdik: har birining oxirgi 12 ta posti, chiqish sanasi, turi, matni va chaqirig‘i. Natijalar quyida — biznes nomlarisiz.`}>
        <CtaLink href="#natijalar" dark>Natijalarni ko‘rish<ArrowRight size={18} /></CtaLink>
        <CtaLink href="/#audit">Sahifangizni tekshirtirish</CtaLink>
      </PageHero>

      <div className="mx-auto max-w-[1240px] px-5 pt-6 text-[14px] text-text-2 sm:px-8">
        <a href={AUTHOR.url} className="font-bold text-ink underline-offset-2 hover:underline">{AUTHOR.name}</a> · Chop etildi: <time dateTime="2026-12-11">2026-yil 11-dekabr</time> · Ma’lumot yig‘ilgan: {RESEARCH_DATE}
      </div>
      <section id="natijalar" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-12 sm:px-8 lg:py-20">
        <SectionTitle kicker="Asosiy natijalar" sub={`${INCLUDED} ta sahifa bo‘yicha. Foizlar butun songa yaxlitlangan. Diqqat: tanlov tasodifiy emas — bizneslarning qariyb yarmi Instagram’i sust yoki o‘lik bo‘lgani uchun tanlangan (pastdagi «Usul va cheklovlar»ga qarang), shuning uchun jim sahifalar ulushi umumiy holatdan yuqoriroq bo‘lishi mumkin.`}>Raqamlarda <span className="mark">qisqacha</span></SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Stat value={`${t.dead90} / ${INCLUDED}`} label={`sahifada 3 oydan (90 kundan) ortiq yangi post yo‘q — ${pct(t.dead90, INCLUDED)}%`} />
          <Stat value={`${t.silent30} / ${INCLUDED}`} label={`sahifada oxirgi 30 kunda post chiqmagan — ${pct(t.silent30, INCLUDED)}%`} />
          <Stat value={`${pct(t.cta, t.posts)}%`} label={`postlardagina chaqiriq bor («yozing», «qo‘ng‘iroq qiling» kabi) — ${t.posts} tadan ${t.cta} tasi`} />
          <Stat value={`${pct(t.reels, t.posts)}%`} label={`postlar — Reels (${t.posts} tadan ${t.reels} tasi)`} />
        </div>
      </section>

      <section className="bg-ivory py-12 lg:py-20">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle kicker="Sahifalar holati">Deyarli har uchinchi sahifa <span className="serif text-[1.12em]">jim</span></SectionTitle>
            <p className="text-[16.5px] leading-relaxed">Sahifaga kirgan odam oylar davomida yangi post ko‘rmasa, «bu yer hali ishlayaptimi?» degan savol bilan qoladi. Tekshirgan sahifalarimizning holati:</p>
            <ul className="mt-5 space-y-4">
              <Bar label="O‘lik: 90 kundan ortiq post yo‘q" part={t.status.olik} whole={INCLUDED} />
              <Bar label="Sust: 30 kundan ortiq post yo‘q yoki oxirgi oyda 1 tadan ko‘p post chiqmagan" part={t.status.sust} whole={INCLUDED} />
              <Bar label="O‘rtacha: oxirgi oyda bir necha post bor" part={t.status.ortacha} whole={INCLUDED} />
              <Bar label="Kuchli: tekshiruvchilar namuna deb belgilagan" part={t.status.kuchli} whole={INCLUDED} />
            </ul>
            <p className="mt-5 text-[15px] leading-relaxed text-text-2">Oxirgi 12 ta post bo‘yicha o‘rtacha (mediana) sahifa oyiga {num(t.medianPostsPerMonth)} ta post chiqargan.</p>
          </div>
          <div>
            <SectionTitle kicker="Postlar">{t.posts} ta postda <span className="mark">nima bor</span></SectionTitle>
            <ul className="space-y-4">
              <Bar label="Reels" part={t.reels} whole={t.posts} />
              <Bar label="Hamkorlik (collab) posti — boshqa sahifa bilan birga" part={t.collab} whole={t.posts} />
              <Bar label="Mazmunli matnsiz: post matni bo‘sh yoki faqat heshteg, emoji" part={t.noText} whole={t.posts} />
              <Bar label="Kirill yozuvidagi matn" part={t.cyrillic} whole={t.posts} />
              <Bar label="Chaqiriq bor: keyingi qadam aytilgan" part={t.cta} whole={t.posts} />
            </ul>
            <p className="mt-5 text-[15px] leading-relaxed text-text-2">{INCLUDED} tadan {t.zeroCtaBusinesses} ta biznesning oxirgi 12 ta postining birortasida ham chaqiriq yo‘q: odam videoni ko‘radi, lekin keyin nima qilishi kerakligi aytilmaydi.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8 lg:py-20">
        <SectionTitle kicker="Sohalar bo‘yicha" sub="Mediana — sahifalarni o‘sish tartibida terganda o‘rtadagi qiymat: bitta juda katta yoki juda kichik sahifa natijani buzmaydi.">Klinika, restoran va <span className="mark">ta’lim</span></SectionTitle>
        <div className="relative overflow-x-auto rounded-[22px] bg-white shadow-card">
          <table className="w-full min-w-[640px] border-collapse text-[14.5px]">
            <caption className="sr-only">Sohalar bo‘yicha Instagram ko‘rsatkichlari</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="p-4 text-left font-display text-[13px] font-bold text-text-2">Ko‘rsatkich</th>
                {SECTORS.map((s) => <th key={s.name} scope="col" className="p-4 text-center font-display text-[14px] font-bold">{s.name}<span className="block text-[12.5px] font-semibold text-text-2">{s.n} ta sahifa</span></th>)}
              </tr>
            </thead>
            <tbody>
              {([
                ['90 kundan ortiq post yo‘q', (s) => `${s.dead90} (${pct(s.dead90, s.n)}%)`],
                ['Oxirgi 30 kunda post yo‘q', (s) => `${s.silent30} (${pct(s.silent30, s.n)}%)`],
                ['Oxirgi postdan beri, kun (mediana)', (s) => num(Math.round(s.medianDaysSinceLast))],
                ['Oyiga post (mediana)', (s) => num(s.medianPostsPerMonth)],
                ['Obunachi (mediana)', (s) => num(Math.round(s.medianFollowers))],
                ['Layk ÷ obunachi, % (mediana)', (s) => num(s.medianLikePerFollowerPct)],
                ['Reels ko‘rishlar (mediana)', (s) => num(Math.round(s.medianReelsViews))],
                ['Chaqiriqli postlar', (s) => `${pct(s.ctaPosts, s.postsCounted)}%`],
                ['Yandex’dagi sharhlar (mediana)', (s) => num(Math.round(s.medianYandexReviews))],
              ] as [string, (s: (typeof SECTORS)[number]) => string][]).map(([label, get]) => (
                <tr key={label} className="border-b border-line-soft last:border-0">
                  <th scope="row" className="p-4 text-left font-semibold">{label}</th>
                  {SECTORS.map((s) => <td key={s.name} className="num p-4 text-center font-bold">{get(s)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-[820px] text-[15px] leading-relaxed text-text-2">Sohalarni bir-biri bilan solishtirmang: sohalar har xil tanlangan. Masalan, {SECTORS[2].n} ta o‘quv markazi va maktabdan 8 tasi Instagram’i sust yoki o‘lik bo‘lgani uchun tanlangan (klinikalarda 21 tadan 8 ta, restoranlarda 22 tadan 7 ta). Jadval har bir soha ichidagi holatni ko‘rsatadi.</p>
      </section>

      <section className="bg-ivory py-12 lg:py-20">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <SectionTitle kicker="Nima qilish kerak">Biznes egasiga <span className="mark">5 ta xulosa</span></SectionTitle>
          <ol className="list-decimal space-y-3 pl-6 text-[16.5px] leading-relaxed marker:font-bold">
            <li><b>Muntazamlik — birinchi.</b> Haftasiga 5 ta post qo‘yib, keyin bir oy jim turgandan ko‘ra, har hafta 3 ta qo‘ygan yaxshi. Reja tuzishni <a href="/blog/instagram-kontent-reja-namuna/" className="font-bold text-bronze underline underline-offset-2">kontent-reja namunasi</a> bilan boshlang.</li>
            <li><b>Har postda keyingi qadamni ayting.</b> «Direktga yozing», «Qo‘ng‘iroq qiling», «Bron qiling» — postlarning atigi {pct(t.cta, t.posts)}% ida shunday jumla bor edi.</li>
            <li><b>Matnsiz post qo‘ymang.</b> Postlarning {pct(t.noText, t.posts)}% ida mazmunli matn yo‘q edi (bo‘sh yoki faqat heshteg, emoji): narx, manzil yoki xizmat haqida bir-ikki jumla ham yo‘q.</li>
            <li><b>Profilni tekshiring.</b> Bio, havola, aktual storislar va qadalgan postlar — mijoz birinchi ko‘radigan joy. <a href="/blog/instagram-profil-tekshiruv/" className="font-bold text-bronze underline underline-offset-2">8 ta savollik tekshiruv</a>.</li>
            <li><b>Instagram’dan tashqarini ham unutmang.</b> {INCLUDED} tadan {t.yandexZeroReviews} ta biznesning Yandex’da birorta ham yozma sharhi yo‘q edi. Mijozlardan sharh so‘rang va har biriga javob yozing.</li>
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[820px] px-5 py-12 sm:px-8 lg:py-20">
        <SectionTitle kicker="Qanday o‘tkazildi">Usul va <span className="serif text-[1.12em]">cheklovlar</span></SectionTitle>
        <ul className="list-disc space-y-2 pl-6 text-[15.5px] leading-relaxed text-text-2 marker:text-gold-deep">
          <li>Vaqt: {RESEARCH_DATE}. Tekshiruvni OBRO AGENCY jamoasi o‘tkazdi.</li>
          <li>Kimlar: Farg‘onadagi uch sohadan {CHECKED} ta biznes — 22 ta klinika, 10 ta o‘quv markazi va maktab, 25 ta restoran va kafe. Ular tasodifiy tanlanmagan: bu agentlikning potensial mijozlar ro‘yxati edi. 26 tasi Instagram’i sust, o‘lik yoki topilmagani uchun, 31 tasi esa mashhur, mijozi ko‘p biznes bo‘lgani uchun tanlangan. 90 kundan ortiq jim sahifalarning hammasi birinchi guruhdan. Shuning uchun natija butun Farg‘onani emas, shu bizneslarni ko‘rsatadi.</li>
          <li>{CHECKED} tadan 2 tasining Instagram sahifasi topilmadi, yana 2 tasida topilgan sahifa shu biznesnikimi — aniq emas. Ular hisobga kiritilmadi: natijalar {INCLUDED} ta sahifa bo‘yicha.</li>
          <li>Har sahifada profil va oxirgi 12 ta post ko‘rildi (5 ta sahifada jami 12 tadan kam post bor edi — hammasi bo‘lib 609 ta post): sana, turi (Reels, foto, karusel, video), layk, izohlar soni, ko‘rishlar, mazmunli matn bor-yo‘qligi (faqat heshteg yoki emoji — matnsiz hisoblandi), yozuvi (lotin yoki kirill), chaqiriq va hamkorlik. Reels ko‘rishlari sahifaning Reels bo‘limidan olindi.</li>
          <li>«O‘lik» — 90 kundan ortiq post yo‘q; «sust» — 30 kundan ortiq post yo‘q yoki oxirgi 30 kunda 1 tadan ko‘p post chiqmagan. «Chaqiriq» — post matnida o‘quvchiga keyingi qadam aytilgan («yozing», «qo‘ng‘iroq qiling», «bron qiling»).</li>
          <li>Hamkorlik (collab) postlarining layklariga hamkor sahifa auditoriyasi ham qo‘shiladi; 2 ta sahifada hamkorlik belgisi qo‘shimcha tekshirilmagan. Ba’zi postlarda layk soni yashirilgan. Yandex ma’lumotlari Yandex Xaritadagi kartochkadan olindi; ayrim bizneslarda kartochka nom bo‘yicha moslangan va qo‘shimcha tekshirilmagan.</li>
          <li>Biznes nomlari ataylab chiqarilmadi.</li>
        </ul>
        <div className="mt-6 rounded-2xl bg-white p-4 shadow-card sm:p-5">
          <b className="block font-display text-[15px]">Iqtibos uchun</b>
          <p className="mt-1 text-[14.5px] leading-relaxed text-text-2">Ma’lumotdan foydalansangiz, manbani shunday ko‘rsating: «Manba: OBRO AGENCY tadqiqoti, “Farg‘ona bizneslari Instagram’da”, {RESEARCH_DATE}» va shu sahifaga havola bering.</p>
        </div>
        <p className="mt-4 text-[13.5px] text-text-2">O‘zgarishlar: 2026-yil 11-dekabr — birinchi nashr.</p>
      </section>

      <ClosingCta />
    </PublicLayout>
  )
}
