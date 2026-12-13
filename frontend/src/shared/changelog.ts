// Versiyalar tarixi. Har yangilanishda eng yuqoriga yangi yozuv qo'shiladi: oddiy tilda, nima o'zgargani.
export interface Release {
  version: string
  date: string
  title: string
  changes: { area: string; items: string[] }[]
}

export const RELEASES: Release[] = [
  {
    version: '1.24',
    date: '2026-12-13',
    title: 'Workshop guruhi va lidlar filtri',
    changes: [
      { area: 'Mijozlar', items: ['«Manba» filtri: masalan, faqat workshopga yozilganlarni ko‘rish (CRM’da oldin bor bo‘lib, workshopga yozilganlar ham chiqadi)', 'Ro‘yxatda «Telefon» ustuni: bosilsa qo‘ng‘iroq qilinadi', 'Manba tanlanganda eng yangi lid birinchi turadi va qo‘shilgan sanasi ko‘rinadi'] },
      { area: 'obroagency.uz', items: ['Workshopga ro‘yxatdan o‘tgach «Guruhga qo‘shilish» tugmasi workshop Telegram guruhiga olib boradi'] },
    ],
  },
  {
    version: '1.23',
    date: '2026-12-13',
    title: 'Workshop: Telegram kanal va Meta Pixel',
    changes: [
      { area: 'obroagency.uz', items: ['Ro‘yxatdan o‘tgach «Kanalga qo‘shilish» tugmasi chiqadi (t.me/obrooagency); telefonda u pastda ham turadi', 'Meta Pixel ulandi: sahifa ochilishi, ro‘yxatdan o‘tish (Lead) va kanalga o‘tish reklama kabinetida ko‘rinadi'] },
    ],
  },
  {
    version: '1.22',
    date: '2026-12-12',
    title: 'Workshop formasi: tuzatishlar',
    changes: [
      { area: 'obroagency.uz', items: ['Telefonda pastdagi doimiy tugma endi formaning «Ro‘yxatdan o‘tish» tugmasini yopib qo‘ymaydi', 'Telefon raqami to‘liq bo‘lmasa (raqam kam yoki ortiqcha) forma qabul qilmaydi va xato maydonga o‘tadi', 'Joy nomi to‘liq: C-Space Academy, Farg‘ona'] },
      { area: 'Mijozlar', items: ['Raqam CRM’da boshqacha yozilgan bo‘lsa ham (masalan «91 234 56 78») topiladi: yangi kartochka ochilmaydi, eskisiga izoh qo‘shiladi', 'Ro‘yxat juda ko‘payib ketsa ham saqlanadi — soatiga 120 tadan oshsa faqat xabar yuborilmaydi'] },
    ],
  },
  {
    version: '1.21',
    date: '2026-12-12',
    title: 'Workshop sahifasi va ro‘yxat',
    changes: [
      { area: 'obroagency.uz', items: ['Yangi sahifa obroagency.uz/workshop/: 19-dekabrdagi bepul workshopga ro‘yxatdan o‘tish (target reklama uchun)', 'Telefonda pastda doim «Ro‘yxatdan o‘tish» tugmasi turadi', 'Ro‘yxatdan keyin Telegram guruh havolasi chiqadi (havola sozlamaga qo‘shilgach)'] },
      { area: 'Mijozlar', items: ['Workshopga yozilganlar Voronkaga «Workshop: 19-dekabr 2026» manbasi bilan tushadi, rahbarlarga xabar boradi', 'Raqam CRM’da allaqachon bo‘lsa, yangi kartochka ochilmaydi — eskisiga izoh qo‘shiladi'] },
      { area: 'Texnik', items: ['Meta Pixel ulanishi tayyor (ID berilganda): ro‘yxat va guruhga o‘tish hodisalari', 'Google uchun tadbir ma’lumoti (sana, joy, bepul) va workshopning o‘z ulashish rasmi'] },
    ],
  },
  {
    version: '1.20',
    date: '2026-12-11',
    title: 'Sayt: blog, tadqiqot, ruscha sahifa',
    changes: [
      { area: 'obroagency.uz', items: ['Blog: Instagram profilini tekshirish, bio yozish, kontent-reja, faollikni hisoblash va target reklama haqida 5 ta maqola', 'Tadqiqot: «Farg‘ona bizneslari Instagram’da» — 53 ta sahifa tahlili, biznes nomlarisiz', 'Ruscha sahifa (/ru/) va «Biz haqimizda» sahifasi', 'Narxlar sahifasida «Narx nimaga bog‘liq» bo‘limi; xizmat sahifalarida «Foydali maqolalar»'] },
      { area: 'Texnik', items: ['Sayt tezroq ochiladi: shriftlar qisqartirildi (CSS 3 barobar kichik), birinchi ekran shriftlari oldindan yuklanadi', 'Maqolalar matni faqat blog sahifasida yuklanadi', 'Google va Yandex uchun: maqola sanalari, muallif, ruscha sahifa bilan til bog‘lanishi (hreflang)'] },
    ],
  },
  {
    version: '1.19',
    date: '2026-12-10',
    title: 'Sayt Google va Yandex uchun: yangi sahifalar',
    changes: [
      { area: 'obroagency.uz', items: ['Yangi sahifalar: «SMM xizmati», «Target reklama», «Narxlar» (tariflarni solishtirish jadvali bilan) va «Aloqa» (bepul audit formasi bilan)', 'Har bir sahifa endi tayyor HTML bo‘lib ochiladi: Google va Yandex matnni JavaScript’siz ko‘radi, har birining o‘z sarlavhasi va tavsifi bor', 'Telegram yoki Instagram’da sayt havolasi tashlansa, yangi ulashish rasmi chiqadi', 'Mavjud bo‘lmagan manzilda «Sahifa topilmadi» sahifasi chiqadi', 'Saytning pastki qismida sahifalar, telefon va manzil'] },
      { area: 'Texnik', items: ['www.obroagency.uz endi obroagency.uz ga yo‘naltiriladi', 'robots.txt va sitemap.xml qo‘shildi; kabinet sahifalari qidiruvdan yashirildi', 'JS va CSS fayllari siqilib yuboriladi: sayt telefonda tezroq ochiladi'] },
    ],
  },
  {
    version: '1.18',
    date: '2026-12-06',
    title: 'Bepul audit formasi va sotuv voronkasi',
    changes: [
      { area: 'obroagency.uz', items: ['«Bepul audit» bloki va formasi: ism, telefon va Instagram yuboriladi, so‘rov CRM’ga «Yangi» bosqichdagi potensial mijoz bo‘lib tushadi, rahbarlarga xabar boradi', 'Yangi bloklar: «Kimlar uchun», «Ishlarimiz» (Yuksalish maktabi), pastda «Avval bepul audit — keyin aniq taklif»', 'Birinchi ekran va savol-javoblar yangilandi, «Qancha vaqtda natija ko‘rinadi?» savoli qo‘shildi'] },
      { area: 'Mijozlar', items: ['«Voronka» ko‘rinishi: kartochkani surib bosqichini o‘zgartirasiz (Yangi → Bog‘lanildi → Audit yuborildi → Uchrashuv → Taklif yuborildi → Shartnoma / Rad etdi)', 'Mijoz sahifasida «Sotuv voronkasi» kartochkasi: mas’ul, audit bali, keyingi qadam va sanasi, oxirgi aloqa, oylik summa, taklif qilingan tarif, reklama beryaptimi', 'Qidiruv telefon raqami va Instagram nomi (@ bilan ham) bo‘yicha ishlaydi; yangi sohalar: mebel, to‘yxona, avtosalon', 'Telefonda «Voronka» va «Vazifalar» doskasida kartochkani barmoq bilan uzoq bosib surish mumkin'] },
      { area: 'Xavfsizlik', items: ['Saytdagi forma va kirish sahifasi uchun IP cheklovi endi aylanib o‘tib bo‘lmaydi; saytdan soatiga 30 tadan ortiq so‘rov kelsa, yangi lid ochilmaydi'] },
    ],
  },
  {
    version: '1.17',
    date: '2026-11-16',
    title: 'Sayt: ixcham tariflar va oylik kalendar',
    changes: [
      { area: 'obroagency.uz', items: ['«Bir oyingiz qanday ko‘rinadi?» kalendari qaytdi: tarif tanlansa, oyda Reels, post va stories qaysi kunlarga tushishi ko‘rinadi', 'Tarif kartochkalari ixcham, hamma joyda bir tartibda (arzondan qimmatga); har birida «Oyni ko‘rish» tugmasi', 'Telefon, planshet va kompyuterda tartibga keltirildi: sarlavha bo‘lim nomlarini to‘smaydi, matnlar kesilmaydi'] },
    ],
  },
  {
    version: '1.16',
    date: '2026-11-14',
    title: 'Sayt telefonda sodda',
    changes: [
      { area: 'obroagency.uz', items: ['Telefonda oddiy pastga suriladigan sahifa: slayd effekti olib tashlandi, «Pastga suring» belgisi', 'Tarif kartochkalari birdaniga ko‘rinadi, har birida «Tanlash» tugmasi Telegram’ga yozadi', 'Birinchi ekranda asosiy narsa: nima qilamiz, narx qanchadan, qanday bog‘lanish'] },
      { area: 'Tariflar', items: ['Mini ($300) tarifi endi taklif qilinmaydi: saytda, botda va skriptda yo‘q, yangi loyihaga tanlab bo‘lmaydi', '«Tariflar» sahifasida u «Sotilmaydi» belgisi bilan oxirida turadi (tarix uchun)'] },
    ],
  },
  {
    version: '1.15',
    date: '2026-11-13',
    title: 'Sotuv skripti',
    changes: [
      { area: 'Mijozlar', items: ['«Sotuv skripti»: potensial mijoz bilan qo‘ng‘iroq, savollar, tarif taklifi, e’tirozlarga javob, yopish va qayta aloqa', 'Potensial mijoz kartasida skript uning ismi va qayerdan kelgani bilan ochiladi', 'Tariflar jadvali «Tariflar» bo‘limidan olinadi; Telegram xabarlarini bir bosishda nusxalash'] },
      { area: 'Oynalar', items: ['Aylantirish chizig‘i bosilganda oyna yopilib qolmaydi'] },
    ],
  },
  {
    version: '1.14',
    date: '2026-11-12',
    title: 'Tayyor fayllar va tez video',
    changes: [
      { area: 'Fayllar', items: ['Kontent joylangach faqat oxirgi tayyor fayl saqlanadi, oraliq versiyalar fayli o‘chadi (disk tejaladi)', 'Video va dizaynlar tezroq ochiladi, videoni oldinga-orqaga surish mumkin; panel sekinlashmaydi'] },
      { area: 'Kontent', items: ['Post (karusel) uchun TZ shart emas: faqat kim qilishi tanlanadi'] },
    ],
  },
  {
    version: '1.13',
    date: '2026-11-12',
    title: 'Kontentni tahrirlash',
    changes: [
      { area: 'Kontent', items: ['«Tahrirlash» tugmasi: turi, sanasi, mavzu, matn, ichki izoh va post havolasini o‘zgartirish (joylanganlarini ham)', '«Joylandi deb belgilash» endi har qanday holatda: oldin qilib bo‘lingan kontentni joylangan sanasi bilan belgilash, ochiq vazifalari o‘zi yopiladi', 'Stories uchun TZ va vazifa shart emas', '«Jami» hisobida faqat Reels va Post (karusel); Stories alohida sanaladi'] },
    ],
  },
  {
    version: '1.12',
    date: '2026-11-12',
    title: 'Kontent rejasida TZ, hisob va ranglar',
    changes: [
      { area: 'Yangi kontent', items: ['Har bosqichga (ssenariy, suratga olish, montaj) kim qilishini va muddatini shu oynaning o‘zida tanlash', '«+ TZ» tugmasi: TZ shu yerda yoziladi va ijrochiga darhol yuboriladi', 'TZ muddatiga soat ham tanlanadi (odatda 18:00): sana yonidagi ro‘yxatdan, TZ sahifasida ham'] },
      { area: 'Kontent reja', items: ['Shu oy nechta Reels, Post (karusel), Stories va jami qo‘yilgani, tarif bo‘yicha yana nechta kerakligi', 'Ranglar: yashil — tayyor/joylandi, sariq — jarayonda, qizil — boshlanmagan, to‘q qizil — muddati o‘tgan', 'Ishchi vazifani boshlasa, kontent o‘zi «jarayonda»ga o‘tadi'] },
    ],
  },
  {
    version: '1.11',
    date: '2026-11-10',
    title: 'Vazifalar doskasi (Trello uslubida)',
    changes: [
      { area: 'Vazifalar', items: ['Doska: Qilinadi → Jarayonda → Tekshiruvda → Bajarildi ustunlari, kartochkani sudrab o‘tkazish (telefonda bosib turib suriladi)', '«Xodimlar bo‘yicha» ko‘rinish: kimda qancha ish borligi ko‘rinadi, kartochkani boshqa odamga sudrab berish mumkin', 'Har ustun ostida «Kartochka qo‘shish»', 'Mijoz va xodim bo‘yicha filtr'] },
      { area: 'Kartochka ichida', items: ['Tafsilot, muddat, muhimlik, kimga berilgani', 'Izohlar: SMM menejer va ishchi shu yerda gaplashadi'] },
      { area: 'Xabarlar', items: ['Ishchiga vazifa berilsa, darhol xabar boradi (panel va Telegram)', 'Ishchi «Tekshiruvda»ga o‘tkazsa, vazifa bergan odamga xabar boradi', 'Qabul qilinsa yoki qaytarilsa, yangi izoh yozilsa ham xabar boradi'] },
    ],
  },
  {
    version: '1.10',
    date: '2026-11-10',
    title: 'Sodda va bog‘langan panel',
    changes: [
      { area: 'Bosh sahifa', items: ['«Bugun nima qilish kerak» ro‘yxati: har kimga o‘z roli bo‘yicha (kechikkan vazifa, yangi TZ, tekshiriladigan kontent, syomka, yangi lidlar, to‘lovlar)', 'Har bir qator bosilsa, kerakli joy darhol ochiladi'] },
      { area: 'Menyu', items: ['Bo‘limlar uch guruhda: Ish, Men, Boshqaruv', 'Tepada «+ Qo‘shish» tugmasi: vazifa, TZ, syomka, kontent, lid bir bosishda'] },
      { area: 'Mijoz sahifasi', items: ['«Ish jarayoni»: shu mijozning kontenti, TZ, syomkalari, vazifalari, lidlari va to‘lovlari bir joyda', 'Har bo‘limda «+» tugmasi: mijoz oldindan tanlangan holda yangi ish ochiladi'] },
      { area: 'Kontent', items: ['Kontent sahifasida shu kontentga yozilgan TZ’lar ham ko‘rinadi'] },
      { area: 'Telefon ilovasi', items: ['iPhone’da tepadagi menyu endi soat va batareya ostiga kirib ketmaydi', 'Menyu, oynalar va pastki qism telefon chetlariga to‘g‘ri moslandi'] },
    ],
  },
  {
    version: '1.9',
    date: '2026-11-10',
    title: 'Telefon ilovasi',
    changes: [
      { area: 'Ilova', items: ['Saytni telefonga ilova qilib o‘rnatish: Android’da bir tugma, iPhone’da qisqa yo‘riqnoma', '«Ilovani o‘rnatish» tugmasi saytda, kirish sahifasida va panel menyusida', 'Ilova ochilganda to‘g‘ri kabinetingizga kiradi', 'Internet bo‘lmasa, tushunarli xabar chiqadi'] },
    ],
  },
  {
    version: '1.8',
    date: '2026-11-10',
    title: 'Telegram bot, domen va kunlik nusxa',
    changes: [
      { area: 'Bot @obroagencybot', items: ['Mijoz va xodim telefon raqamini yuborib botga kiradi', 'Rolga qarab menyu: holat, vazifalar, TZ, syomka, lidlar, to‘lov', '«Kabinetga kirish»: parolsiz, bir martalik havola', 'Yangi odamlar tariflarni ko‘radi va ariza qoldiradi, ariza Mijozlar bo‘limiga potensial bo‘lib tushadi'] },
      { area: 'Sayt', items: ['https://obroagency.uz domeni va SSL sertifikati'] },
      { area: 'Xavfsizlik', items: ['Har kuni 21:00 da baza nusxasi olinadi va Super adminlarga Telegram’da yuboriladi'] },
    ],
  },
  {
    version: '1.7',
    date: '2026-11-10',
    title: '5 ta tarif va hamma uchun CRM',
    changes: [
      { area: 'Tariflar', items: ['Yangi tariflar: Mini ($300) va Lite ($500)', 'Basic, Standard va Premium tarkibi yangi taklifga moslandi (01.11.2026 dan)', 'Eski loyihalar o‘z tarifi versiyasida qoladi'] },
      { area: 'Mijoz kabineti', items: ['CRM kabinet barcha tariflarda to‘liq ochiq', 'Studiya bonusi Standard va Premium’da'] },
      { area: 'Sayt', items: ['Landing 5 ta tarifga moslandi'] },
    ],
  },
  {
    version: '1.6',
    date: '2026-11-10',
    title: 'Yangi server va profil',
    changes: [
      { area: 'Server', items: ['Panel yangi serverga ko‘chdi: http://185.176.252.245', 'Barcha ma’lumotlar, fayllar va parollar o‘zgarmay ko‘chirildi'] },
      { area: 'Profil', items: ['Har kim o‘z ism familiyasi va emailini o‘zgartira oladi', 'Telefon (login) o‘zgarmaydi'] },
    ],
  },
  {
    version: '1.5',
    date: '2026-10-31',
    title: 'To‘liq moliya, Harakatlar va Versiyalar',
    changes: [
      { area: 'Hisoblar', items: ['Har bir kassa va karta qoldig‘i o‘zi hisoblanadi', 'Oylik ko‘chirma: nima kirdi, nima chiqdi', 'Hisoblar orasida o‘tkazma, dollar almashtirish ham'] },
      { area: 'Foyda va hisobot', items: ['Bonus, dona ish va jarima endi sof foydaga ta’sir qiladi (oldin hisobga kirmas edi)', 'Pul oqimi: haqiqatda kirgan va chiqqan pul', 'Har bir mijoz qancha foyda keltirgani', '12 oylik foyda grafigi va CSV yuklab olish', 'Yopilgan oyni super admin qayta ocha oladi'] },
      { area: 'Sheriklar', items: ['Sheriklar va ulush foizini o‘zingiz kiritasiz (oldin foyda doim ikkiga bo‘linardi)', 'Sherik olgan pul alohida yoziladi'] },
      { area: 'Xarajatlar', items: ['Xarajatni bekor qilish, chek biriktirish, mijozga bog‘lash', 'Oy, holat va kategoriya bo‘yicha filtr', 'Takroriy xarajatlar (ijara, servis) o‘zi yoziladi', 'Xodim «Mening hisobim» bo‘limidan xarajat so‘rovi yubora oladi'] },
      { area: 'To‘lov va qarz', items: ['Hisob-fakturasiz to‘lov va avansni taqsimlash', 'Hisob-fakturaga qo‘shimcha xizmat qatori qo‘shish', 'Qarzdorlar ro‘yxati va bir tugma bilan eslatma', 'To‘lov muddati yaqinlashsa yoki o‘tsa, o‘zi ogohlantiradi'] },
      { area: 'Maosh', items: ['To‘langan maoshlar tarixi va xato to‘lovni bekor qilish', 'Qoldiqdan ko‘p to‘lab bo‘lmaydi', 'To‘lov sanasi va qaysi hisobdan berilgani yoziladi', 'Vedomost tasdiqlanmasa, 5-sanada eslatadi'] },
      { area: 'Harakatlar', items: ['Kim, qachon, nima qilgani bitta joyda', 'Bo‘lim, odam va sana bo‘yicha filtr'] },
      { area: 'Versiyalar', items: ['Shu sahifa: har yangilanishda nima o‘zgargani'] },
    ],
  },
  {
    version: '1.4',
    date: '2026-10-31',
    title: 'Landing page',
    changes: [
      { area: 'Sayt', items: ['Agentlik sayti: tariflar, oy taqvimi, CRM namunasi, aloqa', 'Telefonda doim ko‘rinadigan qo‘ng‘iroq va Telegram tugmalari'] },
      { area: 'Kirish', items: ['Mijozlar sayt burchagidagi Login orqali kiradi', 'Jamoa uchun alohida /jamoa sahifasi'] },
    ],
  },
  {
    version: '1.3',
    date: '2026-10-31',
    title: 'Lidlar, TZ va syomka',
    changes: [
      { area: 'Lidlar', items: ['Yuboraman, sayt va formalardan lid CRM’ga o‘zi tushadi', 'Takror va spam hisobotga kirmaydi', 'Javobsiz lid haqida 15 daqiqada, 1 soatda rahbarga ogohlantirish'] },
      { area: 'TZ', items: ['SMM ijodkorga TZ yozadi, ijodkor qabul qilib topshiradi', 'Kadrlar ro‘yxati va muddat eslatmalari'] },
      { area: 'Syomka', items: ['Syomka kalendari va bandlik to‘qnashuvi haqida ogohlantirish', 'Mijoz syomkani kabinetdan tasdiqlaydi'] },
    ],
  },
  {
    version: '1.2',
    date: '2026-10-25',
    title: 'Serverga chiqdi',
    changes: [{ area: 'Server', items: ['Panel serverda ishga tushdi', 'Har bir rol uchun sinov akkauntlari'] }],
  },
  {
    version: '1.1',
    date: '2026-10-25',
    title: 'Telegram bot va kurs',
    changes: [{ area: 'Bot', items: ['Bildirishnomalar, vazifalar, ish jurnali va tasdiqlash botda', 'Dollar kursi Markaziy bankdan o‘zi olinadi'] }],
  },
  {
    version: '1.0',
    date: '2026-10-25',
    title: 'Birinchi versiya',
    changes: [{ area: 'Panel', items: ['Mijozlar, kontent reja, vazifalar, ish jurnali', 'Hisob-faktura, to‘lov, foizli maosh', 'Mijoz kabineti'] }],
  },
]

export const LATEST_VERSION = RELEASES[0].version
export const SEEN_KEY = 'obro-seen-version'

export function hasUnseenRelease() {
  try {
    return window.localStorage.getItem(SEEN_KEY) !== LATEST_VERSION
  } catch {
    return false
  }
}

export function markReleaseSeen() {
  try {
    window.localStorage.setItem(SEEN_KEY, LATEST_VERSION)
  } catch {
    // Brauzer xotirasi yopiq bo'lsa ham sahifa ishlayveradi.
  }
}
