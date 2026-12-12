import { POSTS } from './blogPosts'
import { RESEARCH_PATH } from './research'

// Ommaviy sahifalar (landing, xizmatlar, narxlar, aloqa, blog, tadqiqot, ruscha) uchun umumiy ma'lumotlar.
// Narx va xizmatlar tijoriy taklifdan. Tasdiqlanmagan raqam (mijozlar soni, sharh, natija) yozilmaydi.

export const SITE = 'https://obroagency.uz'
export const TELEGRAM = 'https://t.me/im_ibrokhimov'
export const INSTAGRAM = 'https://www.instagram.com/obroagency/'
export const MAP = 'https://www.google.com/maps/search/?api=1&query=C-space+coworking+Farg%27ona'
export const PHONE = '+998936444039'
export const PHONE_TEXT = '+998 93 644 40 39'
export const PLACE = 'C-space coworking, Farg‘ona'
export const ABOUT_PATH = '/biz-haqimizda/'

export function telegramFor(plan: string) {
  return `${TELEGRAM}?text=${encodeURIComponent(`Assalomu alaykum! ${plan} tarifi haqida bilmoqchi edim.`)}`
}

export const FOOTER_LINKS: [string, string][] = [
  ['/xizmatlar/smm-xizmati/', 'SMM xizmati'],
  ['/xizmatlar/target-reklama/', 'Target reklama'],
  ['/narxlar/', 'Narxlar'],
  ['/blog/', 'Blog'],
  ['/tadqiqot/fargona-instagram-2026/', 'Tadqiqot'],
  ['/biz-haqimizda/', 'Biz haqimizda'],
  ['/aloqa/', 'Aloqa'],
  ['/#audit', 'Bepul audit'],
  ['/ru/', 'На русском'],
]

export type TierName = 'Lite' | 'Basic' | 'Standard' | 'Premium'

export interface Tier { name: TierName; price: number; post: number; stories: number; reels: number; extras: string[]; studio: boolean; stage: string; forWhom: string }

export const TARGET = 'Target reklama sozlamalari'
export const PLAN = '1 oylik kontent-reja'

export const TIERS: Tier[] = [
  { name: 'Lite', price: 500, post: 6, stories: 10, reels: 10, extras: [TARGET, PLAN], studio: false, stage: 'Sinab ko‘raman', forWhom: 'Sahifasini muntazam yuritishni va reklamani sinab ko‘rishni boshlamoqchi bo‘lgan kichik bizneslar uchun.' },
  { name: 'Basic', price: 800, post: 8, stories: 15, reels: 12, extras: [TARGET, PLAN], studio: false, stage: 'Tartibga solaman', forWhom: 'Yangi bizneslar, shaxsiy brendlar va ijtimoiy tarmoqlarini tartibga keltirmoqchi bo‘lgan kompaniyalar uchun.' },
  { name: 'Standard', price: 1000, post: 10, stories: 20, reels: 14, extras: ['Profilni optimallashtirish', TARGET, PLAN], studio: true, stage: 'Rivojlanyapman', forWhom: 'Faoliyatini tizimli yo‘lga qo‘yishni, brend imijini yaxshilashni va sifatli kontent orqali yangi mijozlarni jalb qilishni istagan bizneslar uchun.' },
  { name: 'Premium', price: 1500, post: 12, stories: 20, reels: 16, extras: ['Profil va brend tahlili', TARGET, PLAN], studio: true, stage: 'Bozorda kuchayaman', forWhom: 'Marketingga jiddiy investitsiya qilayotgan, bozordagi o‘rnini kuchaytirish va tizimli rivojlanishni maqsad qilgan bizneslar uchun.' },
]

export const STEP_TEXTS: [string, string][] = [
  ['G‘oya va strategiya', 'Auditoriya, raqobatchilar va bozorni o‘rganib, kontent strategiyasini tuzamiz.'],
  ['Kontent ishlab chiqarish', 'Video olish, montaj, dizayn va matn. Hammasi brendingizga mos.'],
  ['Reklama va test', 'Turli kreativlarni sinab, eng samarali auditoriyani topamiz.'],
  ['Tahlil va optimallashtirish', 'Ko‘rishlar, murojaatlar, lidlar va xarajatlarni kuzatib, natijani yaxshilaymiz.'],
]

// Alohida kelishuv asosidagi qo'shimcha xizmatlar.
export const EXTRA_TEXTS: [string, string][] = [
  ['Video suratga olish', 'Lokatsiya va uskunalar bilan'],
  ['Model yoki brend face', 'Professional'],
  ['Lokatsiya', 'Suratga olish uchun mos joy'],
  ['Dizayn, animatsiya, 3D', 'Qo‘shimcha ishlab chiqarish'],
]

export const TEAM = 'Jamoa: SMM menejer (SMM va target), videograf-mobilograf va dizayner-montajyor.'

export const NOT_INCLUDED = 'Reklama budjeti, alohida suratga olish kunlari, model va lokatsiya paket narxiga kirmaydi — alohida kelishiladi.'

// Savol-javoblar: kalit bo'yicha olinadi, sahifalarda kerakligi tanlanadi.
export const FAQ_ITEMS = {
  basis: ['Xizmat qanday asosda beriladi?', 'Shartnoma asosida, oylik to‘lov bilan. Minimal muddat — 1 oy. Har oy oxirida hisobot va keyingi oy rejasini birga tasdiqlaymiz.'],
  budget: ['Reklama budjeti narxga kiradimi?', 'Yo‘q. Reklama budjetini o‘zingiz belgilaysiz va to‘g‘ridan-to‘g‘ri Meta’ga to‘lanadi. Biz uni sozlaymiz, test qilamiz va natijasini kabinetda ko‘rsatamiz.'],
  shoot: ['Syomka, model va lokatsiya paketga kiradimi?', 'Paketdagi kontent uchun oddiy syomkalar kiradi. Alohida syomka kunlari, model yoki maxsus lokatsiya kerak bo‘lsa, alohida kelishiladi. Standard va Premium tariflarida studiya bonus sifatida beriladi.'],
  guarantee: ['Savdo sonini kafolatlaysizmi?', 'Savdo sizning sotuv jarayoningizga ham bog‘liq, shuning uchun uni kafolatlamaymiz. Biz murojaatlar oqimini, ularning narxini va o‘sishini ochiq ko‘rsatamiz — va sotuv jarayoningizni yaxshilash bo‘yicha ham maslahat beramiz.'],
  cabinet: ['Ish qanday ketayotganini qayerdan ko‘raman?', 'Telefoningizdagi shaxsiy kabinetda: kontent kalendari, tasdiqlash uchun materiallar va oylik hisobot.'],
  timing: ['Qancha vaqtda natija ko‘rinadi?', 'Birinchi 2 haftada kontent va reklama ishga tushadi, birinchi murojaatlar odatda shu davrda keladi. Barqaror natija 2–3 oyda shakllanadi.'],
} satisfies Record<string, [string, string]>

export type FaqKey = keyof typeof FAQ_ITEMS

export const AUDIENCE_GROUPS: [string, string[]][] = [
  ['Ta’lim', ['O‘quv markazlar', 'Xususiy maktablar', 'Bog‘chalar']],
  ['Tibbiyot va go‘zallik', ['Klinikalar', 'Stomatologiya', 'Kosmetologiya']],
  ['Xizmat va savdo', ['Restoranlar', 'Mebel', 'To‘yxonalar', 'Avtosalonlar']],
]

// Panel (kabinet) manzillarining birinchi qismi. deploy/install.sh dagi nginx regex (location ~ ^/(login|…)) bilan bir xil bo'lsin:
// bu yo'llarga bo'sh qobiq (app.html) beriladi va qidiruvdan yashiriladi. Qolgan noma'lum manzillar — 404.
export const PANEL_PREFIXES = ['login', 'jamoa', 'invite', 'kirish', 'ilova', 'app', 'portal']

export function isPanelPath(pathname: string) {
  return PANEL_PREFIXES.includes(pathname.split('/')[1] ?? '')
}

// Har bir ommaviy sahifaning manzili va qidiruv uchun sarlavhasi. Build paytida shu ro'yxatdan tayyor HTML,
// <title>, description, canonical va sitemap.xml yasaladi (scripts/prerender.mjs).
export interface PageMeta {
  path: string
  title: string
  description: string
  crumb?: string // non yo'lidagi oxirgi bo'g'in
  parent?: [string, string] // [nomi, manzili] — non yo'lidagi oraliq bo'g'in
  lang?: 'uz' | 'ru'
  alternates?: { uz: string; ru: string } // hreflang: shu sahifaning boshqa tildagi nusxasi
  article?: { published: string; updated: string } // blog maqolasi
  event?: { name: string; start: string; end: string; place: string; performer: string; description: string } // tadbir (workshop)
  image?: string // ulashish rasmi (og:image), bo'lmasa umumiy rasm
}

const HOME_ALTERNATES = { uz: '/', ru: '/ru/' }

const BASE_PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'SMM agentlik Farg‘ona — Instagram yuritish va target reklama | OBRO AGENCY',
    description: 'OBRO AGENCY — Farg‘onadagi SMM agentlik: Instagram uchun Reels, post va stories, target reklama va oylik tahlil. Tariflar oyiga $500 dan, har birida shaxsiy kabinet. Bepul audit.',
    alternates: HOME_ALTERNATES,
  },
  {
    path: '/xizmatlar/smm-xizmati/',
    title: 'SMM xizmati Farg‘onada — Instagram sahifasini yuritish | OBRO AGENCY',
    description: 'Instagram sahifangizni to‘liq yuritamiz: oylik kontent-reja, Reels, post va stories, syomka, dizayn va matn. Har bir materialni kabinetda ko‘rib tasdiqlaysiz. Farg‘ona.',
    crumb: 'SMM xizmati',
    parent: ['Xizmatlar', '/#xizmatlar'],
  },
  {
    path: '/xizmatlar/target-reklama/',
    title: 'Target reklama Farg‘onada — Instagram va Facebook reklamasi | OBRO AGENCY',
    description: 'Instagram va Facebook’da target reklamani sozlaymiz, kreativlarni sinab, murojaatlar va xarajatlarni kuzatamiz. Natija kabinetda ko‘rinadi. Reklama budjetini o‘zingiz belgilaysiz.',
    crumb: 'Target reklama',
    parent: ['Xizmatlar', '/#xizmatlar'],
  },
  {
    path: '/narxlar/',
    title: 'SMM narxlari Farg‘onada — tariflar va paketlar | OBRO AGENCY',
    description: 'SMM xizmati tariflari oyiga $500 dan $1500 gacha: Lite, Basic, Standard va Premium. Har birida nechta Reels, post va stories borligi, narxga nima kiradi va nima kirmaydi.',
    crumb: 'Narxlar',
  },
  {
    path: '/aloqa/',
    title: 'Aloqa — OBRO AGENCY, SMM agentlik Farg‘ona',
    description: 'OBRO AGENCY bilan bog‘lanish: telefon +998 93 644 40 39, Telegram @im_ibrokhimov, Instagram @obroagency. Farg‘ona, C-space coworking. Bepul audit uchun so‘rov qoldiring.',
    crumb: 'Aloqa',
  },
  {
    path: '/blog/',
    title: 'Blog: Instagram, SMM va target reklama bo‘yicha maqolalar | OBRO AGENCY',
    description: 'Biznes egalari uchun oddiy tilda: Instagram profilini tekshirish, bio yozish, kontent-reja, faollikni hisoblash va target reklama. Farg‘onadagi SMM agentlik tajribasi asosida.',
    crumb: 'Blog',
  },
  {
    path: RESEARCH_PATH,
    title: 'Farg‘ona bizneslari Instagram’da: 53 ta sahifa tahlili (2026) | OBRO AGENCY',
    description: 'Farg‘onadagi 57 ta klinika, o‘quv markazi va restoranning Instagram sahifasini tekshirdik: 609 ta postning 82 foizi Reels, faqat 19 foizida chaqiriq bor. Usul va cheklovlari bilan.',
    crumb: 'Tadqiqot',
    article: { published: '2026-12-11', updated: '2026-12-11' },
  },
  {
    path: '/workshop/',
    title: 'Bepul workshop: Instagram orqali mijoz topish — 19-dekabr, Farg‘ona | OBRO AGENCY',
    description: 'Tadbirkorlar uchun bepul workshop: 19-dekabr, soat 14:00, C-Space Academy, Farg‘ona. 4 ta xato, ikki biznes sahifasining jonli tahlili va ertadan ishlaydigan tizim. Joylar soni cheklangan.',
    image: '/og-workshop.png',
    event: {
      name: 'Instagram orqali mijoz topish — bepul workshop',
      start: '2026-12-19T14:00:00+05:00',
      end: '2026-12-19T15:15:00+05:00',
      place: 'C-Space Academy, Farg‘ona',
      performer: 'Mirzohid Vahobov',
      description: 'Tadbirkorlar uchun bepul workshop: mijozni yo‘qotadigan 4 ta xato, ikki biznesning Instagram sahifasini jonli tahlil, profil, kontent va reklama tizimi.',
    },
  },
  {
    path: ABOUT_PATH,
    title: 'Biz haqimizda — OBRO AGENCY, Farg‘onadagi SMM agentlik',
    description: 'OBRO AGENCY jamoasi: SMM menejer, videograf-mobilograf va dizayner-montajyor. Qanday ishlaymiz, qoidalarimiz va blog hamda tadqiqot qanday tayyorlanishi.',
    crumb: 'Biz haqimizda',
  },
  {
    path: '/ru/',
    title: 'SMM-агентство в Фергане — ведение Instagram и таргетированная реклама | OBRO AGENCY',
    description: 'OBRO AGENCY — SMM-агентство в Фергане: Reels, посты и сторис для Instagram, таргетированная реклама и ежемесячный отчёт. Личный кабинет в каждом тарифе. Бесплатный аудит профиля.',
    lang: 'ru',
    alternates: HOME_ALTERNATES,
  },
]

export const PAGES: PageMeta[] = [
  ...BASE_PAGES,
  ...POSTS.map((post): PageMeta => ({
    path: `/blog/${post.slug}/`,
    title: post.title,
    description: post.description,
    crumb: post.h1.length > 48 ? `${post.h1.slice(0, 46)}…` : post.h1,
    parent: ['Blog', '/blog/'],
    article: { published: post.published, updated: post.updated },
  })),
]

export const NOT_FOUND_META: PageMeta = {
  path: '/404/',
  title: 'Sahifa topilmadi | OBRO AGENCY',
  description: 'Bu manzilda sahifa yo‘q. OBRO AGENCY bosh sahifasiga, xizmatlar yoki narxlar sahifasiga o‘ting.',
}

export function pageMeta(path: string): PageMeta {
  return PAGES.find((page) => page.path === path) ?? NOT_FOUND_META
}
