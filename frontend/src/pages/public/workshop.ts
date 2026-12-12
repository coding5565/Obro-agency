// Workshop landingi (obroagency.uz/workshop/) sozlamalari. Sana, joy va havolalar shu yerda.
// Reklama videolaridagi va'dalar bilan bir xil bo'lsin: 19-dekabr, 14:00, Farg‘ona, bepul, joylar cheklangan.

export const WORKSHOP = {
  path: '/workshop/',
  title: 'Instagram orqali mijoz topish',
  dateText: '19-dekabr, shanba',
  timeText: '14:00',
  startIso: '2026-12-19T14:00:00+05:00',
  endIso: '2026-12-19T15:15:00+05:00',
  minutes: 75,
  place: 'C-Space Academy, Farg‘ona',
  // Aniq manzil yoki mo'ljal (masalan, «Al-Farg‘oniy ko‘chasi, … yonida»). Bo'sh bo'lsa sahifada «manzil guruhda» deyiladi.
  address: '',
  speaker: 'Mirzohid Vahobov',
  speakerRole: 'OBRO AGENCY · Xonim.uz kafesi egasi',
  // Telegram guruh havolasi (https://t.me/+…). Ro'yxatdan o'tgach shu tugma chiqadi.
  groupUrl: '',
  // Meta Pixel ID (Events Manager → Data sources). Bo'sh bo'lsa piksel yuklanmaydi.
  pixelId: '',
}

export const WORKSHOP_BUSINESS: [string, string][] = [
  ['cafe', 'Kafe / restoran'],
  ['education', 'O‘quv markazi'],
  ['beauty', 'Go‘zallik'],
  ['clinic', 'Klinika'],
  ['retail', 'Savdo'],
  ['service', 'Xizmat'],
  ['other', 'Boshqa'],
]
