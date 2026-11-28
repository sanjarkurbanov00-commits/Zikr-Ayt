import { DhikrCategoryMeta, DhikrItem } from '../types/dhikr';

export const DHIKR_CATEGORIES: DhikrCategoryMeta[] = [
  {
    id: 'salovotlar',
    shortLabel: 'Salovotlar',
    label: 'Mashhur va Fazilatli Salovotlar',
  },
  {
    id: 'rizq_boylik',
    shortLabel: 'Boylik va Ish',
    label: 'Boylik, Daromad, Qarz va Ish Yurishishi',
  },
  {
    id: 'istigfor',
    shortLabel: "Istig'for",
    label: "Gunohlarni O'chiruvchi Istig'forlar",
  },
  {
    id: 'anbiyolar',
    shortLabel: 'Anbiyolar',
    label: "Anbiyolar (Payg'ambarlar) Duolari",
  },
  {
    id: 'sahobalar',
    shortLabel: 'Sahobalar',
    label: 'Sahobalar va Sahih Hadis Zikrlari',
  },
  {
    id: 'asmoul_husno',
    shortLabel: 'Asmo ul-Husno',
    label: 'Asmo ul-Husno — Boylik va Kushoyish Ismlari',
  },
];

export const CURATED_DHIKRS: DhikrItem[] = [
  // =========================================================================
  // CATEGORY 1: MASHHUR VA FAZILATLI SALOVOTLAR (8 items: #1 - #8)
  // =========================================================================
  {
    id: 'salovoti-ibrohimiya',
    number: 1,
    category: 'salovotlar',
    title: 'Salovoti Ibrohimiya',
    arabic:
      'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
    transliteration:
      "Allohumma solli 'ala Muhammadin va 'ala ali Muhammad, kama sollayta 'ala Ibrohima va 'ala ali Ibrohim, innaka Hamidun Majid. Allohumma barik 'ala Muhammadin va 'ala ali Muhammad, kama barokta 'ala Ibrohima va 'ala ali Ibrohim, innaka Hamidun Majid.",
    meaning:
      "Ey Allohim! Ibrohim alayhissalomga va u zotning oilalariga rahmat yog'dirganingdek, Muhammadga va u zotning oilalariga ham rahmat yog'dirgin. Albatta, Sen maqtovga loyiq va ulug' Zotsan. Ibrohim va u zotning oilalariga baraka berganingdek, Muhammadga va u zotning oilalariga ham baraka ato etgin.",
    source: 'Sahih al-Buxoriy (3370), Sahih Muslim (406)',
    target: 33,
  },
  {
    id: 'salovoti-noriyya',
    number: 2,
    category: 'salovotlar',
    title: 'Salovoti Noriyya (Tafrijiya)',
    arabic:
      'اللَّهُمَّ صَلِّ صَلَاةً كَامِلَةً وَسَلِّمْ سَلَامًا تَامًّا عَلَىٰ سَيِّدِنَا مُحَمَّدٍ الَّذِي تَنْحَلُّ بِهِ الْعُقَدُ، وَتَنْفَرِجُ بِهِ الْكُرَبُ، وَتُقْضَىٰ بِهِ الْحَوَائِجُ، وَتُنَالُ بِهِ الرَّغَائِبُ، وَحُسْنُ الْخَوَاتِمِ، وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيمِ، وَعَلَىٰ آلِهِ وَصَحْبِهِ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُومٍ لَكَ',
    transliteration:
      "Allohumma solli solatan kamilatan va sallim salaman tamman 'ala Sayyidina Muhammadinillazi tanhallu bihil-'uqodu, va tanfariju bihil-kurobu, va tuqzo bihil-hava'iju, va tunalu bihir-rog'a'ibu, va husnul-xovatimi, va yustasqol-g'omamu bivajhihil-karim, va 'ala alihi va sohbihi fi kulli lamhatin va nafasin bi'adadi kulli ma'lumin lak.",
    meaning:
      "Ey Allohim! Sababidan tugunlar yechiladigan, g'am-tashvishlar ariydigan, hojatlar ravo bo'ladigan, orzu-umidlarga va go'zal xotimalarga yetiladigan, karamli yuzi hurmatidan bulutlardan yomg'ir so'raladigan Sayyidimiz Muhammadga, oilalari va sahobalariga har lahzada va har nafasda O'zingga ma'lum narsalar adadicha mukammal salovot va salom yuborgin.",
    source: "Imom Qurtubiy rivoyati, Ibn Hajar Asqaloniy va O'zbekiston ulamolari tavsiyasi",
    target: 100,
  },
  {
    id: 'salovoti-munjiya',
    number: 3,
    category: 'salovotlar',
    title: 'Salovoti Munjiya — Najot salovoti',
    arabic:
      'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْآفَاتِ، وَتَقْضِي لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ',
    transliteration:
      "Allohumma solli 'ala Sayyidina Muhammadin solatan tunjina biha min jami'il-ahvali val-afat, va taqzi lana biha jami'al-hajat, va tutohhiruna biha min jami'is-sayyi'at, va tarfa'una biha 'indaka a'lad-darojat, va tuballig'una biha aqsol-g'oyati min jami'il-xoyroti fil-hayati va ba'dal-mamat.",
    meaning:
      "Ey Allohim! Sayyidimiz Muhammadga shunday salovot yuborginki, uning barakasidan bizni barcha qo'rquv va ofatlardan qutqaragin, barcha hojatlarimizni ravo qilgin, gunohlarimizdan poklagin, O'z huzuringda oliy darajalarga ko'targil va hayotda ham, o'limdan keyin ham eng yuksak yaxshiliklarga yetkazgin.",
    source: "Imom Fakahoniy «Al-Fajrul-Munir», Ibn Obidin «Raddul-Muhtor»",
    target: 100,
  },
  {
    id: 'salovoti-fotih',
    number: 4,
    category: 'salovotlar',
    title: 'Salovoti Fotih — Yopiq eshiklarni ochuvchi salovot',
    arabic:
      'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ الْفَاتِحِ لِمَا أُغْلِقَ، وَالْخَاتِمِ لِمَا سَبَقَ، نَاصِرِ الْحَقِّ بِالْحَقِّ، وَالْهَادِي إِلَىٰ صِرَاطِكَ الْمُسْتَقِيمِ، وَعَلَىٰ آلِهِ حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ',
    transliteration:
      "Allohumma solli 'ala Sayyidina Muhammadinil-fatihi lima ug'liqo, val-xotimi lima sabaqo, nosiril-haqqi bil-haqqi, val-hadi ila sirotikal-mustaqim, va 'ala alihi haqqo qodrihi va miqdarihil-'aziym.",
    meaning:
      "Ey Allohim! Yopiq qolgan eshiklarni ochuvchi, avvalgi payg'ambarlarning xotimasi, haq bilan haqni g'olib qiluvchi va to'g'ri yo'lingga hidoyat etuvchi Sayyidimiz Muhammadga hamda u zotning oilalariga ulug' qadr-martabasiga loyiq salovot yuborgin.",
    source: "Shayx Muhammad Bakriy, «Daloilul-Xoyrot» sharhlari",
    target: 100,
  },
  {
    id: 'salovoti-tibbiya',
    number: 5,
    category: 'salovotlar',
    title: 'Salovoti Tibbiya — Shifo va xotirjamlik salovoti',
    arabic:
      'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ طِبِّ الْقُلُوبِ وَدَوَائِهَا، وَعَافِيَةِ الْأَبْدَانِ وَشِفَائِهَا، وَنُورِ الْأَبْصَارِ وَضِيَائِهَا، وَعَلَىٰ آلِهِ وَصَحْبِهِ وَسَلِّمْ',
    transliteration:
      "Allohumma solli 'ala Sayyidina Muhammadin tibbil-qulubi va dava'iha, va 'afiyatil-abdani va shifa'iha, va nuril-absori va ziya'iha, va 'ala alihi va sohbihi va sallim.",
    meaning:
      "Ey Allohim! Qalblarning tabibi va davosi, badanlarning ofiyati va shifosi, ko'zlarning nuri va ziyosi bo'lgan Sayyidimiz Muhammadga, u zotning oilalari va sahobalariga salovot va salomlar yog'dirgin.",
    source: "Imom Qalyubiy, Imom Nabhaniy «Saodatun-Dorayn»",
    target: 33,
  },
  {
    id: 'kundalik-qisqa-salovot',
    number: 6,
    category: 'salovotlar',
    title: 'Kundalik eng fazilatli qisqa salovot',
    arabic: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ',
    transliteration: "Allohumma solli va sallim 'ala Nabiyyina Muhammad.",
    meaning:
      "Ey Allohim! Payg'ambarimiz Muhammadga rahmat va salomlar yog'dirgin. Har bir salovotga Alloh o'n barobar rahmat ato etadi.",
    source: 'Sahih Muslim (384), Sunan an-Nasoiy (1297)',
    target: 100,
  },
  {
    id: 'salovoti-ummiya',
    number: 7,
    category: 'salovotlar',
    title: 'Salovoti Ummiya — Juma kunining maxsus salovoti',
    arabic:
      'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَىٰ آلِهِ وَسَلِّمْ تَسْلِيمًا',
    transliteration:
      "Allohumma solli 'ala Muhammadinin-Nabiyyil-Ummiyyi va 'ala alihi va sallim taslima.",
    meaning:
      "Ey Allohim! Ummiy Payg'ambar Muhammadga va u zotning oilalariga ko'pdan-ko'p salovot va to'liq salomlar yo'llagin.",
    source: "Imom Jazuliy «Daloilul-Xoyrot», Imom Saxoviy «Al-Qovlul-Badi'»",
    target: 100,
  },
  {
    id: 'maxluqotlar-adadicha-salovot',
    number: 8,
    category: 'salovotlar',
    title: 'Barcha maxluqotlar adadicha salovot',
    arabic:
      'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ عَدَدَ خَلْقِكَ، وَرِضَا نَفْسِكَ، وَزِنَةَ عَرْشِكَ، وَمِدَادَ كَلِمَاتِكَ',
    transliteration:
      "Allohumma solli 'ala Muhammadin 'adada xolqika, va rizo nafsika, va zinata 'arshika, va midada kalimatik.",
    meaning:
      "Ey Allohim! Muhammad alayhissalomga maxluqotlaring sanog'icha, O'zing rozi bo'ladigan miqdorcha, Arshing vaznicha va kalimalaring siyohicha salovot yuborgin.",
    source: "Imom Shofe'iy va Imom Navaviy «Al-Azkor»",
    target: 33,
  },

  // =========================================================================
  // CATEGORY 2: BOYLIK, DAROMAD, QARZDAN UZILISH VA ISH YURISHISHI (10 items: #9 - #18)
  // =========================================================================
  {
    id: 'ali-qarz-duosi',
    number: 9,
    category: 'rizq_boylik',
    title: "Hazrati Ali (r.a.) ga o'rgatilgan qarzdan qutulish va behojatlik duosi",
    arabic:
      'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
    transliteration:
      "Allohummakfini bihalalika 'an haromika, va ag'nini bifazlika 'amman sivak.",
    meaning:
      "Ey Allohim! Meni halol rizqing bilan haromdan kifoyalantirgin va fazling bilan O'zingdan o'zgalarga muhtoj qilmay boy-behojat etgin.",
    source: 'Sunan at-Termiziy (3563), Musnad Ahmad (1319)',
    target: 100,
  },
  {
    id: 'bomdod-halol-rizq',
    number: 10,
    category: 'rizq_boylik',
    title: 'Tonggi halol rizq, foydali ilm va maqbul amal duosi',
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    transliteration:
      "Allohumma inni as'aluka 'ilman nafi'an, va rizqon toyyiban, va 'amalan mutaqobbalan.",
    meaning:
      "Ey Allohim! Sendan manfaatli ilm, halol-pok rizq va huzuringda maqbul bo'ladigan solih amal so'rayman.",
    source: 'Sunan Ibn Moja (925), Musnad Ahmad (26602)',
    target: 33,
  },
  {
    id: 'buxoriy-rizq-barakasi',
    number: 11,
    category: 'rizq_boylik',
    title: 'Rizq kengayishi, gunoh kechirilishi va uy-joy barakasi duosi',
    arabic:
      'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي، وَوَسِّعْ لِي فِي دَارِي، وَبَارِكْ لِي فِي رِزْقِي',
    transliteration:
      "Allohummag'fir li zanbi, va vassi' li fi dari, va barik li fi rizqi.",
    meaning:
      "Ey Allohim! Gunohimni kechirgin, uyim va tirikchiligimni keng qilgin hamda rizqimga baraka yog'dirgin.",
    source: "Imom al-Buxoriy «Al-Adabul Mufrad» (699), Sunan at-Termiziy (3500)",
    target: 100,
  },
  {
    id: 'abu-umoma-duosi',
    number: 12,
    category: 'rizq_boylik',
    title: "Qarz bosishi, g'am va dangasalikdan panoh duosi",
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ',
    transliteration:
      "Allohumma inni a'uzu bika minal-hammi val-hazan, va a'uzu bika minal-'ajzi val-kasal, va a'uzu bika minal-jubni val-buxl, va a'uzu bika min g'olabatid-dayni va qohrir-rijal.",
    meaning:
      "Ey Allohim! Sendan g'am-tashvish va mahzunlikdan, ojizlik va dangasalikdan, qo'rqoqlik va baxillikdan, qarzning bosib ketishidan hamda kishilarning zulmidan panoh so'rayman.",
    source: 'Sahih al-Buxoriy (6369), Sunan Abu Dovud (1555)',
    target: 33,
  },
  {
    id: 'faqirlikdan-panoh',
    number: 13,
    category: 'rizq_boylik',
    title: "Kambag'allik va muhtojlikdan panoh so'rash duosi",
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْفَقْرِ، وَالْقِلَّةِ، وَالذِّلَّةِ، وَأَعُوذُ بِكَ أَنْ أَظْلِمَ أَوْ أُظْلَمَ',
    transliteration:
      "Allohumma inni a'uzu bika minal-faqri, val-qillati, vaz-zillati, va a'uzu bika an azlima av uzlama.",
    meaning:
      "Ey Allohim! Sendan faqirlikdan, rizq ozligidan va xorlikdan, shuningdek birovga zulm qilishdan yo zulm ko'rishdan panoh so'rayman.",
    source: 'Sunan Abu Dovud (1544), Sunan an-Nasoiy (5485)',
    target: 33,
  },
  {
    id: 'ish-oson-duosi',
    number: 14,
    category: 'rizq_boylik',
    title: "Qiyin ish oson bo'lishi va ish yurishishi duosi",
    arabic:
      'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
    transliteration:
      "Allohumma la sahla illa ma ja'altahu sahlan, va anta taj'alul-hazna iza shi'ta sahlan.",
    meaning:
      "Ey Allohim! O'zing yengil qilgan narsadan o'zga yengillik yo'q. Sen xohlasang, eng og'ir va chigal ishni ham oson qilib qo'yasan.",
    source: "Sahih Ibn Hibbon (974), Imom Navaviy «Al-Azkor»",
    target: 33,
  },
  {
    id: 'mulk-va-behisob-rizq',
    number: 15,
    category: 'rizq_boylik',
    title: 'Mulku davlat, behisob rizq va qarzni uzish oyati',
    arabic:
      'قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَنْ تَشَاءُ وَتَنْزِعُ الْمُلْكَ مِمَّنْ تَشَاءُ وَتُعِزُّ مَنْ تَشَاءُ وَتُذِلُّ مَنْ تَشَاءُ ۖ بِيَدِكَ الْخَيْرُ ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ۝ تُولِجُ اللَّيْلَ فِي النَّهَارِ وَتُولِجُ النَّهَارَ فِي اللَّيْلِ ۖ وَتُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَتُخْرِجُ الْمَيِّتَ مِنَ الْحَيِّ ۖ وَتَرْزُقُ مَنْ تَشَاءُ بِغَيْرِ حِسَابٍ',
    transliteration:
      "Qulillahumma Malikal-mulki tu'til-mulka man tasha'u va tanzi'ul-mulka mimman tasha'u va tu'izzu man tasha'u va tuzillu man tasha'u, biyadikal-xoyru innaka 'ala kulli shay'in qodir. Tulijul-layla fin-nahari va tulijun-naharo fil-layli, va tuxrijul-hayya minal-mayyiti va tuxrijul-mayyita minal-hayyi, va tarzuqu man tasha'u big'oyri hisab.",
    meaning:
      "Aytgin: «Ey barcha mulkning Egasi Alloh! Xohlagan kishingga mulk-boylik berasan va xohlaganingdan tortib olasan; xohlaganingni aziz qilasan va xohlaganingni xor qilasan. Barcha yaxshilik Sening qo'lingdadir va albatta Sen har bir narsaga Qodirsan. Kechani kunduzga, kunduzni kechaga kiritasan; o'likdan tirikni, tirikdan o'likni chiqarasan va xohlagan kishingni behisob rizqlantirasan».",
    source: "Qur'oni Karim, Oli Imron surasi 26–27-oyatlar; Tabaroniy",
    target: 33,
  },
  {
    id: 'kahf-ish-barakasi',
    number: 16,
    category: 'rizq_boylik',
    title: "Tijorat va yangi ishda to'g'ri yo'l va baraka duosi",
    arabic:
      'رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
    transliteration:
      "Robbana atina min ladunka rohmatan va hayyi' lana min amrina roshada.",
    meaning:
      "Parvardigorimiz! Bizga O'z huzuringdan rahmat ato etgin va ishimizda O'zing to'g'ri yo'l, muvaffaqiyat va rivoj hozirlagin.",
    source: "Qur'oni Karim, Kahf surasi 10-oyat",
    target: 100,
  },
  {
    id: 'fazl-va-rohmat-duosi',
    number: 17,
    category: 'rizq_boylik',
    title: "Bandalardan behojat bo'lish va Allohning fazlidan so'rash duosi",
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ وَرَحْمَتِكَ، فَإِنَّهُ لَا يَمْلِكُهَا إِلَّا أَنْتَ',
    transliteration:
      "Allohumma inni as'aluka min fadlika va rohmatika fa innahu la yamlikuha illa Anta.",
    meaning:
      "Ey Allohim! Sendan Sening keng fazling va rahmatingdan so'rayman, zero fazlu rahmatga Sendan o'zga hech kim ega emasdir.",
    source: "Tabaroniy «Al-Mu'jamul-Kabir», Sahihul-Jome' (1278)",
    target: 33,
  },
  {
    id: 'taqvo-va-behojatlik',
    number: 18,
    category: 'rizq_boylik',
    title: "Taqvo va behojatlik (boy ko'ngil va yetarli rizq) so'rash duosi",
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَىٰ، وَالتُّقَىٰ، وَالْعَفَافَ، وَالْغِنَىٰ',
    transliteration:
      "Allohumma inni as'alukal-huda vat-tuqo val-'afafa val-g'ina.",
    meaning:
      "Ey Allohim! Sendan to'g'ri hidoyat, taqvo, haromdan pok iffat va hech kimga muhtoj qilmaydigan boylik-behojatlik so'rayman.",
    source: 'Sahih Muslim (2721), Sunan at-Termiziy (3489)',
    target: 33,
  },

  // =========================================================================
  // CATEGORY 3: ISTIG'FORLAR (8 items: #19 - #26)
  // =========================================================================
  {
    id: 'sayyidul-istigfor',
    number: 19,
    category: 'istigfor',
    title: "Sayyidul Istig'for — Istig'forlarning sayyidi",
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration:
      "Allohumma Anta Robbi la ilaha illa Anta, xolaqtani va ana 'abduka, va ana 'ala 'ahdika va va'dika mastato'tu, a'uzu bika min sharri ma sona'tu, abu'u laka bini'matika 'alayya, va abu'u bizanbi, fag'fir li fainnahu la yag'firuz-zunuba illa Anta.",
    meaning:
      "Ey Allohim! Sen mening Robbimsan, Sendan o'zga iloh yo'q. Meni Sen yaratding va men Sening bandangman. Qudratim yetganicha Sening ahding va va'dangdaman. Qilgan yomonliklarimning sharridan Sendan panoh so'rayman. Menga bergan ne'matlaringni e'tirof etib, gunohlarimni ham tan olaman. Meni kechirgin, zero gunohlarni Sendan o'zga kechiruvchi yo'q.",
    source: 'Sahih al-Buxoriy (6306)',
    target: 33,
  },
  {
    id: 'rizq-ochuvchi-istigfor',
    number: 20,
    category: 'istigfor',
    title: 'Rizq, baraka va farzand eshiklarini ochuvchi istig‘for',
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    transliteration: "Astag'firulloha va atubu ilayh.",
    meaning:
      "Allohdan mag'firat so'rayman va Unga tavba qilaman. Istig'for ko'p aytilganda osmondan baraka, mo'l-ko'l rizq va solih farzandlar ato etiladi.",
    source: "Qur'oni Karim, Nuh surasi 10–12-oyatlar; Sunan Abu Dovud (1518)",
    target: 100,
  },
  {
    id: 'ulug-istigfor',
    number: 21,
    category: 'istigfor',
    title: "Barcha gunohlar kechiriladigan ulug' istig'for",
    arabic:
      'أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ',
    transliteration:
      "Astag'firullohallazi la ilaha illa Huval-Hayyul-Qoyyumu va atubu ilayh.",
    meaning:
      "O'zidan o'zga iloh bo'lmagan, abadiy Tirik va barcha narsani tutib turuvchi Allohdan mag'firat so'rayman va Unga tavba qilaman.",
    source: 'Sunan Abu Dovud (1517), Sunan at-Termiziy (3577)',
    target: 100,
  },
  {
    id: 'majlis-istigfori',
    number: 22,
    category: 'istigfor',
    title: "Rasululloh (s.a.v.) bir o'tirishda 100 marta o'qigan istig'for",
    arabic:
      'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ',
    transliteration:
      "Robbig'fir li va tub 'alayya innaka Antat-Tavvabur-Rohim.",
    meaning:
      "Robbim! Meni mag'firat qilgin va tavbamni qabul etgin. Albatta, Sen tavbalarni ko'p qabul qiluvchi va Mehribon Zotsan.",
    source: 'Sunan at-Termiziy (3434), Sunan Abu Dovud (1516)',
    target: 100,
  },
  {
    id: 'kundalik-istigfor-buxoriy',
    number: 23,
    category: 'istigfor',
    title: "Rasululloh (s.a.v.) kuniga 70–100 marta o'qigan istig'for",
    arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ',
    transliteration: "Astag'firullohal-'Aziym va atubu ilayh.",
    meaning:
      "Buyuk Allohdan mag'firat so'rayman va Unga tavba qilaman. Nabiy (s.a.v.) kuniga kamida 70–100 marta ushbu istig'forni takrorlar edilar.",
    source: 'Sahih al-Buxoriy (6307), Sahih Muslim (2702)',
    target: 100,
  },
  {
    id: 'abu-bakr-duosi',
    number: 24,
    category: 'istigfor',
    title: "Abu Bakr Siddiq (r.a.) ga o'rgatilgan mag'firat va rahmat duosi",
    arabic:
      'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ',
    transliteration:
      "Allohumma inni zolamtu nafsi zulman kasiyron, va la yag'firuz-zunuba illa Anta, fag'fir li mag'firotan min 'indika varhamni, innaka Antal-G'ofurur-Rohim.",
    meaning:
      "Ey Allohim! Men nafsimga ko'p zulm qildim. Gunohlarni Sendan o'zga kechiruvchi yo'q. O'z huzuringdan meni mag'firat qilgin va rahm etgin. Albatta, Sen G'ofur va Rohim Zotsan.",
    source: 'Sahih al-Buxoriy (834), Sahih Muslim (2705)',
    target: 33,
  },
  {
    id: 'dengiz-kopigi-tasbeh',
    number: 25,
    category: 'istigfor',
    title: "Dengiz ko'pigicha gunohlarni o'chiruvchi tasbeh",
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'Subhanallohi va bihamdihi.',
    meaning:
      "Alloh barcha nuqsonlardan pokdir va Unga hamd bo'lsin. Kunda 100 marta aytilsa, xatolar dengiz ko'pigicha bo'lsa ham o'chiriladi.",
    source: 'Sahih al-Buxoriy (6405), Sahih Muslim (2691)',
    target: 100,
  },
  {
    id: 'xazon-bargi-zikri',
    number: 26,
    category: 'istigfor',
    title: "Gunohlarni xazon barglaridek to'kuvchi zikr",
    arabic:
      'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ',
    transliteration:
      'Subhanallohi, valhamdulillahi, va la ilaha illallohu, vallohu akbar.',
    meaning:
      "Alloh pokdir, hamd Allohgadir, Allohdan o'zga iloh yo'q va Alloh eng buyukdir. Bu kalimalar xatolarni daraxt barglarini to'kkandek to'kadi.",
    source: 'Sahih Muslim (2695), Sunan at-Termiziy (3533)',
    target: 100,
  },

  // =========================================================================
  // CATEGORY 4: ANBIYOLAR (PAYG'AMBARLAR) DUOLARI (8 items: #27 - #34)
  // =========================================================================
  {
    id: 'yunus-duosi',
    number: 27,
    category: 'anbiyolar',
    title: "Yunus (a.s.) najot va g'amdan qutulish duosi",
    arabic:
      'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration:
      'La ilaha illa Anta Subhanaka inni kuntu minaz-zolimin.',
    meaning:
      "Sendan o'zga iloh yo'q! Sen barcha nuqsonlardan poksan. Albatta, men o'zimga zulm qiluvchilardan bo'ldim.",
    source: "Qur'oni Karim, Anbiyo surasi 87-oyat; Sunan at-Termiziy (3505)",
    target: 100,
  },
  {
    id: 'muso-duosi',
    number: 28,
    category: 'anbiyolar',
    title: 'Muso (a.s.) halol rizq, ish va yaxshilik duosi',
    arabic: 'رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ',
    transliteration: 'Robbi inni lima anzalta ilayya min xoyrin faqir.',
    meaning:
      "Parvardigorim! O'zing menga tushiradigan har qanday yaxshilikka (halol rizq, ish va ne'matga) muhtojman.",
    source: "Qur'oni Karim, Qasas surasi 24-oyat",
    target: 100,
  },
  {
    id: 'muso-ish-yengilligi',
    number: 29,
    category: 'anbiyolar',
    title: "Muso (a.s.) ko'ngil kengligi va ish yurishishi duosi",
    arabic:
      'رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي، يَفْقَهُوا قَوْلِي',
    transliteration:
      "Robbishroh li sodri, va yassir li amri, vahlul 'uqdatan min lisani, yafqohu qovli.",
    meaning:
      "Parvardigorim! Qalbimni keng qilgin, ishimni menga oson etgin va tilimdagi tugunni yechgin, toki so'zimni yaxshi tushunib olsinlar.",
    source: "Qur'oni Karim, Toho surasi 25–28-oyatlar",
    target: 33,
  },
  {
    id: 'sulaymon-shukr-duosi',
    number: 30,
    category: 'anbiyolar',
    title: 'Sulaymon (a.s.) shukr, boylik va solih amal duosi',
    arabic:
      'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ',
    transliteration:
      "Robbi avzi'ni an ashkuro ni'matakallati an'amta 'alayya va 'ala validayya va an a'mala solihan tarzohu va adxilni birohmatika fi 'ibadikas-solihin.",
    meaning:
      "Parvardigorim! Menga va ota-onamga bergan ne'matlaringga shukr qilishga, O'zing rozi bo'ladigan solih amal qilishga ilhom bergin va meni O'z rahmating bilan solih bandalaring qatoriga kiritgin.",
    source: "Qur'oni Karim, Naml surasi 19-oyat",
    target: 33,
  },
  {
    id: 'sulaymon-mulk-duosi',
    number: 31,
    category: 'anbiyolar',
    title: 'Sulaymon (a.s.) hech kimga nasib etmagan mulk va baraka duosi',
    arabic:
      'رَبِّ اغْفِرْ لِي وَهَبْ لِي مُلْكًا لَا يَنْبَغِي لِأَحَدٍ مِنْ بَعْدِي ۖ إِنَّكَ أَنْتَ الْوَهَّابُ',
    transliteration:
      "Robbig'fir li va hab li mulkan la yanbag'i li'ahadin min ba'di, innaka Antal-Vahhab.",
    meaning:
      "Parvardigorim! Meni mag'firat qilgin va menga mendan keyin biror kishiga muyassar bo'lmaydigan mulk-saltanat ato etgin. Albatta, Sen ne'matlarni behisob beruvchi Vahhob Zotsan.",
    source: "Qur'oni Karim, Sod surasi 35-oyat",
    target: 33,
  },
  {
    id: 'odam-duosi',
    number: 32,
    category: 'anbiyolar',
    title: "Odam (a.s.) tavba va mag'firat duosi",
    arabic:
      'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    transliteration:
      "Robbana zolamna anfusana va in lam tag'fir lana va tarhamna lanakunanna minal-xosirin.",
    meaning:
      "Parvardigorimiz! Biz o'zimizga zulm qildik. Agar Sen bizni kechirmasang va rahm qilmasang, albatta ziyon ko'ruvchilardan bo'lib qolamiz.",
    source: "Qur'oni Karim, A'rof surasi 23-oyat",
    target: 100,
  },
  {
    id: 'ayyub-duosi',
    number: 33,
    category: 'anbiyolar',
    title: "Ayyub (a.s.) shifo, sabr va ne'matlar qaytishi duosi",
    arabic: 'أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ',
    transliteration: 'Anni massaniyaz-zurru va Anta Arhamur-Rohimin.',
    meaning:
      "(Ey Robbim!) Albatta, menga dard-bemorlik va zarar yetdi. Sen esa rahmlilarning eng rahmlisisan.",
    source: "Qur'oni Karim, Anbiyo surasi 83–84-oyatlar",
    target: 100,
  },
  {
    id: 'ibrohim-duosi',
    number: 34,
    category: 'anbiyolar',
    title: 'Ibrohim (a.s.) namoz, zurriyot va rizq duosi',
    arabic:
      'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ',
    transliteration:
      "Robbij'alni muqimas-solati va min zurriyyati, Robbana va taqobbal du'a.",
    meaning:
      "Parvardigorim! Meni va zurriyotimni namozni to'kis ado etuvchilardan qilgin. Parvardigorimiz! Duomni qabul aylagin.",
    source: "Qur'oni Karim, Ibrohim surasi 40-oyat",
    target: 33,
  },

  // =========================================================================
  // CATEGORY 5: SAHOBALAR VA SAHIH HADISLAR ZIKRLARI (10 items: #35 - #44)
  // =========================================================================
  {
    id: 'subhanalloh-bihamdihi-aziym',
    number: 35,
    category: 'sahobalar',
    title: "Mezonda og'ir va rizq barakasi zikri",
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    transliteration: "Subhanallohi va bihamdihi, Subhanallohil-'Aziym.",
    meaning:
      "Alloh barcha nuqsonlardan pokdir va Unga hamd bo'lsin. Buyuk Alloh pokdir. Tilga yengil, qiyomat mezoni esa og'ir keluvchi zikr.",
    source: 'Sahih al-Buxoriy (6406), Sahih Muslim (2694)',
    target: 100,
  },
  {
    id: 'hasbunalloh',
    number: 36,
    category: 'sahobalar',
    title: 'Har qanday qiyinchilikka kifoya qiluvchi zikr',
    arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    transliteration: "Hasbunallohu va ni'mal-Vakil.",
    meaning:
      "Bizga Allohning O'zi kifoyadir va U naqadar yaxshi Vakil (ishonchli homiy)dir.",
    source: "Qur'oni Karim, Oli Imron 173-oyat; Sahih al-Buxoriy (4563)",
    target: 100,
  },
  {
    id: 'la-havla',
    number: 37,
    category: 'sahobalar',
    title: 'Jannat xazinasi va kuch-quvvat zikri',
    arabic: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    transliteration: 'La havla va la quvvata illa billah.',
    meaning:
      "Allohdan o'zgada na quvvat va na tadbir bor. Payg'ambarimiz (s.a.v.) buni Jannat xazinalaridan biri deb ataganlar.",
    source: 'Sahih al-Buxoriy (4205), Sahih Muslim (2704)',
    target: 100,
  },
  {
    id: 'ya-hayyu-ya-qoyyum',
    number: 38,
    category: 'sahobalar',
    title: "Og'ir ish tushganda o'qiladigan nabaviy madad duosi",
    arabic: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ',
    transliteration: "Ya Hayyu Ya Qoyyum birohmatika astag'is.",
    meaning:
      "Ey abadiy Tirik va barcha narsani tutib turuvchi Qoyyum Zot! Sening rahmatingdan madad va najot so'rayman.",
    source: 'Sunan at-Termiziy (3524), Mustadrak Hokim (1875)',
    target: 100,
  },
  {
    id: 'robbana-atina',
    number: 39,
    category: 'sahobalar',
    title: "Ikki dunyo yaxshiliklarini jamlovchi jome' duo",
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration:
      "Robbana atina fid-dunya hasanatan va fil-axiroti hasanatan va qina 'azaban-nar.",
    meaning:
      "Parvardigorimiz! Bizga bu dunyoda ham yaxshilik (halol rizq, sog'liq, baxt) ato etgin, oxiratda ham yaxshilik ato etgin va bizni do'zax azobidan asragin.",
    source: "Qur'oni Karim, Baqara 201-oyat; Sahih al-Buxoriy (6389)",
    target: 33,
  },
  {
    id: 'bismillah-la-yazurru',
    number: 40,
    category: 'sahobalar',
    title: 'Tong va kechda balo-ofatdan saqlovchi zikr',
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration:
      "Bismillahillazi la yazurru ma'asmihi shay'un fil-arzi va la fis-sama'i va huvas-Sami'ul-'Alim.",
    meaning:
      "Ismi bilan yerda ham, osmonda ham hech bir narsa zarar yetkaza olmaydigan Allohning nomi bilan. U har narsani Eshituvchi va Biluvchidir.",
    source: 'Sunan at-Termiziy (3388), Sunan Abu Dovud (5088)',
    target: 33,
  },
  {
    id: 'tahlil-100',
    number: 41,
    category: 'sahobalar',
    title: '100 ta qul ozod qilish savobi va shaytondan himoya tahlili',
    arabic:
      'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      "La ilaha illallohu vahdahu la sharika lahu, lahul-mulku va lahul-hamdu, va huva 'ala kulli shay'in qodir.",
    meaning:
      "Yolg'iz Allohdan o'zga iloh yo'q, Uning sherigi ham yo'q. Barcha mulk va hamd Unikidir va U har bir narsaga Qodirdir.",
    source: 'Sahih al-Buxoriy (3293), Sahih Muslim (2691)',
    target: 100,
  },
  {
    id: 'ismul-azam',
    number: 42,
    category: 'sahobalar',
    title: "Ismul-A'zam bilan duo qilish",
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِأَنِّي أَشْهَدُ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ الْأَحَدُ الصَّمَدُ الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
    transliteration:
      "Allohumma inni as'aluka bi anni ashhadu annaka Antallohu la ilaha illa Antal-Ahadus-Somadullazi lam yalid va lam yulad va lam yakun lahu kufuvan ahad.",
    meaning:
      "Ey Allohim! Sen yagona, behojat, tug'magan va tug'ilmagan, tengi bo'lmagan Alloh ekanligingga guvohlik bergan holda Sendan so'rayman.",
    source: 'Sunan Abu Dovud (1493), Sunan at-Termiziy (3475)',
    target: 33,
  },
  {
    id: 'tavakkul-zikri',
    number: 43,
    category: 'sahobalar',
    title: 'Tavakkul va Allohga tayanish zikri',
    arabic:
      'تَوَكَّلْتُ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ، وَالْحَمْدُ لِلَّهِ الَّذِي لَمْ يَتَّخِذْ وَلَدًا وَلَمْ يَكُنْ لَهُ شَرِيكٌ فِي الْمُلْكِ وَلَمْ يَكُنْ لَهُ وَلِيٌّ مِنَ الذُّلِّ وَكَبِّرْهُ تَكْبِيرًا',
    transliteration:
      "Tavakkaltu 'alal-Hayyillazi la yamut, valhamdulillahi-llazi lam yattaxiz valadan va lam yakun lahu sharikun fil-mulki va lam yakun lahu valiyyun minaz-zulli va kabbirhu takbiro.",
    meaning:
      "Hech qachon o'lmaydigan abadiy Tirik Zotga tavakkul qildim. Farzand tutmagan, mulkida sherigi bo'lmagan va xorlikdan madadkorga muhtoj bo'lmagan Allohga hamd bo'lsin va Uni ulug'lab takbir aytgin.",
    source: "Qur'oni Karim, Furqon 58-oyat; Isro 111-oyat",
    target: 33,
  },
  {
    id: 'nemat-zavolidan-panoh',
    number: 44,
    category: 'sahobalar',
    title: "Ne'matlar zavol topmasligi va omonlik duosi",
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ',
    transliteration:
      "Allohumma inni a'uzu bika min zavali ni'matika, va tahavvuli 'afiyatika, va fuja'ati niqmatika, va jami'i saxotik.",
    meaning:
      "Ey Allohim! Sendan bergan ne'matlaring yo'qolib ketishidan, ofiyating o'zgarib qolishidan, to'satdan keladigan jazoyingdan va barcha g'azabingdan panoh so'rayman.",
    source: 'Sahih Muslim (2739)',
    target: 33,
  },

  // =========================================================================
  // CATEGORY 6: ASMO UL-HUSNO (12 items: #45 - #56)
  // =========================================================================
  {
    id: 'ya-zal-jalali-val-ikrom',
    number: 45,
    category: 'asmoul_husno',
    title: "Ya Zal-Jalali val-Ikrom — Ulug'lik va ikrom sohibi",
    arabic: 'يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    transliteration: 'Ya Zal-Jalali val-Ikrom',
    meaning:
      "Ey cheksiz ulug'lik, haybat hamda fazlu ikrom sohibi! Rasululloh (s.a.v.) ushbu muborak ismni duolarda ko'p lozim tutishni buyurganlar.",
    source: "Sunan at-Termiziy (3525), Qur'oni Karim (Ar-Rohman, 27, 78)",
    target: 100,
  },
  {
    id: 'ya-malikul-mulk',
    number: 46,
    category: 'asmoul_husno',
    title: 'Ya Malikul-Mulk — Barcha mulk va saltanatning haqiqiy Egasi',
    arabic: 'يَا مَالِكَ الْمُلْكِ',
    transliteration: 'Ya Malikal-Mulk',
    meaning:
      "Ey barcha mulk, boylik va koinot saltanatining mutlaq Egasi! Moliyaviy baraka va halol mulk so'rashda zikr qilinadi.",
    source: "Qur'oni Karim (Oli Imron, 26), Asmo ul-Husno (Sunan at-Termiziy, 3507)",
    target: 100,
  },
  {
    id: 'ya-razzoq',
    number: 47,
    category: 'asmoul_husno',
    title: 'Ya Razzoq — Barcha maxluqotlarga behisob rizq beruvchi',
    arabic: 'يَا رَزَّاقُ',
    transliteration: 'Ya Razzoq',
    meaning:
      "Ey barcha tirik mavjudotlarga behisob halol rizq beruvchi va rizq eshiklarini yetkazib turuvchi Zot!",
    source: "Qur'oni Karim (Zoriyot, 58), Asmo ul-Husno (Sunan at-Termiziy, 3507)",
    target: 100,
  },
  {
    id: 'ya-fattoh',
    number: 48,
    category: 'asmoul_husno',
    title: 'Ya Fattoh — Barcha yopiq rizq va rahmat eshiklarini ochuvchi',
    arabic: 'يَا فَتَّاحُ',
    transliteration: 'Ya Fattoh',
    meaning:
      "Ey yopiq qolgan rizq, rahmat va muvaffaqiyat eshiklarini ochuvchi, qalblarga nur va ishlarga rivoj beruvchi Zot!",
    source: "Qur'oni Karim (Saba, 26), Asmo ul-Husno",
    target: 100,
  },
  {
    id: 'ya-goniyyu-ya-mugniy',
    number: 49,
    category: 'asmoul_husno',
    title: "Ya G'aniyyu Ya Mug'niy — O'zi behojat va bandalarini boy-behojat qiluvchi",
    arabic: 'يَا غَنِيُّ يَا مُغْنِي',
    transliteration: "Ya G'aniyyu Ya Mug'niy",
    meaning:
      "Ey O'zi hech kimga muhtoj bo'lmagan va bandalarini ham halol ne'matlar bilan boy-behojat qiluvchi Zot!",
    source: "Qur'oni Karim (Muhammad, 38; Najm, 48), Asmo ul-Husno",
    target: 100,
  },
  {
    id: 'ya-vahhab',
    number: 50,
    category: 'asmoul_husno',
    title: "Ya Vahhab — Evazsiz va behisob ne'matlar ato etuvchi",
    arabic: 'يَا وَهَّابُ',
    transliteration: 'Ya Vahhab',
    meaning:
      "Ey ne'matlarni evazsiz, minnatsiz va hisobsiz hadya etuvchi Zot!",
    source: "Qur'oni Karim (Oli Imron, 8; Sod, 35), Asmo ul-Husno",
    target: 100,
  },
  {
    id: 'ya-karim',
    number: 51,
    category: 'asmoul_husno',
    title: 'Ya Karim — Cheksiz karam, saxovat va fazl egasi',
    arabic: 'يَا كَرِيمُ',
    transliteration: 'Ya Karim',
    meaning:
      "Ey cheksiz karam va saxovat sohibi, so'ralmasdan ham fazli bilan ato etuvchi va kechiruvchi Zot!",
    source: "Qur'oni Karim (Infitor, 6; Naml, 40), Asmo ul-Husno",
    target: 100,
  },
  {
    id: 'ya-basit',
    number: 52,
    category: 'asmoul_husno',
    title: "Ya Basit — Rizqni keng va mo'l-ko'l qilib yoyuvchi",
    arabic: 'يَا بَاسِطُ',
    transliteration: 'Ya Basit',
    meaning:
      "Ey xohlagan bandasiga rizqni keng va mo'l-ko'l qilib yoyuvchi, qalblarga huzur va kenglik bag'ishlovchi Zot!",
    source: "Qur'oni Karim (Baqara, 245; Ra'd, 26), Asmo ul-Husno",
    target: 100,
  },
  {
    id: 'ya-latif',
    number: 53,
    category: 'asmoul_husno',
    title: "Ya Latif — Nozik yo'llar bilan rizq, lutf va najot yetkazuvchi",
    arabic: 'يَا لَطِيفُ',
    transliteration: 'Ya Latif',
    meaning:
      "Ey bandalariga ko'zga ko'rinmas nozik va hikmatli yo'llar bilan rizq, lutf va najot yetkazuvchi Mehribon Zot!",
    source: "Qur'oni Karim (Shuro, 19; Yusuf, 100), Asmo ul-Husno",
    target: 100,
  },
  {
    id: 'ya-somad',
    number: 54,
    category: 'asmoul_husno',
    title: "Ya Somad — Barcha hojatlar so'raladigan, hech kimga muhtoj bo'lmagan Zot",
    arabic: 'يَا صَمَدُ',
    transliteration: 'Ya Somad',
    meaning:
      "Ey barcha mavjudotlar hojatlarini so'rab yuzlanadigan, O'zi esa hech kimga muhtoj bo'lmagan muqaddas Zot!",
    source: "Qur'oni Karim (Ixlos surasi, 2-oyat), Asmo ul-Husno",
    target: 100,
  },
  {
    id: 'ya-kafi',
    number: 55,
    category: 'asmoul_husno',
    title: "Ya Kafi — Bandalarining barcha g'am va ehtiyojlariga O'zi kifoya qiluvchi",
    arabic: 'يَا كَافِي',
    transliteration: 'Ya Kafi',
    meaning:
      "Ey O'ziga tavakkul qilgan bandasining barcha g'am, xavf va moddiy ehtiyojlariga O'zi kifoya qiluvchi Zot!",
    source: "Qur'oni Karim (Zumar, 36), Asmo ul-Husno",
    target: 100,
  },
  {
    id: 'ya-mujib',
    number: 56,
    category: 'asmoul_husno',
    title: "Ya Mujib — Duolarni ijobat qiluvchi va so'rovchilarga javob beruvchi",
    arabic: 'يَا مُجِيبُ',
    transliteration: 'Ya Mujib',
    meaning:
      "Ey ixlos bilan duo qilgan har bir bandasiga yaqin bo'lib, iltijolarini ijobat qiluvchi Zot!",
    source: "Qur'oni Karim (Hud, 61), Asmo ul-Husno",
    target: 100,
  },
];

export const TARGET_OPTIONS: { value: number | null; label: string }[] = [
  { value: 7, label: '7' },
  { value: 11, label: '11' },
  { value: 21, label: '21' },
  { value: 33, label: '33' },
  { value: 100, label: '100' },
  { value: 1000, label: '1000' },
  { value: null, label: '∞' },
];

export const ABJAD_SUGGESTIONS: { value: number; note: string }[] = [
  { value: 41, note: '41 marta (Odatiy vazifa)' },
  { value: 313, note: '313 (Badr ahli adadi)' },
  { value: 786, note: '786 (Bismillah abjadi)' },
  { value: 4444, note: '4444 (Salovoti Noriyya)' },
];
