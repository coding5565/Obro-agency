import type { ArticleContent } from './content'

// Blog maqolalari matni (slug → matn). Agentlik seminari, ish jarayoni va 53 sahifalik tadqiqot asosida tayyorlangan
// (2026-12-11), har biri alohida tekshirilgan. Faqat maqola sahifasida yuklanadi (blogStore.ts).
export const CONTENT: Record<string, ArticleContent> = {
  "instagram-profil-tekshiruv": {
    "body": [
      {
        "type": "h2",
        "text": "Nega biznes profilini alohida tekshirish kerak?"
      },
      {
        "type": "p",
        "text": "Chunki reklama, Reels (qisqa vertikal video) yoki tanishning tavsiyasi orqali kelgan odam avval profilingizni ko‘radi va shu yerda hal qiladi: yozadimi, qo‘ng‘iroq qiladimi yoki chiqib ketadimi. Seminarimizda ko‘rib chiqadigan uchta xatoning biri aynan shu — **profilga e’tibor bermaslik**: bio, havola va chaqiriq tugmasi ishlatilmagan, aktual storislar bo‘sh yoki tartibsiz. Bunday sahifaga kirgan odam ko‘pincha mijozga aylanmaydi: yozmaydi, qo‘ng‘iroq qilmaydi. Chaqiriq (inglizcha CTA) — odamga keyingi qadamni aytish: «Yozing», «Qo‘ng‘iroq qiling», «Buyurtma bering»."
      },
      {
        "type": "p",
        "text": "Profilni virtual do‘kon deb tasavvur qiling: do‘konga kirgan odam peshtaxtada nima borligini, narxini va kimga murojaat qilishni darhol ko‘radi. Amalda esa profil ko‘pincha bir marta sozlanadi va keyin unutiladi. 2026-yil oktabrida o‘tkazgan [Farg‘onadagi 53 ta biznes sahifasi bo‘yicha tadqiqotimizda](/tadqiqot/fargona-instagram-2026/) 22 ta sahifada oxirgi 30 kunda birorta ham post chiqmagan, ulardan 16 tasida esa 3 oydan ortiq yangi post yo‘q edi. Bu butun Farg‘ona emas — biz tekshirgan 53 ta klinika, o‘quv markazi, restoran va kafe sahifasi xolos (ulardan 26 tasi Instagram’i sust yoki o‘lik bo‘lgani uchun tanlangan, shuning uchun jim sahifalar ulushi umumiy holatdan yuqoriroq bo‘lishi mumkin). Lekin bunday profilga kirgan odam «bu yer hali ishlayaptimi?» degan savol bilan qoladi."
      },
      {
        "type": "h2",
        "text": "Profilni tekshirish uchun qaysi 8 savolga javob berish kerak?"
      },
      {
        "type": "p",
        "text": "Telefoningizda o‘z profilingizni oching va quyidagi savollarga birma-bir javob bering — bunga 3 daqiqa yetadi. Har bir «ha» — bitta ball."
      },
      {
        "type": "ol",
        "items": [
          "**Profil rasmi kichik doirada ham aniq ko‘rinadimi?** Izohlar, storislar va qidiruvda u juda kichik chiqadi. Mayda yozuvli logotip o‘qilmasa, belgini kattaroq va soddaroq qiling.",
          "**Ism maydonida soha va shahar bormi?** Namuna: «[Klinika nomi] · Stomatologiya Farg‘ona». Ism maydoni Instagram qidiruvida ham hisobga olinadi.",
          "**Bio’ni o‘qigan odam nima qilishingizni darhol tushunadimi?** Bio — ismingiz ostidagi qisqa matn. Unda nima qilishingiz, kimlar uchun va qayerda ishlashingiz yozilgan bo‘lsin.",
          "**Bio’da chaqiriq bormi?** «Yozing», «Qabulga yoziling», «Buyurtma bering» — odamga keyingi qadamni ayting.",
          "**Havola va aloqa tugmalari ishlaydimi?** Havola ochiladimi, telefon raqami hozirgimi, «Yo‘nalish» to‘g‘ri manzilga olib boradimi — o‘zingiz bosib ko‘ring.",
          "**Aktual storislar tartiblimi, ichi bo‘sh emasmi?** Aktual storislar (inglizcha highlights) — profil ostidagi doirachalar, storislar u yerda saqlanib turadi.",
          "**Qadalgan post bormi va u eskirmaganmi?** Qadalgan (inglizcha pinned) post profildagi postlar to‘rining boshida turadi. Tugagan aksiya qadalib qolgan bo‘lsa, javob — «yo‘q».",
          "**Oxirgi postlar bitta biznesga o‘xshaydimi?** To‘rdagi oxirgi postlarga qarab nima sotilayotgani tushunarlimi?"
        ]
      },
      {
        "type": "tip",
        "title": "Natijani qanday o‘qish kerak",
        "text": "8 tadan 8 — profil tayyor, endi asosiy e’tibor kontentga. 6–7 — bir-ikki joyni tuzatish qoldi. 5 va undan kam bo‘lsa — bu yomon emas, bu ertangi vazifalar ro‘yxati. Har bir «yo‘q»ni alohida vazifa qilib yozing va bajarganingizni belgilab boring."
      },
      {
        "type": "h2",
        "text": "Ideal biznes profil qanday ko‘rinadi?"
      },
      {
        "type": "p",
        "text": "Ideal profilda to‘rtta zona bor: ism va bio, aloqa tugmalari va havola, aktual storislar, qadalgan postlar. Jadval seminarimizdagi «ideal profil» chizmasi asosida tuzilgan; klinika va kafe misollari — namuna, ularni o‘z sohangizga moslang."
      },
      {
        "type": "table",
        "head": [
          "Zona",
          "Nima bo‘lishi kerak",
          "Namuna"
        ],
        "rows": [
          [
            "1. Ism va bio",
            "Ism maydonida soha va shahar. Bio’da nima qilishingiz va chaqiriq",
            "«[Klinika nomi] · Stomatologiya Farg‘ona»"
          ],
          [
            "2. Aloqa tugmalari va havola",
            "Qo‘ng‘iroq, xabar, yo‘nalish va havola — hammasi ishlaydi",
            "Bir bosishda qo‘ng‘iroq qilish yoki direktga (Instagram’dagi shaxsiy xabarlarga) yozish"
          ],
          [
            "3. Aktual storislar",
            "Mijoz eng ko‘p beradigan savollarga javob",
            "Klinika: Xizmatlar · Shifokorlar · Sharhlar · Savol-javob · Manzil. Kafe: Menyu · Yetkazish · Sharhlar · Manzil"
          ],
          [
            "4. Qadalgan postlar",
            "Vitrinaning eng ko‘rinadigan joyi",
            "Biz kimmiz · Mijoz fikri · Hozirgi taklif va qanday buyurtma berish"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Tekshiruvdagi 1–4-savollar (rasm, ism, bio va undagi chaqiriq) birinchi zonaga, 5-savol ikkinchisiga, 6- va 7-savollar uchinchi va to‘rtinchi zonaga tegishli. 8-savol esa vitrinadan keyingi qism — muntazam postlar haqida."
      },
      {
        "type": "h2",
        "text": "Har bir «yo‘q»ni qanday tuzatish mumkin?"
      },
      {
        "type": "p",
        "text": "Ko‘p bandlarni telefonning o‘zida, dizaynersiz tuzatish mumkin. Quyida eng ko‘p savol tug‘diradigan joylar bo‘yicha qisqa izoh."
      },
      {
        "type": "h3",
        "text": "Ism maydoni va bio: soha, shahar va chaqiriq"
      },
      {
        "type": "p",
        "text": "Ism maydoniga brend nomidan tashqari soha va shaharni yozing. Bu @nik emas: ism maydoni — profilingizda qalin harflar bilan ko‘rinadigan nom, @nik esa sahifangiz manzili. Instagram blogidagi [qidiruv qanday ishlashi haqidagi rasmiy maqolada](https://about.instagram.com/blog/announcements/break-down-how-instagram-search-works) (2021-yil avgust) aytilishicha, qidiruv yozilgan so‘zni foydalanuvchi nomlari, bio, post matni, heshteg va joylar bilan solishtiradi. U yerda faoliyatingizga mos @nik yoki profil nomini tanlash, kichik bizneslarga esa joylashuvni bio’da ko‘rsatish tavsiya qilinadi."
      },
      {
        "type": "p",
        "text": "Bio’ni tekshirishning eng oddiy usuli — seminarimizdagi «bio testi»: bio’ngizni biznesingizni bilmaydigan odamga o‘qib bering va so‘rang — bu qanday biznes, qayerda, qanday buyurtma beriladi? Javob bera olmasa, bio’ni qayta yozish kerak. Seminardagi zaif namuna — «Sifat va ishonch. Biz bilan birga!»: bunday bio har qanday biznesga mos keladi, demak, hech kimga mos emas. Bio’ni 4 qismli formula bo‘yicha qayta yozish uchun [Instagram bio yozish formulasi va namunalari](/blog/instagram-bio-yozish/) maqolasidan foydalaning."
      },
      {
        "type": "p",
        "text": "Chaqiriq faqat bio’da emas, postlarda ham kam uchraydi: [tadqiqotimizda ko‘rilgan 609 ta postdan](/tadqiqot/fargona-instagram-2026/) atigi 113 tasida (19%) o‘quvchiga keyingi qadam aytilgan, 53 ta biznesdan 20 tasining oxirgi 12 ta postida esa birorta ham chaqiriq yo‘q edi. Odam postni ko‘radi, lekin keyin nima qilishini bilmaydi."
      },
      {
        "type": "h3",
        "text": "Havola va aloqa tugmalari: o‘zingiz bosib ko‘ring"
      },
      {
        "type": "p",
        "text": "Bu bandni faqat amalda tekshirish mumkin. Boshqa telefondan yoki tanishingiz akkauntidan profilingizni oching va har bir tugmani bosing: qo‘ng‘iroq hozirgi raqamga ketadimi, xabar direktga tushadimi, «Yo‘nalish» xaritada to‘g‘ri joyni ko‘rsatadimi, bio’dagi havola ochiladimi va kerakli sahifaga olib boradimi?"
      },
      {
        "type": "p",
        "text": "[Professional akkauntlar haqidagi Instagram yordam markazi sahifasiga](https://www.facebook.com/help/instagram/138925576505882) ko‘ra, professional akkauntga profil tepasida chiqadigan aloqa tugmasini (ruscha interfeysda «Связаться») qo‘shish mumkin: unga telefon raqami, elektron pochta va yo‘nalish kiritiladi, bu ma’lumotni esa istalgan vaqtda tahrirlash mumkin. Raqam yoki manzil o‘zgarsa, birinchi bo‘lib shu yerni yangilang."
      },
      {
        "type": "h3",
        "text": "Aktual storislar: mijoz savollariga tayyor javob"
      },
      {
        "type": "p",
        "text": "Aktual storislarni mijozlar direktda eng ko‘p beradigan savollar asosida tuzing: narx qancha, qayerdasiz, kim davolaydi yoki kim o‘qitadi, boshqalar nima deydi. Oxirgi bir oydagi yozishmalaringizni ko‘zdan kechiring — qaysi savol takrorlansa, unga alohida to‘plam oching. Ichida tugagan aksiya, eski menyu yoki ishlamaydigan raqam qolgan to‘plamni yangilang yoki olib tashlang: bo‘sh va eskirgan doirachalar profilni tashlab ketilgandek ko‘rsatadi."
      },
      {
        "type": "h3",
        "text": "Qadalgan post: vitrinaning eng ko‘rinadigan joyi"
      },
      {
        "type": "p",
        "text": "Qadalgan postlar profil to‘rining eng boshida turadi, shuning uchun ularni do‘kon vitrinasi deb biling. Seminarimizda uch xil qadalgan postni tavsiya qilamiz: «Biz kimmiz», «Mijoz fikri» (mijozning ruxsati bilan) va «Hozirgi taklif va qanday buyurtma berish». Taklif tugashi bilan postni almashtiring: eskirgan narx yoki o‘tgan bayram aksiyasi qadalib qolgan bo‘lsa, 7-savolga javob — «yo‘q». [Postni profil tepasiga qadash bo‘yicha Instagram yordam markazi sahifasida](https://www.facebook.com/help/instagram/318456537074409) aytilishicha, bu funksiya kompyuterda ishlamaydi — postni telefon yoki planshetdagi ilovada qadaysiz."
      },
      {
        "type": "h3",
        "text": "Oxirgi postlar: bitta biznesga o‘xshaydimi?"
      },
      {
        "type": "p",
        "text": "Profilingizning birinchi ekranini biznesingizni bilmaydigan odamga ko‘rsating va so‘rang: bu bitta biznesning sahifasiga o‘xshaydimi, nima sotilayotgani tushunarlimi? Tasodifiy suratlar, bir-biriga bog‘lanmagan va matnsiz postlar bu savolga «yo‘q» deb javob beradi. Tadqiqotimizdagi 609 ta postning 140 tasida (23%) mazmunli matn yo‘q edi: post matni bo‘sh yoki faqat heshteg va emojidan iborat — narx, manzil yoki xizmat haqida bir jumla ham yo‘q. Seminarimizda har bir postni joylashdan oldin 4 ta savol berishni tavsiya qilamiz:"
      },
      {
        "type": "ul",
        "items": [
          "Surat yoki video aniq va yorug‘mi?",
          "Birinchi qatorda mijozga foyda aytilganmi?",
          "Narx, manzil yoki buyurtma tartibi bormi?",
          "Oxirida chaqiriq bormi?"
        ]
      },
      {
        "type": "p",
        "text": "Postlar bir-biriga bog‘lanib, bitta biznesni ko‘rsatishi uchun haftalik reja kerak: qaysi kuni Reels, qaysi kuni mijoz fikri. Tayyor jadvalni [Instagram uchun kontent-reja namunasi](/blog/instagram-kontent-reja-namuna/) maqolasida ko‘rasiz."
      },
      {
        "type": "h2",
        "text": "Profilni qachon qayta tekshirish kerak?"
      },
      {
        "type": "p",
        "text": "Oyiga bir marta va biznesda biror narsa o‘zgarganda: telefon raqami, manzil, ish vaqti, narx yoki taklif. Vaqt o‘tishi bilan qadalgan taklif eskiradi, havola ishlamay qoladi, aktual storislarda o‘tgan mavsum qolib ketadi. Tekshiruv natijasini (8 tadan nechta «ha») yozib qo‘ying va keyingi oyda o‘zingiz bilan solishtiring."
      },
      {
        "type": "h2",
        "text": "Profil tayyor bo‘lsa, keyingi qadam nima?"
      },
      {
        "type": "p",
        "text": "Profil — vitrina; mijoz kelishi uchun unga muntazam kontent va to‘g‘ri auditoriyaga ko‘rsatiladigan reklama ham kerak. Buni o‘zingiz yuritishingiz yoki [Instagram sahifasini yuritish bo‘yicha SMM xizmatimizga](/xizmatlar/smm-xizmati/) topshirishingiz mumkin: Standard tarifida profilni optimallashtirish, Premium tarifida profil va brend tahlili paketga kiradi."
      },
      {
        "type": "p",
        "text": "Profilingizga tashqaridan qarashimizni istasangiz, [sahifangizni bepul audit qilish uchun so‘rov qoldiring](/#audit) — tekshirib, o‘zimiz bog‘lanamiz."
      }
    ],
    "faq": [
      [
        "Soha va shaharni @nikka ham yozish kerakmi?",
        "Shart emas: ular ism maydonida tursa yetarli. @nik — sahifangiz manzili; uni o‘zgartirsangiz, avval tarqatilgan havolalar va QR-kodlar endi sahifangizga olib bormaydi. Ism maydonini esa sahifa manziliga ta’sir qilmasdan o‘zgartirish mumkin."
      ],
      [
        "Profilimda aloqa tugmalari yo‘q — nima qilish kerak?",
        "Ehtimol, akkauntingiz shaxsiy. Uni professional akkauntga o‘tkazing. Instagram yordam markazidagi ruscha yo‘riqnomaga ko‘ra: profil → «Ещё» (menyu) → «Настройки и действия» → «Тип аккаунта и инструменты» → «Переключиться на профессиональный аккаунт», so‘ng faoliyat toifasini tanlab, «Компания» (biznes akkaunt) turini belgilang. Keyin «Редактировать профиль» bo‘limida toifa va aloqa ma’lumotlarini profilda ko‘rsatishni yoqasiz. Ilova boshqa tilda bo‘lsa, menyu nomlari ham boshqacha bo‘ladi."
      ],
      [
        "Aktual storislar uchun maxsus muqova (ikonka) shartmi?",
        "Shart emas. Muhimi — to‘plam nomi tushunarli, ichidagi ma’lumot esa dolzarb bo‘lsin. Bir xil uslubdagi muqovalar profilni tartibli ko‘rsatadi, lekin ichidagi eskirgan ma’lumotning o‘rnini bosmaydi."
      ],
      [
        "8 bandning hammasini o‘zim tuzata olamanmi?",
        "Ko‘pchiligini — ha: ism, bio, havola, aloqa tugmalari, aktual storislar va qadalgan postlar telefonning o‘zida tahrirlanadi. Profil rasmi va aktual storislar muqovalari uchun dizayner yordami kerak bo‘lishi mumkin. Eng ko‘p vaqt oladigan qism — 8-savol: postlarni har hafta, bir uslubda chiqarib borish."
      ]
    ],
    "related": [
      [
        "/blog/instagram-bio-yozish/",
        "Instagram bio yozish: biznes uchun 4 qismli formula va namunalar"
      ],
      [
        "/blog/instagram-kontent-reja-namuna/",
        "Instagram kontent-reja namunasi"
      ],
      [
        "/tadqiqot/fargona-instagram-2026/",
        "Farg‘ona bizneslari Instagram’da: 53 ta sahifa tahlili"
      ],
      [
        "/narxlar/",
        "SMM narxlari: tariflar va paketlar"
      ]
    ]
  },
  "instagram-bio-yozish": {
    "body": [
      {
        "type": "h2",
        "text": "Bio nima va unga qancha matn sig‘adi?"
      },
      {
        "type": "p",
        "text": "Bio — profilingizda ism ostida turadigan qisqa matn, sahifaga kirgan odam birinchi o‘qiydigan joy. [Instagram yordam markazi](https://help.instagram.com/728994388226960/) ma’lumotiga ko‘ra, bio’ga 150 belgigacha yozish mumkin va uni hamma ko‘ra oladi — demak, har bir so‘z o‘z o‘rnida bo‘lishi kerak."
      },
      {
        "type": "p",
        "text": "Seminarimizda profilni do‘kon vitrinasiga o‘xshatamiz: do‘konga kirgan odam peshtaxtada nima borligini, narxini va kimga murojaat qilishini darhol ko‘radi. Bio ham shu ishni uch-to‘rt qisqa qatorda bajarishi kerak."
      },
      {
        "type": "h2",
        "text": "Bio’ni qaysi 4 qismdan yig‘ish kerak?"
      },
      {
        "type": "p",
        "text": "Har bir qism mijozning bitta savoliga javob beradi:"
      },
      {
        "type": "ol",
        "items": [
          "**Nima qilasiz.** Xizmat yoki mahsulotni oddiy so‘z bilan ayting: «tish davolash», «milliy taomlar va tushlik». Shior emas, odam qidirganda yozadigan so‘zni tanlang.",
          "**Kimga va qayerda.** Mijozingiz kim («bolalar va kattalar uchun») va sizni qanday topadi: manzil hamda hamma biladigan mo‘ljal.",
          "**Nega aynan siz.** Tekshirsa bo‘ladigan bitta aniq fakt, masalan «yetkazib berish bor» yoki aniq ish vaqtingiz. «Eng yaxshi», «sifatli», «professional» kabi so‘zlarni hamma yozadi — ular hech narsani isbotlamaydi.",
          "**Chaqiriq.** Chaqiriq (inglizcha CTA — call to action) — odamga keyingi qadamni aytish: «Qabulga yoziling — pastdagi havola orqali», «Buyurtma — direktda» (direkt — Instagram’dagi shaxsiy xabarlar). Chaqiriq bo‘lmasa, bio’ni o‘qigan odam yozmay, qo‘ng‘iroq qilmay chiqib ketishi mumkin."
        ]
      },
      {
        "type": "tip",
        "title": "Formula bitta qatorda",
        "text": "Nima qilasiz + kimga, qayerda + nega aynan siz + chaqiriq. Qismlarni 3–4 ta qisqa qatorga bo‘ling — telefonda bir qarashda o‘qiladi."
      },
      {
        "type": "h2",
        "text": "Zaif bio qanday ko‘rinadi?"
      },
      {
        "type": "p",
        "text": "Zaif bio — istalgan biznesga qo‘ysa bo‘ladigan, lekin hech narsa aytmaydigan matn. Namuna: «Sifat va ishonch. Biz bilan birga!»"
      },
      {
        "type": "p",
        "text": "Uni to‘rt savol bilan tekshiring: kim? nima qiladi? qayerda? qanday yozaman yoki buyurtma beraman? Bu matnda birortasiga ham javob yo‘q. Bunday bio hamma biznesga mos keladi — demak, hech kimga mos emas."
      },
      {
        "type": "h2",
        "text": "Klinika va kafe uchun yaxshi bio qanday ko‘rinadi?"
      },
      {
        "type": "p",
        "text": "Quyida formula bo‘yicha yozilgan ikki bio bor; ikkalasi ham seminarimiz uchun to‘qilgan namuna, haqiqiy biznes emas. Kvadrat qavsdagi joylarni o‘zingizning ma’lumotingizga almashtiring. Kafe namunasidagi aktual storislar (inglizcha highlights) — profil ostidagi doirachalar, storislar o‘sha yerda saqlanib turadi."
      },
      {
        "type": "table",
        "head": [
          "Qism",
          "Klinika (namuna)",
          "Kafe (namuna)"
        ],
        "rows": [
          [
            "Ism maydoni: nom + soha + shahar",
            "[Klinika nomi] Stomatologiya · Farg‘ona",
            "[Kafe nomi] Kafe · Farg‘ona"
          ],
          [
            "1-qator: nima qilasiz, kimga",
            "Bolalar va kattalar uchun tish davolash",
            "Milliy taomlar va tushlik"
          ],
          [
            "2-qator: qayerda + aniq fakt",
            "[Manzil, mo‘ljal] · [ish vaqti]",
            "[Manzil, mo‘ljal] · yetkazib berish bor"
          ],
          [
            "3-qator: chaqiriq",
            "Qabulga yoziling — pastdagi havola orqali",
            "Menyu — aktual storislarda, buyurtma — direktda"
          ]
        ]
      },
      {
        "type": "p",
        "text": "E’tibor bering: «yetkazib berish bor» — bu va’da. Bio’ga faqat haqiqatan bor narsani yozing: va’da qilgan narsangizni bajara olishingiz kerak."
      },
      {
        "type": "p",
        "text": "O‘quv markazi uchun ham xuddi shu qolip ishlaydi (bu ham to‘qilgan namuna):"
      },
      {
        "type": "ul",
        "items": [
          "Ism maydoni: [Markaz nomi] O‘quv markazi · Farg‘ona",
          "[Fan] bo‘yicha [kimlar uchun] kurslar",
          "[Manzil, mo‘ljal] · [dars vaqtlari]",
          "Darsga yozilish — direktda"
        ]
      },
      {
        "type": "h2",
        "text": "Ism maydoniga nima yozish kerak?"
      },
      {
        "type": "p",
        "text": "Ism maydoniga biznes nomini soha va shahar bilan birga yozing: «[Klinika nomi] Stomatologiya · Farg‘ona». Bu — profilda bio ustida qalin harf bilan chiqadigan yozuv; uni foydalanuvchi nomi (username, @ bilan yoziladigan nom) bilan adashtirmang."
      },
      {
        "type": "p",
        "text": "Sababi: ism maydoni Instagram ichidagi qidiruvda ham hisobga olinadi. Meta’ning [Instagram qidiruvi qanday ishlashi haqidagi sahifasida](https://transparency.meta.com/features/explaining-ranking/ig-search/) akkauntlarni saralashdagi belgilardan biri sifatida qidirilgan so‘zlarning foydalanuvchi nomi yoki profil ismidagi so‘zlarga o‘xshashligi ko‘rsatilgan. Kimdir «stomatologiya farg‘ona» deb yozsa, ismida shu so‘zlar bor sahifa so‘rovga so‘z jihatidan mos keladi — lekin bu belgilardan faqat biri."
      },
      {
        "type": "p",
        "text": "Mijozlaringiz qaysi so‘zni ishlatsa, o‘shani yozing: «Stomatologiya» yoki «Tish klinikasi», «Kafe» yoki «Choyxona». Soha va shaharni bir martadan yozing — so‘zlar ro‘yxatiga aylangan ismni o‘qish qiyin va u ishonch uyg‘otmaydi."
      },
      {
        "type": "h2",
        "text": "Bio’ni qanday tekshirish mumkin?"
      },
      {
        "type": "p",
        "text": "Eng oddiy usul — bio’ni biznesingizni bilmaydigan odamga ovoz chiqarib o‘qib berish. Seminarimizdagi «Bio testi» shunday o‘tadi: bio o‘qiladi, tinglovchilar esa uchta savolga javob beradi."
      },
      {
        "type": "tip",
        "title": "Bio testi: 3 savol",
        "text": "1) Bu qanday biznes? 2) Qayerda joylashgan? 3) Qanday yozish yoki buyurtma berish mumkin? Tinglovchi birortasiga javob bera olmasa — bio’ni formula bo‘yicha qayta yozing."
      },
      {
        "type": "p",
        "text": "Bio — profilning bir qismi xolos. Uni ism maydoni, havola, aloqa tugmalari, aktual storislar va qadalgan post bilan birga ko‘rib chiqish uchun tekshiruv ro‘yxatimizdan foydalaning: [Instagram profilni 8 ta savol bilan tekshirish](/blog/instagram-profil-tekshiruv/)."
      },
      {
        "type": "h2",
        "text": "Chaqiriq qayerga olib borishi kerak?"
      },
      {
        "type": "p",
        "text": "Chaqiriq odamni bir bosishda xabar yozish, qabulga yozilish yoki buyurtma berish mumkin bo‘lgan joyga olib borishi kerak: bio’da nima va’da qilingan bo‘lsa, profilda o‘sha narsa tayyor tursin."
      },
      {
        "type": "ul",
        "items": [
          "«Pastdagi havola orqali» — havola ochiladimi va yozilish sahifasiga olib boradimi, telefoningizda o‘zingiz bosib ko‘ring.",
          "«Buyurtma — direktda» — direktga kim va qancha vaqtda javob berishini oldindan belgilab qo‘ying.",
          "«Menyu — aktual storislarda» — aktual storislar ichida menyu haqiqatan turishi kerak. Ideal profil chizmamizda kafe uchun: Menyu · Yetkazish · Sharhlar · Manzil; klinika uchun: Xizmatlar · Shifokorlar · Sharhlar · Savol-javob · Manzil."
        ]
      },
      {
        "type": "p",
        "text": "Keyingi qadamni aytish ko‘pincha esdan chiqadi. [Farg‘onadagi 53 ta biznes sahifasi bo‘yicha tadqiqotimizda](/tadqiqot/fargona-instagram-2026/) 609 ta postdan faqat 113 tasida — taxminan 19 foizida — «yozing», «qo‘ng‘iroq qiling» kabi keyingi qadam aytilgan edi; 53 tadan 20 ta biznesning oxirgi 12 ta postida esa birorta ham chaqiriq yo‘q edi. Bu raqamlar bio’ni emas, postlarni o‘lchaydi va butun Farg‘onani emas, faqat biz tekshirgan 53 ta sahifani ko‘rsatadi. Lekin xulosa bio’ga ham tegishli: keyingi qadamni aytmasangiz, odam uni o‘zi qidirib o‘tirmasligi mumkin."
      },
      {
        "type": "h2",
        "text": "Bio’ni telefonda qanday o‘zgartirish mumkin?"
      },
      {
        "type": "p",
        "text": "Bio ham, ism ham profilni tahrirlash oynasida o‘zgartiriladi:"
      },
      {
        "type": "ol",
        "items": [
          "Pastki o‘ng burchakdagi profil rasmingizni bosib, profilingizga o‘ting.",
          "Profilni tahrirlash tugmasini bosing (inglizcha interfeysda «Edit profile»).",
          "Name (ism) maydoniga nom, soha va shaharni, Bio maydoniga 4 qismli matnni yozing.",
          "O‘zgarishni saqlang va profilni begona odam ko‘zi bilan qayta o‘qing."
        ]
      },
      {
        "type": "p",
        "text": "Ba’zi akkauntlarda ism akkauntlar markazi (Accounts Center) orqali o‘zgartiriladi: menyu → Accounts Center → Profiles. Bu tartib [Instagram yordam markazidagi profil ma’lumotlarini o‘zgartirish sahifasida](https://help.instagram.com/583107688369069/) yozilgan."
      },
      {
        "type": "h2",
        "text": "Bio tayyor — keyin nima qilish kerak?"
      },
      {
        "type": "p",
        "text": "Bio tayyor bo‘lsa, navbatdagi qadam — muntazam kontent: bio’ni o‘qigan odam keyin postlaringizga qaraydi. Har hafta nima joylashingizni oldindan yozib qo‘yish uchun [haftalik kontent-reja namunasini](/blog/instagram-kontent-reja-namuna/) oling."
      },
      {
        "type": "p",
        "text": "Profil va kontentni to‘liq jamoaga topshirmoqchi bo‘lsangiz, [Instagram sahifasini yuritish xizmatimiz](/xizmatlar/smm-xizmati/) bilan tanishing. Bio’ngiz va profilingizga tashqi ko‘z bilan qarash kerak bo‘lsa, [sahifangizni bepul audit qildirish uchun so‘rov qoldiring](/#audit)."
      }
    ],
    "faq": [
      [
        "Bio’ga telefon raqamini yozish kerakmi?",
        "Professional (biznes) akkauntda profilga «Qo‘ng‘iroq», «Xabar», «Yo‘nalish» kabi aloqa tugmalarini qo‘shish mumkin. Ular ishlab tursa, raqamni bio’da takrorlash shart emas: 150 belgilik joyni manzil va chaqiriqqa qoldiring. Tugmalar sozlanmagan bo‘lsa, avval ularni yoqing."
      ],
      [
        "Ism maydoniga ko‘proq kalit so‘z yozsam, qidiruvda yuqoriroq chiqamanmi?",
        "Buni hech kim kafolatlay olmaydi. Meta qidiruvda har bir natija turli omillar bo‘yicha baholanishini va bu omillar tez-tez o‘zgarishini yozadi. Ism maydonidagi so‘zlar — shu omillardan faqat biri, ism esa avvalo odam o‘qishi uchun."
      ],
      [
        "Bio’ni qachon yangilash kerak?",
        "Manzil, ish vaqti, yetkazib berish yoki taklif o‘zgargan kuniyoq. Qolgan paytda vaqti-vaqti bilan, masalan oyiga bir marta, havola ishlayotganini va chaqiriq hali to‘g‘riligini tekshirib turing: profil ko‘pincha bir marta sozlanadi-yu, keyin unutiladi."
      ],
      [
        "OBRO tariflarida profil va bio’ni sozlash bormi?",
        "Standard tarifida (oyiga $1000) «Profilni optimallashtirish», Premium tarifida (oyiga $1500) «Profil va brend tahlili» alohida ko‘rsatilgan. Barcha tariflarda target reklama sozlamalari va 1 oylik kontent-reja bor."
      ]
    ],
    "related": [
      [
        "/blog/instagram-profil-tekshiruv/",
        "Instagram profilni 8 ta savol bilan tekshirish"
      ],
      [
        "/blog/instagram-kontent-reja-namuna/",
        "Instagram uchun haftalik kontent-reja namunasi"
      ],
      [
        "/tadqiqot/fargona-instagram-2026/",
        "Farg‘ona bizneslari Instagram’da: 53 ta sahifa tahlili"
      ]
    ]
  },
  "instagram-kontent-reja-namuna": {
    "body": [
      {
        "type": "h2",
        "text": "Kontent-reja nima va nima uchun kerak?"
      },
      {
        "type": "p",
        "text": "Kontent-reja (kontent kalendari) «bugun nima qo‘yaman?» degan savolni olib tashlaydi: mavzu, format va kun oldindan ma’lum bo‘ladi, sahifa esa «vaqt topilganda» emas, belgilangan kuni yangilanadi. Rejasiz yuritilgan sahifa ko‘pincha bir necha hafta faol bo‘ladi-yu, ish ko‘payganda jim qolib ketadi."
      },
      {
        "type": "p",
        "text": "Jim sahifa qanchalik ko‘p uchrashini [Farg‘onadagi 53 ta Instagram sahifasi bo‘yicha tadqiqotimizda](/tadqiqot/fargona-instagram-2026/) ko‘rdik: 2026-yil oktabrida tekshirganimizda 53 tadan 22 tasida (42%) oxirgi 30 kunda birorta ham post chiqmagan edi. Oxirgi 12 ta post bo‘yicha o‘rtadagi (mediana) sahifa oyiga 3,8 ta post chiqargan — haftasiga bittadan ham kam. Bu raqamlar butun Farg‘onani emas, biz tekshirgan 53 ta klinika, o‘quv markazi va restoran sahifasini ko‘rsatadi (ulardan 26 tasi Instagram’i sust yoki o‘lik bo‘lgani uchun tanlangan, shuning uchun jim sahifalar ulushi umumiy holatdan yuqoriroq bo‘lishi mumkin)."
      },
      {
        "type": "h2",
        "text": "Haftalik kontent-reja namunasi qanday ko‘rinadi?"
      },
      {
        "type": "p",
        "text": "Haftalik namunada 4 ta post (3–5 oralig‘ida), har birining o‘z vazifasi bor — quyidagi jadvalni «Instagram orqali mijoz topish» seminarimizda ko‘rsatamiz. Kunlar va mavzularni o‘z biznesingizga moslang."
      },
      {
        "type": "p",
        "text": "Jadvaldagi atamalar: **Reels** — qisqa vertikal video; **karusel** — bitta postda surib ko‘riladigan bir nechta rasm yoki slayd; **post** — bitta rasmli oddiy post."
      },
      {
        "type": "table",
        "head": [
          "Kun",
          "Format",
          "Nima ko‘rsatiladi",
          "Vazifasi"
        ],
        "rows": [
          [
            "Dushanba",
            "Reels",
            "Jarayon: taom tayyorlanishi, dars, davolash xonasi",
            "Sizni hali bilmaydiganlarga tanishtirish"
          ],
          [
            "Chorshanba",
            "Karusel",
            "Foydali maslahat yoki narxlar",
            "Foyda ko‘rsatish va ishonch"
          ],
          [
            "Juma",
            "Post",
            "Mijoz fikri (faqat ruxsat bilan)",
            "Ishonch"
          ],
          [
            "Shanba",
            "Reels",
            "Savol-javob yoki jamoa bilan tanishuv",
            "E’tirozlarga javob"
          ]
        ]
      },
      {
        "type": "h3",
        "text": "Namuna: klinika, o‘quv markazi va kafe uchun bir hafta"
      },
      {
        "type": "p",
        "text": "Quyidagi jadval — to‘qilgan namuna: kvadrat qavsdagi joylarni o‘zingiznikiga almashtiring va faqat haqiqatan bor narsani yozing."
      },
      {
        "type": "table",
        "head": [
          "Kun va format",
          "Klinika",
          "O‘quv markazi",
          "Kafe"
        ],
        "rows": [
          [
            "Dushanba · Reels",
            "Davolash xonasi qabulga qanday tayyorlanadi",
            "Darsdan lavha: o‘qituvchi va o‘quvchilar",
            "Taom tayyorlanish jarayoni"
          ],
          [
            "Chorshanba · Karusel",
            "[Xizmat nomi]: narxi va bosqichlari",
            "Kurslar, narxlar va dars jadvali",
            "Menyu va narxlar"
          ],
          [
            "Juma · Post",
            "Bemor fikri (ruxsat bilan)",
            "O‘quvchi yoki ota-ona fikri (ruxsat bilan)",
            "Mehmon fikri (ruxsat bilan)"
          ],
          [
            "Shanba · Reels",
            "[Shifokor ismi] ko‘p beriladigan savollarga javob beradi",
            "O‘qituvchi bilan tanishuv",
            "Savol-javob: yetkazib berish qanday ishlaydi (agar bo‘lsa)"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "Nega aynan Reels, karusel va mijoz fikri?"
      },
      {
        "type": "p",
        "text": "Har bir format mijoz yo‘lining bitta bosqichiga xizmat qiladi: Reels sizni yangi odamlarga tanishtiradi, karusel va mijoz fikri ishonch beradi, savol-javob esa sotib olishdan oldingi shubhalarga javob beradi."
      },
      {
        "type": "ul",
        "items": [
          "**Reels** — sizni hali bilmaydigan odamlarga ko‘rsatish uchun. Eng oson mavzu — jarayon: kamera oldida gapirish shart emas, ish qanday qilinayotganini ko‘rsatish kifoya.",
          "**Karusel** — foydali ma’lumot uchun: maslahat, narxlar, «qanday tanlash kerak» ro‘yxati. Odam uni surib o‘qiydi va keyin qaytib ko‘rish uchun saqlab qo‘yishi mumkin.",
          "**Mijoz fikri** — yangi mijozga sizning so‘zingizdan ko‘ra boshqa odamning tajribasi ishonarliroq. Faqat mijozning roziligi bilan joylang.",
          "**Savol-javob** — mijozlar direktda (Instagram’dagi shaxsiy xabarlarda) va telefonda eng ko‘p beradigan savollar: narx, manzil, ish vaqti, qancha davom etadi. Har bir javob — mijozning keyingi shubhasiga oldindan javob."
        ]
      },
      {
        "type": "p",
        "text": "Tadqiqotimizdagi o‘sha 53 ta sahifada tekshirilgan 609 ta postning 498 tasi (82%) Reels, karusel esa atigi 28 tasi (5%) edi. Ya’ni bu sahifalarda Reels allaqachon asosiy format. Karusel va mijoz fikrini rejaga ataylab kiriting: Reels sizni tanishtiradi, «nega aynan sizni tanlash kerak?» degan savolga esa karusel, mijoz fikri va savol-javob javob beradi."
      },
      {
        "type": "h2",
        "text": "Kontent-rejani qanday tuzish kerak? 3 qoida"
      },
      {
        "type": "p",
        "text": "Uchta qoidaga tayaning: haftalik reja, har bir elementning sifati va muntazamlik. Bular — marketologimizning seminarda beradigan qoidalari."
      },
      {
        "type": "ol",
        "items": [
          "**Haftalik reja.** 3–5 ta postni hafta boshida rejalashtiring: kun, format, mavzu va matn bir joyda yozilsin. Avval ideal mijozingizni qisqa yozib qo‘ying — yoshi, qayerda yashaydi, nimaga qiziqadi, nimadan qiynaladi — va har bir mavzu shu odamga kerakmi, tekshiring. Mavzu uchun eng qulay manba — mijozlaringiz beradigan haqiqiy savollar.",
          "**Har bir element sifati.** Surat, matn, heshteg va chaqiriq alohida tekshiriladi — qanday qilib, pastdagi 4 savolda. Sifatsiz kontent degani qimmat kamera yo‘qligi emas: bu xira yoki tasodifiy surat, tushunarsiz matn va bir-biriga bog‘lanmagan postlar.",
          "**Muntazamlik.** Eng muhim omil: kam, lekin to‘xtamasdan. Haftasiga 5 ta post qo‘yib, keyin bir oy jim turgandan ko‘ra, har hafta 3 tadan qo‘ygan yaxshi."
        ]
      },
      {
        "type": "h2",
        "text": "Postni joylashdan oldin qaysi 4 savolni berish kerak?"
      },
      {
        "type": "p",
        "text": "Har bir postni joylashdan oldin quyidagi 4 savol bilan tekshiring — birortasiga «yo‘q» chiqsa, avval o‘shani tuzating."
      },
      {
        "type": "ol",
        "items": [
          "Surat yoki video aniq va yorug‘mi?",
          "Birinchi qatorda mijozga foyda aytilganmi?",
          "Narx, manzil yoki buyurtma tartibi bormi?",
          "Oxirida chaqiriq bormi?"
        ]
      },
      {
        "type": "p",
        "text": "Chaqiriq (inglizcha CTA) — odamga keyingi qadamni aytish: «Direktga yozing», «Qo‘ng‘iroq qiling», «Buyurtma bering». [53 ta sahifa bo‘yicha tadqiqotimizda](/tadqiqot/fargona-instagram-2026/) aynan oxirgi ikki savolda kamchilik ko‘p chiqdi: 609 ta postning 140 tasida (23%) mazmunli matn yo‘q edi: post matni (caption) bo‘sh yoki faqat heshteg va emojidan iborat — ya’ni na narx, na manzil, na chaqiriq. Chaqiriq esa postlarning atigi 19 foizida bor edi; 53 tadan 20 ta biznesning oxirgi 12 ta postining birortasida ham chaqiriq bo‘lmagan."
      },
      {
        "type": "p",
        "text": "Namuna (to‘qilgan) — karusel uchun 4 savoldan o‘tgan matn: «[Xizmat nomi] narxini va qancha vaqt olishini oldindan biling — karuselda hammasi bosqichma-bosqich. Narxi — [narx] so‘mdan. [Klinika nomi] · [Manzil, mo‘ljal] · [ish vaqti]. Qabulga yozilish uchun direktga “[kalit so‘z]” deb yozing.» Birinchi qatorda — mijozga foyda, o‘rtada — narx va manzil, oxirida — chaqiriq."
      },
      {
        "type": "h2",
        "text": "Haftasiga nechta post joylash kerak?"
      },
      {
        "type": "p",
        "text": "Boshlash uchun haftasiga 3 ta post yetarli, imkon bo‘lsa — 5 tagacha; muhimi, bu son har hafta saqlansin. Tekshirgan 53 ta sahifamizdagi oyiga 3,8 ta post bilan solishtirsangiz, haftasiga 3 ta post ham ancha muntazam reja."
      },
      {
        "type": "tip",
        "title": "Asosiy qoida",
        "text": "Rejani o‘zingiz har hafta bajara oladigan hajmda tuzing. Hajmni keyin, reja bir necha hafta uzilmasdan ishlagach oshirasiz."
      },
      {
        "type": "p",
        "text": "Biz sahifa yuritganda ham ish oylik rejadan boshlanadi: har bir tarifimizga 1 oylik kontent-reja kiradi, hajmi esa tarifga bog‘liq — masalan, Lite’da oyiga 6 ta post, 10 ta Reels va 10 ta storis, Premium’da 12 ta post, 16 ta Reels va 20 ta storis. Har oy oxirida hisobot va keyingi oy rejasini mijoz bilan birga tasdiqlaymiz. Qanday ishlashimizni [Instagram sahifasini yuritish xizmati](/xizmatlar/smm-xizmati/) sahifasida ko‘ring."
      },
      {
        "type": "h2",
        "text": "Reja ishlayotganini qanday bilaman?"
      },
      {
        "type": "p",
        "text": "Oy oxirida faollikni hisoblang va o‘tgan oy bilan solishtiring. Faollik (inglizcha engagement) — odamlar postlaringizga qanchalik munosabat bildirishi: layk, izoh, saqlash, ulashish. Formula va 3 qadamli hisob — [Instagram’da faollikni hisoblash](/blog/instagram-faollik-hisoblash/) maqolamizda. Qaysi format ko‘proq munosabat yig‘ganini ko‘ring va keyingi oy rejasida unga ko‘proq joy bering. Eng to‘g‘ri taqqoslash — boshqa sahifalarning «normal foizi» emas, o‘zingizning o‘tgan oyingiz."
      },
      {
        "type": "p",
        "text": "Yana bir shart: postlar odamni profilga olib keladi. Bio (ism ostidagi qisqa matn) tushunarsiz bo‘lsa, havola ishlamasa yoki aktual storislar (highlights) bo‘sh tursa, yaxshi post ham murojaatga aylanmasligi mumkin. Shuning uchun rejadan oldin [Instagram profilini 8 ta savol bilan tekshirib chiqing](/blog/instagram-profil-tekshiruv/)."
      },
      {
        "type": "p",
        "text": "Rejangiz va sahifangizga chetdan qarash kerak bo‘lsa, [Instagram sahifangizni bepul audit qilib beramiz](/#audit) — so‘rov qoldiring."
      }
    ],
    "faq": [
      [
        "Kontent-rejani qayerda yuritish qulay?",
        "Oddiy jadval yetarli: Google Sheets, Excel yoki daftar. Ustunlar: sana, format, mavzu, matn, kim tayyorlaydi va holati (tayyor yoki joylandi). Asosiysi — reja bitta joyda tursin va jamoadagi hamma uni ko‘ra olsin."
      ],
      [
        "Post qo‘yish uchun eng yaxshi kun qaysi?",
        "Hamma biznes uchun bitta to‘g‘ri kun yo‘q, namunadagi kunlar — misol. Bir oy davomida bir xil tartibda joylang, keyin qaysi kuni chiqqan postlar ko‘proq munosabat yig‘ganini solishtirib, kunlarni moslang."
      ],
      [
        "Mijoz fikrini qanday joylash kerak?",
        "Faqat mijozning roziligi bilan. Yozishmadan skrinshot olsangiz, telefon raqami va boshqa shaxsiy ma’lumotlarni yashiring. Mijozning yuzi yoki ismi ko‘rinadigan videoga alohida ruxsat so‘rang."
      ],
      [
        "Storislar ham rejaga kiradimi?",
        "Ha, lekin storislar kundalik va tezroq tayyorlanadi: yangi taklif, kun jarayoni, savolga javob. Rejaga muhimlarini yozing va ularni mavzusiga mos aktual storislarga saqlang — masalan, «Narxlar» yoki «Sharhlar»."
      ]
    ],
    "related": [
      [
        "/blog/instagram-faollik-hisoblash/",
        "Instagram’da faollikni hisoblash: formula va 3 qadam"
      ],
      [
        "/blog/instagram-profil-tekshiruv/",
        "Instagram profilini 8 ta savol bilan tekshirish"
      ],
      [
        "/tadqiqot/fargona-instagram-2026/",
        "Farg‘ona bizneslari Instagram’da: 53 ta sahifa tahlili"
      ],
      [
        "/xizmatlar/smm-xizmati/",
        "SMM xizmati: Instagram sahifasini yuritish"
      ]
    ]
  },
  "instagram-faollik-hisoblash": {
    "body": [
      {
        "type": "h2",
        "text": "Faollik biznes sahifasiga nima uchun kerak?"
      },
      {
        "type": "p",
        "text": "Faollik postlaringiz obunachilarga qanchalik qiziq ekanini ko‘rsatadi. Obunachilar soni faqat sahifa qanchalik katta ekanini aytadi — shu odamlar postlarni ko‘rib, biror narsa qiladimi yoki yo‘qmi, buni faollik ko‘rsatadi."
      },
      {
        "type": "p",
        "text": "«Instagram orqali mijoz topish» seminarimizda faollikni «sifatsiz kontent» xatosi bilan birga tushuntiramiz: tasodifiy suratlar, tushunarsiz matn va bir-biriga bog‘lanmagan postlar sahifani «jonlantirmaydi», bu esa faollik raqamida ko‘rinadi. Uni har oy bir xil usulda o‘lchab borsangiz, sahifa yaxshilanyaptimi yoki yo‘qmi — taxmin bilan emas, raqam bilan ko‘rasiz."
      },
      {
        "type": "p",
        "text": "Bir narsani yodda tuting: faollik — sotuv emas. Ko‘p layk olgan post murojaat keltirmasligi ham mumkin, shuning uchun direktga yozganlar va qo‘ng‘iroqlar sonini alohida kuzating."
      },
      {
        "type": "h2",
        "text": "Faollik formulasi qanday?"
      },
      {
        "type": "tip",
        "title": "Faollik formulasi",
        "text": "**Bitta postga o‘rtacha (layk + izoh + saqlash) ÷ obunachilar × 100.** Oddiy qilib aytganda: sizni kuzatadigan har 100 kishiga bitta postda nechta munosabat to‘g‘ri keladi."
      },
      {
        "type": "p",
        "text": "Layk, izoh va saqlash — odam postni ko‘rib, unga nimadir qilganini bildiradigan uchta harakat. Saqlash alohida e’tiborga loyiq: odam postni odatda keyin qaytib ko‘rish uchun saqlaydi — masalan, narxlar ro‘yxati, manzil yoki foydali maslahatni."
      },
      {
        "type": "p",
        "text": "Ulashishlar ham munosabat, lekin bu formulada biz uchta ko‘rsatkich bilan cheklanamiz. Qaysi formulani tanlasangiz ham, muhimi — har oy aynan shuni ishlatish. Aks holda o‘sish yoki pasayish sahifa o‘zgargani uchun emas, formula o‘zgargani uchun ko‘rinib qoladi."
      },
      {
        "type": "h2",
        "text": "Faollikni 3 qadamda qanday hisoblaysiz?"
      },
      {
        "type": "p",
        "text": "Telefon va kalkulyator yetadi: uch qadamda hisoblaysiz, natijani qog‘oz yoki jadvalga yozib borasiz."
      },
      {
        "type": "ol",
        "items": [
          "**Oxirgi N ta postdagi layk, izoh va saqlashlarni yozib chiqing va qo‘shing.** N — o‘zingizga qulay son, masalan oxirgi 5 yoki 10 ta post. Asosiysi, keyingi oylarda ham xuddi shu sonni oling. Saqlashlar sonini har bir postning statistikasidan olasiz — qanday ochilishi pastda yozilgan.",
          "**Yig‘indini post soniga (N) bo‘ling.** Shunda bitta postga o‘rtacha nechta munosabat to‘g‘ri kelishi chiqadi.",
          "**Chiqqan sonni obunachilar soniga bo‘ling va 100 ga ko‘paytiring.** Bu — faollik foizi. Obunachilar sonini hisoblayotgan kuningizdagi holat bo‘yicha oling."
        ]
      },
      {
        "type": "p",
        "text": "Ikki turdagi postni alohida belgilab qo‘ying. Birinchisi — hamkorlik (collab) postlari: ularga hamkor sahifaning auditoriyasi ham layk bosadi. Ikkinchisi — reklama qilingan postlar: ularga sizga obuna bo‘lmagan odamlar ham munosabat bildiradi. Bunday postlar natijani oshirib ko‘rsatishi mumkin. Ularni hisobga qo‘shasizmi yoki yo‘qmi — bir marta qaror qiling va har oy shunday qiling."
      },
      {
        "type": "h2",
        "text": "Namuna hisob qanday ko‘rinadi?"
      },
      {
        "type": "p",
        "text": "Namuna sifatida 2 000 obunachisi bor [Klinika nomi] sahifasini olamiz: oxirgi 5 ta postda 250 ta munosabat bo‘lsa, faollik 2,5% chiqadi. Raqamlar to‘qilgan va hisobni oson kuzatish uchun yaxlitlangan."
      },
      {
        "type": "table",
        "head": [
          "Post (namuna)",
          "Layk",
          "Izoh",
          "Saqlash",
          "Jami munosabat"
        ],
        "rows": [
          [
            "1-post",
            "40",
            "4",
            "6",
            "50"
          ],
          [
            "2-post",
            "30",
            "2",
            "8",
            "40"
          ],
          [
            "3-post",
            "50",
            "6",
            "4",
            "60"
          ],
          [
            "4-post",
            "20",
            "2",
            "3",
            "25"
          ],
          [
            "5-post",
            "60",
            "5",
            "10",
            "75"
          ],
          [
            "**Jami**",
            "**200**",
            "**19**",
            "**31**",
            "**250**"
          ]
        ]
      },
      {
        "type": "ul",
        "items": [
          "**1-qadam:** 5 ta postda jami 250 ta munosabat.",
          "**2-qadam:** 250 ÷ 5 = 50 — bitta postga o‘rtacha 50 ta munosabat.",
          "**3-qadam:** 50 ÷ 2 000 × 100 = 2,5%. Demak, bu namuna sahifada har 100 obunachiga bitta postda o‘rtacha 2,5 ta munosabat to‘g‘ri keladi."
        ]
      },
      {
        "type": "p",
        "text": "2,5% bu yerda «yaxshi» ham, «yomon» ham emas — bu faqat hisob namunasi. Raqamning ma’nosi keyingi oyda xuddi shu usulda hisoblangan raqam bilan solishtirganingizda ko‘rinadi."
      },
      {
        "type": "p",
        "text": "Jadvaldan yana bir narsani o‘qish mumkin: 5-post eng ko‘p saqlangan. Agar u, masalan, narxlar ro‘yxati bo‘lsa, bunday postlarni keyingi oy rejasiga ko‘proq qo‘shish mantiqli. Rejani qanday tuzishni [Instagram uchun kontent-reja namunasi](/blog/instagram-kontent-reja-namuna/) maqolasida ko‘rsatdik."
      },
      {
        "type": "h2",
        "text": "Saqlashlar sonini qayerdan ko‘rasiz va nega uni faqat sahifa egasi ko‘radi?"
      },
      {
        "type": "p",
        "text": "Saqlashlar soni faqat sahifa egasiga, har bir postning statistikasida ko‘rinadi. Instagram post statistikasidagi «munosabatlar» (Interactions) ko‘rsatkichiga layk, izoh, saqlash va ulashishlarni kiritadi."
      },
      {
        "type": "p",
        "text": "Statistikani ochish uchun profilingizga kiring, kerakli postni oching va «View Insights» (statistikani ko‘rish) tugmasini bosing. Buning uchun akkaunt ochiq (public) bo‘lishi kerak — shaxsiy yoki professional ekani muhim emas. Post statistikasini 2 yilgacha ko‘rish mumkin ([Instagram yordam markazi: post statistikasi](https://help.instagram.com/553860108359435))."
      },
      {
        "type": "p",
        "text": "Begona odamlar saqlashlar sonini ko‘rmaydi: saqlash — shaxsiy harakat. Instagram’ning o‘zi yozishicha, saqlangan postlarni faqat saqlagan odam ko‘radi, post muallifi esa kim saqlaganini bila olmaydi ([Instagram yordam markazi: postlarni saqlash](https://help.instagram.com/1240131202713621)). Ya’ni statistikada siz faqat umumiy sonni ko‘rasiz."
      },
      {
        "type": "p",
        "text": "Buning amaliy ma’nosi: to‘liq formulani faqat o‘z sahifangiz uchun hisoblay olasiz. Raqobatchi sahifasida faqat layk va izohlar ko‘rinadi, ba’zan layklar ham yashirilgan bo‘ladi."
      },
      {
        "type": "h2",
        "text": "Qancha faollik «normal» hisoblanadi?"
      },
      {
        "type": "p",
        "text": "Hamma uchun to‘g‘ri keladigan «normal» foiz yo‘q, shuning uchun seminarlarimizda hech qanday norma aytmaymiz. Natija soha, obunachilar soni, post turlari va obunachilar qanday yig‘ilganiga bog‘liq. Internetda uchraydigan «normalar» ham har xil formulada hisoblangan: kimdir ulashishlarni qo‘shadi, kimdir obunachilarga emas, postni ko‘rganlar soniga bo‘ladi. Bunday raqamlarni o‘zaro solishtirib bo‘lmaydi."
      },
      {
        "type": "p",
        "text": "Mo‘ljal kerak bo‘lsa, o‘z tadqiqotimizdagi bitta ko‘rsatkichga qarash mumkin: 2026-yil oktabrida [Farg‘onadagi 53 ta biznesning Instagram sahifasini tahlil qildik](/tadqiqot/fargona-instagram-2026/), har birining oxirgi 12 ta postini ko‘rdik. Muhim farq: bu ko‘rsatkich faqat **layk ÷ obunachi** — izoh va saqlashsiz, boshqa sahifalarning saqlashlarini esa umuman ko‘rib bo‘lmaydi. Demak, bu to‘liq faollik emas."
      },
      {
        "type": "table",
        "head": [
          "Soha",
          "Hisobga olingan sahifalar",
          "Layk ÷ obunachi, % (mediana)"
        ],
        "rows": [
          [
            "Klinikalar",
            "21",
            "2,14"
          ],
          [
            "Restoran va kafelar",
            "22",
            "2,42"
          ],
          [
            "Ta’lim",
            "10",
            "1,9"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Mediana — sahifalarni o‘sish tartibida terganda o‘rtada turgan qiymat. Sahifalar tasodifiy tanlanmagan, shuning uchun bu raqamlar butun Farg‘onani emas, faqat tadqiqotga kirgan 53 ta sahifani ko‘rsatadi. Ba’zi postlarda layk soni yashirilgan, hamkorlik postlarining laykiga esa hamkor sahifa auditoriyasi ham qo‘shilgan."
      },
      {
        "type": "p",
        "text": "Har bir sahifa uchun layklarning o‘rtachasini emas, medianasini olganmiz: bitta juda ko‘p layk olgan post natijani buzmasin. Solishtirmoqchi bo‘lsangiz, o‘zingizda ham xuddi shunday hisoblang: oxirgi 12 ta postdagi layklarni o‘sish tartibida tering, o‘rtadagi qiymatni oling (12 ta postda — 6- va 7-o‘rindagi sonlarning o‘rtachasi), uni obunachilar soniga bo‘lib, 100 ga ko‘paytiring. To‘liq formuladagi natijangiz izoh va saqlash hisobiga bundan yuqori chiqishi tabiiy."
      },
      {
        "type": "h2",
        "text": "Natijani nima bilan solishtirish kerak?"
      },
      {
        "type": "p",
        "text": "Eng to‘g‘ri taqqoslash — o‘z sahifangizning o‘tgan oyi. Har oy bir xil kunda, bir xil sondagi post bilan va bir xil formula bilan hisoblang, natijani yozib qo‘ying."
      },
      {
        "type": "tip",
        "title": "Oylik yozuv uchun 5 ustun",
        "text": "Sana · obunachilar soni · nechta post olindi (N) · bitta postga o‘rtacha munosabat · faollik, %. Yoniga eng ko‘p saqlangan va eng ko‘p izoh olgan postni ham yozing: keyingi oy rejasini shu postlarga qarab tuzish oson bo‘ladi."
      },
      {
        "type": "p",
        "text": "Foiz bir oyda tushib ketsa, avval sababini qidiring: postlarning mavzusi yoki turi o‘zgardimi, o‘tgan oy hisobga hamkorlik yoki reklama posti tushganmidi, obunachilar konkurs yoki reklama orqali birdan ko‘paydimi? Obunachilar soni oshib, munosabatlar o‘sha darajada qolsa, foiz kamayadi — bu har doim ham yomon belgi emas. Bitta oy yoki bitta post bo‘yicha xulosa chiqarmang, bir necha oylik o‘zgarishga qarang."
      },
      {
        "type": "h2",
        "text": "Faollik past chiqsa, nimadan boshlash kerak?"
      },
      {
        "type": "p",
        "text": "Avval kontent va profilni tekshiring. Layk yoki obunachi sotib olish yechim emas: sotib olingan obunachi postlaringizga munosabat bildirmasa, obunachilar soni oshadi-yu, foiz pasayadi. Sotib olingan layklar esa oylik taqqoslashni ma’nosiz qiladi. Seminarda har bir postni joylashdan oldin 4 ta savol berishni tavsiya qilamiz:"
      },
      {
        "type": "ol",
        "items": [
          "Surat yoki video aniq va yorug‘mi?",
          "Birinchi qatorda mijozga foyda aytilganmi?",
          "Narx, manzil yoki buyurtma tartibi bormi?",
          "Oxirida chaqiriq (CTA — odamga keyingi qadamni aytish: «Yozing», «Qo‘ng‘iroq qiling») bormi?"
        ]
      },
      {
        "type": "p",
        "text": "Oxirgi ikki savol bejiz emas. [53 ta sahifa bo‘yicha tadqiqotimizda](/tadqiqot/fargona-instagram-2026/) 609 ta postning atigi 19 foizida chaqiriq bor edi, 23 foizida esa mazmunli matn yo‘q edi (post matni bo‘sh yoki faqat heshteg va emoji). Chaqiriq bo‘lmasa, postni yoqtirgan odam ham keyin nima qilishni bilmay qolishi mumkin."
      },
      {
        "type": "p",
        "text": "Profilni [Instagram profilini 8 savolda tekshirish](/blog/instagram-profil-tekshiruv/) ro‘yxati bilan ko‘rib chiqing: postga munosabat bildirgan odam sahifangizga kirganda nima qilishni darhol tushunishi kerak."
      },
      {
        "type": "p",
        "text": "Hisoblash, rejalashtirish va oylik tahlilga vaqt topilmasa, [Instagram sahifasini yuritish xizmatimizda](/xizmatlar/smm-xizmati/) har oy oxirida hisobot va keyingi oy rejasini siz bilan birga tasdiqlaymiz. Yoki avval [sahifangizni bepul auditdan o‘tkazing](/#audit): profil, kontent, faollik, reklama va sotuvga yo‘lni tekshirib, 2 ish kunida 1 betlik hisobot beramiz."
      }
    ],
    "faq": [
      [
        "Faollikni obunachilarga emas, ko‘rishlarga bo‘lib hisoblasa bo‘ladimi?",
        "Bo‘ladi, lekin bu boshqa ko‘rsatkich. Instagram «ko‘rishlar» (Views) deb post necha marta ko‘rsatilganini sanaydi, Reels esa obunachi bo‘lmaganlarga ham ko‘rsatilishi mumkin. Shuning uchun ko‘rishlarga bo‘lingan natija obunachilarga bo‘lingandan farq qiladi. Ikkalasini aralashtirmang: ko‘rishlarni oylik yozuvda alohida ustunga yozing."
      ],
      [
        "Bitta post juda ko‘p layk olsa, hisob buziladimi?",
        "O‘rtachani bitta kutilmaganda ko‘p tarqalgan post ancha ko‘tarib yuborishi mumkin. Bunday postni oylik yozuvda alohida belgilang yoki o‘rtacha o‘rniga medianani hisoblang: munosabatlar sonini o‘sish tartibida terib, o‘rtadagi qiymatni oling. Qaysi usulni tanlasangiz, har oy shunisini qo‘llang."
      ],
      [
        "O‘tgan oylar uchun hisobni orqaga qaytib qilsa bo‘ladimi?",
        "Qisman. Eski postlarning statistikasi ko‘rinadi, lekin unda bugungi holat chiqadi: post chiqqandan keyin to‘plangan barcha layk, izoh va saqlashlar qo‘shilgan, obunachilar soni ham o‘sha paytdagidan farq qilishi mumkin. Shuning uchun har oy hisoblab, natijani o‘sha kuni yozib qo‘ygan ma’qul."
      ],
      [
        "Yangi chiqqan postni hisobga qo‘shsa bo‘ladimi?",
        "Hisob kuni yoki bir kun oldin chiqqan postni qo‘shmagan ma’qul: u munosabatlarni hali to‘liq yig‘ib ulgurmagan bo‘ladi va o‘rtachani pasaytiradi. Uning o‘rniga undan oldingi N ta postni oling."
      ]
    ],
    "related": [
      [
        "/blog/instagram-kontent-reja-namuna/",
        "Instagram uchun kontent-reja namunasi"
      ],
      [
        "/blog/instagram-profil-tekshiruv/",
        "Instagram profilini tekshirish: 8 ta savol"
      ],
      [
        "/blog/instagram-bio-yozish/",
        "Instagram bio’sini 4 qismda yozish"
      ],
      [
        "/tadqiqot/fargona-instagram-2026/",
        "Farg‘ona bizneslari Instagram’da: 53 ta sahifa tahlili"
      ]
    ]
  },
  "target-reklama-nima": {
    "body": [
      {
        "type": "h2",
        "text": "Target reklama oddiy reklamadan nimasi bilan farq qiladi?"
      },
      {
        "type": "p",
        "text": "Asosiy farq — reklamani kim ko‘rishini siz belgilaysiz. «Target» inglizcha «nishon» degani. Bilbord yoki radio reklamasi hammaga birdek gapiradi, target reklamada esa auditoriya — reklamani ko‘radigan odamlar guruhi — hudud, yosh, qiziqishlar yoki sahifangiz bilan avval muloqot qilgan-qilmagani bo‘yicha tanlanadi."
      },
      {
        "type": "p",
        "text": "Instagram va Facebook’da target reklama Meta orqali beriladi va Facebook, Instagram, Messenger hamda Meta Audience Network’da ko‘rsatilishi mumkin. Uni to‘rt joydan ishga tushirish mumkin: Facebook sahifangizdan, Instagram profilingizdan (mavjud postni reklama qilib), Meta Business Suite’dan yoki sozlamalari eng ko‘p bo‘lgan Ads Manager’dan — Meta’ning reklama boshqaruv panelidan ([Meta yordam markazi: Meta’da reklama qancha turadi](https://www.facebook.com/business/help/201828586525529))."
      },
      {
        "type": "h2",
        "text": "Meta reklamani kimga ko‘rsatishni qanday hal qiladi?"
      },
      {
        "type": "p",
        "text": "Har safar kimgadir reklama ko‘rsatish imkoni paydo bo‘lganda, Meta auksion (kim oshdi savdosi) o‘tkazadi: auditoriyasiga shu odam kirgan reklamalar o‘zaro bellashadi. G‘olibni uchta omil belgilaydi ([Meta yordam markazi: reklama auksioni](https://www.facebook.com/business/help/430291176997542)):"
      },
      {
        "type": "ul",
        "items": [
          "**Stavka** — reklama beruvchi kerakli natija uchun qancha to‘lashga tayyor.",
          "**Harakat ehtimoli** — aynan shu odam reklamaga munosabat bildirishi yoki reklama beruvchi kutgan harakatni (masalan, xabar yozishni) qilishi qanchalik ehtimol.",
          "**Reklama sifati** — odamlarning munosabati (masalan, reklamani yashirishi) va past sifat belgilari: ma’lumotni yashirish, bo‘rttirilgan gaplar, sun’iy «layk bosing» chaqiriqlari."
        ]
      },
      {
        "type": "p",
        "text": "Meta yozishicha, odamga ko‘proq mos reklama stavkasi balandroq reklamalardan ham ustun kelishi mumkin, chalg‘ituvchi sarlavhalar (clickbait) esa natijani yaxshilamaydi. Demak, natijaga faqat pul emas, reklamaning sifati va odamga mosligi ham ta’sir qiladi."
      },
      {
        "type": "p",
        "text": "Ko‘rsatila boshlashidan oldin har bir reklama Meta’ning reklama standartlari bo‘yicha tekshiruvdan o‘tadi: ko‘pchiligi 24 soat ichida, ba’zilari uzoqroq. Auditoriya, rasm, video, matn yoki optimallashtirish o‘zgarsa, tekshiruv qaytadan boshlanadi; budjet, stavka yoki jadval o‘zgarishi esa yangi tekshiruvga sabab bo‘lmaydi ([Meta yordam markazi: tekshiruvdagi reklamalar](https://www.facebook.com/business/help/204798856225114))."
      },
      {
        "type": "h2",
        "text": "Reklamani boshlashdan oldin nimani aniqlash kerak?"
      },
      {
        "type": "p",
        "text": "Avvalo — kimga gapirayotganingizni. «Instagram orqali mijoz topish» seminarimizda buni birinchi xato deb ko‘rsatamiz: mijoz kimligi o‘rganilmasa, keraksiz obunachilar keladi, murojaat kam bo‘ladi va reklama puli isrof bo‘ladi. Ideal mijoz portretini qog‘ozga to‘rt savol bilan yozing:"
      },
      {
        "type": "ul",
        "items": [
          "Yoshi va hayotidagi holati qanday?",
          "Qayerda yashaydi yoki ishlaydi?",
          "Nimaga qiziqadi, Instagram’da nimani qidiradi?",
          "Nimadan qiynaladi — xizmatingiz uning qaysi muammosini yechadi?"
        ]
      },
      {
        "type": "p",
        "text": "Namuna: kafe uchun — yaqin atrofdagi ofis xodimlari, tushlikka tez joy qidiradi. Klinika uchun — farzandi bor ota-onalar, ishonchli shifokor qidiradi. Portret aniq bo‘lsa, Ads Manager’dagi sozlamalarni ham, reklama matnini ham shu odamga moslash oson bo‘ladi."
      },
      {
        "type": "p",
        "text": "Mahalliy biznes uchun hudud sozlamasi ayniqsa muhim. Ads Manager’da reklamani mamlakat, viloyat yoki shahar bo‘yicha, shuningdek tanlangan nuqta atrofidagi radius bilan cheklash mumkin — u yerda yashaydigan, yaqinda bo‘lgan yoki tez-tez boradigan odamlarga. Meta joylashuv bo‘yicha nishonlash to‘liq aniq bo‘lishini kafolatlamaydi ([Meta yordam markazi: reklama uchun joylashuv tanlash](https://www.facebook.com/business/help/365561350785642)). Farg‘onadagi klinika reklamasini boshqa viloyatdagi odam ko‘rsa, pul sarflangan bo‘ladi, lekin bu odamning qabulga kelishi qiyin."
      },
      {
        "type": "h2",
        "text": "Target reklamaning 3 bosqichi qanday ishlaydi?"
      },
      {
        "type": "p",
        "text": "Bitta postni «hammaga» reklama qilish o‘rniga, seminarimizda reklamani uch bosqichga bo‘lishni tavsiya qilamiz: tanishtirish, qiziqtirish va murojaat (inglizcha Awareness, Consideration, Conversion). Har bosqichda auditoriya ham, post ham boshqacha:"
      },
      {
        "type": "table",
        "head": [
          "Bosqich",
          "Kimga",
          "Qanday post",
          "Ads Manager’dagi maqsad (namuna)"
        ],
        "rows": [
          [
            "1. Tanishtirish",
            "Sizni hali bilmaydigan, hududingizdagi odamlar",
            "Qisqa, qiziqarli Reels: ish jarayoni, foydali maslahat",
            "Awareness — xabardorlik"
          ],
          [
            "2. Qiziqtirish",
            "Videoni ko‘rgan, sahifaga kirganlar",
            "Mijoz fikri, natija, narx, savol-javob",
            "Engagement — faollik yoki Traffic — tashrif"
          ],
          [
            "3. Murojaat",
            "Qiziqqanlar",
            "Aniq taklif va chaqiriq: «Direktga yozing», «Qo‘ng‘iroq qiling»",
            "Leads — murojaatlar yoki Engagement — xabar yozish"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Oxirgi ustun — taxminiy moslik. Ads Manager’da oltita maqsad bor: Awareness, Traffic, Engagement, Leads, App promotion va Sales; qaysi biri to‘g‘ri kelishi murojaat qayerga kelishiga — direktga, telefonga yoki saytga — bog‘liq ([Meta yordam markazi: reklama maqsadini tanlash](https://www.facebook.com/business/help/1438417719786914))."
      },
      {
        "type": "h3",
        "text": "1-bosqich: sizni hali bilmaydiganlarga tanishtirish"
      },
      {
        "type": "p",
        "text": "Bu bosqichda vazifa — sotish emas, tanishtirish va esda qolish. Bunga qisqa Reels mos: taom tayyorlanishi, dars jarayoni, davolash xonasi. Har hafta shunday videolar chiqishi uchun reklamadan oldin kontent kalendari kerak: reja tuzishda [haftalik kontent-reja namunasi](/blog/instagram-kontent-reja-namuna/) yordam beradi, reklama qilinadigan post esa shu rejadan tanlanadi."
      },
      {
        "type": "h3",
        "text": "2-bosqich: qiziqqanlarga ishonch berish"
      },
      {
        "type": "p",
        "text": "Videoni ko‘rgan yoki profilingizga kirgan odam sizni endi taniydi, lekin hali ishonmaydi. Meta shunday odamlardan alohida auditoriya yig‘ish imkonini beradi: videongizni ko‘rganlar va Instagram biznes akkauntingiz bilan muloqot qilganlar — bu «custom audience», ya’ni maxsus auditoriya deyiladi ([Meta yordam markazi: maxsus auditoriyalar](https://www.facebook.com/business/help/744354708981227)). Ularga ishonch beradigan postlarni ko‘rsating: mijoz fikri (ruxsat bilan), narxlar, savol-javob."
      },
      {
        "type": "h3",
        "text": "3-bosqich: aniq taklif va chaqiriq"
      },
      {
        "type": "p",
        "text": "Uchinchi bosqichda reklama odamga keyingi qadamni aniq aytadi. Buni chaqiriq (inglizcha CTA) deymiz: «Direktga yozing», «Qo‘ng‘iroq qiling», «Bron qiling». Biz tekshirgan sahifalarda aynan shu yetishmagan: [Farg‘onadagi 53 ta biznes sahifasi bo‘yicha tadqiqotimizda](/tadqiqot/fargona-instagram-2026/) (2026-yil oktabr) 609 ta postdan atigi 113 tasida (19%) chaqiriq bor edi, 53 ta biznesdan 20 tasining oxirgi 12 ta postida esa birorta ham chaqiriq yo‘q edi. Bu butun Farg‘ona emas, faqat biz tekshirgan 53 ta sahifa. Lekin xulosa reklamaga ham tegishli: postda chaqiriq bo‘lmasa, odam videoni ko‘radi, ammo keyin nima qilishi kerakligini bilmay qoladi."
      },
      {
        "type": "p",
        "text": "Reklama odamni profilingizga olib keladi, shuning uchun profil ham tayyor bo‘lishi kerak: bio, havola, aloqa tugmalari va aktual storislar (highlights). Reklamani yoqishdan oldin [profilingizni 8 ta savol bilan tekshirib chiqing](/blog/instagram-profil-tekshiruv/)."
      },
      {
        "type": "h2",
        "text": "Reklama budjeti qancha bo‘ladi va kimga to‘lanadi?"
      },
      {
        "type": "p",
        "text": "Budjetni o‘zingiz belgilaysiz va u to‘g‘ridan-to‘g‘ri Meta’ga to‘lanadi; aniq summani esa biznesingizni ko‘rmasdan aytib bo‘lmaydi. OBRO tariflarida reklama budjeti paket narxiga kirmaydi — biz reklamani sozlaymiz, test qilamiz va natijasini shaxsiy kabinetingizda ko‘rsatamiz. Xarajatni nazorat qilish uchun Meta’da quyidagi sozlamalar bor ([Meta yordam markazi: budjetlar haqida](https://www.facebook.com/business/help/214319341922580)):"
      },
      {
        "type": "ul",
        "items": [
          "**Kunlik budjet** — kuniga o‘rtacha sarflanadigan summa, qat’iy chegara emas. Ba’zi kunlari 75% gacha ko‘p, boshqa kunlari kam sarflanishi mumkin, lekin bir haftada kunlik budjetning 7 baravaridan oshmaydi.",
          "**Umumiy (lifetime) budjet** — kampaniya yoki reklama to‘plamining butun muddatiga ajratilgan summa; bu qat’iy chegara.",
          "**Xarajat chegarasi** — bitta kampaniya yoki butun reklama akkaunti uchun qo‘yiladigan eng ko‘p summa ([Meta yordam markazi: reklama narxi va xarajat chegaralari](https://www.facebook.com/business/help/201828586525529))."
        ]
      },
      {
        "type": "p",
        "text": "Pul odatda reklama necha marta ko‘rsatilganiga qarab yechiladi. To‘lov usuli birinchi reklamani yaratishda qo‘shiladi: avtomatik to‘lovda (bank kartasi yoki PayPal) pul sarf belgilangan chegaraga (payment threshold) yetganda va oylik hisob kunida yechiladi, oldindan to‘ldirilgan balansdan esa reklama ishlagan sari kuniga ko‘pi bilan bir marta ayiriladi ([Meta yordam markazi: reklama uchun to‘lov qanday olinadi](https://www.facebook.com/business/help/716180208457684))."
      },
      {
        "type": "h2",
        "text": "Nega kichikdan boshlab, budjetni ishlagan postga o‘tkazish kerak?"
      },
      {
        "type": "p",
        "text": "Chunki qaysi post va qaysi auditoriya murojaat olib kelishini oldindan bilib bo‘lmaydi — buni sinov ko‘rsatadi. Marketologimiz tavsiyasi: qaysi postni reklama qilishni tanlang, budjetni bosqichlarga bo‘ling, natijani ko‘rib, ishlagan postga ko‘proq bering."
      },
      {
        "type": "p",
        "text": "Bunda Meta’ning bir xususiyatini hisobga oling. Yangi reklama to‘plami (ad set) yaratilganda yoki unga jiddiy o‘zgartirish kiritilganda, u avval o‘rganish bosqichidan (learning phase) o‘tadi — Ads Manager’da bu «Learning» deb ko‘rsatiladi. Bu bosqich odatda oxirgi jiddiy o‘zgartirishdan keyingi bir haftada 50 ga yaqin natija to‘plangach tugaydi; shu davrda reklamani tahrirlash yoki budjetni tez-tez o‘zgartirish o‘rganishni qaytadan boshlatishi mumkin. Meta juda kichik yoki sun’iy oshirilgan budjet tizimga noto‘g‘ri signal berishini ham yozadi ([Meta yordam markazi: o‘rganish bosqichi](https://www.facebook.com/business/help/112167992830700)). Shuning uchun «kichik» — arzimas degani emas, sinov uchun real summa degani."
      },
      {
        "type": "ol",
        "items": [
          "Kontent-rejadan har bosqich uchun reklama qilinadigan postni tanlang.",
          "Budjetni uch bosqichga bo‘ling: har biriga sinov uchun yetarli, lekin biznesingizga og‘ir bo‘lmaydigan summa qo‘ying.",
          "Birinchi kunlarda reklamani tahrirlamang: o‘rganish bosqichida natija hali barqaror emas.",
          "Ads Manager’da har bir reklamaning sarflangan summasi va natijasini solishtiring: bitta murojaat qanchaga tushyapti.",
          "Natija bermagan reklamani to‘xtating, ishlaganiga budjet qo‘shing — bosqichma-bosqich, har kuni emas."
        ]
      },
      {
        "type": "tip",
        "title": "Asosiy qoida",
        "text": "Avval auditoriya, keyin 3 bosqich: tanishtirish, qiziqtirish, murojaat. Kichik, lekin real budjetdan boshlang, o‘rganish bosqichida reklamani tahrirlamang va pulni natija bergan postga o‘tkazing."
      },
      {
        "type": "h2",
        "text": "Target reklama savdoni kafolatlaydimi?"
      },
      {
        "type": "p",
        "text": "Yo‘q. Reklama odamni sahifangizga va direktga olib keladi, savdo esa javob tezligi, narx va xizmatingizga ham bog‘liq. Meta ham natija tanlangan reklama turi va optimallashtirish hodisasiga (masalan, xabar yoki saytga o‘tish) bog‘liqligini, ishga tushirishdan oldin esa faqat taxminiy baho berilishini yozadi. Shuning uchun biz savdo sonini kafolatlamaymiz: murojaatlar oqimini, ularning narxini va o‘sishini ochiq ko‘rsatamiz, sotuv jarayoningizni yaxshilash bo‘yicha maslahat beramiz."
      },
      {
        "type": "h2",
        "text": "OBRO’da target reklama qanday yo‘lga qo‘yiladi?"
      },
      {
        "type": "p",
        "text": "Target reklama sozlamalari Lite’dan (oyiga $500) Premium’gacha (oyiga $1500) har bir tarifimizga kiradi — har tarif tarkibini [SMM tariflari va narxlari](/narxlar/) sahifasida ko‘rasiz; reklama budjeti esa alohida, to‘g‘ridan-to‘g‘ri Meta’ga to‘lanadi. Reklamani sozlaydigan mutaxassisni ko‘pincha targetolog deyishadi; bizda bu ishni SMM menejer (SMM va target) bajaradi, kontentni esa jamoadagi videograf-mobilograf va dizayner-montajyor tayyorlaydi. Turli kreativlarni — reklama rasmi va videolarini — sinab, mos auditoriyani izlaymiz, ko‘rishlar, murojaatlar va xarajatlarni kuzatamiz; natija telefoningizdagi shaxsiy kabinetda ko‘rinadi."
      },
      {
        "type": "p",
        "text": "Xizmat qanday ishlashi [Instagram va Facebook’da target reklama xizmati](/xizmatlar/target-reklama/) sahifasida yozilgan. Reklamaga pul sarflashdan oldin sahifangiz tayyorligini bilmoqchi bo‘lsangiz, [Instagram sahifangizni bepul audit qildiring](/#audit) — holatingizga qarab qayerdan va qanday budjet bilan boshlashni aytamiz."
      }
    ],
    "faq": [
      [
        "Qaysi postni reklama qilgan ma’qul?",
        "Seminarimizda har bir postni joylashdan oldin 4 ta savol bilan tekshirishni o‘rgatamiz: surat yoki video aniq va yorug‘mi; birinchi qatorda mijozga foyda aytilganmi; narx, manzil yoki buyurtma tartibi bormi; oxirida chaqiriq bormi. To‘rttasiga ham «ha» bo‘lgan postni reklamaga tanlang: reklama postni ko‘proq odamga ko‘rsatadi, lekin uning kamchiligini tuzatmaydi."
      ],
      [
        "Qancha vaqtda natija ko‘rinadi?",
        "Bizning ish tartibimizda birinchi 2 haftada kontent va reklama ishga tushadi, birinchi murojaatlar odatda shu davrda keladi. Barqaror natija 2–3 oyda shakllanadi: shu vaqt ichida qaysi post va auditoriya ishlashi ko‘rinadi."
      ],
      [
        "Instagram’dagi «Boost» (postni reklama qilish) tugmasi yetmaydimi?",
        "Bitta postni tez reklama qilish uchun yetadi. Meta yordam markazida yozilishicha, Instagram yoki Meta Business Suite orqali reklama qilganda reklama maqsadi, murojaat qayerga kelishi va natija mezoni avtomatik tanlanadi, Ads Manager’da esa ularni o‘zingiz belgilaysiz. Uch bosqichli tizim va alohida auditoriyalar bilan ishlash uchun Ads Manager qulayroq."
      ]
    ],
    "related": [
      [
        "/blog/instagram-kontent-reja-namuna/",
        "Instagram uchun haftalik kontent-reja namunasi"
      ],
      [
        "/blog/instagram-profil-tekshiruv/",
        "Instagram biznes profilini 8 savol bilan tekshirish"
      ],
      [
        "/blog/instagram-faollik-hisoblash/",
        "Instagram’da faollik (engagement) qanday hisoblanadi"
      ],
      [
        "/tadqiqot/fargona-instagram-2026/",
        "Farg‘ona bizneslari Instagram’da: 53 ta sahifa tahlili"
      ]
    ]
  }
}
