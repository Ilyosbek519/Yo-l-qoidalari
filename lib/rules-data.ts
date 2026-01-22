export interface TrafficRule {
  id: number
  title: string
  description: string
  isImportant: boolean
  category: string
}

export const trafficRules: TrafficRule[] = [
  // Asosiy Qoidalar
  {
    id: 1,
    title: 'Ehtiyot bilan harakat qiling',
    description:
      'Har doim diqqat bilan va ehtiyot bilan harakat qilish kerak. Yo\'lda o\'z va boshqalarning hayoti uchun javobgar bo\'ling.',
    isImportant: true,
    category: 'Asosiy',
  },
  {
    id: 2,
    title: 'Tezlik chegarasiga rioya qiling',
    description:
      'Yo\'l belgilari bilan belgilangan tezlik chegarasini haddan ziyod oshirmang. Havo va yo\'l sharoiti buzilib ketgan paytda tezlikni kamayting.',
    isImportant: true,
    category: 'Tezlik',
  },
  {
    id: 3,
    title: 'Signallari ishlatish',
    description:
      'Avtomobilning lampalarini va signallarini to\'g\'ri ishlatib, o\'ng va chap yo\'nalishga borgani haqida boshqalarga xabar bering.',
    isImportant: true,
    category: 'Signallar',
  },
  {
    id: 4,
    title: 'Alkogilik ichmang',
    description:
      'Hech qachon alkogilik ichib harakat qilmang. Bu jismoniy va axloqiy etakchi ko\'rikni buzilib, xavfli vaziyatlarni keltirib chiqaradi.',
    isImportant: true,
    category: 'Xavfsizlik',
  },
  {
    id: 5,
    title: 'Seatbelt ishlatish',
    description:
      'Haydovchi va barcha yo\'lovchilar seatbelt ishlatishi kerak. Bu jiddiy jarohatlardan himoya qiladi.',
    isImportant: true,
    category: 'Xavfsizlik',
  },
  {
    id: 6,
    title: 'Telefondan foydalanmang',
    description:
      'Harakat davomida mobil telefondan foydalanmang. Agar qo\'ng\'iroq qabul qilish kerak bo\'lsa, avtomobilni to\'xtating.',
    isImportant: true,
    category: 'Diqqat',
  },
  {
    id: 7,
    title: 'Qaysiqlama va o\'tish',
    description:
      'Faqat xavfsiz bo\'lgan joyda va uzoq masofada boshqa avtomobil ko\'rinmagan paytda qaysiqlang yoki o\'ting.',
    isImportant: true,
    category: 'O\'tish',
  },
  {
    id: 8,
    title: 'Chiroqlarni ishlatish',
    description:
      'Tun vaqtida va yomon ko\'rinish sharoitida dipped yoki main chiroqlarni ishlatib turun.',
    isImportant: false,
    category: 'Chiroqlar',
  },
  {
    id: 9,
    title: 'Yo\'l belgilariga rioya qiling',
    description:
      'Barcha yo\'l belgilari, lampalar va yo\'nalish belgilarini diqqat bilan kuzating va rioya qiling.',
    isImportant: true,
    category: 'Belgilar',
  },
  {
    id: 10,
    title: 'Piyodalarni hurmat qiling',
    description:
      'Piyodalar, ayniqsa furgonlar va balalarni o\'tkazishda jihozga turish kerak. Ularning hayotini qiymatlang.',
    isImportant: true,
    category: 'Piyodalar',
  },

  // Xavfsizlik Qoidalari
  {
    id: 11,
    title: 'Ekipaj tarkibiga oid qoidalar',
    description:
      'Avtomobilga olinadigan ekipaj tarkibidagi barcha shaxslar, ayniqsa bolalar, to\'g\'ri o\'tirishi kerak.',
    isImportant: true,
    category: 'Xavfsizlik',
  },
  {
    id: 12,
    title: 'Bola xavfsizligi',
    description:
      'Bolalar (12 yosh gacha) xavfsizlik o\'rnatuvlari yordamida o\'tirishi kerak. Avval so\'rov qilish kerak.',
    isImportant: true,
    category: 'Xavfsizlik',
  },
  {
    id: 13,
    title: 'Airbag va xavfsizlik tizimi',
    description:
      'Avtomobilning barcha xavfsizlik tizimlari ishlayotganligini tekshiring. Airbag o\'chirilmagan bo\'lishi kerak.',
    isImportant: true,
    category: 'Xavfsizlik',
  },
  {
    id: 14,
    title: 'Helmani ishlatish',
    description:
      'Motosikl va scooter haydovchilari helm ishlatishi shart. Bu boshning jarohatlardan himoya qiladi.',
    isImportant: true,
    category: 'Xavfsizlik',
  },
  {
    id: 15,
    title: 'Tanib turish masofasi',
    description:
      'Boshqa avtomobildan xavfsiz masofada turib, to\'satdan to\'xta olish imkoniyatini ta\'minlang.',
    isImportant: true,
    category: 'Xavfsizlik',
  },

  // Harakat Qoidalari
  {
    id: 16,
    title: 'Stop belgisiga rioya',
    description:
      'Stop belgisida butun to\'xtang va barcha yo\'nalishlarni tekshiring. Keyin xavfsizlikka ishonib kirayotgan joyga o\'ting.',
    isImportant: true,
    category: 'Harakat',
  },
  {
    id: 17,
    title: 'Svetofor belgilari',
    description:
      'Qizil – to\'xtash, sariq – tayyorlanish, yashil – borish. Barcha belgilarga to\'liq rioya qiling.',
    isImportant: true,
    category: 'Harakat',
  },
  {
    id: 18,
    title: 'Aylanishli kesishmada',
    description:
      'Aylanishli kesishmada kirayotgan avtomobillarga yo\'l bering. Shunga keyin o\'z yo\'lingni kiriting.',
    isImportant: true,
    category: 'Harakat',
  },
  {
    id: 19,
    title: 'Yo\'lni kesish',
    description:
      'Yo\'lni faqat belgilangan joylardan kesing. Piyodalar kesish belgilari mavjud bo\'lmasa, xavfsizlikni tekshiring.',
    isImportant: true,
    category: 'Piyodalar',
  },
  {
    id: 20,
    title: 'Chapga burilish',
    description:
      'Chapga burilish uchun signal bering va uzoq masofada boshqa avtomobil ko\'rinmasligiga ishonish kerak.',
    isImportant: true,
    category: 'Harakat',
  },

  // Tezlik Qoidalari
  {
    id: 21,
    title: 'Shahar ichida tezlik',
    description:
      'Shahar ichida maksimal tezlik ko\'pincha 50 km/h. Piyodalar ko\'p bo\'lgan hududlarda bundan kam bo\'lishi mumkin.',
    isImportant: true,
    category: 'Tezlik',
  },
  {
    id: 22,
    title: 'Avto yo\'lda tezlik',
    description:
      'Avto yo\'lda tezlik ko\'pincha 100-130 km/h. Yo\'l sharoiti buzilib ketsa, tezlikni kamayting.',
    isImportant: true,
    category: 'Tezlik',
  },
  {
    id: 23,
    title: 'Qishda tezlik',
    description:
      'Qishda yo\'l silliq bo\'lgani uchun tezlikni 30-40% kamayting. Qor bilan qoplangan yo\'lda juda ehtiyot bo\'ling.',
    isImportant: true,
    category: 'Tezlik',
  },
  {
    id: 24,
    title: 'Tungi harakat',
    description:
      'Tungi harakat davomida faralarning ko\'rish masofasi chegaralangan. Tezlikni kamayting va diqqatni arttirib qo\'ying.',
    isImportant: true,
    category: 'Tezlik',
  },
  {
    id: 25,
    title: 'Yomg\'ir va shum',
    description:
      'Yomg\'ir yoki shamol paytida yo\'l silliq bo\'ladi. Tezlikni 20-30% kamayting va qo\'pol turish masofasini arttirib qo\'ying.',
    isImportant: true,
    category: 'Tezlik',
  },

  // Signallar
  {
    id: 26,
    title: 'O\'ng signal',
    description:
      'O\'ngga burilish yoki qaysiqlash oldidan 100 metr masofadan signal bering. Signalda bo\'lib to\'xtamang.',
    isImportant: true,
    category: 'Signallar',
  },
  {
    id: 27,
    title: 'Chap signal',
    description:
      'Chapga burilish yoki o\'tish oldidan 100 metr masofadan signal bering. Boshqa haydovchilarga xabar bering.',
    isImportant: true,
    category: 'Signallar',
  },
  {
    id: 28,
    title: 'To\'xtash signali',
    description:
      'To\'xtashdan oldin to\'xtash signalini (qizil chiroq) bering. Bu boshqa haydovchilarga ogohlantiradi.',
    isImportant: true,
    category: 'Signallar',
  },
  {
    id: 29,
    title: 'Xavf signali',
    description:
      'Avtomobil buzilgan yoki xavfli vaziyat paydo bo\'lsa, xavf signalini yoqib qo\'ying.',
    isImportant: true,
    category: 'Signallar',
  },
  {
    id: 30,
    title: 'Chiroqlarni o\'z vaqtida yoqish',
    description:
      'Tun vaqti yoki yomon ko\'rinish paytida chiroqlarni yoqish shart. Qosh chiroq boshqa haydovchilarga bezovta bersa, dipped chiroq ishlatib turun.',
    isImportant: true,
    category: 'Chiroqlar',
  },

  // Parkovka Qoidalari
  {
    id: 31,
    title: 'Parkovka joylari',
    description:
      'Faqat belgilangan parkovka joylarida to\'xtang. Yashaydigan hududlar va avariyadag\'i joylar tashqari yerlarda to\'xtash mumkin emas.',
    isImportant: true,
    category: 'Parkovka',
  },
  {
    id: 32,
    title: 'Piyodalar uchun yo\'llar',
    description:
      'Piyodalar uchun yo\'llarni bloklamang. Piyodalarning yurish yo\'lini yopish juda xavfli va qonun boʻyicha taqiqlanadi.',
    isImportant: true,
    category: 'Parkovka',
  },
  {
    id: 33,
    title: 'Disabledlar uchun parkovka',
    description:
      'Disabledlar uchun belgilangan parkovka joylarini faqat ruxsat kartasiga ega shaxslar ishlatishi mumkin.',
    isImportant: true,
    category: 'Parkovka',
  },
  {
    id: 34,
    title: 'Fovqaladik to\'xtash',
    description:
      'Xavfli vaziyatlarda faqat fovqaladik to\'xtash joylarda to\'xtanish mumkin. Buning uchun xavf lampasini yoqib qo\'ying.',
    isImportant: true,
    category: 'Parkovka',
  },

  // O\'tish Qoidalari
  {
    id: 35,
    title: 'Dvigarov qaysiqlash',
    description:
      'Dvigarov qaysiqlash juda xavfli. Faqat mutlaqo zarur bo\'lganda va xavfsiz joylarda qaysiqlang.',
    isImportant: true,
    category: 'O\'tish',
  },
  {
    id: 36,
    title: 'No-Passing zo\'nalar',
    description:
      'Qoʻq chiziqli yo\'llarda qaysiqlash taqiqlanadi. Yashil chiziqlar taqiqlanmagan, ammo ehtiyot bo\'lish kerak.',
    isImportant: true,
    category: 'O\'tish',
  },
  {
    id: 37,
    title: 'To\'xtagan avtomobilni chetlab o\'tish',
    description:
      'To\'xtagan avtomobilni chetlab o\'tishda ehtiyot bo\'ling. U to\'satdan harakat qila oladi.',
    isImportant: true,
    category: 'O\'tish',
  },
  {
    id: 38,
    title: 'Avtobusni chetlab o\'tish',
    description:
      'Avtobusni chetlab o\'tishda piyodalarning yo\'lini yopmasligiga ishonish kerak. Avtobusdan chiqqan yo\'lovchilar javqanni o\'tadi.',
    isImportant: true,
    category: 'O\'tish',
  },

  // Texnik Qoidalari
  {
    id: 39,
    title: 'Avtomobilni muntazam tekshirish',
    description:
      'Har hafta avtomobilning shina bosimi, yog\', coolant va boshqa muhim tarkiblarni tekshiring.',
    isImportant: false,
    category: 'Texnik',
  },
  {
    id: 40,
    title: 'Qishga tayyorlanish',
    description:
      'Qish kelishida avtomobilni qishga moslang: qishki shinalar o\'rnating, antifreeze qo\'shing, batareyani tekshiring.',
    isImportant: true,
    category: 'Texnik',
  },
  {
    id: 41,
    title: 'Ehtiyot qismlari',
    description:
      'Har doim avtomobilda ehtiyot: tagliq, alat, lampa, sensorlar va boshqa zarur narsalar bo\'lishi kerak.',
    isImportant: false,
    category: 'Texnik',
  },
  {
    id: 42,
    title: 'Frantsuzlari (breaker) tekshiring',
    description:
      'Frantsuzlari muntazam tekshirib, zarur bo\'lsa almashtiring. Yomon frantsuzlar juda xavfli.',
    isImportant: true,
    category: 'Texnik',
  },

  // Tog\' yo\'llar va maxsus joylar
  {
    id: 43,
    title: 'Tog\' yo\'llarida harakat',
    description:
      'Tog\' yo\'llarida tezlikni kamayting va ehtiyot bilan harakat qiling, ayniqsa burish joylarda.',
    isImportant: true,
    category: 'Yo\'l turlari',
  },
  {
    id: 44,
    title: 'Temir yo\'l kesishida',
    description:
      'Temir yo\'l kesishida: signal o\'chib ketguniga qarang, eshitmang, ekranni ko\'ring, keyin kesing.',
    isImportant: true,
    category: 'Yo\'l turlari',
  },
  {
    id: 45,
    title: 'Poyezdni kuzatish',
    description:
      'Temir yo\'ldan poyezd o\'tayotgan paytda avtomobilni to\'xtating. Poyezsning tezligi juda yuqori.',
    isImportant: true,
    category: 'Yo\'l turlari',
  },
  {
    id: 46,
    title: 'Sel hududida harakat',
    description:
      'Sel hududida yoki suv kovug\'ida avtomabilni harakat qildirmang. Suv kuchli bo\'lsa avtomobil oqib ketishi mumkin.',
    isImportant: true,
    category: 'Yo\'l turlari',
  },

  // Avariya va Shoshilinch
  {
    id: 47,
    title: 'Avariya bo\'lganda',
    description:
      'Avariya paytida: o\'zingizni xavfga solmang, xavf signalini yoqing, politsiya va ambulans chaqiring.',
    isImportant: true,
    category: 'Shoshilinch',
  },
  {
    id: 48,
    title: 'Jarohatga birinchi yordam',
    description:
      'Avariyada jarohat bo\'lsa, birinchi yordam bering. Jabrlanuvchini juda ko\'p movafaq qildirmang.',
    isImportant: true,
    category: 'Shoshilinch',
  },
  {
    id: 49,
    title: 'Avariya maydoni',
    description:
      'Avariya maydoniida ogohlantirish uchun eringli uchburchak qo\'ying (avtomobil ortida 50m).',
    isImportant: true,
    category: 'Shoshilinch',
  },
  {
    id: 50,
    title: 'Sug\'urta va hujjatlar',
    description:
      'Harakat qilishdan oldin sug\'urta, guvohnoma va yuridik hujjatlarni olib chiqing. Avariyada zarur bo\'ladi.',
    isImportant: true,
    category: 'Shoshilinch',
  },

  // Piyodalar
  {
    id: 51,
    title: 'Piyodalar zoni',
    description:
      'Piyodalar ko\'p bo\'lgan zonalarda tezlikni 20 km/h kamayting. Doimiy to\'xtay olish tayyorligida bo\'ling.',
    isImportant: true,
    category: 'Piyodalar',
  },
  {
    id: 52,
    title: 'Maktab hudi',
    description:
      'Maktab hudi yaqinida tezlikni 20 km/h ga kamayting. Bolalar sabotin chiqyotgan paytda juda ehtiyot bo\'ling.',
    isImportant: true,
    category: 'Piyodalar',
  },
  {
    id: 53,
    title: 'Shifoxona yaqin',
    description:
      'Shifoxona yaqinida signal bermang va tezlikni kamayting. Bemor transporti kelishi mumkin.',
    isImportant: true,
    category: 'Piyodalar',
  },
  {
    id: 54,
    title: 'Ko\'r va nogʻirot shaxslar',
    description:
      'Ko\'r va nogʻirot shaxslarni ko\'rsatadigan haydovchiga yo\'l bering va ehtiyot bo\'ling.',
    isImportant: true,
    category: 'Piyodalar',
  },

  // Yomon Ob-hava
  {
    id: 55,
    title: 'Qor bilan qoplangan yo\'l',
    description:
      'Qor bilan qoplangan yo\'lda qosh chiroq yoqing, tezlikni 30-50% kamayting va ehtiyot bo\'ling.',
    isImportant: true,
    category: 'Havo sharoiti',
  },
  {
    id: 56,
    title: 'Mudlam yoki shum',
    description:
      'Mudlam yoki shamol bo\'lsa, qosh chiroq yoqing va tezlikni 20% kamayting.',
    isImportant: true,
    category: 'Havo sharoiti',
  },
  {
    id: 57,
    title: 'Qor bo\'roni',
    description:
      'Qor bo\'roni paytida avtomobilni harakat qildirmang. Qor bo\'roni o\'tganga qadar to\'xtab turun.',
    isImportant: true,
    category: 'Havo sharoiti',
  },
  {
    id: 58,
    title: 'Tosh yo\'llar',
    description:
      'Tosh yo\'llar asosan yomon holjufting. Ehtiyot bo\'ling va avtomobilni barqaror boshqaring.',
    isImportant: true,
    category: 'Havo sharoiti',
  },
]
