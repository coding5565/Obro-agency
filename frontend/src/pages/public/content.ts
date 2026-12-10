// Blog maqolalari, tadqiqot va ruscha sahifa uchun matn turlari. Matnlarning o'zi alohida fayllarda:
// blogPosts.ts, research.ts, ru.ts. Matnda havola: [matn](/manzil/), qalin: **matn**.

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'tip'; title: string; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }

export interface ArticleMeta {
  slug: string
  title: string // <title> va qidiruv natijasi
  description: string // meta description
  h1: string
  lead: string
  published: string // YYYY-MM-DD
  updated: string // YYYY-MM-DD
  readMinutes: number
  hub: 'smm' | 'target' // qaysi xizmat sahifasida «Foydali maqolalar» ro'yxatiga chiqadi
}

export interface ArticleContent {
  body: Block[]
  faq: [string, string][]
  related: [string, string][] // [manzil, matn]
}

export const AUTHOR = {
  name: 'OBRO AGENCY jamoasi',
  url: '/biz-haqimizda/',
  howMade: 'Maqola jamoamizning ish materiallari (seminar, audit va ish jarayoni) asosida tayyorlandi. Matnni yozishda sun’iy intellekt yordamidan foydalanildi; raqamlar va da’volar manbalari bilan tekshirildi.',
  bio: 'Farg‘onadagi SMM agentlik: SMM menejer (SMM va target), videograf-mobilograf va dizayner-montajyor. Maqolalar bizning ish jarayonimiz va mijozlar bilan ishlash tajribamiz asosida yozilgan.',
}
