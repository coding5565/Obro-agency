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
  // Aniq manzil yoki mo'ljal (masalan, «Al-Farg‘oniy ko‘chasi, … yonida»). Bo'sh bo'lsa «ro'yxatdan o'tganlarga yuboramiz» deyiladi.
  address: '',
  speaker: 'Mirzohid Vahobov',
  speakerRole: 'OBRO AGENCY · Xonim.uz kafesi egasi',
  // Workshop Telegram guruhining taklif havolasi. Ro'yxatdan o'tgach «Guruhga qo'shilish» tugmasi chiqadi; bo'sh bo'lsa chiqmaydi.
  telegramUrl: 'https://t.me/+ZkemTGY9G4M5OGY6',
  // Meta Pixel ID (Events Manager → Data sources). Bo'sh bo'lsa piksel yuklanmaydi.
  pixelId: '1423990276205526',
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
