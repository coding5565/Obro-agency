// «Farg‘ona bizneslari Instagram’da» tadqiqoti. Manba: OBRO AGENCY auditi, 2026-yil 21–23-oktabr
// (Desktop\Obro Media\07_Bozor_tahlili\Fargona_Instagram_audit_57_biznes.xlsx). Raqamlar shu fayldan hisoblangan:
// 57 tadan 2 tasining sahifasi topilmagan, 2 tasining sahifasi mosligi aniq emas — ular hisobga kirmagan (53 ta).
// Biznes nomlari ataylab chiqarilmaydi. Raqamni o'zgartirsangiz, xom sonni (count) o'zgartiring: foiz kodda hisoblanadi.

export interface SectorStats {
  name: string
  n: number
  dead90: number // 90 kundan ortiq post yo'q
  silent30: number // oxirgi 30 kunda post yo'q
  medianDaysSinceLast: number
  medianPostsPerMonth: number
  medianFollowers: number
  medianLikePerFollowerPct: number
  medianReelsViews: number
  ctaPosts: number
  postsCounted: number
  medianYandexReviews: number
}

export const RESEARCH_PATH = '/tadqiqot/fargona-instagram-2026/'
export const RESEARCH_DATE = '2026-yil 21–23-oktabr'
export const CHECKED = 57
export const INCLUDED = 53

export const TOTAL = {
  posts: 609,
  reels: 498,
  foto: 60,
  karusel: 28,
  video: 23,
  cta: 113,
  noText: 140,
  cyrillic: 124,
  collab: 159,
  zeroCtaBusinesses: 20,
  dead90: 16,
  silent30: 22,
  medianPostsPerMonth: 3.8,
  medianDaysSinceLast: 16,
  yandexRated: 44,
  yandexZeroReviews: 7,
  medianYandexReviews: 19,
  status: { olik: 16, sust: 12, ortacha: 23, kuchli: 2 },
}

export const SECTORS: SectorStats[] = [
  { name: 'Klinikalar', n: 21, dead90: 6, silent30: 7, medianDaysSinceLast: 15, medianPostsPerMonth: 3.9, medianFollowers: 5849, medianLikePerFollowerPct: 2.14, medianReelsViews: 2665, ctaPosts: 47, postsCounted: 246, medianYandexReviews: 15 },
  { name: 'Restoran va kafelar', n: 22, dead90: 6, silent30: 7, medianDaysSinceLast: 7.5, medianPostsPerMonth: 3.6, medianFollowers: 3652, medianLikePerFollowerPct: 2.42, medianReelsViews: 4288, ctaPosts: 47, postsCounted: 250, medianYandexReviews: 47.5 },
  { name: 'Ta’lim', n: 10, dead90: 4, silent30: 8, medianDaysSinceLast: 61, medianPostsPerMonth: 3.4, medianFollowers: 1993, medianLikePerFollowerPct: 1.9, medianReelsViews: 1440, ctaPosts: 19, postsCounted: 113, medianYandexReviews: 4.5 },
]

export function pct(part: number, whole: number) {
  return Math.round((part / whole) * 100)
}

// O'zbekcha son yozuvi: 5 849 → «5 849», 2.14 → «2,14».
export function num(value: number) {
  const [int, frac] = String(value).split('.')
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return frac ? `${grouped},${frac}` : grouped
}
