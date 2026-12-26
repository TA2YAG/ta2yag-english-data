const CNJ_QUESTION_BANK = [
  // ==================== A1 SEVİYESİ (5 SORU) ====================
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Seçim (or — yoksa / aksi takdirde)",
    "tr": "Acele et, yoksa sabah feribotunu kaçıracağız!",
    "ua": "Поспіша́й, іна́кше ми запі́знимося на ра́нковий поро́м!",
    "uaPron": "pospiŞAY iNAKşe mı zaPİZnımosya na RANkovıy poROM",
    "correctIndex": 0,
    "options": [
      {
        "en": "Hurry up, or we will miss the morning ferry!",
        "pron": "HAri ap oor vii vil mis dı MOORning FEri",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Hurry up, and we will miss the morning ferry!",
        "pron": "HAri ap end vii vil mis dı MOORning FEri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Uyarı cümlesinde 'and' kullanmak 'acele et ve feribotu kaçıralım' gibi mantıksız bir anlam verir; 'yoksa' için 'or' gereklidir."
      },
      {
        "en": "Hurry up, because we will miss the morning ferry!",
        "pron": "HAri ap biKOZ vii vil mis dı MOORning FEri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; burada olumsuz bir ihtimali ('yoksa') uyarmak için 'or' kullanılmalıdır."
      },
      {
        "en": "Hurry up, although we will miss the morning ferry!",
        "pron": "HAri ap oolDOU vii vil mis dı MOORning FEri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bağlacıdır; burada uyarı sonucu bildiren 'or' kullanılmalıdır."
      },
      {
        "en": "Hurry up, until we will miss the morning ferry!",
        "pron": "HAri ap anTİL vii vil mis dı MOORning FEri",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      }
    ],
    "expTR": "Bir emir veya tavsiye cümlesinin ardından uyulmadığı takdirde yaşanacak olumsuz sonucu ('yoksa') belirtmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative result if the advice is not followed ('otherwise').",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sebep Bildirme (because — çünkü)",
    "tr": "Havaalanına erken geldik çünkü pasaport kontrolü bazen çok kalabalık oluyor.",
    "ua": "Ми приї́хали в аеропо́рт ра́но, тому́ що па́спортний контро́ль і́ноді бува́є ду́же лю́дним.",
    "uaPron": "mı prıYİhalı v aeroPORT RAno toMU şço PASportnıy kontROL İnodi buVAye DUje LYUDnım",
    "correctIndex": 1,
    "options": [
      {
        "en": "We arrived at the airport early so passport control is sometimes very crowded.",
        "pron": "vii ıRAYVD et dı EERport ÖÖRli sou PASport kınTROUL iz SAMtaymz VEri KRAUdıd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; erken gelmenin sebebini açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "We arrived at the airport early because passport control is sometimes very crowded.",
        "pron": "vii ıRAYVD et dı EERport ÖÖRli biKOZ PASport kınTROUL iz SAMtaymz VEri KRAUdıd",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "We arrived at the airport early because of passport control is sometimes very crowded.",
        "pron": "vii ıRAYVD et dı EERport ÖÖRli biKOZ ov PASport kınTROUL iz SAMtaymz VEri KRAUdıd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca isim öbeklerinin önüne gelir; burada özne ve fiili olan tam bir cümle ('passport control is...') olduğu için 'because' kullanılmalıdır."
      },
      {
        "en": "Because we arrived at the airport early, so passport control is sometimes very crowded.",
        "pron": "biKOZ vii ıRAYVD et dı EERport ÖÖRli sou PASport kınTROUL iz SAMtaymz VEri KRAUdıd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılmaz."
      },
      {
        "en": "We arrived at the airport early or passport control is sometimes very crowded.",
        "pron": "vii ıRAYVD et dı EERport ÖÖRli oor PASport kınTROUL iz SAMtaymz VEri KRAUdıd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçim veya uyarı bildirir; sebep açıklamak için 'because' kullanılır."
      }
    ],
    "expTR": "Özne ve fiili bulunan tam bir yan cümle ile sebep açıklanırken 'because' bağlacı kullanılır ('because of' yalnızca isimlerin önüne gelir).",
    "expEN": "Use 'because' before a full clause (subject + verb) to explain a reason; 'because of' is only followed by a noun phrase.",
    "expUA": "Перед повним реченням (підмет + присудок) для пояснення причини вживається 'because', а 'because of' — лише перед іменником."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sonuç Bildirme (so — bu yüzden)",
    "tr": "Dışarıda yağmur yağıyordu, bu yüzden sahil kafesinde sıcak çay içtik.",
    "ua": "Надво́рі йшо́в дощ, тому́ ми ви́пили гаря́чого ча́ю в прибере́жному кафе́.",
    "uaPron": "nadVOri yşov doşç toMU mı VIpılı haRYAçoho ÇAyu v prıbeREJnomu kaFE",
    "correctIndex": 2,
    "options": [
      {
        "en": "It was raining outside, because we drank hot tea at the seaside cafe.",
        "pron": "it vaz REYning AUTsayd biKOZ vii drenk hat tii et dı Sİİsayd kaFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; yağmur yağmasının sonucunu ('bu yüzden') bağlamak için 'so' kullanılmalıdır."
      },
      {
        "en": "Because it was raining outside, so we drank hot tea at the seaside cafe.",
        "pron": "biKOZ it vaz REYning AUTsayd sou vii drenk hat tii et dı Sİİsayd kaFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz."
      },
      {
        "en": "It was raining outside, so we drank hot tea at the seaside cafe.",
        "pron": "it vaz REYning AUTsayd sou vii drenk hat tii et dı Sİİsayd kaFEY",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "It was raining outside, although we drank hot tea at the seaside cafe.",
        "pron": "it vaz REYning AUTsayd oolDOU vii drenk hat tii et dı Sİİsayd kaFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' zıtlık bildirir; burada doğal bir sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        "en": "It was raining outside, until we drank hot tea at the seaside cafe.",
        "pron": "it vaz REYning AUTsayd anTİL vii drenk hat tii et dı Sİİsayd kaFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; sonuç bildirmek için 'so' kullanılır."
      }
    ],
    "expTR": "İlk cümledeki durumun doğal sonucunu ('bu yüzden') ikinci cümleye bağlamak için virgülden sonra 'so' kullanılır.",
    "expEN": "Use 'so' after a comma to introduce the natural result of the first clause.",
    "expUA": "Вживайте 'so' після коми, щоб показати результат дії, описаної в першій частині речення."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (but — ama / fakat)",
    "tr": "Otobüs bileti çok ucuzdu ama yolculuk neredeyse dört saat sürdü.",
    "ua": "Квито́к на авто́бус був ду́же деше́вим, але́ пої́здка трива́ла ма́йже чоти́ри годи́ни.",
    "uaPron": "kvıTOK na avTObus buv DUje deŞEvım aLE poYİZDka trıVAla MAYje çoTIrı hoDInı",
    "correctIndex": 3,
    "options": [
      {
        "en": "The bus ticket was very cheap, so the trip took almost four hours.",
        "pron": "dı bas Tİkıt vaz VEri çiip sou dı trip tuk OOLmoust foor AURZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Biletin ucuz olmasıyla yolculuğun uzun sürmesi arasında sebep-sonuç ('so') değil, zıtlık ('but') ilişkisi vardır."
      },
      {
        "en": "The bus ticket was very cheap, because the trip took almost four hours.",
        "pron": "dı bas Tİkıt vaz VEri çiip biKOZ dı trip tuk OOLmoust foor AURZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; burada zıt iki durumu birleştirmek için 'but' kullanılmalıdır."
      },
      {
        "en": "Although the bus ticket was very cheap, but the trip took almost four hours.",
        "pron": "oolDOU dı bas Tİkıt vaz VEri çiip bat dı trip tuk OOLmoust foor AURZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Aynı cümlede hem 'Although' hem 'but' birlikte kullanılmaz (çift bağlaç hatası)."
      },
      {
        "en": "The bus ticket was very cheap, but the trip took almost four hours.",
        "pron": "dı bas Tİkıt vaz VEri çiip bat dı trip tuk OOLmoust foor AURZ",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The bus ticket was very cheap, or the trip took almost four hours.",
        "pron": "dı bas Tİkıt vaz VEri çiip oor dı trip tuk OOLmoust foor AURZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' alternatif veya uyarı bildirir; zıtlık için 'but' kullanılır."
      }
    ],
    "expTR": "Olumlu bir durum ile beklenmedik olumsuz bir durumu tek cümlede karşılaştırırken 'but' bağlacı kullanılır.",
    "expEN": "Use 'but' to connect two contrasting ideas in a single sentence.",
    "expUA": "Вживайте 'but', щоб поєднати дві протилежні думки в одному реченні."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Zaman Bağlacı (before / after)",
    "tr": "Uçağa binmeden önce pasaportunu ve biniş kartını nerede kontrol ediyorsun?",
    "ua": "Де ти перевіря́єш свій па́спорт і посадко́вий тало́н пе́ред ти́м, як сі́сти в літа́к?",
    "uaPron": "de tı pereviRYAyeş sviy PASport i posadKOvıy taLON PEred tım yak SİStı v liTAK",
    "correctIndex": 4,
    "options": [
      {
        "en": "Where do you check your passport and boarding pass before you will board the plane?",
        "pron": "veer duu yuu çek yor PASport end BOORding pes biFOOR yuu vil boord dı pleyn",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' zaman bağlacından sonra 'will' yardımcı fiili kesinlikle kullanılmaz."
      },
      {
        "en": "Where you check your passport and boarding pass before you board the plane?",
        "pron": "veer yuu çek yor PASport end BOORding pes biFOOR yuu boord dı pleyn",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında özne ('you') öncesinde 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "Where do you check your passport and boarding pass because you board the plane?",
        "pron": "veer duu yuu çek yor PASport end BOORding pes biKOZ yuu boord dı pleyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; zaman sıralaması ('-meden önce') için 'before' kullanılmalıdır."
      },
      {
        "en": "Where do you check your passport and boarding pass until you will board the plane?",
        "pron": "veer duu yuu çek yor PASport end BOORding pes anTİL yuu vil boord dı pleyn",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' sonrasında 'will' kullanılmaz."
      },
      {
        "en": "Where do you check your passport and boarding pass before you board the plane?",
        "pron": "veer duu yuu çek yor PASport end BOORding pes biFOOR yuu boord dı pleyn",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Before' (-meden önce) zaman bağlacı iki eylemin sırasını gösterir ve kendisinden sonra gelecek zaman anlamı olsa bile yalnızca geniş zaman alır.",
    "expEN": "'Before' shows time sequence and is always followed by the Present Simple, never 'will'.",
    "expUA": "'Before' показує послідовність дій у часі й завжди вживається з теперішнім часом (Present Simple), без 'will'."
  },
  // ==================== A2 SEVİYESİ (5 SORU) ====================
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Yoğun kar yüzünden uçuşumuz iki saat ertelendi.",
    "ua": "Наш рейс затри́мали на дві годи́ни че́рез си́льний сніг.",
    "uaPron": "naş reys zaTRImalı na dvi hoDInı ÇErez SILnıy snih",
    "correctIndex": 0,
    "options": [
      {
        "en": "Our flight was delayed by two hours because of the heavy snow.",
        "pron": "aur flayt vaz diLEYD bay tuu AURZ biKOZ ov dı HEvi snou",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Our flight was delayed by two hours because the heavy snow.",
        "pron": "aur flayt vaz diLEYD bay tuu AURZ biKOZ dı HEvi snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the heavy snow' (yoğun kar) bir isim tamlamasıdır; fiilsiz isim gruplarından önce tek başına 'because' değil 'because of' gelmelidir."
      },
      {
        "en": "Our flight was delayed by two hours so the heavy snow.",
        "pron": "aur flayt vaz diLEYD bay tuu AURZ sou dı HEvi snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' bir isim tamlamasının önüne gelmez ve sebep değil sonuç bildirir."
      },
      {
        "en": "Our flight was delayed by two hours although the heavy snow.",
        "pron": "aur flayt vaz diLEYD bay tuu AURZ oolDOU dı HEvi snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' yalnızca tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of our flight was delayed by two hours, it snowed heavily.",
        "pron": "biKOZ ov aur flayt vaz diLEYD bay tuu AURZ it snoud HEvıli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('our flight was delayed') önüne gelemez; ayrıca sebep-sonuç yönü ters kurulmuş."
      }
    ],
    "expTR": "Arkasından fiili olmayan bir isim veya isim tamlaması ('the heavy snow') geliyorsa 'because' yerine mutlaka 'because of' kullanılır.",
    "expEN": "Use 'because of' (not 'because') when the reason is expressed as a noun phrase ('the heavy snow') without a verb.",
    "expUA": "Вживайте 'because of' (а не 'because'), коли причина виражена іменником або іменниковою групою без дієслова."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although — -e rağmen)",
    "tr": "Kafe çok kalabalık olmasına rağmen pencere kenarında sıcak bir masa bulduk.",
    "ua": "Хоча́ в кафе́ бу́ло ду́же лю́дно, ми знайшли́ за́тишний сто́лик бі́ля вікна́.",
    "uaPron": "hoÇA v kaFE BUlo DUje LYUDno mı znayŞLI ZAtışnıy STOlık Bİlya vikNA",
    "correctIndex": 1,
    "options": [
      {
        "en": "Although the cafe was very crowded, but we found a cozy table by the window.",
        "pron": "oolDOU dı kaFEY vaz VEri KRAUdıd bat vii faund e KOUzi TEYbıl bay dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç hatası)."
      },
      {
        "en": "Although the cafe was very crowded, we found a cozy table by the window.",
        "pron": "oolDOU dı kaFEY vaz VEri KRAUdıd vii faund e KOUzi TEYbıl bay dı VİNdou",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Because the cafe was very crowded, we found a cozy table by the window.",
        "pron": "biKOZ dı kaFEY vaz VEri KRAUdıd vii faund e KOUzi TEYbıl bay dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Kafenin kalabalık olması masa bulmanın sebebi değil, masa bulmayı zorlaştıran zıt bir durumdur; 'although' gereklidir."
      },
      {
        "en": "Although of the cafe was very crowded, we found a cozy table by the window.",
        "pron": "oolDOU ov dı kaFEY vaz VEri KRAUdıd vii faund e KOUzi TEYbıl bay dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' kelimesinden sonra 'of' edatı kullanılmaz."
      },
      {
        "en": "The cafe was very crowded, so we found a cozy table by the window.",
        "pron": "dı kaFEY vaz VEri KRAUdıd sou vii faund e KOUzi TEYbıl bay dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sebep-sonuç bildirir; burada şaşırtıcı bir zıtlık ('-e rağmen') vardır."
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; asla 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між частинами ставиться лише кома — слово 'but' додавати заборонено."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Sınırı (until — -e kadar)",
    "tr": "Arkadaşım tren garına varana kadar bekleme salonunda kitap okudum.",
    "ua": "Я чита́в кни́гу в за́лі очі́кування, по́ки мій друг не приї́хав на вокза́л.",
    "uaPron": "ya çıTAV KNIhu v ZAli oÇİkuvannya POkı miy druh ne prıYİhav na vokZAL",
    "correctIndex": 2,
    "options": [
      {
        "en": "I read a book in the waiting lounge until my friend will arrive at the train station.",
        "pron": "ay red e buk in dı VEYting launc anTİL may frend vil ıRAYV et dı treyn STEYşın",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana cümle geçmiş zaman ('read') iken 'until' sonrasında 'will arrive' kullanılamaz; geçmiş zaman ('arrived') gereklidir."
      },
      {
        "en": "I read a book in the waiting lounge or my friend arrived at the train station.",
        "pron": "ay red e buk in dı VEYting launc oor may frend ıRAYVD et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçim veya uyarı bildirir; bir eylemin ne zamana kadar sürdüğünü anlatmak için 'until' kullanılır."
      },
      {
        "en": "I read a book in the waiting lounge until my friend arrived at the train station.",
        "pron": "ay red e buk in dı VEYting launc anTİL may frend ıRAYVD et dı treyn STEYşın",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "I read a book in the waiting lounge because of my friend arrived at the train station.",
        "pron": "ay red e buk in dı VEYting launc biKOZ ov may frend ıRAYVD et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem anlamca uymaz hem de tam cümlenin önüne gelmez."
      },
      {
        "en": "I read a book in the waiting lounge although my friend arrived at the train station.",
        "pron": "ay red e buk in dı VEYting launc oolDOU may frend ıRAYVD et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; zaman sınırı ('-e kadar') için 'until' gereklidir."
      }
    ],
    "expTR": "Bir eylemin belirli bir ana kadar kesintisiz sürdüğünü ifade etmek için 'until' (-e kadar) zaman bağlacı kullanılır.",
    "expEN": "Use 'until' to show that an action continued up to a specific point in time.",
    "expUA": "Вживайте 'until', щоб показати, що дія тривала до певного моменту в часі."
  },
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Wh- Sorusu & Sebep Bildirme (Why... because)",
    "tr": "Bugün spor salonuna neden yürüyerek gidiyorsun? Çünkü hava harika!",
    "ua": "Чому́ ти сього́дні йдеш до спортза́лу пі́шки? Тому́ що пого́да чудо́ва!",
    "uaPron": "çoMU tı syoHODni ydeş do sportZAlu PİŞkı toMU şço poHOda çuDOva",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why are you walking to the gym today? Because of the weather is wonderful!",
        "pron": "vay aar yuu VOOking tu dı cim tıDEY biKOZ ov dı VEdır iz VANdırful",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the weather is wonderful' tam bir cümledir; isim öbeği olmadığı için 'because of' yerine 'because' kullanılmalıdır."
      },
      {
        "en": "Why you are walking to the gym today? Because the weather is wonderful!",
        "pron": "vay yuu aar VOOking tu dı cim tıDEY biKOZ dı VEdır iz VANdırful",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'are' yardımcı fiili özneden ('you') önce gelmelidir."
      },
      {
        "en": "Why are you walking to the gym today? So the weather is wonderful!",
        "pron": "vay aar yuu VOOking tu dı cim tıDEY sou dı VEdır iz VANdırful",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Why' (Neden) ile sorulan sorulara sonuç bildiren 'So' ile değil, sebep bildiren 'Because' ile cevap verilir."
      },
      {
        "en": "Why are you walking to the gym today? Because the weather is wonderful!",
        "pron": "vay aar yuu VOOking tu dı cim tıDEY biKOZ dı VEdır iz VANdırful",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Why are you walking to the gym today? Although the weather is wonderful!",
        "pron": "vay aar yuu VOOking tu dı cim tıDEY oolDOU dı VEdır iz VANdırful",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Although' zıtlık bildirir; sebep sorusuna 'Because' ile yanıt verilir."
      }
    ],
    "expTR": "'Why' (Neden) soru sözcüğüne tam bir cümle ile yanıt verirken 'Because + özne + fiil' yapısı kullanılır.",
    "expEN": "Answer 'Why' questions with 'Because + full clause' when giving a complete sentence as a reason.",
    "expUA": "На питання 'Why' відповідайте за допомогою 'Because + повне речення'."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Olumsuz Cümle & Zaman Sırası (after)",
    "tr": "Restoranda akşam yemeğini bitirdikten sonra tatlı sipariş etmedik çünkü çok toktuk.",
    "ua": "Пі́сля того́, як ми закінчи́ли вече́рю в рестора́ні, ми не замовля́ли десе́рт, бо були́ ду́же си́ті.",
    "uaPron": "PİSlya TOho yak mı zakinÇIlı veÇEryu v restoRAni mı ne zamovLYAlı deSERT bo buLI DUje Sİti",
    "correctIndex": 4,
    "options": [
      {
        "en": "After we finished dinner at the restaurant, we not ordered dessert because we were very full.",
        "pron": "AFtır vii Fİnişt Dİnır et dı REStırant vii nat OORdırd diZÖÖRT biKOZ vii vöör VEri ful",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zamanda olumsuz cümle kurarken 'did not order' kullanılır; 'not ordered' yanlıştır."
      },
      {
        "en": "After we will finish dinner at the restaurant, we did not order dessert because we were very full.",
        "pron": "AFtır vii vil Fİniş Dİnır et dı REStırant vii did nat OORdır diZÖÖRT biKOZ vii vöör VEri ful",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'After' zaman bağlacından sonra asla 'will' kullanılmaz; geçmiş olay anlatıldığı için 'finished' gelmelidir."
      },
      {
        "en": "After we finished dinner at the restaurant, so we did not order dessert because we were very full.",
        "pron": "AFtır vii Fİnişt Dİnır et dı REStırant sou vii did nat OORdır diZÖÖRT biKOZ vii vöör VEri ful",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman yan cümlesinden sonra ana cümle doğrudan özneyle başlar; araya 'so' eklenmez."
      },
      {
        "en": "After we finished dinner at the restaurant, we did not order dessert because of we were very full.",
        "pron": "AFtır vii Fİnişt Dİnır et dı REStırant vii did nat OORdır diZÖÖRT biKOZ ov vii vöör VEri ful",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'we were very full' tam bir cümledir; 'because of' değil 'because' kullanılmalıdır."
      },
      {
        "en": "After we finished dinner at the restaurant, we did not order dessert because we were very full.",
        "pron": "AFtır vii Fİnişt Dİnır et dı REStırant vii did nat OORdır diZÖÖRT biKOZ vii vöör VEri ful",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'After' (-den sonra) bağlacı eylem sırasını verir; ana cümlede geçmiş zaman olumsuzluğu 'did not + V1' ile kurulur.",
    "expEN": "'After' introduces the earlier action, and the main clause uses 'did not + base verb' for Past Simple negatives.",
    "expUA": "'After' вводить попередню дію, а в головному реченні для заперечення в минулому часі вживається 'did not + початкова форма дієслова'."
  },
  // ==================== B1 SEVİYESİ (5 SORU) ====================
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — iner inmez)",
    "tr": "Uçağın Varşova'ya iner inmez lütfen bana mesaj at.",
    "ua": "Будь ла́ска, напиши́ мені́, що́йно твій літа́к приземли́ться у Варша́ві.",
    "uaPron": "bud LASka napıŞI meNİ ŞÇOYno tviy liTAK prızemLITsya u varŞAvi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Please text me as soon as your plane lands in Warsaw.",
        "pron": "pliiz tekst mii ez suun ez yor pleyn lendz in VOORsoo",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Please text me as soon as your plane will land in Warsaw.",
        "pron": "pliiz tekst mii ez suun ez yor pleyn vil lend in VOORsoo",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('lands') kullanılır."
      },
      {
        "en": "Please text me as soon as your plane landing in Warsaw.",
        "pron": "pliiz tekst mii ez suun ez yor pleyn LENding in VOORsoo",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı fiilsiz '-ing' ('your plane landing') çekimli bir yüklem oluşturmaz; 'lands' gereklidir."
      },
      {
        "en": "Please text me because of your plane lands in Warsaw.",
        "pron": "pliiz tekst mii biKOZ ov yor pleyn lendz in VOORsoo",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Burada sebep değil anlık zaman uyumu ('iner inmez') vardır; 'as soon as' kullanılmalıdır."
      },
      {
        "en": "Please text me although your plane will land in Warsaw.",
        "pron": "pliiz tekst mii oolDOU yor pleyn vil lend in VOORsoo",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem 'although' anlamca uymaz hem de zaman yan cümlesinde 'will' kullanılmaz."
      }
    ],
    "expTR": "İngilizcede 'as soon as' (-er -mez), 'until', 'before' ve 'after' gibi zaman bağlaçlarından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('lands') kullanılır.",
    "expEN": "Never use 'will' after time conjunctions like 'as soon as', 'until', 'before', or 'after'—always use the Present Simple ('lands') for future meaning.",
    "expUA": "Ніколи не вживайте 'will' після часових сполучників 'as soon as', 'until', 'before', 'after' — для майбутнього значення завжди використовуйте Present Simple ('lands')."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Karşılaştırmalı Zıtlık (while — oysa / iken)",
    "tr": "Arkadaşın otobüse binerken sen neden treni tercih ediyorsun?",
    "ua": "Чому́ ти обира́єш по́тяг, тоді́ як твій друг ї́де авто́бусом?",
    "uaPron": "çoMU tı obıRAyeş POtyah toDİ yak tviy druh Yİde avTObusom",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why do you prefer the train so your friend takes the bus?",
        "pron": "vay duu yuu priFÖÖR dı treyn sou yor frend teyks dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; iki kişinin farklı tercihlerini karşılaştırırken ('oysa / iken') 'while' kullanılmalıdır."
      },
      {
        "en": "Why do you prefer the train while your friend takes the bus?",
        "pron": "vay duu yuu priFÖÖR dı treyn vayl yor frend teyks dı bas",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why you prefer the train while your friend takes the bus?",
        "pron": "vay yuu priFÖÖR dı treyn vayl yor frend teyks dı bas",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- soru cümlesinde özneden önce 'do' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "Why do you prefer the train because of your friend takes the bus?",
        "pron": "vay duu yuu priFÖÖR dı treyn biKOZ ov yor frend teyks dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam cümle almaz hem de burada zıt tercihleri karşılaştıran 'while' gereklidir."
      },
      {
        "en": "Why do you prefer the train or your friend takes the bus?",
        "pron": "vay duu yuu priFÖÖR dı treyn oor yor frend teyks dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif sunar; iki durumu karşılaştırmak için 'while' kullanılır."
      }
    ],
    "expTR": "'While' bağlacı hem eşzamanlı eylemleri hem de iki kişinin farklı tercihleri arasındaki zıtlığı ('oysa / iken') göstermek için kullanılır.",
    "expEN": "Use 'while' to contrast two different actions or preferences happening at the same time.",
    "expUA": "Вживайте 'while', щоб протиставити дві різні дії або вподобання, що відбуваються одночасно."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Kasiyer müşteriye yardım ederken sen hangi hediyeyi seçiyorsun?",
    "ua": "Яки́й подару́нок ти обира́єш, по́ки каси́р допомага́є люди́ні?",
    "uaPron": "yaKIY podaRUnok tı obıRAyeş, POkı kaSIR dopomoHAye lyuDIni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Which gift you choose while the cashier helps someone?",
        "pron": "viç gift yuu çuuz vayl dı keŞİİR helps SAMvan",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında 'you' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "Which gift do you choose so the cashier helps someone?",
        "pron": "viç gift duu yuu çuuz sou dı keŞİİR helps SAMvan",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı eylemi ('kasiyer yardım ederken') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "Which gift do you choose while the cashier helps someone?",
        "pron": "viç gift duu yuu çuuz vayl dı keŞİİR helps SAMvan",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Which gift do you choose while the cashier will help someone?",
        "pron": "viç gift duu yuu çuuz vayl dı keŞİİR vil help SAMvan",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('helps') gereklidir."
      },
      {
        "en": "Which gift do you choose because of the cashier helps someone?",
        "pron": "viç gift duu yuu çuuz biKOZ ov dı keŞİİR helps SAMvan",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve ardından 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Güçlü Zıtlık ve Olumsuz Yapı (even though — -mesine rağmen)",
    "tr": "Uzun bir uçuşun ardından oldukça yorgun olmamıza rağmen akşam eski şehir sokaklarında yürüdük.",
    "ua": "На́віть по́при те, що ми бу́ли до́сить вто́мленими пі́сля довгого перельо́ту, уве́чері ми прогуля́лися ву́лицями старо́го мі́ста.",
    "uaPron": "NAvit POprı te şço mı buLI DOsıt VTOMlenımı PİSlya DOVhoho pereLYOtu uVEçeri mı prohuLYAlısya VUlItsyamı staROho MİSta",
    "correctIndex": 3,
    "options": [
      {
        "en": "Even though we were quite tired after a long flight, but we walked through the old town streets in the evening.",
        "pron": "İİvın dou vii vöör kvayt TAYırd AFtır e long flayt bat vii vookt truu dı ould taun striits in dı İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Even though' ile başlayan cümlelerde ikinci cümleye kesinlikle 'but' eklenmez."
      },
      {
        "en": "Even though of being quite tired after a long flight, we walked through the old town streets in the evening.",
        "pron": "İİvın dou ov Bİİing kvayt TAYırd AFtır e long flayt vii vookt truu dı ould taun striits in dı İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Even though' kelimesinden sonra 'of' veya '-ing' gelmez; tam cümle ('Even though we were...') kullanılır."
      },
      {
        "en": "Because we were quite tired after a long flight, we walked through the old town streets in the evening.",
        "pron": "biKOZ vii vöör kvayt TAYırd AFtır e long flayt vii vookt truu dı ould taun striits in dı İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yorgun olmak yürüyüşe çıkmanın sebebi değil, yürüyüşe engel olabilecek güçlü bir zıtlıktır; 'Even though' gereklidir."
      },
      {
        "en": "Even though we were quite tired after a long flight, we walked through the old town streets in the evening.",
        "pron": "İİvın dou vii vöör kvayt TAYırd AFtır e long flayt vii vookt truu dı ould taun striits in dı İİVning",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "We were quite tired after a long flight, so we walked through the old town streets in the evening.",
        "pron": "vii vöör kvayt TAYırd AFtır e long flayt sou vii vookt truu dı ould taun striits in dı İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada şaşırtıcı bir zıtlık ('-mesine rağmen') ifade edilmektedir."
      }
    ],
    "expTR": "'Even though' ('although' yapısının daha vurgulu halidir) güçlü bir zıtlık bildirir ve arkasından tam cümle alır; ikinci cümleye 'but' eklenmez.",
    "expEN": "'Even though' expresses a strong contrast followed by a full clause; never add 'but' to the second clause.",
    "expUA": "'Even though' виражає сильне протиставлення і вживається перед повним реченням; слово 'but' у другій частині не ставиться."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı & Noktalama (however — ancak / ne var ki)",
    "tr": "Sahil yolu oldukça uzundu; ancak deniz manzarası tüm ekibimize enerji verdi.",
    "ua": "Прибере́жна доро́га була́ до́сить до́вгою; проте́ краєви́д на мо́ре дав енергі́ї всій на́шій кома́нді.",
    "uaPron": "prıbeREJna doROha buLA DOsıt DOVhoyu proTE krayeVID na MOre dav enerHİyi vsiy NAşiy koMANdi",
    "correctIndex": 4,
    "options": [
      {
        "en": "The coastal road was quite long; therefore, the sea view gave energy to our whole team.",
        "pron": "dı KOUstıl roud vaz kvayt long DEERfoor dı sii vyuu geyv ENırci tu aur houl tiim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'therefore' (bu nedenle) sonuç bildirir; yolun uzun olmasıyla manzaranın enerji vermesi arasında zıtlık ('however') vardır."
      },
      {
        "en": "The coastal road was quite long; because of the sea view gave energy to our whole team.",
        "pron": "dı KOUstıl roud vaz kvayt long biKOZ ov dı sii vyuu geyv ENırci tu aur houl tiim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem sebep-isim yapısıdır hem de burada zıtlık ('ancak') anlamı gereklidir."
      },
      {
        "en": "The coastal road was quite long; until the sea view will give energy to our whole team.",
        "pron": "dı KOUstıl roud vaz kvayt long anTİL dı sii vyuu vil giv ENırci tu aur houl tiim",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem zaman sınırı anlamı yoktur hem de 'until' sonrasında 'will' kullanılamaz."
      },
      {
        "en": "The coastal road was quite long; so the sea view gave energy to our whole team.",
        "pron": "dı KOUstıl roud vaz kvayt long sou dı sii vyuu geyv ENırci tu aur houl tiim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada olumlu bir zıtlık geçişi için 'however' kullanılmalıdır."
      },
      {
        "en": "The coastal road was quite long; however, the sea view gave energy to our whole team.",
        "pron": "dı KOUstıl roud vaz kvayt long hauEvır dı sii vyuu geyv ENırci tu aur houl tiim",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'However' (ancak / ne var ki) önceki cümleye zıt bir düşünce ekler ve genellikle noktalı virgül (veya nokta) ile virgül arasında kullanılır.",
    "expEN": "Use 'however' (typically preceded by a semicolon or period and followed by a comma) to introduce a contrasting statement.",
    "expUA": "Вживайте 'however' (зазвичай після крапки з комою або крапки та з комою після нього), щоб ввести протилежну думку."
  },
  // ========================================================================
  // A1 SEVİYESİ SORULAR — MİKRO PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sebep Bildirme (because — çünkü)",
    "tr": "Bugün koştuğu için su içiyor.",
    "ua": "Вона́ п'є во́ду, тому́ що сього́дні бі́гає.",
    "uaPron": "voNA pye VOdu, toMU şço syoHODni Bİhaye",
    "correctIndex": 2,
    "options": [
      {
        "en": "She drinks water so she runs today.",
        "pron": "şii drinks VOOtır sou şii ranz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; su içmesinin sebebini ('çünkü bugün koşuyor') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "She drinks water because of she runs today.",
        "pron": "şii drinks VOOtır biKOZ ov şii ranz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca isimlerin önüne gelir; burada özne ve fiili olan tam bir cümle ('she runs today') olduğu için 'because' gerekir."
      },
      {
        "en": "She drinks water because she runs today.",
        "pron": "şii drinks VOOtır biKOZ şii ranz tıDEY",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Because she drinks water, so she runs today.",
        "pron": "biKOZ şii drinks VOOtır, sou şii ranz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç hatası)."
      },
      {
        "en": "She drinks water or she runs today.",
        "pron": "şii drinks VOOtır oor şii ranz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek veya uyarı bildirir; sebep açıklamak için 'because' kullanılır."
      }
    ],
    "expTR": "Özne ve fiili bulunan tam bir yan cümleyle sebep açıklanırken 'because' bağlacı kullanılır.",
    "expEN": "Use 'because' before a full clause (subject + verb) to explain a reason.",
    "expUA": "Перед повним реченням (підмет + присудок) для пояснення причини вживається 'because'."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Seçenek (or — yoksa / veya)",
    "tr": "Otobüse koş, yoksa eve yürü!",
    "ua": "Біжи́ до авто́буса, або́ йди додо́му пі́шки!",
    "uaPron": "biJI do avTObusa, aBO ydı doDOmu PİŞkı",
    "correctIndex": 0,
    "options": [
      {
        "en": "Run to the bus, or walk home!",
        "pron": "ran tu dı bas, oor vook houm",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Run to the bus, because walk home!",
        "pron": "ran tu dı bas, biKOZ vook houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; iki seçenek veya alternatif sunmak için 'or' kullanılmalıdır."
      },
      {
        "en": "Run to the bus, so walk home!",
        "pron": "ran tu dı bas, sou vook houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; alternatif yönlendirme için 'or' gerekir."
      },
      {
        "en": "Run to the bus, although walk home!",
        "pron": "ran tu dı bas, oolDOU vook houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) tam cümle alır ve zıtlık bildirir; burada 'or' kullanılmalıdır."
      },
      {
        "en": "Run to the bus, until walk home!",
        "pron": "ran tu dı bas, anTİL vook houm",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; seçenek sunmak için 'or' kullanılır."
      }
    ],
    "expTR": "İki eylem arasında seçenek sunarken veya uyarı yaparken ('yoksa / veya') 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' to present an alternative or warning between two actions.",
    "expUA": "Вживайте 'or', щоб запропонувати вибір або попередження між двома діями."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sonuç Bildirme (so — bu yüzden)",
    "tr": "Kahve istiyorum, bu yüzden eve gidiyorum.",
    "ua": "Я хо́чу ка́ви, тому́ йду додо́му.",
    "uaPron": "ya HOçu KAvı, toMU ydu doDOmu",
    "correctIndex": 4,
    "options": [
      {
        "en": "I want coffee, because I go home.",
        "pron": "ay vont KAfi, biKOZ ay gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; kahve istemenin sonucunu ('bu yüzden eve gidiyorum') bağlamak için 'so' gereklidir."
      },
      {
        "en": "Because I want coffee, so I go home.",
        "pron": "biKOZ ay vont KAfi, sou ay gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Aynı cümlede hem 'because' hem 'so' birlikte kullanılmaz (çift bağlaç hatası)."
      },
      {
        "en": "I want coffee, although I go home.",
        "pron": "ay vont KAfi, oolDOU ay gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' zıtlık bildirir; burada doğal bir sonuç ilişkisi olduğu için 'so' kullanılmalıdır."
      },
      {
        "en": "I want coffee, or I go home.",
        "pron": "ay vont KAfi, oor ay gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' alternatif bildirir; sonuç ifade etmek için 'so' gerekir."
      },
      {
        "en": "I want coffee, so I go home.",
        "pron": "ay vont KAfi, sou ay gou houm",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "İlk cümledeki isteğin veya durumun sonucunu ('bu yüzden') ikinci cümleye bağlamak için virgülden sonra 'so' kullanılır.",
    "expEN": "Use 'so' after a comma to connect a desire or situation with its result.",
    "expUA": "Вживайте 'so' після коми, щоб поєднати бажання чи ситуацію з її результатом."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (but — ama / fakat)",
    "tr": "O çay sever ama ben kahve severim.",
    "ua": "Вона́ лю́бить чай, але́ я люблю́ ка́ву.",
    "uaPron": "voNA LYUbıt çay, aLE ya lyubLYU KAvu",
    "correctIndex": 1,
    "options": [
      {
        "en": "She likes tea, so I like coffee.",
        "pron": "şii layks tii, sou ay layk KAfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; iki kişinin farklı tercihlerini karşılaştırırken 'but' kullanılmalıdır."
      },
      {
        "en": "She likes tea, but I like coffee.",
        "pron": "şii layks tii, bat ay layk KAfi",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although she likes tea, but I like coffee.",
        "pron": "oolDOU şii layks tii, bat ay layk KAfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Aynı cümlede hem 'Although' hem 'but' birlikte kullanılmaz (çift bağlaç çarpışması)."
      },
      {
        "en": "She likes tea, because I like coffee.",
        "pron": "şii layks tii, biKOZ ay layk KAfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; burada zıtlık bağlacı 'but' gereklidir."
      },
      {
        "en": "She likes tea, until I like coffee.",
        "pron": "şii layks tii, anTİL ay layk KAfi",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman bağlacıdır; tercih karşılaştırmasında 'but' kullanılır."
      }
    ],
    "expTR": "İki farklı veya zıt durumu tek cümlede birleştirirken virgülden sonra 'but' bağlacı kullanılır.",
    "expEN": "Use 'but' after a comma to join two contrasting facts or preferences.",
    "expUA": "Вживайте 'but' після коми, щоб поєднати два протилежні факти чи вподобання."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Zaman Bağlacı (before — -den önce)",
    "tr": "Akşam yemeğinden önce elmaları neden yıkarsın?",
    "ua": "Чому́ ти ми́єш я́блука пе́ред вече́рею?",
    "uaPron": "çoMU tı MIyeş YAbluka PEred veÇEreyu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why you wash apples before dinner?",
        "pron": "vay yuu voş Epılz biFOOR Dİnır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında 'you' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "Why do you wash apples because of dinner?",
        "pron": "vay duu yuu voş Epılz biKOZ ov Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep bildirir; zaman sırası ('akşam yemeğinden önce') için 'before' kullanılmalıdır."
      },
      {
        "en": "Why do you wash apples but dinner?",
        "pron": "vay duu yuu voş Epılz bat Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'but' zıtlık bağlacıdır; burada zaman sıralaması bildiren 'before' gereklidir."
      },
      {
        "en": "Why do you wash apples before dinner?",
        "pron": "vay duu yuu voş Epılz biFOOR Dİnır",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why do you wash apples or dinner?",
        "pron": "vay duu yuu voş Epılz oor Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; bir öğünden önceki zamanı anlatmak için 'before' kullanılır."
      }
    ],
    "expTR": "'Before' (-den önce) bir olay veya öğünden önceki zaman dilimini belirtir; Geniş Zaman Wh- sorularında 'Why + do + özne + V1' yapısı kullanılır.",
    "expEN": "'Before' indicates an earlier time relative to an event or meal, paired with 'Why + do + subject + base verb' in Present Simple questions.",
    "expUA": "'Before' вказує на час перед подією чи прийомом їжі, а в питаннях Present Simple вживається 'Why + do + підмет + дієслово'."
  },
  // ========================================================================
  // A1 SEVİYESİ SORULAR — MİKRO PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Sırası (after — -den sonra)",
    "tr": "Okuldan sonra parkta oynarız.",
    "ua": "Ми гра́ємо в па́рку пі́сля шко́ли.",
    "uaPron": "mı HRAyemo v PARku PİSlya ŞKOlı",
    "correctIndex": 3,
    "options": [
      {
        "en": "We play in the park after school will.",
        "pron": "vii pley in dı park AFtır skuul vil",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman bildiren 'after' yapısında cümle sonuna veya yan cümleye 'will' eklenmez; genel alışkanlık için Geniş Zaman ('play') kullanılır."
      },
      {
        "en": "We play in the park because of school.",
        "pron": "vii pley in dı park biKOZ ov skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep ('okul yüzünden') bildirir; zaman sırası ('okuldan sonra') için 'after' gereklidir."
      },
      {
        "en": "We play in the park but school.",
        "pron": "vii pley in dı park bat skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'but' zıtlık bağlacıdır ve tek başına bir ismin önüne gelmez; burada 'after' kullanılmalıdır."
      },
      {
        "en": "We play in the park after school.",
        "pron": "vii pley in dı park AFtır skuul",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "We play in the park or school.",
        "pron": "vii pley in dı park oor skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; eylemin okul bitiminden sonra yapıldığını anlatmak için 'after' kullanılır."
      }
    ],
    "expTR": "'After' (-den sonra) bir olay veya zaman diliminin bitişinin ardından yapılan eylemi belirtir.",
    "expEN": "'After' shows that an action happens following an event or time period.",
    "expUA": "'After' показує, що дія відбувається після певної події чи часу."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sebep Bildirme (because — çünkü)",
    "tr": "Erkek kardeşim uyuyor çünkü çalışıyor.",
    "ua": "Мій брат спить, тому́ що він працю́є.",
    "uaPron": "miy brat spıt, toMU şço vin praTSYUye",
    "correctIndex": 1,
    "options": [
      {
        "en": "My brother is sleeping so he works.",
        "pron": "may BRAdır iz SLİİping sou hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; uyumasının sebebini ('çünkü çalışıyor') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "My brother is sleeping because he works.",
        "pron": "may BRAdır iz SLİİping biKOZ hii vöörks",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "My brother is sleeping because of he works.",
        "pron": "may BRAdır iz SLİİping biKOZ ov hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca isimlerin önüne gelir; burada özne ve fiili olan tam cümle ('he works') olduğu için 'because' gerekir."
      },
      {
        "en": "Because my brother is sleeping, so he works.",
        "pron": "biKOZ may BRAdır iz SLİİping, sou hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "My brother is sleeping although he works.",
        "pron": "may BRAdır iz SLİİping oolDOU hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada sebep açıklamak için 'because' gereklidir."
      }
    ],
    "expTR": "Özne ve fiili bulunan tam bir yan cümleyle sebep açıklanırken 'because' kullanılır.",
    "expEN": "Use 'because' before a complete clause (subject + verb) to state a reason.",
    "expUA": "Перед повним реченням (підмет + присудок) для зазначення причини вживається 'because'."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Sınırı (until — -e kadar)",
    "tr": "Öğrenci, öğretmen gelene kadar bekler.",
    "ua": "У́чень чека́є, по́ки не при́йде вчи́тель.",
    "uaPron": "Uçeny çeKAye, POkı ne PRIYde VÇItely",
    "correctIndex": 4,
    "options": [
      {
        "en": "The student waits until the teacher will come.",
        "pron": "dı STYUUdınt veyts anTİL dı Tİİçır vil kam",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('comes') gereklidir."
      },
      {
        "en": "The student waits or the teacher comes.",
        "pron": "dı STYUUdınt veyts oor dı Tİİçır kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek veya uyarı bildirir; bir eylemin ne zamana kadar sürdüğünü anlatmak için 'until' kullanılır."
      },
      {
        "en": "The student waits because of the teacher comes.",
        "pron": "dı STYUUdınt veyts biKOZ ov dı Tİİçır kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam cümlenin önüne gelmez hem de burada zaman sınırı ('-e kadar') bildiren 'until' gereklidir."
      },
      {
        "en": "Although the student waits, but the teacher comes.",
        "pron": "oolDOU dı STYUUdınt veyts, bat dı Tİİçır kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      },
      {
        "en": "The student waits until the teacher comes.",
        "pron": "dı STYUUdınt veyts anTİL dı Tİİçır kamz",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Until' (-e kadar) bir eylemin hangi ana kadar devam ettiğini gösterir ve ardından geniş zaman ('comes') alır; 'will' kullanılmaz.",
    "expEN": "'Until' indicates the point in time when an action stops, and it takes the Present Simple ('comes') rather than 'will'.",
    "expUA": "'Until' вказує на момент, до якого триває дія, і вживається з Present Simple ('comes'), а не з 'will'."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Seçenek ve Yönlendirme (or — veya / ya da)",
    "tr": "Pencereyi aç veya kapıyı kapat!",
    "ua": "Відчини́ вікно́ або́ зачини́ две́рі!",
    "uaPron": "vidçıNI vikNO aBO zaçıNI DVEri",
    "correctIndex": 0,
    "options": [
      {
        "en": "Open the window, or close the door!",
        "pron": "OUpın dı VİNdou, oor klouz dı door",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Open the window, because close the door!",
        "pron": "OUpın dı VİNdou, biKOZ klouz dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; iki eylem arasında tercih sunmak için 'or' kullanılmalıdır."
      },
      {
        "en": "Open the window, so close the door!",
        "pron": "OUpın dı VİNdou, sou klouz dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada alternatif iki emir arasında 'or' gereklidir."
      },
      {
        "en": "Open the window, although close the door!",
        "pron": "OUpın dı VİNdou, oolDOU klouz dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) tam cümle alır; alternatif sunmak için 'or' kullanılır."
      },
      {
        "en": "Open the window, until close the door!",
        "pron": "OUpın dı VİNdou, anTİL klouz dı door",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; seçenek sunmak için 'or' kullanılmalıdır."
      }
    ],
    "expTR": "İki emir veya eylem arasında seçenek sunarken virgülden sonra 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after a comma to offer a choice between two commands or actions.",
    "expUA": "Вживайте 'or' після коми, щоб запропонувати вибір між двома діями."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlılık (while — iken)",
    "tr": "Yemek yerken ne okursun?",
    "ua": "Що ти чита́єш, по́ки їси́?",
    "uaPron": "şço tı çıTAyeş, POkı yıSI",
    "correctIndex": 2,
    "options": [
      {
        "en": "What you read while you eat?",
        "pron": "vat yuu riid vayl yuu iit",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında 'you' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "What do you read so you eat?",
        "pron": "vat duu yuu riid sou yuu iit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki eylemi ('yemek yerken') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "What do you read while you eat?",
        "pron": "vat duu yuu riid vayl yuu iit",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "What do you read because of you eat?",
        "pron": "vat duu yuu riid biKOZ ov yuu iit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gereklidir."
      },
      {
        "en": "What do you read while you will eat?",
        "pron": "vat duu yuu riid vayl yuu vil iit",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('eat') kullanılır."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki eylemi birbirine bağlar ve ardından zaman uyumu gereği 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions and is never followed by 'will'.",
    "expUA": "'While' поєднує дві одночасні дії й ніколи не вживається з 'will'."
  },
  // ========================================================================
  // A1 SEVİYESİ SORULAR — MİKRO PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sonuç Bildirme (so — bu yüzden)",
    "tr": "Yiyeceğe ihtiyacımız var, bu yüzden ekmek satın alırız.",
    "ua": "Нам потрібна ї́жа, тому́ ми купу́ємо хліб.",
    "uaPron": "nam poTRİBna Yİja, toMU mı kuPUyemo hlib",
    "correctIndex": 4,
    "options": [
      {
        "en": "We need food, because we buy bread.",
        "pron": "vii niid fuud, biKOZ vii bay bred",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; yiyeceğe ihtiyaç duymanın sonucunu ('bu yüzden ekmek satın alırız') bağlamak için 'so' kullanılmalıdır."
      },
      {
        "en": "Because we need food, so we buy bread.",
        "pron": "biKOZ vii niid fuud, sou vii bay bred",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "We need food, although we buy bread.",
        "pron": "vii niid fuud, oolDOU vii bay bred",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada doğal bir sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        "en": "We need food, until we buy bread.",
        "pron": "vii niid fuud, anTİL vii bay bred",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; sonuç ifade etmek için 'so' kullanılmalıdır."
      },
      {
        "en": "We need food, so we buy bread.",
        "pron": "vii niid fuud, sou vii bay bred",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "İlk cümledeki ihtiyacın veya durumun sonucunu ('bu yüzden') ikinci cümleye bağlamak için virgülden sonra 'so' kullanılır.",
    "expEN": "Use 'so' after a comma to connect a need or situation with its logical result.",
    "expUA": "Вживайте 'so' після коми, щоб поєднати потребу чи ситуацію з її логічним результатом."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (but — ama / fakat)",
    "tr": "Kız kardeşim kahvaltı hazırlar ama ben temizlik yaparım.",
    "ua": "Моя́ сестра́ готу́є сніда́нок, але́ я прибира́ю.",
    "uaPron": "moYA sesTRA hoTUye sniDAnok, aLE ya prıbıRAyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "My sister cooks breakfast, but I clean.",
        "pron": "may SİStır kuks BREKfıst, bat ay kliin",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "My sister cooks breakfast, so I clean.",
        "pron": "may SİStır kuks BREKfıst, sou ay kliin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sebep-sonuç bildirir; iki kişinin farklı görevlerini karşılaştırırken ('ama') 'but' kullanılmalıdır."
      },
      {
        "en": "Although my sister cooks breakfast, but I clean.",
        "pron": "oolDOU may SİStır kuks BREKfıst, bat ay kliin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Aynı cümlede hem 'Although' hem 'but' birlikte kullanılmaz (çift bağlaç hatası)."
      },
      {
        "en": "My sister cooks breakfast, because of I clean.",
        "pron": "may SİStır kuks BREKfıst, biKOZ ov ay kliin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam cümlenin önüne gelmez hem de burada zıtlık bağlacı 'but' gereklidir."
      },
      {
        "en": "My sister cooks breakfast, or I clean.",
        "pron": "may SİStır kuks BREKfıst, oor ay kliin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek veya uyarı bildirir; zıtlık ya da iş bölümü karşılaştırması için 'but' kullanılır."
      }
    ],
    "expTR": "İki farklı eylemi veya karşıt durumu tek cümlede birleştirirken virgülden sonra 'but' bağlacı kullanılır.",
    "expEN": "Use 'but' after a comma to connect two contrasting actions or facts.",
    "expUA": "Вживайте 'but' після коми, щоб поєднати дві різні чи протилежні дії."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sebep Bildirme (because — çünkü)",
    "tr": "Köpek oturuyor çünkü çocuk sesleniyor.",
    "ua": "Соба́ка сиди́ть, тому́ що дити́на кли́че.",
    "uaPron": "soBAka sıDIT, toMU şço dıTIna KLIçe",
    "correctIndex": 2,
    "options": [
      {
        "en": "The dog sits so the child calls.",
        "pron": "dı dog sits sou dı çayld koolz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; köpeğin oturmasının sebebini ('çünkü çocuk sesleniyor') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "The dog sits because of the child calls.",
        "pron": "dı dog sits biKOZ ov dı çayld koolz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca isimlerin önüne gelir; burada özne ve fiili olan tam cümle ('the child calls') olduğu için 'because' gerekir."
      },
      {
        "en": "The dog sits because the child calls.",
        "pron": "dı dog sits biKOZ dı çayld koolz",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Because the dog sits, so the child calls.",
        "pron": "biKOZ dı dog sits, sou dı çayld koolz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç hatası)."
      },
      {
        "en": "The dog sits or the child calls.",
        "pron": "dı dog sits oor dı çayld koolz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' alternatif bildirir; sebep açıklamak için 'because' kullanılır."
      }
    ],
    "expTR": "Özne ve fiili bulunan tam bir yan cümleyle sebep açıklanırken 'because' bağlacı kullanılır.",
    "expEN": "Use 'because' before a full clause (subject + verb) to explain why something happens.",
    "expUA": "Перед повним реченням (підмет + присудок) для пояснення причини вживається 'because'."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Eşzamanlılık (while — -iken)",
    "tr": "Sınıfa yürürken konuşuyorlar.",
    "ua": "Вони́ розмовля́ють, по́ки йдуть на уро́к.",
    "uaPron": "voNI rozmovLYAyut, POkı ydut na uROK",
    "correctIndex": 1,
    "options": [
      {
        "en": "They speak while they will walk to class.",
        "pron": "dey spiik vayl dey vil vook tu kles",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kesinlikle kullanılmaz; geniş zaman ('walk') gereklidir."
      },
      {
        "en": "They speak while they walk to class.",
        "pron": "dey spiik vayl dey vook tu kles",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "They speak so they walk to class.",
        "pron": "dey spiik sou dey vook tu kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki eylemi ('yürürken konuşuyorlar') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "They speak because of they walk to class.",
        "pron": "dey spiik biKOZ ov dey vook tu kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gereklidir."
      },
      {
        "en": "Although they speak, but they walk to class.",
        "pron": "oolDOU dey spiik, bat dey vook tu kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki eylemi birleştirir ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two actions happening at the same time and never takes 'will' in the time clause.",
    "expUA": "'While' поєднує дві одночасні дії й ніколи не вживається з 'will' у підрядному реченні часу."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Zaman Sırası (after — -den sonra)",
    "tr": "Doktor öğle yemeğinden sonra nereye gider?",
    "ua": "Куди́ йде лі́кар пі́сля обі́ду?",
    "uaPron": "kuDI yde Lİkar PİSlya oBİdu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where the doctor goes after lunch?",
        "pron": "veer dı DAKtır gouz AFtır lanç",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'the doctor' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "Where does the doctor goes after lunch?",
        "pron": "veer daz dı DAKtır gouz AFtır lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soruda 'does' yardımcı fiili kullanıldığında ana fiil '-s' eki almaz; 'go' şeklinde yalın kalmalıdır."
      },
      {
        "en": "Where does the doctor go because of lunch?",
        "pron": "veer daz dı DAKtır gou biKOZ ov lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep bildirir; zaman sırası ('öğle yemeğinden sonra') için 'after' kullanılmalıdır."
      },
      {
        "en": "Where does the doctor go after lunch?",
        "pron": "veer daz dı DAKtır gou AFtır lanç",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Where does the doctor go or lunch?",
        "pron": "veer daz dı DAKtır gou oor lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; bir öğünden sonraki zamanı ifade etmek için 'after' kullanılır."
      }
    ],
    "expTR": "'After' (-den sonra) bir olay veya öğünün bitişinin ardından gelen zamanı gösterir; 3. tekil şahıs Wh- sorularında 'Where + does + özne + V1' yapısı kullanılır.",
    "expEN": "'After' marks the time following an event or meal, paired with 'Where + does + subject + base verb' for singular third-person questions.",
    "expUA": "'After' позначає час після події чи прийому їжі, а в питаннях для 3-ї особи однини вживається 'Where + does + підмет + дієслово'."
  },
  // ========================================================================
  // A1 SEVİYESİ SORULAR — MİKRO PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Seçenek ve Öneri (or — veya / ya da)",
    "tr": "Kitabı satın al veya evde oku!",
    "ua": "Купи́ кни́гу або́ чита́й вдо́ма!",
    "uaPron": "kuPI KNIhu aBO çıTAY VDOma",
    "correctIndex": 1,
    "options": [
      {
        "en": "Buy the book, because read at home!",
        "pron": "bay dı buk, biKOZ riid et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; iki eylem arasında seçenek sunmak için 'or' kullanılmalıdır."
      },
      {
        "en": "Buy the book, or read at home!",
        "pron": "bay dı buk, oor riid et houm",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Buy the book, so read at home!",
        "pron": "bay dı buk, sou riid et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; alternatif iki öneriyi birleştirmek için 'or' gerekir."
      },
      {
        "en": "Buy the book, although read at home!",
        "pron": "bay dı buk, oolDOU riid et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) tam cümle alır ve zıtlık bildirir; burada 'or' kullanılmalıdır."
      },
      {
        "en": "Buy the book, until read at home!",
        "pron": "bay dı buk, anTİL riid et houm",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; seçenek sunmak için 'or' kullanılır."
      }
    ],
    "expTR": "İki emir veya eylem arasında alternatif sunarken virgülden sonra 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after a comma to offer an alternative between two commands or actions.",
    "expUA": "Вживайте 'or' після коми, щоб запропонувати альтернативу між двома діями."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Sınırı (until — -e kadar)",
    "tr": "Annem, babam gelene kadar ders çalışır.",
    "ua": "Моя́ ма́ма вчи́ться, по́ки не при́йде мій та́то.",
    "uaPron": "moYA MAma VÇITsya, POkı ne PRIYde miy TAto",
    "correctIndex": 4,
    "options": [
      {
        "en": "My mother studies until my father will come.",
        "pron": "may MAdır STAdiz anTİL may FAdır vil kam",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('comes') gereklidir."
      },
      {
        "en": "My mother studies because of my father comes.",
        "pron": "may MAdır STAdiz biKOZ ov may FAdır kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam cümlenin önüne gelmez hem de burada zaman sınırı ('-e kadar') bildiren 'until' gereklidir."
      },
      {
        "en": "My mother studies or my father comes.",
        "pron": "may MAdır STAdiz oor may FAdır kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek veya uyarı bildirir; bir eylemin ne zamana kadar sürdüğünü anlatmak için 'until' kullanılır."
      },
      {
        "en": "Although my mother studies, but my father comes.",
        "pron": "oolDOU may MAdır STAdiz, bat may FAdır kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz (çift bağlaç hatası)."
      },
      {
        "en": "My mother studies until my father comes.",
        "pron": "may MAdır STAdiz anTİL may FAdır kamz",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Until' (-e kadar) bir eylemin hangi ana kadar sürdüğünü bildirir ve ardından 'will' yerine geniş zaman ('comes') alır.",
    "expEN": "'Until' marks the point when an action ends and takes the Present Simple ('comes'), never 'will'.",
    "expUA": "'Until' вказує на момент завершення дії й вживається з Present Simple ('comes'), а не з 'will'."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sebep Bildirme (because — çünkü)",
    "tr": "Bir telefon istiyor çünkü çalışıyor.",
    "ua": "Він хо́че телефо́н, тому́ що працю́є.",
    "uaPron": "vin HOçe teleFON, toMU şço praTSYUye",
    "correctIndex": 0,
    "options": [
      {
        "en": "He wants a phone because he works.",
        "pron": "hii vonts e foun biKOZ hii vöörks",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "He wants a phone so he works.",
        "pron": "hii vonts e foun sou hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; telefon istemesinin sebebini ('çünkü çalışıyor') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "He wants a phone because of he works.",
        "pron": "hii vonts e foun biKOZ ov hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca isimlerin önüne gelir; burada özne ve fiili olan tam cümle ('he works') olduğu için 'because' gerekir."
      },
      {
        "en": "Because he wants a phone, so he works.",
        "pron": "biKOZ hii vonts e foun, sou hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "He wants a phone although he works.",
        "pron": "hii vonts e foun oolDOU hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; sebep açıklamak için 'because' kullanılır."
      }
    ],
    "expTR": "Özne ve fiili bulunan tam bir yan cümleyle sebep açıklanırken 'because' bağlacı kullanılır.",
    "expEN": "Use 'because' before a full clause (subject + verb) to explain a reason.",
    "expUA": "Перед повним реченням (підмет + присудок) для пояснення причини вживається 'because'."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although — -e rağmen)",
    "tr": "Kedi uyumasına rağmen köpek oynuyor.",
    "ua": "Хоча́ кіт спить, соба́ка гра́ється.",
    "uaPron": "hoÇA kit spıt, soBAka HRAyetsya",
    "correctIndex": 2,
    "options": [
      {
        "en": "Although the cat sleeps, but the dog plays.",
        "pron": "oolDOU dı ket sliipts, bat dı dog pleyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç hatası)."
      },
      {
        "en": "Because of the cat sleeps, the dog plays.",
        "pron": "biKOZ ov dı ket sliipts, dı dog pleyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam cümlenin önüne gelmez hem de sebep bildirir; zıtlık için 'Although' gereklidir."
      },
      {
        "en": "Although the cat sleeps, the dog plays.",
        "pron": "oolDOU dı ket sliipts, dı dog pleyz",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The cat sleeps, so the dog plays.",
        "pron": "dı ket sliipts, sou dı dog pleyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; iki hayvanın zıt durumunu ('uyumasına rağmen oynuyor') bağlamak için 'Although' kullanılmalıdır."
      },
      {
        "en": "Although the cat will sleep, the dog plays.",
        "pron": "oolDOU dı ket vil sliip, dı dog pleyz",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Genel veya şu anki zıtlığı anlatırken yan cümlede 'will' kullanılmaz; geniş zaman ('sleeps') kullanılır."
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', separate the two clauses with a comma only—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', частини розділяються лише комою — 'but' не додається."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlılık (while — -iken)",
    "tr": "Annem yemek pişirirken ona kim yardım eder?",
    "ua": "Хто допомага́є мої́й ма́мі, по́ки вона́ готу́є?",
    "uaPron": "hto dopomoHAye moYİY MAmi, POkı voNA hoTUye",
    "correctIndex": 3,
    "options": [
      {
        "en": "Who help my mother while she cooks?",
        "pron": "huu help may MAdır vayl şii kuks",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'Who' özne sorusu olarak kullanıldığında Geniş Zamanda fiil 3. tekil şahıs eki ('helps') alır."
      },
      {
        "en": "Who helps my mother while she will cook?",
        "pron": "huu helps may MAdır vayl şii vil kuk",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('cooks') gereklidir."
      },
      {
        "en": "Who helps my mother so she cooks?",
        "pron": "huu helps may MAdır sou şii kuks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki eylemi ('pişirirken') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "Who helps my mother while she cooks?",
        "pron": "huu helps may MAdır vayl şii kuks",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Who helps my mother because of she cooks?",
        "pron": "huu helps may MAdır biKOZ ov şii kuks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' kullanılır."
      }
    ],
    "expTR": "'Who' özneyi sorduğunda fiil doğrudan tekil çekim ('helps') alır; 'while' (-iken) zaman bağlacından sonra ise 'will' kullanılmaz.",
    "expEN": "When 'Who' asks about the subject, the verb takes singular agreement ('helps'), and 'while' is followed by the Present Simple, never 'will'.",
    "expUA": "Коли 'Who' запитує про підмет, дієслово вживається в однині ('helps'), а після 'while' ставиться Present Simple без 'will'."
  },
  // ========================================================================
  // A1 SEVİYESİ SORULAR — MİKRO PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sonuç Bildirme (so — bu yüzden)",
    "tr": "Arkadaşımın parası var, bu yüzden ödeme yapıyor.",
    "ua": "У моє́ї подру́ги є гро́ші, тому́ вона́ пла́тить.",
    "uaPron": "u moYEyi poDRUhi ye HROşi, toMU voNA PLAtıt",
    "correctIndex": 4,
    "options": [
      {
        "en": "My friend has money, because she pays.",
        "pron": "may frend hez MAni, biKOZ şii peyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; parası olmasının sonucunu ('bu yüzden ödeme yapıyor') bağlamak için 'so' kullanılmalıdır."
      },
      {
        "en": "Because my friend has money, so she pays.",
        "pron": "biKOZ may frend hez MAni, sou şii peyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "My friend has money, although she pays.",
        "pron": "may frend hez MAni, oolDOU şii peyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada doğal bir sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        "en": "My friend has money, until she pays.",
        "pron": "may frend hez MAni, anTİL şii peyz",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; sonuç ifade etmek için 'so' kullanılmalıdır."
      },
      {
        "en": "My friend has money, so she pays.",
        "pron": "may frend hez MAni, sou şii peyz",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "İlk cümledeki durumun mantıklı sonucunu ('bu yüzden') ikinci cümleye bağlamak için virgülden sonra 'so' kullanılır.",
    "expEN": "Use 'so' after a comma to connect a situation with its logical result.",
    "expUA": "Вживайте 'so' після коми, щоб поєднати ситуацію з її логічним результатом."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Sırası (after — -den sonra)",
    "tr": "Çocuk eve geldikten sonra uyur.",
    "ua": "Дити́на спить пі́сля того́, як прихо́дить додо́му.",
    "uaPron": "dıTIna spıt PİSlya TOho, yak prıHOdıt doDOmu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The child sleeps after he will come home.",
        "pron": "dı çayld sliipts AFtır hii vil kam houm",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('comes') gereklidir."
      },
      {
        "en": "The child sleeps after he comes home.",
        "pron": "dı çayld sliipts AFtır hii kamz houm",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The child sleeps because of he comes home.",
        "pron": "dı çayld sliipts biKOZ ov hii kamz houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zaman sırası ('-den sonra') için 'after' kullanılmalıdır."
      },
      {
        "en": "The child sleeps or he comes home.",
        "pron": "dı çayld sliipts oor hii kamz houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' alternatif veya uyarı bildirir; zaman sıralaması için 'after' gereklidir."
      },
      {
        "en": "Although the child sleeps, but he comes home.",
        "pron": "oolDOU dı çayld sliipts, bat hii kamz houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'After' (-den sonra) bağlacı önce gerçekleşen eylemi belirtir ve yan cümlede asla 'will' almaz; Geniş Zaman ('comes') kullanılır.",
    "expEN": "'After' introduces the earlier action and takes the Present Simple ('comes') in the time clause, never 'will'.",
    "expUA": "'After' вводить попередню дію і вживається з Present Simple ('comes') у підрядному реченні часу, ніколи з 'will'."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sebep Bildirme (because — çünkü)",
    "tr": "Kapıyı kapattığım için bekliyorlar.",
    "ua": "Вони́ чека́ють, тому́ що я зачиня́ю две́рі.",
    "uaPron": "voNI çeKAyut, toMU şço ya zaçıNYAyu DVEri",
    "correctIndex": 3,
    "options": [
      {
        "en": "They wait so I close the door.",
        "pron": "dey veyt sou ay klouz dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; beklemelerinin sebebini ('kapıyı kapattığım için') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "They wait because of I close the door.",
        "pron": "dey veyt biKOZ ov ay klouz dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca isimlerin önüne gelir; burada özne ve fiili olan tam cümle ('I close the door') olduğu için 'because' gerekir."
      },
      {
        "en": "Because they wait, so I close the door.",
        "pron": "biKOZ dey veyt, sou ay klouz dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "They wait because I close the door.",
        "pron": "dey veyt biKOZ ay klouz dı door",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "They wait although I close the door.",
        "pron": "dey veyt oolDOU ay klouz dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; sebep açıklamak için 'because' kullanılır."
      }
    ],
    "expTR": "Özne ve fiili bulunan tam bir yan cümleyle sebep açıklanırken 'because' bağlacı kullanılır.",
    "expEN": "Use 'because' before a full clause (subject + verb) to explain the reason for an action.",
    "expUA": "Перед повним реченням (підмет + присудок) для пояснення причини дії вживається 'because'."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although — -e rağmen)",
    "tr": "Çalışmasına rağmen arkadaşıma yardım ediyor.",
    "ua": "Хоча́ вона́ працю́є, вона́ допомага́є моє́му дру́гові.",
    "uaPron": "hoÇA voNA praTSYUye, voNA dopomoHAye moYEmu DRUhovi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Although she works, she helps my friend.",
        "pron": "oolDOU şii vöörks, şii helps may frend",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although she works, but she helps my friend.",
        "pron": "oolDOU şii vöörks, bat şii helps may frend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç hatası)."
      },
      {
        "en": "Because of she works, she helps my friend.",
        "pron": "biKOZ ov şii vöörks, şii helps may frend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' gereklidir."
      },
      {
        "en": "She works, so she helps my friend.",
        "pron": "şii vöörks, sou şii helps may frend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada beklenmedik bir zıtlık ('çalışmasına rağmen') ifade edilmektedir."
      },
      {
        "en": "Although she will work, she helps my friend.",
        "pron": "oolDOU şii vil vöörk, şii helps may frend",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Genel veya şu anki bir durumu anlatırken yan cümlede 'will' kullanılmaz; geniş zaman ('works') gereklidir."
      }
    ],
    "expTR": "'Although' (-e rağmen) cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the two clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між двома частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Zaman Sırası (before — -den önce)",
    "tr": "Akşam yemeğinden önce ne zaman ders çalışırsın?",
    "ua": "Коли́ ти вчи́шся пе́ред вече́рею?",
    "uaPron": "koLI tı VÇIşsya PEred veÇEreyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "When you study before dinner?",
        "pron": "ven yuu STAdi biFOOR Dİnır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında 'you' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "When do you study because of dinner?",
        "pron": "ven duu yuu STAdi biKOZ ov Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep bildirir; zaman sırası ('akşam yemeğinden önce') için 'before' kullanılmalıdır."
      },
      {
        "en": "When do you study before dinner?",
        "pron": "ven duu yuu STAdi biFOOR Dİnır",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "When do you study or dinner?",
        "pron": "ven duu yuu STAdi oor Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; bir öğünden önceki zamanı sormak için 'before' kullanılır."
      },
      {
        "en": "When do you study before dinner will?",
        "pron": "ven duu yuu STAdi biFOOR Dİnır vil",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman bildiren 'before' yapısında cümle sonuna 'will' eklenmez."
      }
    ],
    "expTR": "'Before' (-den önce) bir öğün veya olaydan önceki zaman dilimini gösterir; Geniş Zaman Wh- sorularında 'When + do + özne + V1' kullanılır.",
    "expEN": "'Before' indicates the time prior to a meal or event, paired with 'When + do + subject + base verb' in Present Simple questions.",
    "expUA": "'Before' вказує на час перед прийомом їжі чи подією, а в питаннях Present Simple вживається 'When + do + підмет + дієслово'."
  },
  // ========================================================================
  // A1 SEVİYESİ SORULAR — MİKRO PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sonuç Bildirme (so — bu yüzden)",
    "tr": "Mağaza kapanıyor, bu yüzden eve yürüyoruz.",
    "ua": "Магази́н зачиня́ється, тому́ ми йдемо́ додо́му пі́шки.",
    "uaPron": "mahaZIN zaçıNYAyetsya, toMU mı ydeMO doDOmu PİŞkı",
    "correctIndex": 1,
    "options": [
      {
        "en": "The store closes, because we walk home.",
        "pron": "dı stoor KLOUzız, biKOZ vii vook houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; mağazanın kapanmasının sonucunu ('bu yüzden eve yürüyoruz') bağlamak için 'so' kullanılmalıdır."
      },
      {
        "en": "The store closes, so we walk home.",
        "pron": "dı stoor KLOUzız, sou vii vook houm",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Because the store closes, so we walk home.",
        "pron": "biKOZ dı stoor KLOUzız, sou vii vook houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "The store closes, although we walk home.",
        "pron": "dı stoor KLOUzız, oolDOU vii vook houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada doğal bir sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        "en": "The store closes, until we walk home.",
        "pron": "dı stoor KLOUzız, anTİL vii vook houm",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; sonuç ifade etmek için 'so' kullanılmalıdır."
      }
    ],
    "expTR": "İlk cümledeki durumun mantıklı sonucunu ('bu yüzden') ikinci cümleye bağlamak için virgülden sonra 'so' kullanılır.",
    "expEN": "Use 'so' after a comma to connect a situation with its logical result.",
    "expUA": "Вживайте 'so' після коми, щоб поєднати ситуацію з її логічним результатом."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Sınırı (until — -e kadar)",
    "tr": "Kedi sabaha kadar yatakta uyur.",
    "ua": "Кіт спить у лі́жку до ра́нку.",
    "uaPron": "kit spıt u LİJku do RANku",
    "correctIndex": 3,
    "options": [
      {
        "en": "The cat sleeps in bed until morning will.",
        "pron": "dı ket sliipts in bed anTİL MOORning vil",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından sonra cümle sonuna veya yan cümleye 'will' eklenmez; genel alışkanlık için Geniş Zaman ('sleeps') kullanılır."
      },
      {
        "en": "The cat sleeps in bed because of morning.",
        "pron": "dı ket sliipts in bed biKOZ ov MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep ('sabah yüzünden') bildirir; zaman sınırı ('sabaha kadar') için 'until' gereklidir."
      },
      {
        "en": "The cat sleeps in bed or morning.",
        "pron": "dı ket sliipts in bed oor MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; bir eylemin ne zamana kadar devam ettiğini anlatmak için 'until' kullanılır."
      },
      {
        "en": "The cat sleeps in bed until morning.",
        "pron": "dı ket sliipts in bed anTİL MOORning",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The cat sleeps in bed but morning.",
        "pron": "dı ket sliipts in bed bat MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'but' zıtlık bağlacıdır ve tek başına zaman isminin önüne gelmez; burada 'until' kullanılmalıdır."
      }
    ],
    "expTR": "'Until' (-e kadar) bir eylemin hangi zaman dilimine kadar kesintisiz sürdüğünü belirtir.",
    "expEN": "'Until' shows the point in time up to which an action continues.",
    "expUA": "'Until' показує момент у часі, до якого триває дія."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Seçenek ve Uyarı (or — veya / yoksa)",
    "tr": "Mağazada ödeme yap veya eve git!",
    "ua": "Оплати́ в магази́ні або́ йди додо́му!",
    "uaPron": "oplaTI v mahaZIni aBO ydı doDOmu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Pay at the store, or go home!",
        "pron": "pey et dı stoor, oor gou houm",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Pay at the store, because go home!",
        "pron": "pey et dı stoor, biKOZ gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; iki eylem arasında seçenek sunmak için 'or' kullanılmalıdır."
      },
      {
        "en": "Pay at the store, so go home!",
        "pron": "pey et dı stoor, sou gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; iki alternatif emir arasında 'or' gereklidir."
      },
      {
        "en": "Pay at the store, although go home!",
        "pron": "pey et dı stoor, oolDOU gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) tam cümle alır ve zıtlık bildirir; burada 'or' kullanılmalıdır."
      },
      {
        "en": "Pay at the store, until go home!",
        "pron": "pey et dı stoor, anTİL gou houm",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; seçenek sunmak için 'or' kullanılır."
      }
    ],
    "expTR": "İki emir veya seçenek arasında alternatif sunarken virgülden sonra 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after a comma to present an alternative between two commands or options.",
    "expUA": "Вживайте 'or' після коми, щоб запропонувати вибір між двома командами чи варіантами."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although — -e rağmen)",
    "tr": "Oturmasına rağmen arkadaşım bana yardım eder.",
    "ua": "Хоча́ мій друг сиди́ть, він допомага́є мені́.",
    "uaPron": "hoÇA miy druh sıDIT, vin dopomoHAye meNİ",
    "correctIndex": 4,
    "options": [
      {
        "en": "Although my friend sits, but he helps me.",
        "pron": "oolDOU may frend sits, bat hii helps mii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç hatası)."
      },
      {
        "en": "Because of my friend sits, he helps me.",
        "pron": "biKOZ ov may frend sits, hii helps mii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' gereklidir."
      },
      {
        "en": "My friend sits, so he helps me.",
        "pron": "may frend sits, sou hii helps mii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada şaşırtıcı bir zıtlık ('oturmasına rağmen') ifade edilmektedir."
      },
      {
        "en": "Although my friend will sit, he helps me.",
        "pron": "oolDOU may frend vil sit, hii helps mii",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Genel veya şu anki bir durumu anlatırken yan cümlede 'will' kullanılmaz; geniş zaman ('sits') gereklidir."
      },
      {
        "en": "Although my friend sits, he helps me.",
        "pron": "oolDOU may frend sits, hii helps mii",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Although' (-e rağmen) cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the two clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між двома частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Zaman Sırası (before — -den önce)",
    "tr": "Öğretmen dersten önce ne yazar?",
    "ua": "Що вчи́тель пи́ше пе́ред уро́ком?",
    "uaPron": "şço VÇItely PIşe PEred uROkom",
    "correctIndex": 2,
    "options": [
      {
        "en": "What the teacher writes before class?",
        "pron": "vat dı Tİİçır rayts biFOOR kles",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'the teacher' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "What does the teacher writes before class?",
        "pron": "vat daz dı Tİİçır rayts biFOOR kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soruda 'does' yardımcı fiili kullanıldığında ana fiil '-s' eki almaz; 'write' şeklinde yalın kalmalıdır."
      },
      {
        "en": "What does the teacher write before class?",
        "pron": "vat daz dı Tİİçır rayt biFOOR kles",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "What does the teacher write because of class?",
        "pron": "vat daz dı Tİİçır rayt biKOZ ov kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep bildirir; zaman sırası ('dersten önce') için 'before' kullanılmalıdır."
      },
      {
        "en": "What does the teacher write or class?",
        "pron": "vat daz dı Tİİçır rayt oor kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; bir dersten önceki zamanı ifade etmek için 'before' kullanılır."
      }
    ],
    "expTR": "'Before' (-den önce) bir ders veya etkinlikten önceki zamanı gösterir; 3. tekil şahıs Wh- sorularında 'What + does + özne + V1' yapısı kullanılır.",
    "expEN": "'Before' indicates the time prior to a class or event, paired with 'What + does + subject + base verb' for singular third-person questions.",
    "expUA": "'Before' вказує на час перед уроком чи подією, а в питаннях для 3-ї особи однини вживається 'What + does + підмет + дієслово'."
  },
  // ========================================================================
  // A1 SEVİYESİ SORULAR — MİKRO PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sebep Bildirme (because — çünkü)",
    "tr": "Parkı sevdiği için yürür.",
    "ua": "Вона́ гуля́є пі́шки, тому́ що лю́бить парк.",
    "uaPron": "voNA huLYAye PİŞkı, toMU şço LYUbıt park",
    "correctIndex": 2,
    "options": [
      {
        "en": "She walks so she loves the park.",
        "pron": "şii vooks sou şii lavz dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; yürümesinin sebebini ('çünkü parkı seviyor') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "She walks because of she loves the park.",
        "pron": "şii vooks biKOZ ov şii lavz dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca isimlerin önüne gelir; burada özne ve fiili olan tam cümle ('she loves the park') olduğu için 'because' gerekir."
      },
      {
        "en": "She walks because she loves the park.",
        "pron": "şii vooks biKOZ şii lavz dı park",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Because she walks, so she loves the park.",
        "pron": "biKOZ şii vooks, sou şii lavz dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "She walks or she loves the park.",
        "pron": "şii vooks oor şii lavz dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek veya uyarı bildirir; sebep açıklamak için 'because' kullanılır."
      }
    ],
    "expTR": "Özne ve fiili bulunan tam bir yan cümleyle sebep açıklanırken 'because' bağlacı kullanılır.",
    "expEN": "Use 'because' before a full clause (subject + verb) to explain the reason for an action.",
    "expUA": "Перед повним реченням (підмет + присудок) для пояснення причини дії вживається 'because'."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Eşzamanlılık (while — -iken)",
    "tr": "Annem yemek pişirirken erkek kardeşim izler.",
    "ua": "Мій брат ди́виться, по́ки моя́ ма́ма готу́є.",
    "uaPron": "miy brat DIvıtsya, POkı moYA MAma hoTUye",
    "correctIndex": 4,
    "options": [
      {
        "en": "My brother watches while my mother will cook.",
        "pron": "may BRAdır VOçız vayl may MAdır vil kuk",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kesinlikle kullanılmaz; geniş zaman ('cooks') gereklidir."
      },
      {
        "en": "My brother watches so my mother cooks.",
        "pron": "may BRAdır VOçız sou may MAdır kuks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki eylemi ('yemek pişirirken') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "My brother watches because of my mother cooks.",
        "pron": "may BRAdır VOçız biKOZ ov may MAdır kuks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gereklidir."
      },
      {
        "en": "Although my brother watches, but my mother cooks.",
        "pron": "oolDOU may BRAdır VOçız, bat may MAdır kuks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      },
      {
        "en": "My brother watches while my mother cooks.",
        "pron": "may BRAdır VOçız vayl may MAdır kuks",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki eylemi birleştirir ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two actions occurring at the same time and never takes 'will' in the time clause.",
    "expUA": "'While' поєднує дві дії, що відбуваються одночасно, і ніколи не вживається з 'will'."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sonuç Bildirme (so — bu yüzden)",
    "tr": "Babam su istiyor, bu yüzden içiyor.",
    "ua": "Мій та́то хо́че води́, тому́ він п'є.",
    "uaPron": "miy TAto HOçe voDI, toMU vin pye",
    "correctIndex": 1,
    "options": [
      {
        "en": "My father wants water, because he drinks.",
        "pron": "may FAdır vonts VOOtır, biKOZ hii drinks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; su istemesinin sonucunu ('bu yüzden içiyor') bağlamak için 'so' kullanılmalıdır."
      },
      {
        "en": "My father wants water, so he drinks.",
        "pron": "may FAdır vonts VOOtır, sou hii drinks",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Because my father wants water, so he drinks.",
        "pron": "biKOZ may FAdır vonts VOOtır, sou hii drinks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "My father wants water, although he drinks.",
        "pron": "may FAdır vonts VOOtır, oolDOU hii drinks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada doğal bir sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        "en": "My father wants water, until he drinks.",
        "pron": "may FAdır vonts VOOtır, anTİL hii drinks",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; sonuç ifade etmek için 'so' kullanılmalıdır."
      }
    ],
    "expTR": "İlk cümledeki isteğin mantıklı sonucunu ('bu yüzden') ikinci cümleye bağlamak için virgülden sonra 'so' kullanılır.",
    "expEN": "Use 'so' after a comma to connect a desire or need with its natural result.",
    "expUA": "Вживайте 'so' після коми, щоб поєднати бажання чи потребу з її природним результатом."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although — -e rağmen)",
    "tr": "Evde olmasına rağmen çalışıyor.",
    "ua": "Хоча́ вона́ вдо́ма, вона́ працю́є.",
    "uaPron": "hoÇA voNA VDOma, voNA praTSYUye",
    "correctIndex": 0,
    "options": [
      {
        "en": "Although she is home, she works.",
        "pron": "oolDOU şii iz houm, şii vöörks",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although she is home, but she works.",
        "pron": "oolDOU şii iz houm, bat şii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç hatası)."
      },
      {
        "en": "Because of she is home, she works.",
        "pron": "biKOZ ov şii iz houm, şii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' gereklidir."
      },
      {
        "en": "She is home, so she works.",
        "pron": "şii iz houm, sou şii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada zıt bir durum ('evde olmasına rağmen') ifade edilmektedir."
      },
      {
        "en": "Although she will be home, she works.",
        "pron": "oolDOU şii vil bii houm, şii vöörks",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Genel veya şu anki bir durumu anlatırken yan cümlede 'will' kullanılmaz; geniş zaman ('is') gereklidir."
      }
    ],
    "expTR": "'Although' (-e rağmen) cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the two clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між двома частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Zaman Sınırı (until — -e kadar)",
    "tr": "Akşama kadar masada kim bekler?",
    "ua": "Хто чека́є за столо́м до ве́чора?",
    "uaPron": "hto çeKAye za stoLOM do VEçora",
    "correctIndex": 3,
    "options": [
      {
        "en": "Who wait at the table until evening?",
        "pron": "huu veyt et dı TEYbıl anTİL İİVning",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'Who' özne sorusu olarak kullanıldığında Geniş Zamanda fiil 3. tekil şahıs eki ('waits') alır."
      },
      {
        "en": "Who waits at the table until evening will?",
        "pron": "huu veyts et dı TEYbıl anTİL İİVning vil",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacı içeren cümlelerin sonuna 'will' eklenmez."
      },
      {
        "en": "Who waits at the table because of evening?",
        "pron": "huu veyts et dı TEYbıl biKOZ ov İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep bildirir; zaman sınırı ('akşama kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "Who waits at the table until evening?",
        "pron": "huu veyts et dı TEYbıl anTİL İİVning",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Who waits at the table or evening?",
        "pron": "huu veyts et dı TEYbıl oor İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; belirli bir zamana kadar süren eylemi anlatmak için 'until' kullanılır."
      }
    ],
    "expTR": "'Who' özneyi sorduğunda fiil doğrudan tekil çekim ('waits') alır; 'until' (-e kadar) ise eylemin sürdüğü zaman sınırını gösterir.",
    "expEN": "When 'Who' asks about the subject, the verb takes singular agreement ('waits'), while 'until' marks the end point in time.",
    "expUA": "Коли 'Who' запитує про підмет, дієслово вживається в однині ('waits'), а 'until' позначає часову межу дії."
  },
  // ========================================================================
  // A1 SEVİYESİ SORULAR — MİKRO PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Seçenek ve Yönlendirme (or — veya / ya da)",
    "tr": "Arkadaşımı ara veya bugün gel!",
    "ua": "Зателефону́й моє́му дру́гові або́ прийди́ сього́дні!",
    "uaPron": "zatelefoNUY moYEmu DRUhovi aBO prıyDI syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Call my friend, because come today!",
        "pron": "kool may frend, biKOZ kam tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; iki eylem arasında seçenek sunmak için 'or' kullanılmalıdır."
      },
      {
        "en": "Call my friend, so come today!",
        "pron": "kool may frend, sou kam tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; iki alternatif öneri arasında 'or' gereklidir."
      },
      {
        "en": "Call my friend, although come today!",
        "pron": "kool may frend, oolDOU kam tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) tam cümle alır ve zıtlık bildirir; burada 'or' kullanılmalıdır."
      },
      {
        "en": "Call my friend, or come today!",
        "pron": "kool may frend, oor kam tıDEY",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Call my friend, until come today!",
        "pron": "kool may frend, anTİL kam tıDEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; seçenek sunmak için 'or' kullanılır."
      }
    ],
    "expTR": "İki emir veya seçenek arasında alternatif sunarken virgülden sonra 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after a comma to offer an alternative between two commands or choices.",
    "expUA": "Вживайте 'or' після коми, щоб запропонувати вибір між двома діями чи варіантами."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Sırası (after — -den sonra)",
    "tr": "Kahvaltıdan sonra okula giderler.",
    "ua": "Вони́ йдуть до шко́ли пі́сля сніда́нку.",
    "uaPron": "voNI ydut do ŞKOlı PİSlya sniDANku",
    "correctIndex": 0,
    "options": [
      {
        "en": "They go to school after breakfast.",
        "pron": "dey gou tu skuul AFtır BREKfıst",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "They go to school after breakfast will.",
        "pron": "dey gou tu skuul AFtır BREKfıst vil",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' zaman yapısı içeren cümlelerin sonuna 'will' eklenmez; rutin eylemler için Geniş Zaman ('go') kullanılır."
      },
      {
        "en": "They go to school because of breakfast.",
        "pron": "dey gou tu skuul biKOZ ov BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep ('kahvaltı yüzünden') bildirir; zaman sırası ('kahvaltıdan sonra') için 'after' gereklidir."
      },
      {
        "en": "They go to school but breakfast.",
        "pron": "dey gou tu skuul bat BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'but' zıtlık bağlacıdır ve tek başına bir öğün isminin önüne gelmez; burada 'after' kullanılmalıdır."
      },
      {
        "en": "They go to school or breakfast.",
        "pron": "dey gou tu skuul oor BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; eylemin kahvaltıdan sonra gerçekleştiğini anlatmak için 'after' kullanılır."
      }
    ],
    "expTR": "'After' (-den sonra) bir öğün veya olayın bitişinin ardından yapılan eylemi belirtir.",
    "expEN": "'After' shows that an action happens following a meal or event.",
    "expUA": "'After' показує, що дія відбувається після прийому їжі чи події."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sebep Bildirme (because — çünkü)",
    "tr": "Yiyecek istediği için ekmek satın alır.",
    "ua": "Він купу́є хліб, тому́ що хо́че ї́сти.",
    "uaPron": "vin kuPUye hlib, toMU şço HOçe YİStı",
    "correctIndex": 4,
    "options": [
      {
        "en": "He buys bread so he wants food.",
        "pron": "hii bayz bred sou hii vonts fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; ekmek satın almasının sebebini ('çünkü yiyecek istiyor') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "He buys bread because of he wants food.",
        "pron": "hii bayz bred biKOZ ov hii vonts fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca isimlerin önüne gelir; burada özne ve fiili olan tam cümle ('he wants food') olduğu için 'because' gerekir."
      },
      {
        "en": "Because he buys bread, so he wants food.",
        "pron": "biKOZ hii bayz bred, sou hii vonts fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "He buys bread although he wants food.",
        "pron": "hii bayz bred oolDOU hii vonts fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; sebep açıklamak için 'because' kullanılır."
      },
      {
        "en": "He buys bread because he wants food.",
        "pron": "hii bayz bred biKOZ hii vonts fuud",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "Özne ve fiili bulunan tam bir yan cümleyle sebep açıklanırken 'because' bağlacı kullanılır.",
    "expEN": "Use 'because' before a full clause (subject + verb) to state a reason.",
    "expUA": "Перед повним реченням (підмет + присудок) для пояснення причини вживається 'because'."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Eşzamanlılık (while — -iken)",
    "tr": "Çocuk yürürken köpek koşar.",
    "ua": "Соба́ка біжи́ть, по́ки дити́на йде пі́шки.",
    "uaPron": "soBAka biJIT, POkı dıTIna yde PİŞkı",
    "correctIndex": 1,
    "options": [
      {
        "en": "The dog runs while the child will walk.",
        "pron": "dı dog ranz vayl dı çayld vil vook",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kesinlikle kullanılmaz; geniş zaman ('walks') gereklidir."
      },
      {
        "en": "The dog runs while the child walks.",
        "pron": "dı dog ranz vayl dı çayld vooks",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The dog runs so the child walks.",
        "pron": "dı dog ranz sou dı çayld vooks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki eylemi ('yürürken koşar') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "The dog runs because of the child walks.",
        "pron": "dı dog ranz biKOZ ov dı çayld vooks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gereklidir."
      },
      {
        "en": "Although the dog runs, but the child walks.",
        "pron": "oolDOU dı dog ranz, bat dı çayld vooks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki eylemi birleştirir ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions and never takes 'will' in the time clause.",
    "expUA": "'While' поєднує дві одночасні дії й ніколи не вживається з 'will' у підрядному реченні часу."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Zaman Sırası (before — -den önce)",
    "tr": "Öğle yemeğinden önce ne satın alırsın?",
    "ua": "Що ти купу́єш пе́ред обі́дом?",
    "uaPron": "şço tı kuPUyeş PEred oBİdom",
    "correctIndex": 2,
    "options": [
      {
        "en": "What you buy before lunch?",
        "pron": "vat yuu bay biFOOR lanç",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında 'you' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "What do you buy because of lunch?",
        "pron": "vat duu yuu bay biKOZ ov lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep bildirir; zaman sırası ('öğle yemeğinden önce') için 'before' kullanılmalıdır."
      },
      {
        "en": "What do you buy before lunch?",
        "pron": "vat duu yuu bay biFOOR lanç",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "What do you buy or lunch?",
        "pron": "vat duu yuu bay oor lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; bir öğünden önceki zamanı ifade etmek için 'before' kullanılır."
      },
      {
        "en": "What do you buy before lunch will?",
        "pron": "vat duu yuu bay biFOOR lanç vil",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' zaman yapısı içeren cümlelerin sonuna 'will' eklenmez."
      }
    ],
    "expTR": "'Before' (-den önce) bir öğün veya olaydan önceki zamanı gösterir; Geniş Zaman Wh- sorularında 'What + do + özne + V1' yapısı kullanılır.",
    "expEN": "'Before' marks the time prior to a meal or event, paired with 'What + do + subject + base verb' in Present Simple questions.",
    "expUA": "'Before' позначає час перед прийомом їжі чи подією, а в питаннях Present Simple вживається 'What + do + підмет + дієслово'."
  },
  // ========================================================================
  // A1 SEVİYESİ SORULAR — MİKRO PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sebep Bildirme (because — çünkü)",
    "tr": "Kız kardeşim çalışıyor çünkü paraya ihtiyacı var.",
    "ua": "Моя́ сестра́ працю́є, тому́ що їй потрі́бні гро́ші.",
    "uaPron": "moYA sesTRA praTSYUye, toMU şço yiy poTRİBni HROşi",
    "correctIndex": 0,
    "options": [
      {
        "en": "My sister works because she needs money.",
        "pron": "may SİStır vöörks biKOZ şii niidz MAni",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "My sister works so she needs money.",
        "pron": "may SİStır vöörks sou şii niidz MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; çalışmasının sebebini ('çünkü paraya ihtiyacı var') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "My sister works because of she needs money.",
        "pron": "may SİStır vöörks biKOZ ov şii niidz MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca isimlerin önüne gelir; burada özne ve fiili olan tam cümle ('she needs money') olduğu için 'because' gerekir."
      },
      {
        "en": "Because my sister works, so she needs money.",
        "pron": "biKOZ may SİStır vöörks, sou şii niidz MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "My sister works although she needs money.",
        "pron": "may SİStır vöörks oolDOU şii niidz MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; sebep açıklamak için 'because' kullanılır."
      }
    ],
    "expTR": "Özne ve fiili bulunan tam bir yan cümleyle sebep açıklanırken 'because' bağlacı kullanılır.",
    "expEN": "Use 'because' before a full clause (subject + verb) to explain the reason for an action.",
    "expUA": "Перед повним реченням (підмет + присудок) для пояснення причини дії вживається 'because'."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Sınırı (until — -e kadar)",
    "tr": "Annem gelene kadar beklerim.",
    "ua": "Я чека́ю, по́ки не при́йде моя́ ма́ма.",
    "uaPron": "ya çeKAyu, POkı ne PRIYde moYA MAma",
    "correctIndex": 2,
    "options": [
      {
        "en": "I wait until my mother will come.",
        "pron": "ay veyt anTİL may MAdır vil kam",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('comes') gereklidir."
      },
      {
        "en": "I wait because of my mother comes.",
        "pron": "ay veyt biKOZ ov may MAdır kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zaman sınırı ('-e kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "I wait until my mother comes.",
        "pron": "ay veyt anTİL may MAdır kamz",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "I wait or my mother comes.",
        "pron": "ay veyt oor may MAdır kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek veya uyarı bildirir; bir eylemin ne zamana kadar sürdüğünü anlatmak için 'until' kullanılır."
      },
      {
        "en": "Although I wait, but my mother comes.",
        "pron": "oolDOU ay veyt, bat may MAdır kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'Until' (-e kadar) bir eylemin hangi ana kadar sürdüğünü belirtir ve zaman yan cümlesinde asla 'will' almaz; Geniş Zaman ('comes') kullanılır.",
    "expEN": "'Until' marks the point when an action stops and takes the Present Simple ('comes') in the time clause, never 'will'.",
    "expUA": "'Until' вказує на момент завершення дії і вживається з Present Simple ('comes') у підрядному реченні часу, ніколи з 'will'."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Seçenek ve Yönlendirme (or — veya / ya da)",
    "tr": "Çantayı satın al veya eve git!",
    "ua": "Купи́ су́мку або́ йди додо́му!",
    "uaPron": "kuPI SUMku aBO ydı doDOmu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Buy the bag, because go home!",
        "pron": "bay dı beg, biKOZ gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; iki eylem arasında seçenek sunmak için 'or' kullanılmalıdır."
      },
      {
        "en": "Buy the bag, so go home!",
        "pron": "bay dı beg, sou gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; iki alternatif emir arasında 'or' gereklidir."
      },
      {
        "en": "Buy the bag, although go home!",
        "pron": "bay dı beg, oolDOU gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) tam cümle alır ve zıtlık bildirir; burada 'or' kullanılmalıdır."
      },
      {
        "en": "Buy the bag, until go home!",
        "pron": "bay dı beg, anTİL gou houm",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; seçenek sunmak için 'or' kullanılır."
      },
      {
        "en": "Buy the bag, or go home!",
        "pron": "bay dı beg, oor gou houm",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "İki emir veya eylem arasında alternatif sunarken virgülden sonra 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after a comma to offer an alternative between two commands or actions.",
    "expUA": "Вживайте 'or' після коми, щоб запропонувати вибір між двома командами чи діями."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although — -e rağmen)",
    "tr": "Kız kardeşim okumasına rağmen erkek kardeşim uyur.",
    "ua": "Хоча́ моя́ сестра́ чита́є, мій брат спить.",
    "uaPron": "hoÇA moYA sesTRA çıTAye, miy brat spıt",
    "correctIndex": 1,
    "options": [
      {
        "en": "Although my sister reads, but my brother sleeps.",
        "pron": "oolDOU may SİStır riidz, bat may BRAdır sliipts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç hatası)."
      },
      {
        "en": "Although my sister reads, my brother sleeps.",
        "pron": "oolDOU may SİStır riidz, may BRAdır sliipts",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Because of my sister reads, my brother sleeps.",
        "pron": "biKOZ ov may SİStır riidz, may BRAdır sliipts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' gereklidir."
      },
      {
        "en": "My sister reads, so my brother sleeps.",
        "pron": "may SİStır riidz, sou may BRAdır sliipts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada iki kişinin zıt eylemleri ('okumasına rağmen uyur') karşılaştırılmaktadır."
      },
      {
        "en": "Although my sister will read, my brother sleeps.",
        "pron": "oolDOU may SİStır vil riid, may BRAdır sliipts",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Genel veya şu anki bir durumu anlatırken yan cümlede 'will' kullanılmaz; geniş zaman ('reads') gereklidir."
      }
    ],
    "expTR": "'Although' (-e rağmen) cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the two clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між двома частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlılık (while — -iken)",
    "tr": "Ders çalışırken ne içersin?",
    "ua": "Що ти п'єш, по́ки вчи́шся?",
    "uaPron": "şço tı pyeş, POkı VÇIşsya",
    "correctIndex": 3,
    "options": [
      {
        "en": "What you drink while you study?",
        "pron": "vat yuu drink vayl yuu STAdi",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında 'you' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "What do you drink while you will study?",
        "pron": "vat duu yuu drink vayl yuu vil STAdi",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('study') gereklidir."
      },
      {
        "en": "What do you drink so you study?",
        "pron": "vat duu yuu drink sou yuu STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki eylemi ('ders çalışırken') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "What do you drink while you study?",
        "pron": "vat duu yuu drink vayl yuu STAdi",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "What do you drink because of you study?",
        "pron": "vat duu yuu drink biKOZ ov yuu STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' kullanılır."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki eylemi birleştirir ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions and never takes 'will' in the time clause.",
    "expUA": "'While' поєднує дві одночасні дії й ніколи не вживається з 'will' у підрядному реченні часу."
  },
  // ========================================================================
  // A1 SEVİYESİ SORULAR — MİKRO PAKET 10 (SORULAR: 46 - 50 / A1 FİNAL)
  // ========================================================================
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sonuç Bildirme (so — bu yüzden)",
    "tr": "Bir araba istiyor, bu yüzden çalışıyor.",
    "ua": "Він хо́че маши́ну, тому́ працю́є.",
    "uaPron": "vin HOçe maŞInu, toMU praTSYUye",
    "correctIndex": 2,
    "options": [
      {
        "en": "He wants a car, because he works.",
        "pron": "hii vonts e kar, biKOZ hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; araba istemesinin sonucunu ('bu yüzden çalışıyor') bağlamak için 'so' kullanılmalıdır."
      },
      {
        "en": "Because he wants a car, so he works.",
        "pron": "biKOZ hii vonts e kar, sou hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "He wants a car, so he works.",
        "pron": "hii vonts e kar, sou hii vöörks",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "He wants a car, although he works.",
        "pron": "hii vonts e kar, oolDOU hii vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada doğal bir sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        "en": "He wants a car, until he works.",
        "pron": "hii vonts e kar, anTİL hii vöörks",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; sonuç ifade etmek için 'so' kullanılmalıdır."
      }
    ],
    "expTR": "İlk cümledeki isteğin mantıklı sonucunu ('bu yüzden') ikinci cümleye bağlamak için virgülden sonra 'so' kullanılır.",
    "expEN": "Use 'so' after a comma to connect a desire or goal with its logical result.",
    "expUA": "Вживайте 'so' після коми, щоб поєднати бажання чи мету з їхнім логічним результатом."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Sırası (after — -den sonra)",
    "tr": "Okuldan sonra evi temizleriz.",
    "ua": "Ми прибира́ємо буди́нок пі́сля шко́ли.",
    "uaPron": "mı prıbıRAyemo buDInok PİSlya ŞKOlı",
    "correctIndex": 0,
    "options": [
      {
        "en": "We clean the house after school.",
        "pron": "vii kliin dı haus AFtır skuul",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "We clean the house after school will.",
        "pron": "vii kliin dı haus AFtır skuul vil",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' zaman yapısı içeren cümlelerin sonuna 'will' eklenmez; rutin eylemler için Geniş Zaman ('clean') kullanılır."
      },
      {
        "en": "We clean the house because of school.",
        "pron": "vii kliin dı haus biKOZ ov skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep ('okul yüzünden') bildirir; zaman sırası ('okuldan sonra') için 'after' gereklidir."
      },
      {
        "en": "We clean the house but school.",
        "pron": "vii kliin dı haus bat skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'but' zıtlık bağlacıdır ve tek başına bir mekan isminin önüne gelmez; burada 'after' kullanılmalıdır."
      },
      {
        "en": "We clean the house or school.",
        "pron": "vii kliin dı haus oor skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; eylemin okuldan sonra yapıldığını anlatmak için 'after' kullanılır."
      }
    ],
    "expTR": "'After' (-den sonra) bir etkinlik veya zaman diliminin bitişinin ardından yapılan eylemi belirtir.",
    "expEN": "'After' shows that an action happens following an event or time period.",
    "expUA": "'After' показує, що дія відбувається після певної події чи часу."
  },
  {
    "level": "A1",
    "sentenceType": "REASON_RESULT",
    "category": "Sebep Bildirme (because — çünkü)",
    "tr": "Eve yürüyoruz çünkü suya ihtiyacımız var.",
    "ua": "Ми йдемо́ додо́му пі́шки, тому́ що нам потрі́бна вода́.",
    "uaPron": "mı ydeMO doDOmu PİŞkı, toMU şço nam poTRİBna voDA",
    "correctIndex": 4,
    "options": [
      {
        "en": "We walk home so we need water.",
        "pron": "vii vook houm sou vii niid VOOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; eve yürümenin sebebini ('çünkü suya ihtiyacımız var') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "We walk home because of we need water.",
        "pron": "vii vook houm biKOZ ov vii niid VOOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca isimlerin önüne gelir; burada özne ve fiili olan tam cümle ('we need water') olduğu için 'because' gerekir."
      },
      {
        "en": "Because we walk home, so we need water.",
        "pron": "biKOZ vii vook houm, sou vii niid VOOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "We walk home although we need water.",
        "pron": "vii vook houm oolDOU vii niid VOOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; sebep açıklamak için 'because' kullanılır."
      },
      {
        "en": "We walk home because we need water.",
        "pron": "vii vook houm biKOZ vii niid VOOtır",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "Özne ve fiili bulunan tam bir yan cümleyle sebep açıklanırken 'because' bağlacı kullanılır.",
    "expEN": "Use 'because' before a full clause (subject + verb) to explain the reason for an action.",
    "expUA": "Перед повним реченням (підмет + присудок) для пояснення причини дії вживається 'because'."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although — -e rağmen)",
    "tr": "Çalışmama rağmen her gün ders çalışırım.",
    "ua": "Хоча́ я працю́ю, я вчу́ся щодня́.",
    "uaPron": "hoÇA ya praTSYUyu, ya VÇUsya şçodNYA",
    "correctIndex": 1,
    "options": [
      {
        "en": "Although I work, but I study every day.",
        "pron": "oolDOU ay vöörk, bat ay STAdi EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç hatası)."
      },
      {
        "en": "Although I work, I study every day.",
        "pron": "oolDOU ay vöörk, ay STAdi EVri dey",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Because of I work, I study every day.",
        "pron": "biKOZ ov ay vöörk, ay STAdi EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' gereklidir."
      },
      {
        "en": "I work, so I study every day.",
        "pron": "ay vöörk, sou ay STAdi EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada iki yoğun uğraş arasındaki zıtlık ('çalışmama rağmen') vurgulanmaktadır."
      },
      {
        "en": "Although I will work, I study every day.",
        "pron": "oolDOU ay vil vöörk, ay STAdi EVri dey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Genel alışkanlıkları anlatırken yan cümlede 'will' kullanılmaz; geniş zaman ('work') gereklidir."
      }
    ],
    "expTR": "'Although' (-e rağmen) cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the two clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між двома частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "A1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Zaman Sırası (before — -den önce)",
    "tr": "Okuldan önce ne yersin?",
    "ua": "Що ти їси́ пе́ред шко́лою?",
    "uaPron": "şço tı yıSI PEred ŞKOloyu",
    "correctIndex": 3,
    "options": [
      {
        "en": "What you eat before school?",
        "pron": "vat yuu iit biFOOR skuul",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında 'you' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "What do you eat because of school?",
        "pron": "vat duu yuu iit biKOZ ov skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' sebep bildirir; zaman sırası ('okuldan önce') için 'before' kullanılmalıdır."
      },
      {
        "en": "What do you eat or school?",
        "pron": "vat duu yuu iit oor skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek bildirir; okuldan önceki zaman dilimini sormak için 'before' kullanılır."
      },
      {
        "en": "What do you eat before school?",
        "pron": "vat duu yuu iit biFOOR skuul",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "What do you eat before school will?",
        "pron": "vat duu yuu iit biFOOR skuul vil",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' zaman yapısı içeren cümlelerin sonuna 'will' eklenmez."
      }
    ],
    "expTR": "'Before' (-den önce) bir etkinlikten önceki zamanı gösterir; Geniş Zaman Wh- sorularında 'What + do + özne + V1' yapısı kullanılır.",
    "expEN": "'Before' indicates the time prior to an event, paired with 'What + do + subject + base verb' in Present Simple questions.",
    "expUA": "'Before' вказує на час перед подією, а в питаннях Present Simple вживається 'What + do + підмет + дієслово'."
  },
  // ========================================================================
  // A2 SEVİYESİ SORULAR — MİKRO PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Turist yağmur yüzünden otelde kaldı.",
    "ua": "Тури́ст залиши́вся в готе́лі че́рез дощ.",
    "uaPron": "tuRIST zalıŞIVsya v hoTEli ÇErez doşç",
    "correctIndex": 1,
    "options": [
      {
        "en": "The tourist stayed at the hotel because the rain.",
        "pron": "dı TUrist steyd et dı houTEL biKOZ dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the rain' (yağmur) fiilsiz bir isim öbeğidir; tek başına isimlerin önünde 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "The tourist stayed at the hotel because of the rain.",
        "pron": "dı TUrist steyd et dı houTEL biKOZ ov dı reyn",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "The tourist stayed at the hotel so the rain.",
        "pron": "dı TUrist steyd et dı houTEL sou dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "The tourist stayed at the hotel although the rain.",
        "pron": "dı TUrist steyd et dı houTEL oolDOU dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir."
      },
      {
        "en": "Because of the tourist stayed at the hotel, it rained.",
        "pron": "biKOZ ov dı TUrist steyd et dı houTEL, it reynd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('the tourist stayed...') önüne gelemez ve sebep-sonuç yönü ters kurulmuştur."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim veya isim öbeği ('the rain') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the rain') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('the rain') без дієслова."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although vs. but)",
    "tr": "Restoran kapalı olmasına rağmen annem ve babam evde akşam yemeği pişirdi.",
    "ua": "Хоча́ рестора́н був зачи́нений, мої́ батьки́ приготува́ли вече́рю вдо́ма.",
    "uaPron": "hoÇA restoRAN buv zaÇInenıy, moYİ batKI prıhotuVAlı veÇEryu VDOma",
    "correctIndex": 3,
    "options": [
      {
        "en": "Although the restaurant was closed, but my parents cooked dinner at home.",
        "pron": "oolDOU dı REStırant vaz klouzd, bat may PERınts kukt Dİnır et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of the restaurant was closed, my parents cooked dinner at home.",
        "pron": "biKOZ ov dı REStırant vaz klouzd, may PERınts kukt Dİnır et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin önüne gelemez ve sebep bildirir; zıtlık için 'Although' kullanılmalıdır."
      },
      {
        "en": "The restaurant was closed, until my parents cooked dinner at home.",
        "pron": "dı REStırant vaz klouzd, anTİL may PERınts kukt Dİnır et houm",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada şaşırtıcı bir zıtlık ('-e rağmen') ifade edilmektedir."
      },
      {
        "en": "Although the restaurant was closed, my parents cooked dinner at home.",
        "pron": "oolDOU dı REStırant vaz klouzd, may PERınts kukt Dİnır et houm",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although the restaurant will be closed, my parents cooked dinner at home.",
        "pron": "oolDOU dı REStırant vil bii klouzd, may PERınts kukt Dİnır et houm",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will be' gelecek zaman kipi kullanılmaz; 'was' gereklidir."
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; asla 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між частинами ставиться лише кома — слово 'but' додавати заборонено."
  },
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "Bavulunu bugün hazırla, yoksa pasaportunu unutacaksın!",
    "ua": "Збери́ свою́ валі́зу сього́дні, іна́кше ти забу́деш свій па́спорт!",
    "uaPron": "zbeRI svoYU vaLİzu syoHODni, iNAKşe tı zaBUdeş sviy PASport",
    "correctIndex": 0,
    "options": [
      {
        "en": "Pack your suitcase today, or you will forget your passport!",
        "pron": "pek yor SUUTkeys tıDEY, oor yuu vil fırGET yor PASport",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Pack your suitcase today, because you will forget your passport!",
        "pron": "pek yor SUUTkeys tıDEY, biKOZ yuu vil fırGET yor PASport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Pack your suitcase today, so you will forget your passport!",
        "pron": "pek yor SUUTkeys tıDEY, sou yuu vil fırGET yor PASport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('bavulu hazırla bu yüzden unutacaksın' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Pack your suitcase today, although you will forget your passport!",
        "pron": "pek yor SUUTkeys tıDEY, oolDOU yuu vil fırGET yor PASport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Pack your suitcase today, until you will forget your passport!",
        "pron": "pek yor SUUTkeys tıDEY, anTİL yuu vil fırGET yor PASport",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      }
    ],
    "expTR": "Bir emir veya tavsiye cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the advice is ignored.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — varır varmaz)",
    "tr": "Şoför havaalanına varır varmaz bize mesaj atacak.",
    "ua": "Воді́й напи́ше нам, що́йно прибу́де в аеропо́рт.",
    "uaPron": "voDİY naPIşe nam, ŞÇOYno prıBUde v aeroPORT",
    "correctIndex": 4,
    "options": [
      {
        "en": "The driver will text us as soon as he will arrive at the airport.",
        "pron": "dı DRAYvır vil tekst as ez suun ez hii vil ıRAYV et dı EERport",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('arrives') gereklidir."
      },
      {
        "en": "The driver will text us because of he arrives at the airport.",
        "pron": "dı DRAYvır vil tekst as biKOZ ov hii ıRAYVZ et dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; anlık zaman uyumu ('varır varmaz') için 'as soon as' kullanılmalıdır."
      },
      {
        "en": "The driver will text us or he arrives at the airport.",
        "pron": "dı DRAYvır vil tekst as oor hii ıRAYVZ et dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek veya uyarı bildirir; zaman sıralaması için 'as soon as' gereklidir."
      },
      {
        "en": "Although the driver will text us, but he arrives at the airport.",
        "pron": "oolDOU dı DRAYvır vil tekst as, bat hii ıRAYVZ et dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      },
      {
        "en": "The driver will text us as soon as he arrives at the airport.",
        "pron": "dı DRAYvır vil tekst as ez suun ez hii ıRAYVZ et dı EERport",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'As soon as' (-er -mez) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('arrives') kullanılır.",
    "expEN": "Never use 'will' after 'as soon as'; use the Present Simple ('arrives') even when referring to the future.",
    "expUA": "Ніколи не вживайте 'will' після 'as soon as' — навіть для майбутнього часу використовуйте Present Simple ('arrives')."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Sen ödev yaparken oda arkadaşın neden film izliyor?",
    "ua": "Чому́ твій сусі́д по кімна́ті ди́виться фільм, по́ки ти ро́биш дома́шнє завда́ння?",
    "uaPron": "çoMU tviy suSİD po kimNAti DIvıtsya film, POkı tı RObış doMAŞnye zavDANnya",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why does your roommate watch a movie so you do homework?",
        "pron": "vay daz yor RUUMmeyt voç e MUUvi sou yuu duu HOUMvöörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; iki kişinin aynı andaki farklı eylemlerini kıyaslarken ('sen ödev yaparken') 'while' kullanılmalıdır."
      },
      {
        "en": "Why your roommate watches a movie while you do homework?",
        "pron": "vay yor RUUMmeyt VOçız e MUUvi vayl yuu duu HOUMvöörk",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- soru cümlesinde tekil 'your roommate' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "Why does your roommate watch a movie while you do homework?",
        "pron": "vay daz yor RUUMmeyt voç e MUUvi vayl yuu duu HOUMvöörk",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why does your roommate watch a movie while you will do homework?",
        "pron": "vay daz yor RUUMmeyt voç e MUUvi vayl yuu vil duu HOUMvöörk",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('do') gereklidir."
      },
      {
        "en": "Why does your roommate watch a movie because of you do homework?",
        "pron": "vay daz yor RUUMmeyt voç e MUUvi biKOZ ov yuu duu HOUMvöörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "İki farklı kişinin aynı andaki eylemlerini kıyaslarken sonuç bağlacı 'so' yerine eşzamanlılık ve zıtlık bildiren 'while' kullanılır.",
    "expEN": "Use 'while' instead of 'so' to compare two different actions happening at the same time.",
    "expUA": "Вживайте 'while' замість 'so', щоб порівняти дві різні дії, що відбуваються одночасно."
  },
  // ========================================================================
  // A2 SEVİYESİ SORULAR — MİKRO PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Kuzenim dün bir sağlık sorunu yüzünden yatak odasında dinlendi.",
    "ua": "Мій двою́рідний брат учо́ра відпочива́в у спа́льні че́рез пробле́му зі здоро́в'ям.",
    "uaPron": "miy dvoYUrıdnıy brat uÇOra vidpoçıVAV u SPALni ÇErez probLEmu zi zdoROvyam",
    "correctIndex": 3,
    "options": [
      {
        "en": "My cousin rested in the bedroom yesterday because a health problem.",
        "pron": "may KAzın REStıd in dı BEDruum YEStırdey biKOZ e helt PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'a health problem' (bir sağlık sorunu) fiilsiz bir isim grubudur; tek başına isim öbeklerinden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "My cousin rested in the bedroom yesterday so a health problem.",
        "pron": "may KAzın REStıd in dı BEDruum YEStırdey sou e helt PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "My cousin rested in the bedroom yesterday although a health problem.",
        "pron": "may KAzın REStıd in dı BEDruum YEStırdey oolDOU e helt PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "My cousin rested in the bedroom yesterday because of a health problem.",
        "pron": "may KAzın REStıd in dı BEDruum YEStırdey biKOZ ov e helt PRABlım",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Because of my cousin rested in the bedroom yesterday, he had a health problem.",
        "pron": "biKOZ ov may KAzın REStıd in dı BEDruum YEStırdey, hii hed e helt PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('my cousin rested...') önüne gelemez ve sebep-sonuç yönü ters kurulmuştur."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('a health problem') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('a health problem') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменниковою групою ('a health problem') без дієслова."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although vs. but)",
    "tr": "Amcam metro biletini kaybetmesine rağmen ceketinde para buldu.",
    "ua": "Хоча́ мій дя́дько загуби́в квито́к на метро́, він знайшо́в гро́ші у свої́й ку́ртці.",
    "uaPron": "hoÇA miy DYADko zahuBIV kvıTOK na metRO, vin znayŞOV HROşi u svoYİY KURTtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Although my uncle lost his subway ticket, he found money in his jacket.",
        "pron": "oolDOU may ANkıl lost hiz SABvey Tİkıt, hii faund MAni in hiz CEkıt",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although my uncle lost his subway ticket, but he found money in his jacket.",
        "pron": "oolDOU may ANkıl lost hiz SABvey Tİkıt, bat hii faund MAni in hiz CEkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of my uncle lost his subway ticket, he found money in his jacket.",
        "pron": "biKOZ ov may ANkıl lost hiz SABvey Tİkıt, hii faund MAni in hiz CEkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' kullanılmalıdır."
      },
      {
        "en": "My uncle lost his subway ticket, until he found money in his jacket.",
        "pron": "may ANkıl lost hiz SABvey Tİkıt, anTİL hii faund MAni in hiz CEkıt",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada şaşırtıcı bir zıtlık ('-mesine rağmen') ifade edilmektedir."
      },
      {
        "en": "Although my uncle will lose his subway ticket, he found money in his jacket.",
        "pron": "oolDOU may ANkıl vil luuz hiz SABvey Tİkıt, hii faund MAni in hiz CEkıt",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will lose' gelecek zaman kipi kullanılmaz; geçmiş zaman ('lost') gereklidir."
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; asla 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the two clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між частинами ставиться лише кома — слово 'but' додавати заборонено."
  },
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Sonuç Bildirme (so vs. because)",
    "tr": "Teyzem herkesi doğum günü partisine davet etti, bu yüzden mutfakta yiyecek hazırladı.",
    "ua": "Моя́ ті́тка запроси́ла всіх на свій день наро́дження, тому́ приготува́ла ї́жу на ку́хні.",
    "uaPron": "moYA TİTka zaproSIla vsih na sviy deny naRODjennya, toMU prıhotuVAla Yİju na KUHni",
    "correctIndex": 4,
    "options": [
      {
        "en": "My aunt invited everybody to her birthday party, because she prepared food in the kitchen.",
        "pron": "may ent inVAYtıd EVribadi tu hör BÖÖRTdey PARti, biKOZ şii priPERD fuud in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; misafir davet etmesinin sonucunu ('bu yüzden yiyecek hazırladı') bağlamak için 'so' kullanılmalıdır."
      },
      {
        "en": "Because my aunt invited everybody to her birthday party, so she prepared food in the kitchen.",
        "pron": "biKOZ may ent inVAYtıd EVribadi tu hör BÖÖRTdey PARti, sou şii priPERD fuud in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "My aunt invited everybody to her birthday party, although she prepared food in the kitchen.",
        "pron": "may ent inVAYtıd EVribadi tu hör BÖÖRTdey PARti, oolDOU şii priPERD fuud in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada doğal bir sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        "en": "My aunt invited everybody to her birthday party, or she prepared food in the kitchen.",
        "pron": "may ent inVAYtıd EVribadi tu hör BÖÖRTdey PARti, oor şii priPERD fuud in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; mantıklı sonucu bağlamak için 'so' kullanılır."
      },
      {
        "en": "My aunt invited everybody to her birthday party, so she prepared food in the kitchen.",
        "pron": "may ent inVAYtıd EVribadi tu hör BÖÖRTdey PARti, sou şii priPERD fuud in dı Kİçın",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "İlk cümledeki olayın mantıklı sonucunu ('bu yüzden') ikinci cümleye bağlamak için virgülden sonra 'so' kullanılır.",
    "expEN": "Use 'so' after a comma to connect an event with its logical result.",
    "expUA": "Вживайте 'so' після коми, щоб поєднати подію з її логічним результатом."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (until — -e kadar)",
    "tr": "Misafirler, garson öğle yemeğini getirene kadar kafede sohbet edecekler.",
    "ua": "Го́сті спілкува́тимуться в кафе́, по́ки офіціа́нт не принесе́ обі́д.",
    "uaPron": "HOSti spilkuVAtımutsya v kaFE, POkı ofitsiANT ne prıneSE oBİD",
    "correctIndex": 1,
    "options": [
      {
        "en": "The guests will chat at the cafe until the waiter will bring lunch.",
        "pron": "dı gests vil çet et dı kaFEY anTİL dı VEYtır vil bring lanç",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('brings') gereklidir."
      },
      {
        "en": "The guests will chat at the cafe until the waiter brings lunch.",
        "pron": "dı gests vil çet et dı kaFEY anTİL dı VEYtır bringz lanç",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The guests will chat at the cafe because of the waiter brings lunch.",
        "pron": "dı gests vil çet et dı kaFEY biKOZ ov dı VEYtır bringz lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; süreklilik bitişi ('-e kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "The guests will chat at the cafe or the waiter brings lunch.",
        "pron": "dı gests vil çet et dı kaFEY oor dı VEYtır bringz lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya seçenek bildirir; zaman sınırı bildirmek için 'until' gereklidir."
      },
      {
        "en": "Although the guests will chat at the cafe, but the waiter brings lunch.",
        "pron": "oolDOU dı gests vil çet et dı kaFEY, bat dı VEYtır bringz lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'Until' (-e kadar) zaman bağlacından sonra gelecek zaman anlamı olsa bile kesinlikle 'will' kullanılmaz; Present Simple ('brings') kullanılır.",
    "expEN": "Never use 'will' after 'until'; use the Present Simple ('brings') when referring to a future endpoint.",
    "expUA": "Ніколи не вживайте 'will' після 'until' — для майбутнього часу використовуйте Present Simple ('brings')."
  },
  // ========================================================================
  // A2 SEVİYESİ SORULAR — MİKRO PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Annem ve babam kar yüzünden oturma odasında kaldı.",
    "ua": "Мої́ батьки́ залиши́лися у віта́льні че́рез сніг.",
    "uaPron": "moYİ batKI zalıŞIlısya u viTALni ÇErez snih",
    "correctIndex": 2,
    "options": [
      {
        "en": "My parents stayed in the living room because the snow.",
        "pron": "may PERınts steyd in dı Lİving ruum biKOZ dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the snow' (kar) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "My parents stayed in the living room so the snow.",
        "pron": "may PERınts steyd in dı Lİving ruum sou dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "My parents stayed in the living room because of the snow.",
        "pron": "may PERınts steyd in dı Lİving ruum biKOZ ov dı snou",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "My parents stayed in the living room although the snow.",
        "pron": "may PERınts steyd in dı Lİving ruum oolDOU dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of my parents stayed in the living room, it snowed.",
        "pron": "biKOZ ov may PERınts steyd in dı Lİving ruum, it snoud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('my parents stayed...') önüne gelemez ve sebep-sonuç yönü ters kurulmuştur."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the snow') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the snow') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('the snow') без дієслова."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although vs. but)",
    "tr": "Oda arkadaşımın sınavı olmasına rağmen bir oyun oynadı.",
    "ua": "Хоча́ в мого́ сусі́да по кімна́ті був і́спит, він грав у гру.",
    "uaPron": "hoÇA v moHO suSİda po kimNAti buv İSpıt, vin hrav u hru",
    "correctIndex": 4,
    "options": [
      {
        "en": "Although my roommate had an exam, but he played a game.",
        "pron": "oolDOU may RUUMmeyt hed en igZEM, bat hii pleyd e geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of my roommate had an exam, he played a game.",
        "pron": "biKOZ ov may RUUMmeyt hed en igZEM, hii pleyd e geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' kullanılmalıdır."
      },
      {
        "en": "My roommate had an exam, until he played a game.",
        "pron": "may RUUMmeyt hed en igZEM, anTİL hii pleyd e geym",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada şaşırtıcı bir zıtlık ('-masına rağmen') ifade edilmektedir."
      },
      {
        "en": "Although my roommate will have an exam, he played a game.",
        "pron": "oolDOU may RUUMmeyt vil hev en igZEM, hii pleyd e geym",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will have' gelecek zaman kipi kullanılmaz; geçmiş zaman ('had') gereklidir."
      },
      {
        "en": "Although my roommate had an exam, he played a game.",
        "pron": "oolDOU may RUUMmeyt hed en igZEM, hii pleyd e geym",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; asla 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між частинами ставиться лише кома — слово 'but' додавати заборонено."
  },
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "Ödevini şimdi bitir, yoksa oyun için zamanın olmayacak!",
    "ua": "Закінчи́ дома́шнє завда́ння за́раз, іна́кше у те́бе не бу́де ча́су на гру!",
    "uaPron": "zakinÇI doMAŞnye zavDANnya ZAraz, iNAKşe u TEbe ne BUde ÇAsu na hru",
    "correctIndex": 1,
    "options": [
      {
        "en": "Finish your homework now, because you will not have time for the game!",
        "pron": "Fİniş yor HOUMvöörk nau, biKOZ yuu vil nat hev taym foor dı geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Finish your homework now, or you will not have time for the game!",
        "pron": "Fİniş yor HOUMvöörk nau, oor yuu vil nat hev taym foor dı geym",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Finish your homework now, so you will not have time for the game!",
        "pron": "Fİniş yor HOUMvöörk nau, sou yuu vil nat hev taym foor dı geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('ödevini bitir bu yüzden zamanın olmayacak' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Finish your homework now, although you will not have time for the game!",
        "pron": "Fİniş yor HOUMvöörk nau, oolDOU yuu vil nat hev taym foor dı geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Finish your homework now, until you will not have time for the game!",
        "pron": "Fİniş yor HOUMvöörk nau, anTİL yuu vil nat hev taym foor dı geym",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      }
    ],
    "expTR": "Bir emir veya tavsiye cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the advice is not followed.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — gelir gelmez)",
    "tr": "Otobüs gelir gelmez daireden ayrılacağız.",
    "ua": "Ми ви́йдемо з кварти́ри, що́йно приї́де авто́бус.",
    "uaPron": "mı VIydemo z kvarTIrı, ŞÇOYno prıYİde avTObus",
    "correctIndex": 3,
    "options": [
      {
        "en": "We will leave the apartment as soon as the bus will arrive.",
        "pron": "vii vil liiv di ıPARTmınt ez suun ez dı bas vil ıRAYV",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('arrives') gereklidir."
      },
      {
        "en": "We will leave the apartment because of the bus arrives.",
        "pron": "vii vil liiv di ıPARTmınt biKOZ ov dı bas ıRAYVZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; anlık zaman uyumu ('gelir gelmez') için 'as soon as' kullanılmalıdır."
      },
      {
        "en": "We will leave the apartment or the bus arrives.",
        "pron": "vii vil liiv di ıPARTmınt oor dı bas ıRAYVZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' seçenek veya uyarı bildirir; zaman sıralaması için 'as soon as' gereklidir."
      },
      {
        "en": "We will leave the apartment as soon as the bus arrives.",
        "pron": "vii vil liiv di ıPARTmınt ez suun ez dı bas ıRAYVZ",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although we will leave the apartment, but the bus arrives.",
        "pron": "oolDOU vii vil liiv di ıPARTmınt, bat dı bas ıRAYVZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'As soon as' (-er -mez) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('arrives') kullanılır.",
    "expEN": "Never use 'will' after 'as soon as'; use the Present Simple ('arrives') even when referring to the future.",
    "expUA": "Ніколи не вживайте 'will' після 'as soon as' — навіть для майбутнього часу використовуйте Present Simple ('arrives')."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Amcan dinlenirken teyzen neden yüzüyor?",
    "ua": "Чому́ твоя́ ті́тка пла́ває, по́ки твій дя́дько відпочива́є?",
    "uaPron": "çoMU tvoYA TİTka PLAvaYe, POkı tviy DYADko vidpoçıVAye",
    "correctIndex": 0,
    "options": [
      {
        "en": "Why does your aunt swim while your uncle rests?",
        "pron": "vay daz yor ent svim vayl yor ANkıl rests",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why does your aunt swim so your uncle rests?",
        "pron": "vay daz yor ent svim sou yor ANkıl rests",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı eylemi ('amcan dinlenirken') kıyaslamak için 'while' kullanılmalıdır."
      },
      {
        "en": "Why your aunt swims while your uncle rests?",
        "pron": "vay yor ent svimz vayl yor ANkıl rests",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'your aunt' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "Why does your aunt swim while your uncle will rest?",
        "pron": "vay daz yor ent svim vayl yor ANkıl vil rest",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('rests') gereklidir."
      },
      {
        "en": "Why does your aunt swim because of your uncle rests?",
        "pron": "vay daz yor ent svim biKOZ ov yor ANkıl rests",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve ardından 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // A2 SEVİYESİ SORULAR — MİKRO PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Herkes hava yüzünden tren garında bekledi.",
    "ua": "Усі́ чека́ли на залізни́чному вокза́лі че́рез пого́ду.",
    "uaPron": "uSİ çeKAlı na zalizNIÇnomu vokZAli ÇErez poHOdu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Everybody waited at the train station because the weather.",
        "pron": "EVribadi VEYtıd et dı treyn STEYşın biKOZ dı VEdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the weather' (hava) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "Everybody waited at the train station so the weather.",
        "pron": "EVribadi VEYtıd et dı treyn STEYşın sou dı VEdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "Everybody waited at the train station although the weather.",
        "pron": "EVribadi VEYtıd et dı treyn STEYşın oolDOU dı VEdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of everybody waited at the train station, the weather was bad.",
        "pron": "biKOZ ov EVribadi VEYtıd et dı treyn STEYşın, dı VEdır vaz bed",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('everybody waited...') önüne gelemez."
      },
      {
        "en": "Everybody waited at the train station because of the weather.",
        "pron": "EVribadi VEYtıd et dı treyn STEYşın biKOZ ov dı VEdır",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the weather') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the weather') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('the weather') без дієслова."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although vs. but)",
    "tr": "Market kapalı olmasına rağmen annem bir kafeden ekmek satın aldı.",
    "ua": "Хоча́ продукти́вний магази́н був зачи́нений, моя́ ма́ма купи́ла хліб у кафе́.",
    "uaPron": "hoÇA produkTIVnıy mahaZIN buv zaÇInenıy, moYA MAma kuPIla hlib u kaFE",
    "correctIndex": 1,
    "options": [
      {
        "en": "Although the grocery store was closed, but my mother bought bread at a cafe.",
        "pron": "oolDOU dı GROUsıri stoor vaz klouzd, bat may MAdır boot bred et e kaFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Although the grocery store was closed, my mother bought bread at a cafe.",
        "pron": "oolDOU dı GROUsıri stoor vaz klouzd, may MAdır boot bred et e kaFEY",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Because of the grocery store was closed, my mother bought bread at a cafe.",
        "pron": "biKOZ ov dı GROUsıri stoor vaz klouzd, may MAdır boot bred et e kaFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' kullanılmalıdır."
      },
      {
        "en": "The grocery store was closed, until my mother bought bread at a cafe.",
        "pron": "dı GROUsıri stoor vaz klouzd, anTİL may MAdır boot bred et e kaFEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada şaşırtıcı bir zıtlık ('-masına rağmen') ifade edilmektedir."
      },
      {
        "en": "Although the grocery store will be closed, my mother bought bread at a cafe.",
        "pron": "oolDOU dı GROUsıri stoor vil bii klouzd, may MAdır boot bred et e kaFEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will be' gelecek zaman kipi kullanılmaz; geçmiş zaman ('was') gereklidir."
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; asla 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між частинами ставиться лише кома — слово 'but' додавати заборонено."
  },
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "Paranı bugün biriktir, yoksa tatil için bilet satın alamayacaksın!",
    "ua": "Заоща́джуй свої́ гро́ші сього́дні, іна́кше ти не ку́пиш квито́к на відпу́стку!",
    "uaPron": "zaoŞÇADjuy svoYİ HROşi syoHODni, iNAKşe tı ne KUpış kvıTOK na vidPUSTku",
    "correctIndex": 3,
    "options": [
      {
        "en": "Save your money today, because you will not buy a ticket for the vacation!",
        "pron": "seyv yor MAni tıDEY, biKOZ yuu vil nat bay e Tİkıt foor dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Save your money today, so you will not buy a ticket for the vacation!",
        "pron": "seyv yor MAni tıDEY, sou yuu vil nat bay e Tİkıt foor dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('paranı biriktir bu yüzden bilet alamayacaksın' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Save your money today, although you will not buy a ticket for the vacation!",
        "pron": "seyv yor MAni tıDEY, oolDOU yuu vil nat bay e Tİkıt foor dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Save your money today, or you will not buy a ticket for the vacation!",
        "pron": "seyv yor MAni tıDEY, oor yuu vil nat bay e Tİkıt foor dı veyKEYşın",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Save your money today, until you will not buy a ticket for the vacation!",
        "pron": "seyv yor MAni tıDEY, anTİL yuu vil nat bay e Tİkıt foor dı veyKEYşın",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      }
    ],
    "expTR": "Bir emir veya tavsiye cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the advice is not followed.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (until — -e kadar)",
    "tr": "Kasiyer herkes ödeme yapana kadar süpermarkette kalacak.",
    "ua": "Каси́р залиша́тиметься в суперма́ркеті, по́ки всі не запла́тять.",
    "uaPron": "kaSIR zalıŞAtımetsya v superMARketi, POkı vsi ne zaPLAtyat",
    "correctIndex": 0,
    "options": [
      {
        "en": "The cashier will stay at the supermarket until everybody pays.",
        "pron": "dı keŞİİR vil stey et dı SUUpırmarkıt anTİL EVribadi peyz",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The cashier will stay at the supermarket until everybody will pay.",
        "pron": "dı keŞİİR vil stey et dı SUUpırmarkıt anTİL EVribadi vil pey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('pays') gereklidir."
      },
      {
        "en": "The cashier will stay at the supermarket because of everybody pays.",
        "pron": "dı keŞİİR vil stey et dı SUUpırmarkıt biKOZ ov EVribadi peyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; süreklilik bitişi ('-e kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "The cashier will stay at the supermarket or everybody pays.",
        "pron": "dı keŞİİR vil stey et dı SUUpırmarkıt oor EVribadi peyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya seçenek bildirir; zaman sınırı bildirmek için 'until' gereklidir."
      },
      {
        "en": "Although the cashier will stay at the supermarket, but everybody pays.",
        "pron": "oolDOU dı keŞİİR vil stey et dı SUUpırmarkıt, bat EVribadi peyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'Until' (-e kadar) zaman bağlacından sonra gelecek zaman anlamı olsa bile kesinlikle 'will' kullanılmaz; Present Simple ('pays') kullanılır.",
    "expEN": "Never use 'will' after 'until'; use the Present Simple ('pays') when referring to a future endpoint.",
    "expUA": "Ніколи не вживайте 'will' після 'until' — для майбутнього часу використовуйте Present Simple ('pays')."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Zaman Sırası (before — -meden önce)",
    "tr": "Annen ve baban seyahat etmeden önce arkadaşlarıyla nerede buluşurlar?",
    "ua": "Де твої́ батьки́ зустріча́ються зі свої́ми дру́зями пе́ред ти́м, як подорожува́ти?",
    "uaPron": "de tvoYİ batKI zustriÇAyutsya zi svoYİmı DRUzyamı PEred tım, yak podorojuVAtı",
    "correctIndex": 2,
    "options": [
      {
        "en": "Where your parents meet their friends before they travel?",
        "pron": "veer yor PERınts miit deer frendz biFOOR dey TREvıl",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında çoğul 'your parents' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "Where do your parents meet their friends before they will travel?",
        "pron": "veer duu yor PERınts miit deer frendz biFOOR dey vil TREvıl",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' zaman bağlacından hemen sonra 'will' yardımcı fiili kesinlikle kullanılmaz; geniş zaman ('travel') gereklidir."
      },
      {
        "en": "Where do your parents meet their friends before they travel?",
        "pron": "veer duu yor PERınts miit deer frendz biFOOR dey TREvıl",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Where do your parents meet their friends so they travel?",
        "pron": "veer duu yor PERınts miit deer frendz sou dey TREvıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; iki eylem arasındaki zaman sırasını ('-meden önce') göstermek için 'before' kullanılmalıdır."
      },
      {
        "en": "Where do your parents meet their friends because of they travel?",
        "pron": "veer duu yor PERınts miit deer frendz biKOZ ov dey TREvıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zaman sıralaması için 'before' kullanılır."
      }
    ],
    "expTR": "'Before' (-meden önce) iki eylem arasındaki sıralamayı gösterir ve yan cümlede 'will' yerine her zaman geniş zaman ('travel') alır.",
    "expEN": "'Before' shows sequence in time and always takes the Present Simple ('travel') in the time clause, never 'will'.",
    "expUA": "'Before' показує послідовність у часі й завжди вживається з Present Simple ('travel'), ніколи з 'will'."
  },
  // ========================================================================
  // A2 SEVİYESİ SORULAR — MİKRO PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Sonuç Bildirme (so vs. because)",
    "tr": "Komşum arabasını tamir etti, bu yüzden sinemaya arabayla gittik.",
    "ua": "Мій сусі́д полаго́див свою́ маши́ну, тому́ ми пої́хали в кінотеа́тр.",
    "uaPron": "miy suSİD polaHOdıv svoYU maŞInu, toMU mı poYİhalı v kinoteATR",
    "correctIndex": 1,
    "options": [
      {
        "en": "My neighbor fixed his car, because we drove to the movie theater.",
        "pron": "may NEYbır fikst hiz kar, biKOZ vii drouv tu dı MUUvi Tİİıtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; arabanın tamir edilmesinin sonucunu ('bu yüzden sinemaya gittik') bağlamak için 'so' kullanılmalıdır."
      },
      {
        "en": "My neighbor fixed his car, so we drove to the movie theater.",
        "pron": "may NEYbır fikst hiz kar, sou vii drouv tu dı MUUvi Tİİıtır",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Because my neighbor fixed his car, so we drove to the movie theater.",
        "pron": "biKOZ may NEYbır fikst hiz kar, sou vii drouv tu dı MUUvi Tİİıtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "My neighbor fixed his car, although we drove to the movie theater.",
        "pron": "may NEYbır fikst hiz kar, oolDOU vii drouv tu dı MUUvi Tİİıtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada doğal bir sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        "en": "My neighbor fixed his car, until we drove to the movie theater.",
        "pron": "may NEYbır fikst hiz kar, anTİL vii drouv tu dı MUUvi Tİİıtır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; sonuç ifade etmek için 'so' kullanılmalıdır."
      }
    ],
    "expTR": "İlk cümledeki eylemin mantıklı sonucunu ('bu yüzden') ikinci cümleye bağlamak için virgülden sonra 'so' kullanılır.",
    "expEN": "Use 'so' after a comma to connect an action with its logical result.",
    "expUA": "Вживайте 'so' після коми, щоб поєднати дію з її логічним результатом."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although vs. but)",
    "tr": "Dün yağmur yağmasına rağmen kuzenim ofise yürüdü.",
    "ua": "Хоча́ вчо́ра йшов дощ, мій двою́рідний брат пішо́в до о́фісу пі́шки.",
    "uaPron": "hoÇA vÇOra yşov doşç, miy dvoYUrıdnıy brat piŞOV do Ofisu PİŞkı",
    "correctIndex": 3,
    "options": [
      {
        "en": "Although it rained yesterday, but my cousin walked to the office.",
        "pron": "oolDOU it reynd YEStırdey, bat may KAzın vookt tu di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of it rained yesterday, my cousin walked to the office.",
        "pron": "biKOZ ov it reynd YEStırdey, may KAzın vookt tu di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('it rained yesterday') önüne gelemez ve sebep bildirir; zıtlık için 'Although' kullanılmalıdır."
      },
      {
        "en": "It rained yesterday, until my cousin walked to the office.",
        "pron": "it reynd YEStırdey, anTİL may KAzın vookt tu di Ofıs",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada şaşırtıcı bir zıtlık ('yağmur yağmasına rağmen') ifade edilmektedir."
      },
      {
        "en": "Although it rained yesterday, my cousin walked to the office.",
        "pron": "oolDOU it reynd YEStırdey, may KAzın vookt tu di Ofıs",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although it will rain yesterday, my cousin walked to the office.",
        "pron": "oolDOU it vil reyn YEStırdey, may KAzın vookt tu di Ofıs",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman bildirdiği için 'will rain' kullanılmaz; geçmiş zaman ('rained') gereklidir."
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; asla 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між частинами ставиться лише кома — слово 'but' додавати заборонено."
  },
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Tam Cümleyle Sebep Bildirme (because vs. because of)",
    "tr": "Bir misafirin sağlık sorunu olduğu için birisi hemşireyi aradı.",
    "ua": "Хтось зателефонува́в медсестрі́, тому́ що в го́стя ви́никла пробле́ма зі здоро́в'ям.",
    "uaPron": "htos zatelefonuVAV medsesTRİ, toMU şço v HOStya VInıkla probLEma zi zdoROvyam",
    "correctIndex": 0,
    "options": [
      {
        "en": "Someone called the nurse because a guest had a health problem.",
        "pron": "SAMvan koold dı nöörs biKOZ e gest hed e helt PRABlım",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Someone called the nurse because of a guest had a health problem.",
        "pron": "SAMvan koold dı nöörs biKOZ ov e gest hed e helt PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca fiilsiz isim gruplarının önüne gelir; burada özne ve fiili olan tam cümle ('a guest had...') olduğu için 'because' gerekir."
      },
      {
        "en": "Someone called the nurse so a guest had a health problem.",
        "pron": "SAMvan koold dı nöörs sou e gest hed e helt PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; hemşirenin aranma sebebini açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "Because someone called the nurse, so a guest had a health problem.",
        "pron": "biKOZ SAMvan koold dı nöörs, sou e gest hed e helt PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Someone called the nurse although a guest had a health problem.",
        "pron": "SAMvan koold dı nöörs oolDOU e gest hed e helt PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; sebep açıklamak için 'because' kullanılır."
      }
    ],
    "expTR": "Boşluktan sonra özne ve fiili bulunan tam bir yan cümle ('a guest had a health problem') geliyorsa 'because of' değil 'because' kullanılır.",
    "expEN": "Use 'because' (not 'because of') when followed by a complete clause containing a subject and verb.",
    "expUA": "Вживайте 'because' (а не 'because of'), коли далі йде повне речення з підметом і присудком."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — alır almaz)",
    "tr": "Oda arkadaşım bavulunu alır almaz bir mesaj gönderecek.",
    "ua": "Мій сусі́д по кімна́ті наді́шле повідо́млення, що́йно отри́має свою́ валі́зу.",
    "uaPron": "miy suSİD po kimNAti naDİŞle poviDOMlennya, ŞÇOYno otRImaye svoYU vaLİzu",
    "correctIndex": 4,
    "options": [
      {
        "en": "My roommate will send a message as soon as he will get his suitcase.",
        "pron": "may RUUMmeyt vil send e MEsıc ez suun ez hii vil get hiz SUUTkeys",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('gets') gereklidir."
      },
      {
        "en": "My roommate will send a message because of he gets his suitcase.",
        "pron": "may RUUMmeyt vil send e MEsıc biKOZ ov hii gets hiz SUUTkeys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; anlık zaman uyumu ('alır almaz') için 'as soon as' kullanılmalıdır."
      },
      {
        "en": "My roommate will send a message or he gets his suitcase.",
        "pron": "may RUUMmeyt vil send e MEsıc oor hii gets hiz SUUTkeys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; zaman sıralaması için 'as soon as' gereklidir."
      },
      {
        "en": "Although my roommate will send a message, but he gets his suitcase.",
        "pron": "oolDOU may RUUMmeyt vil send e MEsıc, bat hii gets hiz SUUTkeys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      },
      {
        "en": "My roommate will send a message as soon as he gets his suitcase.",
        "pron": "may RUUMmeyt vil send e MEsıc ez suun ez hii gets hiz SUUTkeys",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'As soon as' (-er -mez) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('gets') kullanılır.",
    "expEN": "Never use 'will' after 'as soon as'; use the Present Simple ('gets') even when referring to a future action.",
    "expUA": "Ніколи не вживайте 'will' після 'as soon as' — навіть для майбутньої дії використовуйте Present Simple ('gets')."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlılık (while vs. so)",
    "tr": "Kız kardeşin oturma odasını temizlerken hangi şarkıyı dinler?",
    "ua": "Яку́ пі́сню слу́хає твоя́ сестра́, по́ки прибира́є у віта́льні?",
    "uaPron": "yaKU PİSnyu SLUhaye tvoYA sesTRA, POkı prıbıRAye u viTALni",
    "correctIndex": 2,
    "options": [
      {
        "en": "What song your sister listens to while she cleans the living room?",
        "pron": "vat song yor SİStır Lİsınz tu vayl şii kliinz dı Lİving ruum",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'your sister' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "What song does your sister listen to so she cleans the living room?",
        "pron": "vat song daz yor SİStır Lİsın tu sou şii kliinz dı Lİving ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki eylemi ('temizlerken dinler') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "What song does your sister listen to while she cleans the living room?",
        "pron": "vat song daz yor SİStır Lİsın tu vayl şii kliinz dı Lİving ruum",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "What song does your sister listen to while she will clean the living room?",
        "pron": "vat song daz yor SİStır Lİsın tu vayl şii vil kliin dı Lİving ruum",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('cleans') gereklidir."
      },
      {
        "en": "What song does your sister listen to because of she cleans the living room?",
        "pron": "vat song daz yor SİStır Lİsın tu biKOZ ov şii kliinz dı Lİving ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki eylemi birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // A2 SEVİYESİ SORULAR — MİKRO PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Amcam tatil yüzünden annemi ve babamı ziyaret etti.",
    "ua": "Мій дя́дько відві́дав мої́х батькі́в че́рез свя́то.",
    "uaPron": "miy DYADko vidVİdav moYİH batKİV ÇErez SVYAto",
    "correctIndex": 3,
    "options": [
      {
        "en": "My uncle visited my parents because the holiday.",
        "pron": "may ANkıl Vİzıtıd may PERınts biKOZ dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the holiday' (tatil) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "My uncle visited my parents so the holiday.",
        "pron": "may ANkıl Vİzıtıd may PERınts sou dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "My uncle visited my parents although the holiday.",
        "pron": "may ANkıl Vİzıtıd may PERınts oolDOU dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "My uncle visited my parents because of the holiday.",
        "pron": "may ANkıl Vİzıtıd may PERınts biKOZ ov dı HAlıdey",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Because of my uncle visited my parents, it was a holiday.",
        "pron": "biKOZ ov may ANkıl Vİzıtıd may PERınts, it vaz e HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('my uncle visited...') önüne gelemez ve sebep-sonuç yönü ters kurulmuştur."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the holiday') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the holiday') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('the holiday') без дієслова."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although vs. but)",
    "tr": "Turist ceketini unutmasına rağmen parkta yürüdü.",
    "ua": "Хоча́ тури́ст забу́в свою́ ку́ртку, він гуля́в у па́рку.",
    "uaPron": "hoÇA tuRIST zaBUV svoYU KURTku, vin huLYAV u PARku",
    "correctIndex": 0,
    "options": [
      {
        "en": "Although the tourist forgot his jacket, he walked in the park.",
        "pron": "oolDOU dı TUrist fırGAT hiz CEkıt, hii vookt in dı park",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although the tourist forgot his jacket, but he walked in the park.",
        "pron": "oolDOU dı TUrist fırGAT hiz CEkıt, bat hii vookt in dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of the tourist forgot his jacket, he walked in the park.",
        "pron": "biKOZ ov dı TUrist fırGAT hiz CEkıt, hii vookt in dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' kullanılmalıdır."
      },
      {
        "en": "The tourist forgot his jacket, until he walked in the park.",
        "pron": "dı TUrist fırGAT hiz CEkıt, anTİL hii vookt in dı park",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada şaşırtıcı bir zıtlık ('-masına rağmen') ifade edilmektedir."
      },
      {
        "en": "Although the tourist will forget his jacket, he walked in the park.",
        "pron": "oolDOU dı TUrist vil fırGET hiz CEkıt, hii vookt in dı park",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will forget' gelecek zaman kipi kullanılmaz; geçmiş zaman ('forgot') gereklidir."
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; asla 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між частинами ставиться лише кома — слово 'but' додавати заборонено."
  },
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "Bugün pasaportunu hatırla, yoksa seyahat edemeyeceksin!",
    "ua": "Не забу́дь свій па́спорт сього́дні, іна́кше ти не подорожува́тимеш!",
    "uaPron": "ne zaBUD sviy PASport syoHODni, iNAKşe tı ne podorojuVAtımeş",
    "correctIndex": 4,
    "options": [
      {
        "en": "Remember your passport today, because you will not travel!",
        "pron": "riMEMbır yor PASport tıDEY, biKOZ yuu vil nat TREvıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Remember your passport today, so you will not travel!",
        "pron": "riMEMbır yor PASport tıDEY, sou yuu vil nat TREvıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('pasaportunu hatırla bu yüzden seyahat edemeyeceksin' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Remember your passport today, although you will not travel!",
        "pron": "riMEMbır yor PASport tıDEY, oolDOU yuu vil nat TREvıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Remember your passport today, until you will not travel!",
        "pron": "riMEMbır yor PASport tıDEY, anTİL yuu vil nat TREvıl",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      },
      {
        "en": "Remember your passport today, or you will not travel!",
        "pron": "riMEMbır yor PASport tıDEY, oor yuu vil nat TREvıl",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir emir veya hatırlatma cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the instruction is ignored.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (until — -e kadar)",
    "tr": "Teyzem eve gelene kadar kimse akşam yemeği yemeyecek.",
    "ua": "Ніхто́ не вече́рятиме, по́ки моя́ ті́тка не при́йде додо́му.",
    "uaPron": "nihTO ne veÇEryatıme, POkı moYA TİTka ne PRIYde doDOmu",
    "correctIndex": 1,
    "options": [
      {
        "en": "Nobody will eat dinner until my aunt will arrive at the house.",
        "pron": "NOUbadi vil iit Dİnır anTİL may ent vil ıRAYV et dı haus",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('arrives') gereklidir."
      },
      {
        "en": "Nobody will eat dinner until my aunt arrives at the house.",
        "pron": "NOUbadi vil iit Dİnır anTİL may ent ıRAYVZ et dı haus",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Nobody will eat dinner because of my aunt arrives at the house.",
        "pron": "NOUbadi vil iit Dİnır biKOZ ov may ent ıRAYVZ et dı haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; süreklilik bitişi ('-e kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "Nobody will eat dinner or my aunt arrives at the house.",
        "pron": "NOUbadi vil iit Dİnır oor may ent ıRAYVZ et dı haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya seçenek bildirir; zaman sınırı bildirmek için 'until' gereklidir."
      },
      {
        "en": "Although nobody will eat dinner, but my aunt arrives at the house.",
        "pron": "oolDOU NOUbadi vil iit Dİnır, bat may ent ıRAYVZ et dı haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'Until' (-e kadar) zaman bağlacından sonra gelecek zaman anlamı olsa bile kesinlikle 'will' kullanılmaz; Present Simple ('arrives') kullanılır.",
    "expEN": "Never use 'will' after 'until'; use the Present Simple ('arrives') even when referring to a future endpoint.",
    "expUA": "Ніколи не вживайте 'will' після 'until' — для майбутнього часу використовуйте Present Simple ('arrives')."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Sen kıyafetleri yıkarken oda arkadaşın ne pişiriyor?",
    "ua": "Що готу́є твій сусі́д по кімна́ті, по́ки ти пере́ш о́дяг?",
    "uaPron": "şço hoTUye tviy suSİD po kimNAti, POkı tı peREŞ Odyah",
    "correctIndex": 2,
    "options": [
      {
        "en": "What your roommate cooks while you wash the clothes?",
        "pron": "vat yor RUUMmeyt kuks vayl yuu voş dı kloudz",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'your roommate' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "What does your roommate cook so you wash the clothes?",
        "pron": "vat daz yor RUUMmeyt kuk sou yuu voş dı kloudz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı eylemi ('sen kıyafetleri yıkarken') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "What does your roommate cook while you wash the clothes?",
        "pron": "vat daz yor RUUMmeyt kuk vayl yuu voş dı kloudz",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "What does your roommate cook while you will wash the clothes?",
        "pron": "vat daz yor RUUMmeyt kuk vayl yuu vil voş dı kloudz",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('wash') gereklidir."
      },
      {
        "en": "What does your roommate cook because of you wash the clothes?",
        "pron": "vat daz yor RUUMmeyt kuk biKOZ ov yuu voş dı kloudz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // A2 SEVİYESİ SORULAR — MİKRO PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Kuzenim zaman yüzünden taksiyle gitmedi.",
    "ua": "Мій двою́рідний брат не пої́хав таксі́ че́рез час.",
    "uaPron": "miy dvoYUrıdnıy brat ne poYİhav takSİ ÇErez ças",
    "correctIndex": 1,
    "options": [
      {
        "en": "My cousin did not take a taxi because the time.",
        "pron": "may KAzın did nat teyk e TEKsi biKOZ dı taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the time' (zaman) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "My cousin did not take a taxi because of the time.",
        "pron": "may KAzın did nat teyk e TEKsi biKOZ ov dı taym",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "My cousin did not take a taxi so the time.",
        "pron": "may KAzın did nat teyk e TEKsi sou dı taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "My cousin did not take a taxi although the time.",
        "pron": "may KAzın did nat teyk e TEKsi oolDOU dı taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of my cousin did not take a taxi, he had time.",
        "pron": "biKOZ ov may KAzın did nat teyk e TEKsi, hii hed taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('my cousin did not take...') önüne gelemez."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the time') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the time') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('the time') без дієслова."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although vs. but)",
    "tr": "Yemek zor olmasına rağmen herkes mutfakta yeni bir fikir denedi.",
    "ua": "Хоча́ стра́ва була́ складно́ю, усі́ спро́бували нову́ іде́ю на ку́хні.",
    "uaPron": "hoÇA STRAva buLA skladNOyu, uSİ SPRObuvalı noVU iDEyu na KUHni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Although the food was hard, but everybody tried a new idea in the kitchen.",
        "pron": "oolDOU dı fuud vaz hard, bat EVribadi trayd e nyuu ayDİa in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of the food was hard, everybody tried a new idea in the kitchen.",
        "pron": "biKOZ ov dı fuud vaz hard, EVribadi trayd e nyuu ayDİa in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' kullanılmalıdır."
      },
      {
        "en": "The food was hard, until everybody tried a new idea in the kitchen.",
        "pron": "dı fuud vaz hard, anTİL EVribadi trayd e nyuu ayDİa in dı Kİçın",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada şaşırtıcı bir zıtlık ('-masına rağmen') ifade edilmektedir."
      },
      {
        "en": "Although the food will be hard, everybody tried a new idea in the kitchen.",
        "pron": "oolDOU dı fuud vil bii hard, EVribadi trayd e nyuu ayDİa in dı Kİçın",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will be' gelecek zaman kipi kullanılmaz; geçmiş zaman ('was') gereklidir."
      },
      {
        "en": "Although the food was hard, everybody tried a new idea in the kitchen.",
        "pron": "oolDOU dı fuud vaz hard, EVribadi trayd e nyuu ayDİa in dı Kİçın",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; asla 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між частинами ставиться лише кома — слово 'but' додавати заборонено."
  },
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "Mektubu şimdi gönder, yoksa doğum gününden önce ulaşmayacak!",
    "ua": "Надішли́ листа́ за́раз, іна́кше він не при́йде до дня наро́дження!",
    "uaPron": "nadiŞLI lısTA ZAraz, iNAKşe vin ne PRIYde do dnya naRODjennya",
    "correctIndex": 2,
    "options": [
      {
        "en": "Send the letter now, because it will not arrive before the birthday!",
        "pron": "send dı LEtır nau, biKOZ it vil nat ıRAYV biFOOR dı BÖÖRTdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Send the letter now, so it will not arrive before the birthday!",
        "pron": "send dı LEtır nau, sou it vil nat ıRAYV biFOOR dı BÖÖRTdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('mektubu gönder bu yüzden ulaşmayacak' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Send the letter now, or it will not arrive before the birthday!",
        "pron": "send dı LEtır nau, oor it vil nat ıRAYV biFOOR dı BÖÖRTdey",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Send the letter now, although it will not arrive before the birthday!",
        "pron": "send dı LEtır nau, oolDOU it vil nat ıRAYV biFOOR dı BÖÖRTdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Send the letter now, until it will not arrive before the birthday!",
        "pron": "send dı LEtır nau, anTİL it vil nat ıRAYV biFOOR dı BÖÖRTdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      }
    ],
    "expTR": "Bir emir cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the instruction is ignored.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — bitirir bitirmez)",
    "tr": "Öğretmen testi bitirir bitirmez öğrenciler bahçede konuşacaklar.",
    "ua": "У́чні спілкува́тимуться в садку́, що́йно вчи́тель закінчи́ть тест.",
    "uaPron": "UÇni spilkuVAtımutsya v sadKU, ŞÇOYno VÇItely zakinÇIT test",
    "correctIndex": 0,
    "options": [
      {
        "en": "The students will talk in the garden as soon as the teacher finishes the test.",
        "pron": "dı STYUUdınts vil took in dı GARdın ez suun ez dı Tİİçır Fİnişız dı test",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The students will talk in the garden as soon as the teacher will finish the test.",
        "pron": "dı STYUUdınts vil took in dı GARdın ez suun ez dı Tİİçır vil Fİniş dı test",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('finishes') gereklidir."
      },
      {
        "en": "The students will talk in the garden because of the teacher finishes the test.",
        "pron": "dı STYUUdınts vil took in dı GARdın biKOZ ov dı Tİİçır Fİnişız dı test",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; anlık zaman uyumu ('bitirir bitirmez') için 'as soon as' kullanılmalıdır."
      },
      {
        "en": "The students will talk in the garden or the teacher finishes the test.",
        "pron": "dı STYUUdınts vil took in dı GARdın oor dı Tİİçır Fİnişız dı test",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya seçenek bildirir; zaman sıralaması için 'as soon as' gereklidir."
      },
      {
        "en": "Although the students will talk in the garden, but the teacher finishes the test.",
        "pron": "oolDOU dı STYUUdınts vil took in dı GARdın, bat dı Tİİçır Fİnişız dı test",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'As soon as' (-er -mez) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('finishes') kullanılır.",
    "expEN": "Never use 'will' after 'as soon as'; use the Present Simple ('finishes') even when referring to a future action.",
    "expUA": "Ніколи не вживайте 'will' після 'as soon as' — навіть для майбутньої дії використовуйте Present Simple ('finishes')."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Kardeşin restoran için yemek sipariş ederken sen neden para biriktiriyorsun?",
    "ua": "Чому́ ти заоща́джуєш гро́ші, по́ки твій брат замовля́є ї́жу в рестора́н?",
    "uaPron": "çoMU tı zaoŞÇADjuyeş HROşi, POkı tviy brat zamovLYAye Yİju v restoRAN",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why you save money while your brother orders food for the restaurant?",
        "pron": "vay yuu seyv MAni vayl yor BRAdır OORdırz fuud foor dı REStırant",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında 'you' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "Why do you save money so your brother orders food for the restaurant?",
        "pron": "vay duu yuu seyv MAni sou yor BRAdır OORdırz fuud foor dı REStırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı eylemi ('kardeşin sipariş ederken') kıyaslamak için 'while' kullanılmalıdır."
      },
      {
        "en": "Why do you save money while your brother will order food for the restaurant?",
        "pron": "vay duu yuu seyv MAni vayl yor BRAdır vil OORdır fuud foor dı REStırant",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('orders') gereklidir."
      },
      {
        "en": "Why do you save money while your brother orders food for the restaurant?",
        "pron": "vay duu yuu seyv MAni vayl yor BRAdır OORdırz fuud foor dı REStırant",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why do you save money because of your brother orders food for the restaurant?",
        "pron": "vay duu yuu seyv MAni biKOZ ov yor BRAdır OORdırz fuud foor dı REStırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // A2 SEVİYESİ SORULAR — MİKRO PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
  // ========================================================================
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Şoför kar yüzünden otobüsü durdurdu.",
    "ua": "Воді́й зупини́в авто́бус че́рез сніг.",
    "uaPron": "voDİY zupıNIV avTObus ÇErez snih",
    "correctIndex": 4,
    "options": [
      {
        "en": "The driver stopped the bus because the snow.",
        "pron": "dı DRAYvır stapt dı bas biKOZ dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the snow' (kar) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "The driver stopped the bus so the snow.",
        "pron": "dı DRAYvır stapt dı bas sou dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "The driver stopped the bus although the snow.",
        "pron": "dı DRAYvır stapt dı bas oolDOU dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of the driver stopped the bus, it snowed.",
        "pron": "biKOZ ov dı DRAYvır stapt dı bas, it snoud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('the driver stopped...') önüne gelemez ve sebep-sonuç yönü ters kurulmuştur."
      },
      {
        "en": "The driver stopped the bus because of the snow.",
        "pron": "dı DRAYvır stapt dı bas biKOZ ov dı snou",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the snow') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the snow') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('the snow') без дієслова."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although vs. but)",
    "tr": "Teyzemin telefonuyla ilgili bir sorunu olmasına rağmen mesajıma cevap verdi.",
    "ua": "Хоча́ в моє́ї ті́тки була́ пробле́ма з телефо́ном, вона́ відповіла́ на моє́ повідо́млення.",
    "uaPron": "hoÇA v moYEyi TİTki buLA probLEma z teleFOnom, voNA vidpoviLA na moYE poviDOMlennya",
    "correctIndex": 0,
    "options": [
      {
        "en": "Although my aunt had a problem with her phone, she answered my message.",
        "pron": "oolDOU may ent hed e PRABlım vit hör foun, şii ENsırd may MEsıc",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although my aunt had a problem with her phone, but she answered my message.",
        "pron": "oolDOU may ent hed e PRABlım vit hör foun, bat şii ENsırd may MEsıc",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of my aunt had a problem with her phone, she answered my message.",
        "pron": "biKOZ ov may ent hed e PRABlım vit hör foun, şii ENsırd may MEsıc",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' kullanılmalıdır."
      },
      {
        "en": "My aunt had a problem with her phone, until she answered my message.",
        "pron": "may ent hed e PRABlım vit hör foun, anTİL şii ENsırd may MEsıc",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada şaşırtıcı bir zıtlık ('-masına rağmen') ifade edilmektedir."
      },
      {
        "en": "Although my aunt will have a problem with her phone, she answered my message.",
        "pron": "oolDOU may ent vil hev e PRABlım vit hör foun, şii ENsırd may MEsıc",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will have' gelecek zaman kipi kullanılmaz; geçmiş zaman ('had') gereklidir."
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; asla 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між частинами ставиться лише кома — слово 'but' додавати заборонено."
  },
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "Bugün ayakkabılarını çantana koy, yoksa onları kaybedeceksin!",
    "ua": "Поклади́ своє́ взуття́ в су́мку сього́дні, іна́кше ти загу́биш його́!",
    "uaPron": "poklaDI svoYE vzutTYA v SUMku syoHODni, iNAKşe tı zaHUbış yoHO",
    "correctIndex": 2,
    "options": [
      {
        "en": "Put your shoes in your bag today, because you will lose them!",
        "pron": "put yor şuuz in yor beg tıDEY, biKOZ yuu vil luuz dem",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Put your shoes in your bag today, so you will lose them!",
        "pron": "put yor şuuz in yor beg tıDEY, sou yuu vil luuz dem",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('ayakkabılarını çantaya koy bu yüzden kaybedeceksin' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Put your shoes in your bag today, or you will lose them!",
        "pron": "put yor şuuz in yor beg tıDEY, oor yuu vil luuz dem",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Put your shoes in your bag today, although you will lose them!",
        "pron": "put yor şuuz in yor beg tıDEY, oolDOU yuu vil luuz dem",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Put your shoes in your bag today, until you will lose them!",
        "pron": "put yor şuuz in yor beg tıDEY, anTİL yuu vil luuz dem",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      }
    ],
    "expTR": "Bir emir veya uyarı cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the instruction is ignored.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — gelir gelmez)",
    "tr": "Misafirler gelir gelmez partiyi başlatacağız.",
    "ua": "Ми розпочне́мо вечі́рку, що́йно прибу́дуть го́сті.",
    "uaPron": "mı rozpoçNEmo veÇİRku, ŞÇOYno prıBUdut HOSti",
    "correctIndex": 1,
    "options": [
      {
        "en": "We will start the party as soon as the guests will arrive.",
        "pron": "vii vil start dı PARti ez suun ez dı gests vil ıRAYV",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('arrive') gereklidir."
      },
      {
        "en": "We will start the party as soon as the guests arrive.",
        "pron": "vii vil start dı PARti ez suun ez dı gests ıRAYV",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "We will start the party because of the guests arrive.",
        "pron": "vii vil start dı PARti biKOZ ov dı gests ıRAYV",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; anlık zaman uyumu ('gelir gelmez') için 'as soon as' kullanılmalıdır."
      },
      {
        "en": "We will start the party or the guests arrive.",
        "pron": "vii vil start dı PARti oor dı gests ıRAYV",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya seçenek bildirir; zaman sıralaması için 'as soon as' gereklidir."
      },
      {
        "en": "Although we will start the party, but the guests arrive.",
        "pron": "oolDOU vii vil start dı PARti, bat dı gests ıRAYV",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'As soon as' (-er -mez) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('arrive') kullanılır.",
    "expEN": "Never use 'will' after 'as soon as'; use the Present Simple ('arrive') even when referring to a future event.",
    "expUA": "Ніколи не вживайте 'will' після 'as soon as' — навіть для майбутньої події використовуйте Present Simple ('arrive')."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlılık (while vs. so)",
    "tr": "Çocuk uyurken hemşire doktorla ne zaman konuşur?",
    "ua": "Коли́ медсестра́ розмовля́є з лі́карем, по́ки дити́на спить?",
    "uaPron": "koLI medsesTRA rozmovLYAye z Lİkarem, POkı dıTIna spıt",
    "correctIndex": 3,
    "options": [
      {
        "en": "When the nurse talks to the doctor while the child sleeps?",
        "pron": "ven dı nöörs tooks tu dı DAKtır vayl dı çayld sliipts",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'the nurse' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "When does the nurse talk to the doctor so the child sleeps?",
        "pron": "ven daz dı nöörs took tu dı DAKtır sou dı çayld sliipts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı durumu ('çocuk uyurken') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "When does the nurse talk to the doctor while the child will sleep?",
        "pron": "ven daz dı nöörs took tu dı DAKtır vayl dı çayld vil sliip",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('sleeps') gereklidir."
      },
      {
        "en": "When does the nurse talk to the doctor while the child sleeps?",
        "pron": "ven daz dı nöörs took tu dı DAKtır vayl dı çayld sliipts",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "When does the nurse talk to the doctor because of the child sleeps?",
        "pron": "ven daz dı nöörs took tu dı DAKtır biKOZ ov dı çayld sliipts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki eylemi birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // A2 SEVİYESİ SORULAR — MİKRO PAKET 10 (SORULAR: 46 - 50 / A2 FİNAL)
  // ========================================================================
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Teyzem işi yüzünden şehre taşındı.",
    "ua": "Моя́ ті́тка переї́хала в мі́сто че́рез свою́ робо́ту.",
    "uaPron": "moYA TİTka pereYİhala v MİSto ÇErez svoYU roBOtu",
    "correctIndex": 2,
    "options": [
      {
        "en": "My aunt moved to the city because her job.",
        "pron": "may ent muuvd tu dı Sİti biKOZ hör cab",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'her job' (işi) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "My aunt moved to the city so her job.",
        "pron": "may ent muuvd tu dı Sİti sou hör cab",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "My aunt moved to the city because of her job.",
        "pron": "may ent muuvd tu dı Sİti biKOZ ov hör cab",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "My aunt moved to the city although her job.",
        "pron": "may ent muuvd tu dı Sİti oolDOU hör cab",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of my aunt moved to the city, she had a job.",
        "pron": "biKOZ ov may ent muuvd tu dı Sİti, şii hed e cab",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('my aunt moved...') önüne gelemez."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('her job') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('her job') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('her job') без дієслова."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı (although vs. but)",
    "tr": "Kimse sorunu anlamamasına rağmen oda arkadaşım yardım etmeye çalıştı.",
    "ua": "Хоча́ ніхто́ не зрозумі́в пробле́му, мій сусі́д по кімна́ті спро́бував допомогти́.",
    "uaPron": "hoÇA nihTO ne zrozuMİV probLEmu, miy suSİD po kimNAti SPRObuvav dopomohTI",
    "correctIndex": 4,
    "options": [
      {
        "en": "Although nobody understood the problem, but my roommate tried to help.",
        "pron": "oolDOU NOUbadi andırSTUD dı PRABlım, bat may RUUMmeyt trayd tu help",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Although' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of nobody understood the problem, my roommate tried to help.",
        "pron": "biKOZ ov NOUbadi andırSTUD dı PRABlım, may RUUMmeyt trayd tu help",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; zıtlık için 'Although' kullanılmalıdır."
      },
      {
        "en": "Nobody understood the problem, until my roommate tried to help.",
        "pron": "NOUbadi andırSTUD dı PRABlım, anTİL may RUUMmeyt trayd tu help",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada şaşırtıcı bir zıtlık ('-mamasına rağmen') ifade edilmektedir."
      },
      {
        "en": "Although nobody will understand the problem, my roommate tried to help.",
        "pron": "oolDOU NOUbadi vil andırSTEND dı PRABlım, may RUUMmeyt trayd tu help",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will understand' gelecek zaman kipi kullanılmaz; geçmiş zaman ('understood') gereklidir."
      },
      {
        "en": "Although nobody understood the problem, my roommate tried to help.",
        "pron": "oolDOU NOUbadi andırSTUD dı PRABlım, may RUUMmeyt trayd tu help",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Although' (-e rağmen) zıtlık bağlacı cümle başında kullanıldığında iki cümle arasına yalnızca virgül konur; asla 'but' eklenmez.",
    "expEN": "When starting a sentence with 'Although', use only a comma between the clauses—never add 'but'.",
    "expUA": "Коли речення починається з 'Although', між частинами ставиться лише кома — слово 'but' додавати заборонено."
  },
  {
    "level": "A2",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "Bugün ceketini giy, yoksa ilaca ihtiyacın olacak!",
    "ua": "Одягни́ ку́ртку сього́дні, іна́кше тобі́ знадобля́ться лі́ки!",
    "uaPron": "odyahNI KURTku syoHODni, iNAKşe toBİ znadobLYATsya Lİkı",
    "correctIndex": 1,
    "options": [
      {
        "en": "Wear your jacket today, because you will need medicine!",
        "pron": "veer yor CEkıt tıDEY, biKOZ yuu vil niid MEdısın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Wear your jacket today, or you will need medicine!",
        "pron": "veer yor CEkıt tıDEY, oor yuu vil niid MEdısın",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Wear your jacket today, so you will need medicine!",
        "pron": "veer yor CEkıt tıDEY, sou yuu vil niid MEdısın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('ceketini giy bu yüzden ilaca ihtiyacın olacak' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Wear your jacket today, although you will need medicine!",
        "pron": "veer yor CEkıt tıDEY, oolDOU yuu vil niid MEdısın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Wear your jacket today, until you will need medicine!",
        "pron": "veer yor CEkıt tıDEY, anTİL yuu vil niid MEdısın",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      }
    ],
    "expTR": "Bir emir veya tavsiye cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the advice is not followed.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (until — -e kadar)",
    "tr": "Turist, garson çay getirene kadar oturma odasında kalacak.",
    "ua": "Тури́ст залиша́тиметься у віта́льні, по́ки офіціа́нт не принесе́ чай.",
    "uaPron": "tuRIST zalıŞAtımetsya u viTALni, POkı ofitsiANT ne prıneSE çay",
    "correctIndex": 3,
    "options": [
      {
        "en": "The tourist will stay in the living room until the waiter will bring tea.",
        "pron": "dı TUrist vil stey in dı Lİving ruum anTİL dı VEYtır vil bring tii",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('brings') gereklidir."
      },
      {
        "en": "The tourist will stay in the living room because of the waiter brings tea.",
        "pron": "dı TUrist vil stey in dı Lİving ruum biKOZ ov dı VEYtır bringz tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; süreklilik bitişi ('-e kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "The tourist will stay in the living room or the waiter brings tea.",
        "pron": "dı TUrist vil stey in dı Lİving ruum oor dı VEYtır bringz tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya seçenek bildirir; zaman sınırı bildirmek için 'until' gereklidir."
      },
      {
        "en": "The tourist will stay in the living room until the waiter brings tea.",
        "pron": "dı TUrist vil stey in dı Lİving ruum anTİL dı VEYtır bringz tii",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although the tourist will stay in the living room, but the waiter brings tea.",
        "pron": "oolDOU dı TUrist vil stey in dı Lİving ruum, bat dı VEYtır bringz tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'Until' (-e kadar) zaman bağlacından sonra gelecek zaman anlamı olsa bile kesinlikle 'will' kullanılmaz; Present Simple ('brings') kullanılır.",
    "expEN": "Never use 'will' after 'until'; use the Present Simple ('brings') even when referring to a future endpoint.",
    "expUA": "Ніколи не вживайте 'will' після 'until' — для майбутнього часу використовуйте Present Simple ('brings')."
  },
  {
    "level": "A2",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlılık (while vs. so)",
    "tr": "Annen ve baban ofiste çalışırken çocuğa kim bakar?",
    "ua": "Хто нагляда́є за дити́ною, по́ки твої́ батьки́ працю́ють в о́фісі?",
    "uaPron": "hto nahlyaDAye za dıTInoyu, POkı tvoYİ batKI praTSYUyut v Ofisi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Who watches the child while your parents work at the office?",
        "pron": "huu VOçız dı çayld vayl yor PERınts vöörk et di Ofıs",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Who watch the child while your parents work at the office?",
        "pron": "huu voç dı çayld vayl yor PERınts vöörk et di Ofıs",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'Who' özneyi sorduğunda Geniş Zamanda fiil 3. tekil şahıs eki ('watches') alır."
      },
      {
        "en": "Who watches the child so your parents work at the office?",
        "pron": "huu VOçız dı çayld sou yor PERınts vöörk et di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki eylemi ('annen ve baban ofiste çalışırken') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "Who watches the child while your parents will work at the office?",
        "pron": "huu VOçız dı çayld vayl yor PERınts vil vöörk et di Ofıs",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('work') gereklidir."
      },
      {
        "en": "Who watches the child because of your parents work at the office?",
        "pron": "huu VOçız dı çayld biKOZ ov yor PERınts vöörk et di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — MİKRO PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Mantıksal Sonuç Bağlacı (therefore — bu nedenle / dolayısıyla)",
    "tr": "Köprüde bir kaza vardı; bu nedenle yolcu otobüsü kaçırdı.",
    "ua": "На мосту́ ста́лася ава́рія; тому́ пасажи́р запізни́вся на авто́бус.",
    "uaPron": "na mosTU STAlasya aVAriya; toMU pasaJIR zapizNIVsya na avTObus",
    "correctIndex": 1,
    "options": [
      {
        "en": "There was an accident on the bridge; although, the passenger missed the bus.",
        "pron": "deer vaz en EKsıdınt on dı bric; oolDOU dı PEsıncır mist dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir ve noktalı virgülden sonra bu şekilde kullanılmaz; mantıksal sonuç için 'therefore' gereklidir."
      },
      {
        "en": "There was an accident on the bridge; therefore, the passenger missed the bus.",
        "pron": "deer vaz en EKsıdınt on dı bric; DEERfoor dı PEsıncır mist dı bas",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "There was an accident on the bridge; because of the passenger missed the bus.",
        "pron": "deer vaz en EKsıdınt on dı bric; biKOZ ov dı PEsıncır mist dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam bir cümlenin önüne gelmez hem de sebep-sonuç yönünü ters kurar."
      },
      {
        "en": "There was an accident on the bridge; however, the passenger missed the bus.",
        "pron": "deer vaz en EKsıdınt on dı bric; hauEvır dı PEsıncır mist dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'however' (ancak / fakat) zıtlık bildirir; kazanın doğal sonucunu ('dolayısıyla') aktarmak için 'therefore' kullanılmalıdır."
      },
      {
        "en": "There was an accident on the bridge; or the passenger missed the bus.",
        "pron": "deer vaz en EKsıdınt on dı bric; oor dı PEsıncır mist dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; sonuç bildirmek için 'therefore' kullanılır."
      }
    ],
    "expTR": "'Therefore' (bu nedenle / dolayısıyla) iki cümle arasında mantıksal bir sonuç ilişkisi kurar; noktalı virgül veya noktadan sonra virgülle kullanılır.",
    "expEN": "Use 'therefore' (typically after a semicolon or period and followed by a comma) to express a logical result.",
    "expUA": "Вживайте 'therefore' (зазвичай після крапки з комою або крапки та з комою після нього), щоб виразити логічний наслідок."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — tamir eder etmez)",
    "tr": "Tamirci bisikleti tamir eder etmez iş arkadaşım şehir merkezine gidecek.",
    "ua": "Мій коле́га пої́де в центр мі́ста, що́йно меха́нік полаго́дить велосипе́д.",
    "uaPron": "miy koLEha poYİde v tsentr MİSta, ŞÇOYno meHAnik polaHOdıt velosıPED",
    "correctIndex": 3,
    "options": [
      {
        "en": "My coworker will go downtown as soon as the mechanic will repair the bicycle.",
        "pron": "may KOUvörkır vil gou DAUNtaun ez suun ez dı mıKEnik vil riPEER dı BAYsıkıl",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('repairs') gereklidir."
      },
      {
        "en": "My coworker will go downtown because of the mechanic repairs the bicycle.",
        "pron": "may KOUvörkır vil gou DAUNtaun biKOZ ov dı mıKEnik riPEERZ dı BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; anlık zaman uyumu ('tamir eder etmez') için 'as soon as' kullanılmalıdır."
      },
      {
        "en": "My coworker will go downtown or the mechanic repairs the bicycle.",
        "pron": "may KOUvörkır vil gou DAUNtaun oor dı mıKEnik riPEERZ dı BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya seçenek bildirir; zaman sıralaması için 'as soon as' gereklidir."
      },
      {
        "en": "My coworker will go downtown as soon as the mechanic repairs the bicycle.",
        "pron": "may KOUvörkır vil gou DAUNtaun ez suun ez dı mıKEnik riPEERZ dı BAYsıkıl",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although my coworker will go downtown, but the mechanic repairs the bicycle.",
        "pron": "oolDOU may KOUvörkır vil gou DAUNtaun, bat dı mıKEnik riPEERZ dı BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'As soon as' (-er -mez) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('repairs') kullanılır.",
    "expEN": "Never use 'will' after 'as soon as'; use the Present Simple ('repairs') even when referring to a future action.",
    "expUA": "Ніколи не вживайте 'will' після 'as soon as' — навіть для майбутньої дії використовуйте Present Simple ('repairs')."
  },
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Yerel sakinler gürültü yüzünden fabrika hakkında şikayet etti.",
    "ua": "Місце́ві жи́телі поска́ржилися на фа́брику че́рез шум.",
    "uaPron": "misTSEvi JIteli posKARjılısya na FABrıku ÇErez şum",
    "correctIndex": 0,
    "options": [
      {
        "en": "Local residents complained about the factory because of the noise.",
        "pron": "LOUkıl REzıdınts kımPLEYND ıBAUT dı FEKtıri biKOZ ov dı noyz",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Local residents complained about the factory because the noise.",
        "pron": "LOUkıl REzıdınts kımPLEYND ıBAUT dı FEKtıri biKOZ dı noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the noise' (gürültü) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "Local residents complained about the factory so the noise.",
        "pron": "LOUkıl REzıdınts kımPLEYND ıBAUT dı FEKtıri sou dı noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "Local residents complained about the factory although the noise.",
        "pron": "LOUkıl REzıdınts kımPLEYND ıBAUT dı FEKtıri oolDOU dı noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of local residents complained about the factory, there was noise.",
        "pron": "biKOZ ov LOUkıl REzıdınts kımPLEYND ıBAUT dı FEKtıri, deer vaz noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('local residents complained...') önüne gelemez."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the noise') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the noise') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('the noise') без дієслова."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Güçlü Zıtlık Bağlacı (even though vs. but)",
    "tr": "İnternet bağlantısı kopmasına rağmen meslektaşım raporu paylaştı.",
    "ua": "На́віть по́при те, що інтерне́т-з'є́днання перерва́лося, мій коле́га поділи́вся зві́том.",
    "uaPron": "NAvit POprı te, şço interNET-zyedNANnya pererVAlosya, miy koLEha podiLIVsya ZVİtom",
    "correctIndex": 4,
    "options": [
      {
        "en": "Even though the internet connection broke, but my colleague shared the report.",
        "pron": "İİvın dou di İNtırnet kıNEKşın brouk, bat may KAliig şeerd dı riPOORT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Even though' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of the internet connection broke, my colleague shared the report.",
        "pron": "biKOZ ov di İNtırnet kıNEKşın brouk, may KAliig şeerd dı riPOORT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; güçlü zıtlık için 'Even though' kullanılmalıdır."
      },
      {
        "en": "The internet connection broke, until my colleague shared the report.",
        "pron": "di İNtırnet kıNEKşın brouk, anTİL may KAliig şeerd dı riPOORT",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada beklenmedik bir zıtlık ('-masına rağmen') ifade edilmektedir."
      },
      {
        "en": "Even though the internet connection will break, my colleague shared the report.",
        "pron": "İİvın dou di İNtırnet kıNEKşın vil breyk, may KAliig şeerd dı riPOORT",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will break' gelecek zaman kipi kullanılmaz; geçmiş zaman ('broke') gereklidir."
      },
      {
        "en": "Even though the internet connection broke, my colleague shared the report.",
        "pron": "İİvın dou di İNtırnet kıNEKşın brouk, may KAliig şeerd dı riPOORT",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Even though' ('although' bağlacının daha vurgulu halidir) güçlü bir zıtlık bildirir; iki cümle arasına yalnızca virgül konur ve asla 'but' eklenmez.",
    "expEN": "'Even though' expresses strong contrast followed by a full clause; separate the clauses with a comma only—never add 'but'.",
    "expUA": "'Even though' виражає сильне протиставлення; між частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Takım arkadaşların koşu parkurunda antrenman yaparken antrenörün neden programı kontrol ediyor?",
    "ua": "Чому́ твій тре́нер перевіря́є ро́зклад, по́ки твої́ това́риші по кома́нді трену́ються на бігові́й дорі́жці?",
    "uaPron": "çoMU tviy TREner pereviRYAye ROZklad, POkı tvoYİ toVArışi po koMANdi treNUyutsya na bihoVİY doRİJtsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why your coach checks the schedule while your teammates train on the running track?",
        "pron": "vay yor kouç çeks dı SKEcuul vayl yor TİİMmeyts treyn on dı RAning trek",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'your coach' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "Why does your coach check the schedule so your teammates train on the running track?",
        "pron": "vay daz yor kouç çek dı SKEcuul sou yor TİİMmeyts treyn on dı RAning trek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı eylemi ('takım arkadaşların antrenman yaparken') bağlamak için 'while' kullanılmalıdır."
      },
      {
        "en": "Why does your coach check the schedule while your teammates train on the running track?",
        "pron": "vay daz yor kouç çek dı SKEcuul vayl yor TİİMmeyts treyn on dı RAning trek",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why does your coach check the schedule while your teammates will train on the running track?",
        "pron": "vay daz yor kouç çek dı SKEcuul vayl yor TİİMmeyts vil treyn on dı RAning trek",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('train') gereklidir."
      },
      {
        "en": "Why does your coach check the schedule because of your teammates train on the running track?",
        "pron": "vay daz yor kouç çek dı SKEcuul biKOZ ov yor TİİMmeyts treyn on dı RAning trek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — MİKRO PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Yolcular uzun kuyruk yüzünden gişede otuz dakika beklediler.",
    "ua": "Пасажи́ри чека́ли бі́ля ка́си три́дцять хвили́н че́рез до́вгу че́ргу.",
    "uaPron": "pasaJIri çeKAli Bİlya KAsı TRIDtsyat hvıLIN ÇErez DOVhu ÇERhu",
    "correctIndex": 2,
    "options": [
      {
        "en": "The passengers waited at the ticket office for thirty minutes because the long queue.",
        "pron": "dı PEsıncırz VEYtıd et dı Tİkıt Ofıs foor TÖÖrti Mİnıts biKOZ dı long kyuu",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the long queue' (uzun kuyruk) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "The passengers waited at the ticket office for thirty minutes so the long queue.",
        "pron": "dı PEsıncırz VEYtıd et dı Tİkıt Ofıs foor TÖÖrti Mİnıts sou dı long kyuu",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "The passengers waited at the ticket office for thirty minutes because of the long queue.",
        "pron": "dı PEsıncırz VEYtıd et dı Tİkıt Ofıs foor TÖÖrti Mİnıts biKOZ ov dı long kyuu",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "The passengers waited at the ticket office for thirty minutes although the long queue.",
        "pron": "dı PEsıncırz VEYtıd et dı Tİkıt Ofıs foor TÖÖrti Mİnıts oolDOU dı long kyuu",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of the passengers waited at the ticket office, there was a long queue.",
        "pron": "biKOZ ov dı PEsıncırz VEYtıd et dı Tİkıt Ofıs, deer vaz e long kyuu",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('the passengers waited...') önüne gelemez ve sebep-sonuç yönü ters kurulmuştur."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the long queue') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the long queue') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменниковою групою ('the long queue') без дієслова."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (until — -e kadar)",
    "tr": "Yönetici sözleşmeyi imzalayana kadar müşteri toplantı odasında bekleyecek.",
    "ua": "Кліє́нт чека́тиме в кімна́ті для пере́говорів, по́ки ме́неджер не підпи́ше контра́кт.",
    "uaPron": "kliYENT çeKAtıme v kimNAti dlya pereHOvoriv, POkı MEnejer ne pidPIşe konTRAKT",
    "correctIndex": 4,
    "options": [
      {
        "en": "The customer will wait in the meeting room until the manager will sign the contract.",
        "pron": "dı KAStımır vil veyt in dı Mİİting ruum anTİL dı MEnıcır vil sayn dı KANtrekt",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('signs') gereklidir."
      },
      {
        "en": "The customer will wait in the meeting room because of the manager signs the contract.",
        "pron": "dı KAStımır vil veyt in dı Mİİting ruum biKOZ ov dı MEnıcır saynz dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; süreklilik bitişi ('-e kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "The customer will wait in the meeting room or the manager signs the contract.",
        "pron": "dı KAStımır vil veyt in dı Mİİting ruum oor dı MEnıcır saynz dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; zaman sınırı bildirmek için 'until' gereklidir."
      },
      {
        "en": "Although the customer will wait in the meeting room, but the manager signs the contract.",
        "pron": "oolDOU dı KAStımır vil veyt in dı Mİİting ruum, bat dı MEnıcır saynz dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      },
      {
        "en": "The customer will wait in the meeting room until the manager signs the contract.",
        "pron": "dı KAStımır vil veyt in dı Mİİting ruum anTİL dı MEnıcır saynz dı KANtrekt",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Until' (-e kadar) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('signs') kullanılır.",
    "expEN": "Never use 'will' after 'until'; use the Present Simple ('signs') even when referring to a future endpoint.",
    "expUA": "Ніколи не вживайте 'will' після 'until' — навіть для майбутнього часу використовуйте Present Simple ('signs')."
  },
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Mantıksal Sonuç Bağlacı (therefore — bu nedenle / dolayısıyla)",
    "tr": "Patronumuz proje fikrini beğendi; bu nedenle bugün bütçeyi onayladık.",
    "ua": "На́шому бо́сові сподо́балася іде́я проє́кту; тому́ ми сього́дні пого́дили бюдже́т.",
    "uaPron": "NAşomu BOsovi spoDObalasya iDEya proYEKtu; toMU mı syoHODni poHOdılı byudJET",
    "correctIndex": 1,
    "options": [
      {
        "en": "Our boss liked the project idea; although, we agreed on the budget today.",
        "pron": "aur bos laykt dı PRAAcekt ayDİa; oolDOU vii ıGRİİD on dı BAcıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir ve noktalı virgülden sonra bu şekilde kullanılmaz; sonuç için 'therefore' gereklidir."
      },
      {
        "en": "Our boss liked the project idea; therefore, we agreed on the budget today.",
        "pron": "aur bos laykt dı PRAAcekt ayDİa; DEERfoor vii ıGRİİD on dı BAcıt tıDEY",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Our boss liked the project idea; however, we agreed on the budget today.",
        "pron": "aur bos laykt dı PRAAcekt ayDİa; hauEvır vii ıGRİİD on dı BAcıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'however' (ancak / fakat) zıtlık bildirir; olumlu kararın doğal sonucunu ('bu nedenle') aktarmak için 'therefore' kullanılmalıdır."
      },
      {
        "en": "Our boss liked the project idea; because of we agreed on the budget today.",
        "pron": "aur bos laykt dı PRAAcekt ayDİa; biKOZ ov vii ıGRİİD on dı BAcıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin önüne gelmez ve sebep-sonuç yönünü ters kurar."
      },
      {
        "en": "Our boss liked the project idea; or we agreed on the budget today.",
        "pron": "aur bos laykt dı PRAAcekt ayDİa; oor vii ıGRİİD on dı BAcıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya seçenek bildirir; mantıksal sonuç bildirmek için 'therefore' kullanılır."
      }
    ],
    "expTR": "'Therefore' (bu nedenle / dolayısıyla) iki cümle arasında mantıksal bir sonuç ilişkisi kurar; noktalı virgül veya noktadan sonra virgülle kullanılır.",
    "expEN": "Use 'therefore' (typically after a semicolon or period and followed by a comma) to express a logical consequence.",
    "expUA": "Вживайте 'therefore' (зазвичай після крапки з комою або крапки та з комою після нього), щоб виразити логічний наслідок."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Güçlü Zıtlık Bağlacı (even though vs. but)",
    "tr": "Akrabalarım kredi kartlarını kaybetmelerine rağmen hemen bankayı aradılar.",
    "ua": "На́віть по́при те, що мої́ ро́дичі загуби́ли креди́тну ка́ртку, вони́ одра́зу зателефонува́ли в банк.",
    "uaPron": "NAvit POprı te, şço moYİ ROdıçi zahuBIlı kreDITnu KARTku, voNI odRAzu zatelefonuVAlı v bank",
    "correctIndex": 0,
    "options": [
      {
        "en": "Even though my relatives lost their credit card, they called the bank right away.",
        "pron": "İİvın dou may RElıtivz lost deer KREdıt kard, dey koold dı benk rayt ıVEY",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Even though my relatives lost their credit card, but they called the bank right away.",
        "pron": "İİvın dou may RElıtivz lost deer KREdıt kard, bat dey koold dı benk rayt ıVEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Even though' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of my relatives lost their credit card, they called the bank right away.",
        "pron": "biKOZ ov may RElıtivz lost deer KREdıt kard, dey koold dı benk rayt ıVEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez; burada güçlü zıtlık ('-melerine rağmen') için 'Even though' kullanılmalıdır."
      },
      {
        "en": "Even though my relatives will lose their credit card, they called the bank right away.",
        "pron": "İİvın dou may RElıtivz vil luuz deer KREdıt kard, dey koold dı benk rayt ıVEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will lose' gelecek zaman kipi kullanılmaz; geçmiş zaman ('lost') gereklidir."
      },
      {
        "en": "My relatives lost their credit card, until they called the bank right away.",
        "pron": "may RElıtivz lost deer KREdıt kard, anTİL dey koold dı benk rayt ıVEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada beklenmedik bir zıtlık ifade edilmektedir."
      }
    ],
    "expTR": "'Even though' ('although' bağlacının daha vurgulu halidir) güçlü bir zıtlık bildirir; iki cümle arasına yalnızca virgül konur ve asla 'but' eklenmez.",
    "expEN": "'Even though' expresses strong contrast followed by a full clause; separate the clauses with a comma only—never add 'but'.",
    "expUA": "'Even though' виражає сильне протиставлення; між частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Gönüllüler kütüphaneyi düzenlerken gençler neden stadyumda yarışıyor?",
    "ua": "Чому́ мо́лодь змага́ється на стадіо́ні, по́ки волонте́ри організо́вують бібліоте́ку?",
    "uaPron": "çoMU MOlod zmaHAyetsya na stadiOni, POkı volonTErı orhaniZOvuyut biblioTEku",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why young people compete at the stadium while the volunteers organize the library?",
        "pron": "vay yang Pİİpıl kımPİİT et dı STEYdiım vayl dı vaalınTİİRZ OORgınayz dı LAYbreri",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında çoğul 'young people' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "Why do young people compete at the stadium so the volunteers organize the library?",
        "pron": "vay duu yang Pİİpıl kımPİİT et dı STEYdiım sou dı vaalınTİİRZ OORgınayz dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı grubun eylemini kıyaslarken 'while' kullanılmalıdır."
      },
      {
        "en": "Why do young people compete at the stadium while the volunteers will organize the library?",
        "pron": "vay duu yang Pİİpıl kımPİİT et dı STEYdiım vayl dı vaalınTİİRZ vil OORgınayz dı LAYbreri",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('organize') gereklidir."
      },
      {
        "en": "Why do young people compete at the stadium while the volunteers organize the library?",
        "pron": "vay duu yang Pİİpıl kımPİİT et dı STEYdiım vayl dı vaalınTİİRZ OORgınayz dı LAYbreri",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why do young people compete at the stadium because of the volunteers organize the library?",
        "pron": "vay duu yang Pİİpıl kımPİİT et dı STEYdiım biKOZ ov dı vaalınTİİRZ OORgınayz dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı grubun eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different groups; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних груп; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — MİKRO PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "El fenerindeki pili kontrol et, yoksa köprüde göremeyeceksin!",
    "ua": "Переві́р батаре́йку у своє́му ліхта́рику, іна́кше ти не поба́чиш на мосту́!",
    "uaPron": "pereVİR bataREYku u svoYEmu lihTArıku, iNAKşe tı ne poBAçış na mosTU",
    "correctIndex": 3,
    "options": [
      {
        "en": "Check the battery in your flashlight, because you will not see on the bridge!",
        "pron": "çek dı BEtıri in yor FLEŞlayt, biKOZ yuu vil nat sii on dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Check the battery in your flashlight, so you will not see on the bridge!",
        "pron": "çek dı BEtıri in yor FLEŞlayt, sou yuu vil nat sii on dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('pili kontrol et bu yüzden göremeyeceksin' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Check the battery in your flashlight, although you will not see on the bridge!",
        "pron": "çek dı BEtıri in yor FLEŞlayt, oolDOU yuu vil nat sii on dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Check the battery in your flashlight, or you will not see on the bridge!",
        "pron": "çek dı BEtıri in yor FLEŞlayt, oor yuu vil nat sii on dı bric",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Check the battery in your flashlight, until you will not see on the bridge!",
        "pron": "çek dı BEtıri in yor FLEŞlayt, anTİL yuu vil nat sii on dı bric",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      }
    ],
    "expTR": "Bir emir veya uyarı cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the instruction is ignored.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — ulaşır ulaşmaz)",
    "tr": "Polis memuru otoyola ulaşır ulaşmaz şoföre yardım edecek.",
    "ua": "Поліце́йський допомо́же водіє́ві, що́йно діста́неться шосе́.",
    "uaPron": "poliTSEYSKıy dopoMOje vodiYEvi, ŞÇOYno disTAnetsya şoSE",
    "correctIndex": 0,
    "options": [
      {
        "en": "The police officer will help the driver as soon as he reaches the highway.",
        "pron": "dı pıLİİS Ofısır vil help dı DRAYvır ez suun ez hii Rİİçız dı HAYvey",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The police officer will help the driver as soon as he will reach the highway.",
        "pron": "dı pıLİİS Ofısır vil help dı DRAYvır ez suun ez hii vil riiç dı HAYvey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('reaches') gereklidir."
      },
      {
        "en": "The police officer will help the driver because of he reaches the highway.",
        "pron": "dı pıLİİS Ofısır vil help dı DRAYvır biKOZ ov hii Rİİçız dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; anlık zaman uyumu ('ulaşır ulaşmaz') için 'as soon as' kullanılmalıdır."
      },
      {
        "en": "The police officer will help the driver or he reaches the highway.",
        "pron": "dı pıLİİS Ofısır vil help dı DRAYvır oor hii Rİİçız dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; zaman sıralaması için 'as soon as' gereklidir."
      },
      {
        "en": "Although the police officer will help the driver, but he reaches the highway.",
        "pron": "oolDOU dı pıLİİS Ofısır vil help dı DRAYvır, bat hii Rİİçız dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'As soon as' (-er -mez) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('reaches') kullanılır.",
    "expEN": "Never use 'will' after 'as soon as'; use the Present Simple ('reaches') even when referring to a future action.",
    "expUA": "Ніколи не вживайте 'will' після 'as soon as' — навіть для майбутньої дії використовуйте Present Simple ('reaches')."
  },
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Tam Cümleyle Sebep Bildirme (because vs. because of)",
    "tr": "Ortağım kuralı bozduğu için itfaiyeciden özür diledi.",
    "ua": "Мій партне́р ви́бачився пе́ред поже́жником, тому́ що пору́шив пра́вило.",
    "uaPron": "miy partNER VIbaçıvsya PEred poJEJnıkom, toMU şço poRUşıv PRAvılo",
    "correctIndex": 4,
    "options": [
      {
        "en": "My partner apologized to the firefighter because of he broke the rule.",
        "pron": "may PARTnır ıPAlıcayzd tu dı FAYırfaytır biKOZ ov hii brouk dı ruul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca fiilsiz isim gruplarının önüne gelir; burada özne ve fiili olan tam cümle ('he broke the rule') olduğu için 'because' gerekir."
      },
      {
        "en": "My partner apologized to the firefighter so he broke the rule.",
        "pron": "may PARTnır ıPAlıcayzd tu dı FAYırfaytır sou hii brouk dı ruul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; özür dilemenin sebebini ('çünkü kuralı bozdu') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "Because my partner apologized to the firefighter, so he broke the rule.",
        "pron": "biKOZ may PARTnır ıPAlıcayzd tu dı FAYırfaytır, sou hii brouk dı ruul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "My partner apologized to the firefighter although he broke the rule.",
        "pron": "may PARTnır ıPAlıcayzd tu dı FAYırfaytır oolDOU hii brouk dı ruul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; sebep açıklamak için 'because' kullanılır."
      },
      {
        "en": "My partner apologized to the firefighter because he broke the rule.",
        "pron": "may PARTnır ıPAlıcayzd tu dı FAYırfaytır biKOZ hii brouk dı ruul",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "Boşluktan sonra özne ve fiili bulunan tam bir yan cümle ('he broke the rule') geliyorsa 'because of' değil 'because' kullanılır.",
    "expEN": "Use 'because' (not 'because of') when followed by a complete clause containing a subject and verb.",
    "expUA": "Вживайте 'because' (а не 'because of'), коли далі йде повне речення з підметом і присудком."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı & Noktalama (however — ancak / ne var ki)",
    "tr": "Şirket toplantıyı iptal etti; ancak meslektaşım tavsiyesini e-postayla paylaştı.",
    "ua": "Компа́нія скасува́ла зу́стріч; проте́ моя́ коле́га поділи́лася своєю пора́дою електро́нною по́штою.",
    "uaPron": "komPAniya skasuVAla ZUStriç; proTE moYA koLEha podiLIlasya svoYEyu poRAdoyu elekTRONnoyu POştoyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The company canceled the meeting; therefore, my colleague shared her advice by email.",
        "pron": "dı KAMpıni KENsıld dı Mİİting; DEERfoor may KAliig şeerd hör ıdVAYS bay İİmeyl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'therefore' (bu nedenle) sonuç bildirir; toplantının iptal edilmesine karşın tavsiyenin paylaşılması zıtlık ('however') içerir."
      },
      {
        "en": "The company canceled the meeting; however, my colleague shared her advice by email.",
        "pron": "dı KAMpıni KENsıld dı Mİİting; hauEvır may KAliig şeerd hör ıdVAYS bay İİmeyl",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The company canceled the meeting; because of my colleague shared her advice by email.",
        "pron": "dı KAMpıni KENsıld dı Mİİting; biKOZ ov may KAliig şeerd hör ıdVAYS bay İİmeyl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam bir cümlenin önüne gelmez hem de zıtlık ('ancak') anlamı taşımaz."
      },
      {
        "en": "The company canceled the meeting; until my colleague will share her advice by email.",
        "pron": "dı KAMpıni KENsıld dı Mİİting; anTİL may KAliig vil şeer hör ıdVAYS bay İİmeyl",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem zaman sınırı anlamı yoktur hem de 'until' sonrasında 'will' kullanılamaz."
      },
      {
        "en": "The company canceled the meeting; so my colleague shared her advice by email.",
        "pron": "dı KAMpıni KENsıld dı Mİİting; sou may KAliig şeerd hör ıdVAYS bay İİmeyl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada olumlu bir zıtlık geçişi için 'however' kullanılmalıdır."
      }
    ],
    "expTR": "'However' (ancak / ne var ki) önceki cümleye zıt bir düşünce ekler ve genellikle noktalı virgül (veya nokta) ile virgül arasında kullanılır.",
    "expEN": "Use 'however' (typically preceded by a semicolon or period and followed by a comma) to introduce a contrasting statement.",
    "expUA": "Вживайте 'however' (зазвичай після крапки з комою або крапки та з комою після нього), щоб ввести протилежну думку."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Sen bir sırt çantası taşırken kuzenin neden bir şemsiye ödünç alıyor?",
    "ua": "Чому́ твій двою́рідний брат позича́є парасо́льку, по́ки ти несе́ш рюкза́к?",
    "uaPron": "çoMU tviy dvoYUrıdnıy brat pozıÇAye paraSOLku, POkı tı neSEŞ ryukZAK",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why your cousin borrows an umbrella while you carry a backpack?",
        "pron": "vay yor KAzın BArouz en amBRElı vayl yuu KEri e BEKpek",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'your cousin' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "Why does your cousin borrow an umbrella so you carry a backpack?",
        "pron": "vay daz yor KAzın BArou en amBRElı sou yuu KEri e BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı kişinin eylemini kıyaslarken 'while' kullanılmalıdır."
      },
      {
        "en": "Why does your cousin borrow an umbrella while you carry a backpack?",
        "pron": "vay daz yor KAzın BArou en amBRElı vayl yuu KEri e BEKpek",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why does your cousin borrow an umbrella while you will carry a backpack?",
        "pron": "vay daz yor KAzın BArou en amBRElı vayl yuu vil KEri e BEKpek",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('carry') gereklidir."
      },
      {
        "en": "Why does your cousin borrow an umbrella because of you carry a backpack?",
        "pron": "vay daz yor KAzın BArou en amBRElı biKOZ ov yuu KEri e BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — MİKRO PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Mantıksal Sonuç Bağlacı (therefore — bu nedenle / dolayısıyla)",
    "tr": "Müşteri fişini kaybetti; bu nedenle yönetici ona yeni bir seçenek önerdi.",
    "ua": "Кліє́нт загуби́в чек; тому́ ме́неджер запропонува́в йому́ нови́й ви́бір.",
    "uaPron": "kliYENT zahuBIV çek; toMU MEnejer zaproponuVAV yoMU noVIY VIbir",
    "correctIndex": 2,
    "options": [
      {
        "en": "The customer lost his receipt; although, the manager suggested a new choice to him.",
        "pron": "dı KAStımır lost hiz riSİİT; oolDOU dı MEnıcır sıCEStıd e nyuu çoys tu him",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir ve noktalı virgülden sonra bu şekilde kullanılmaz; sonuç için 'therefore' gereklidir."
      },
      {
        "en": "The customer lost his receipt; however, the manager suggested a new choice to him.",
        "pron": "dı KAStımır lost hiz riSİİT; hauEvır dı MEnıcır sıCEStıd e nyuu çoys tu him",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'however' (ancak / fakat) zıtlık bildirir; fişin kaybolmasının doğal sonucunu ('bu nedenle') aktarmak için 'therefore' kullanılmalıdır."
      },
      {
        "en": "The customer lost his receipt; therefore, the manager suggested a new choice to him.",
        "pron": "dı KAStımır lost hiz riSİİT; DEERfoor dı MEnıcır sıCEStıd e nyuu çoys tu him",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "The customer lost his receipt; because of the manager suggested a new choice to him.",
        "pron": "dı KAStımır lost hiz riSİİT; biKOZ ov dı MEnıcır sıCEStıd e nyuu çoys tu him",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin önüne gelmez ve sebep-sonuç yönünü ters kurar."
      },
      {
        "en": "The customer lost his receipt; or the manager suggested a new choice to him.",
        "pron": "dı KAStımır lost hiz riSİİT; oor dı MEnıcır sıCEStıd e nyuu çoys tu him",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; mantıksal sonuç bildirmek için 'therefore' kullanılır."
      }
    ],
    "expTR": "'Therefore' (bu nedenle / dolayısıyla) iki cümle arasında mantıksal bir sonuç ilişkisi kurar; noktalı virgül veya noktadan sonra virgülle kullanılır.",
    "expEN": "Use 'therefore' (typically after a semicolon or period and followed by a comma) to express a logical consequence.",
    "expUA": "Вживайте 'therefore' (зазвичай після крапки з комою або крапки та з комою після нього), щоб виразити логічний наслідок."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (until — -e kadar)",
    "tr": "Takım arkadaşım ağrısı durana kadar yüzme havuzunda yarışmayacak.",
    "ua": "Мій това́риш по кома́нді не змага́тиметься в басе́йні, по́ки біль не припи́ниться.",
    "uaPron": "miy toVArış po koMANdi ne zmaHAtımetsya v baSEYni, POkı bil ne prıPInıtsya",
    "correctIndex": 4,
    "options": [
      {
        "en": "My teammate will not compete at the swimming pool until the pain will stop.",
        "pron": "may TİİMmeyt vil nat kımPİİT et dı SVİming puul anTİL dı peyn vil stap",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('stops') gereklidir."
      },
      {
        "en": "My teammate will not compete at the swimming pool because of the pain stops.",
        "pron": "may TİİMmeyt vil nat kımPİİT et dı SVİming puul biKOZ ov dı peyn staps",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; süreklilik bitişi ('-e kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "My teammate will not compete at the swimming pool or the pain stops.",
        "pron": "may TİİMmeyt vil nat kımPİİT et dı SVİming puul oor dı peyn staps",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; zaman sınırı bildirmek için 'until' gereklidir."
      },
      {
        "en": "Although my teammate will not compete at the swimming pool, but the pain stops.",
        "pron": "oolDOU may TİİMmeyt vil nat kımPİİT et dı SVİming puul, bat dı peyn staps",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      },
      {
        "en": "My teammate will not compete at the swimming pool until the pain stops.",
        "pron": "may TİİMmeyt vil nat kımPİİT et dı SVİming puul anTİL dı peyn staps",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Until' (-e kadar) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('stops') kullanılır.",
    "expEN": "Never use 'will' after 'until'; use the Present Simple ('stops') even when referring to a future endpoint.",
    "expUA": "Ніколи не вживайте 'will' після 'until' — навіть для майбутнього часу використовуйте Present Simple ('stops')."
  },
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Yolcular trafik yüzünden havaalanına zamanında ulaşamadılar.",
    "ua": "Пасажи́ри не діста́лися аеропо́рту вча́сно че́рез за́тори.",
    "uaPron": "pasaJIri ne disTAlısya aeroPORtu VÇASno ÇErez ZAtorı",
    "correctIndex": 0,
    "options": [
      {
        "en": "The passengers did not reach the airport on time because of the traffic.",
        "pron": "dı PEsıncırz did nat riiç di EERport on taym biKOZ ov dı TREfik",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "The passengers did not reach the airport on time because the traffic.",
        "pron": "dı PEsıncırz did nat riiç di EERport on taym biKOZ dı TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the traffic' (trafik) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "The passengers did not reach the airport on time so the traffic.",
        "pron": "dı PEsıncırz did nat riiç di EERport on taym sou dı TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "The passengers did not reach the airport on time although the traffic.",
        "pron": "dı PEsıncırz did nat riiç di EERport on taym oolDOU dı TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of the passengers did not reach the airport on time, there was traffic.",
        "pron": "biKOZ ov dı PEsıncırz did nat riiç di EERport on taym, deer vaz TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('the passengers did not reach...') önüne gelemez."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the traffic') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the traffic') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('the traffic') без дієслова."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Güçlü Zıtlık Bağlacı (even though vs. but)",
    "tr": "Patronum plana katılmamasına rağmen iş arkadaşım projeyi destekledi.",
    "ua": "На́віть по́при те, що мій бос не пого́дився з пла́ном, мій коле́га підтри́мав проє́кт.",
    "uaPron": "NAvit POprı te, şço miy bos ne poHOdıvsya z PLAnom, miy koLEha pidTRImav proYEKT",
    "correctIndex": 3,
    "options": [
      {
        "en": "Even though my boss disagreed with the plan, but my coworker supported the project.",
        "pron": "İİvın dou may bos disıGRİİD vit dı plen, bat may KOUvörkır sıPOORtıd dı PRAAcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Even though' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of my boss disagreed with the plan, my coworker supported the project.",
        "pron": "biKOZ ov may bos disıGRİİD vit dı plen, may KOUvörkır sıPOORtıd dı PRAAcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez; burada güçlü zıtlık ('-mamasına rağmen') için 'Even though' kullanılmalıdır."
      },
      {
        "en": "Even though my boss will disagree with the plan, my coworker supported the project.",
        "pron": "İİvın dou may bos vil disıGRİİ vit dı plen, may KOUvörkır sıPOORtıd dı PRAAcekt",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will disagree' gelecek zaman kipi kullanılmaz; geçmiş zaman ('disagreed') gereklidir."
      },
      {
        "en": "Even though my boss disagreed with the plan, my coworker supported the project.",
        "pron": "İİvın dou may bos disıGRİİD vit dı plen, may KOUvörkır sıPOORtıd dı PRAAcekt",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "My boss disagreed with the plan, until my coworker supported the project.",
        "pron": "may bos disıGRİİD vit dı plen, anTİL may KOUvörkır sıPOORtıd dı PRAAcekt",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada beklenmedik bir zıtlık ifade edilmektedir."
      }
    ],
    "expTR": "'Even though' ('although' bağlacının daha vurgulu halidir) güçlü bir zıtlık bildirir; iki cümle arasına yalnızca virgül konur ve asla 'but' eklenmez.",
    "expEN": "'Even though' expresses strong contrast followed by a full clause; separate the clauses with a comma only—never add 'but'.",
    "expUA": "'Even though' виражає сильне протиставлення; між частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Sen cüzdanını ve anahtarlarını ararken patronun neden toplantıyı geciktiriyor?",
    "ua": "Чому́ твій бос затри́мує зу́стріч, по́ки ти шука́єш свій гамане́ць і ключі́?",
    "uaPron": "çoMU tviy bos zaTRImuye ZUStriç, POkı tı şuKAyeş sviy hamaNETS i klyuÇİ",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why your boss is delaying the meeting while you look for your wallet and keys?",
        "pron": "vay yor bos iz diLEYing dı Mİİting vayl yuu luk foor yor VOlIt end kiiz",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Şimdiki Zaman Wh- sorularında 'is' yardımcı fiili özneden ('your boss') önce gelmelidir."
      },
      {
        "en": "Why is your boss delaying the meeting while you look for your wallet and keys?",
        "pron": "vay iz yor bos diLEYing dı Mİİting vayl yuu luk foor yor VOlIt end kiiz",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why is your boss delaying the meeting so you look for your wallet and keys?",
        "pron": "vay iz yor bos diLEYing dı Mİİting sou yuu luk foor yor VOlIt end kiiz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı kişinin eylemini kıyaslarken 'while' kullanılmalıdır."
      },
      {
        "en": "Why is your boss delaying the meeting while you will look for your wallet and keys?",
        "pron": "vay iz yor bos diLEYing dı Mİİting vayl yuu vil luk foor yor VOlIt end kiiz",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('look for') gereklidir."
      },
      {
        "en": "Why is your boss delaying the meeting because of you look for your wallet and keys?",
        "pron": "vay iz yor bos diLEYing dı Mİİting biKOZ ov yuu luk foor yor VOlIt end kiiz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — MİKRO PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "Faturayı bugün öde, yoksa şirket internet bağlantısını iptal edecek!",
    "ua": "Оплати́ раху́нок сього́дні, іна́кше компа́нія скасу́є інтерне́т-з'єдна́ння!",
    "uaPron": "oplaTI raHUnok syoHODni, iNAKşe komPAniya skaSUye interNET-zyedNANnya",
    "correctIndex": 4,
    "options": [
      {
        "en": "Pay the bill today, because the company will cancel the internet connection!",
        "pron": "pey dı bil tıDEY, biKOZ dı KAMpıni vil KENsıl di İNtırnet kıNEKşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Pay the bill today, so the company will cancel the internet connection!",
        "pron": "pey dı bil tıDEY, sou dı KAMpıni vil KENsıl di İNtırnet kıNEKşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('faturayı öde bu yüzden şirket bağlantıyı iptal edecek' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Pay the bill today, although the company will cancel the internet connection!",
        "pron": "pey dı bil tıDEY, oolDOU dı KAMpıni vil KENsıl di İNtırnet kıNEKşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Pay the bill today, until the company will cancel the internet connection!",
        "pron": "pey dı bil tıDEY, anTİL dı KAMpıni vil KENsıl di İNtırnet kıNEKşın",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      },
      {
        "en": "Pay the bill today, or the company will cancel the internet connection!",
        "pron": "pey dı bil tıDEY, oor dı KAMpıni vil KENsıl di İNtırnet kıNEKşın",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir emir veya uyarı cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the instruction is ignored.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — fark eder etmez)",
    "tr": "Akrabam sorunu fark eder etmez polis memurunu arayacak.",
    "ua": "Мій ро́дич зателефону́є поліце́йському, що́йно помі́тить пробле́му.",
    "uaPron": "miy ROdıç zatelefoNUye poliTSEYSkomu, ŞÇOYno poMİtıt probLEmu",
    "correctIndex": 1,
    "options": [
      {
        "en": "My relative will call the police officer as soon as he will notice the problem.",
        "pron": "may RElıtiv vil kool dı pıLİİS Ofısır ez suun ez hii vil NOUtıs dı PRABlım",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('notices') gereklidir."
      },
      {
        "en": "My relative will call the police officer as soon as he notices the problem.",
        "pron": "may RElıtiv vil kool dı pıLİİS Ofısır ez suun ez hii NOUtısız dı PRABlım",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "My relative will call the police officer because of he notices the problem.",
        "pron": "may RElıtiv vil kool dı pıLİİS Ofısır biKOZ ov hii NOUtısız dı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; anlık zaman uyumu ('fark eder etmez') için 'as soon as' kullanılmalıdır."
      },
      {
        "en": "My relative will call the police officer or he notices the problem.",
        "pron": "may RElıtiv vil kool dı pıLİİS Ofısır oor hii NOUtısız dı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; zaman sıralaması için 'as soon as' gereklidir."
      },
      {
        "en": "Although my relative will call the police officer, but he notices the problem.",
        "pron": "oolDOU may RElıtiv vil kool dı pıLİİS Ofısır, bat hii NOUtısız dı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'As soon as' (-er -mez) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('notices') kullanılır.",
    "expEN": "Never use 'will' after 'as soon as'; use the Present Simple ('notices') even when referring to a future action.",
    "expUA": "Ніколи не вживайте 'will' після 'as soon as' — навіть для майбутньої дії використовуйте Present Simple ('notices')."
  },
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Tam Cümleyle Sebep Bildirme (because vs. because of)",
    "tr": "Ortağımın bir yaralanması olduğu için gönüllü sırt çantasını taşıdı.",
    "ua": "Волонте́р ніс рюкза́к, тому́ що мій партне́р мав тра́вму.",
    "uaPron": "volonTER nis ryukZAK, toMU şço miy partNER mav TRAVmu",
    "correctIndex": 3,
    "options": [
      {
        "en": "The volunteer carried the backpack because of my partner had an injury.",
        "pron": "dı vaalınTİİR KErid dı BEKpek biKOZ ov may PARTnır hed en İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca fiilsiz isim gruplarının önüne gelir; burada özne ve fiili olan tam cümle ('my partner had an injury') olduğu için 'because' gerekir."
      },
      {
        "en": "The volunteer carried the backpack so my partner had an injury.",
        "pron": "dı vaalınTİİR KErid dı BEKpek sou may PARTnır hed en İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; sırt çantasını taşımanın sebebini açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "Because the volunteer carried the backpack, so my partner had an injury.",
        "pron": "biKOZ dı vaalınTİİR KErid dı BEKpek, sou may PARTnır hed en İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "The volunteer carried the backpack because my partner had an injury.",
        "pron": "dı vaalınTİİR KErid dı BEKpek biKOZ may PARTnır hed en İNcıri",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "The volunteer carried the backpack although my partner had an injury.",
        "pron": "dı vaalınTİİR KErid dı BEKpek oolDOU may PARTnır hed en İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; sebep açıklamak için 'because' kullanılır."
      }
    ],
    "expTR": "Boşluktan sonra özne ve fiili bulunan tam bir yan cümle ('my partner had an injury') geliyorsa 'because of' değil 'because' kullanılır.",
    "expEN": "Use 'because' (not 'because of') when followed by a complete clause containing a subject and verb.",
    "expUA": "Вживайте 'because' (а не 'because of'), коли далі йде повне речення з підметом і присудком."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı & Noktalama (however — ancak / ne var ki)",
    "tr": "Takım arkadaşım ağrı hissetti; ancak spor salonunda durmadı.",
    "ua": "Мій това́риш по кома́нді відчу́в біль; проте́ він не зупини́вся у спортза́лі.",
    "uaPron": "miy toVArış po koMANdi vidÇUV bil; proTE vin ne zupıNIVsya u sportZAli",
    "correctIndex": 0,
    "options": [
      {
        "en": "My teammate felt pain; however, he did not stop at the gym.",
        "pron": "may TİİMmeyt felt peyn; hauEvır hii did nat stap et dı cim",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "My teammate felt pain; therefore, he did not stop at the gym.",
        "pron": "may TİİMmeyt felt peyn; DEERfoor hii did nat stap et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'therefore' (bu nedenle) sonuç bildirir; ağrı hissetmesine rağmen durmaması zıtlık ('however') içerir."
      },
      {
        "en": "My teammate felt pain; because of he did not stop at the gym.",
        "pron": "may TİİMmeyt felt peyn; biKOZ ov hii did nat stap et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam bir cümlenin önüne gelmez hem de zıtlık ('ancak') anlamı taşımaz."
      },
      {
        "en": "My teammate felt pain; until he will not stop at the gym.",
        "pron": "may TİİMmeyt felt peyn; anTİL hii vil nat stap et dı cim",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem zaman sınırı anlamı yoktur hem de 'until' sonrasında 'will' kullanılamaz."
      },
      {
        "en": "My teammate felt pain; so he did not stop at the gym.",
        "pron": "may TİİMmeyt felt peyn; sou hii did nat stap et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada zıt bir davranışı bağlamak için 'however' kullanılmalıdır."
      }
    ],
    "expTR": "'However' (ancak / ne var ki) önceki cümleye zıt bir düşünce ekler ve genellikle noktalı virgül (veya nokta) ile virgül arasında kullanılır.",
    "expEN": "Use 'however' (typically preceded by a semicolon or period and followed by a comma) to introduce a contrasting statement.",
    "expUA": "Вживайте 'however' (зазвичай після крапки з комою або крапки та з комою після нього), щоб ввести протилежну думку."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "İş arkadaşın ekranı tamir ederken sen hangi dizüstü bilgisayarı tercih ediyorsun?",
    "ua": "Яки́й ноу́тбук ти обира́єш, по́ки твій коле́га ремонту́є екра́н?",
    "uaPron": "yaKIY noUTbuk tı obıRAyeş, POkı tviy koLEha remonTUye ekRAN",
    "correctIndex": 2,
    "options": [
      {
        "en": "Which laptop you prefer while your coworker repairs the screen?",
        "pron": "viç LEPtup yuu priFÖR vayl yor KOUvörkır riPEERZ dı skriin",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında 'you' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "Which laptop do you prefer so your coworker repairs the screen?",
        "pron": "viç LEPtup duu yuu priFÖR sou yor KOUvörkır riPEERZ dı skriin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı kişinin eylemini kıyaslarken 'while' kullanılmalıdır."
      },
      {
        "en": "Which laptop do you prefer while your coworker repairs the screen?",
        "pron": "viç LEPtup duu yuu priFÖR vayl yor KOUvörkır riPEERZ dı skriin",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Which laptop do you prefer while your coworker will repair the screen?",
        "pron": "viç LEPtup duu yuu priFÖR vayl yor KOUvörkır vil riPEER dı skriin",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('repairs') gereklidir."
      },
      {
        "en": "Which laptop do you prefer because of your coworker repairs the screen?",
        "pron": "viç LEPtup duu yuu priFÖR biKOZ ov yor KOUvörkır riPEERZ dı skriin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — MİKRO PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Mantıksal Sonuç Bağlacı (therefore — bu nedenle / dolayısıyla)",
    "tr": "Meslektaşım maaşını gelecek için biriktirdi; bu nedenle yeni bir bisiklet alabildi.",
    "ua": "Моя́ коле́га заоща́джувала свою́ зарпла́ту на майбу́тнє; тому́ вона́ змогла́ купи́ти нови́й велосипе́д.",
    "uaPron": "moYA koLEha zaoŞÇADjuvala svoYU zarPLAtu na mayBUTnye; toMU voNA zmohLA kuPItı noVIY velosıPED",
    "correctIndex": 1,
    "options": [
      {
        "en": "My colleague saved her salary for the future; although, she could afford a new bicycle.",
        "pron": "may KAliig seyvd hör SEləri foor dı FYUUçır; oolDOU şii kud ıFOORD e nyuu BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir ve noktalı virgülden sonra bu şekilde kullanılmaz; sonuç için 'therefore' gereklidir."
      },
      {
        "en": "My colleague saved her salary for the future; therefore, she could afford a new bicycle.",
        "pron": "may KAliig seyvd hör SEləri foor dı FYUUçır; DEERfoor şii kud ıFOORD e nyuu BAYsıkıl",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "My colleague saved her salary for the future; however, she could afford a new bicycle.",
        "pron": "may KAliig seyvd hör SEləri foor dı FYUUçır; hauEvır şii kud ıFOORD e nyuu BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'however' (ancak / fakat) zıtlık bildirir; para biriktirmenin doğal sonucunu ('bu nedenle') aktarmak için 'therefore' kullanılmalıdır."
      },
      {
        "en": "My colleague saved her salary for the future; because of she could afford a new bicycle.",
        "pron": "may KAliig seyvd hör SEləri foor dı FYUUçır; biKOZ ov şii kud ıFOORD e nyuu BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam bir cümlenin önüne gelmez hem de sebep-sonuç yönünü ters kurar."
      },
      {
        "en": "My colleague saved her salary for the future; or she could afford a new bicycle.",
        "pron": "may KAliig seyvd hör SEləri foor dı FYUUçır; oor şii kud ıFOORD e nyuu BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; mantıksal sonuç bildirmek için 'therefore' kullanılır."
      }
    ],
    "expTR": "'Therefore' (bu nedenle / dolayısıyla) iki cümle arasında mantıksal bir sonuç ilişkisi kurar; noktalı virgül veya noktadan sonra virgülle kullanılır.",
    "expEN": "Use 'therefore' (typically after a semicolon or period and followed by a comma) to express a logical consequence.",
    "expUA": "Вживайте 'therefore' (зазвичай після крапки з комою або крапки та з комою після нього), щоб виразити логічний наслідок."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (until — -e kadar)",
    "tr": "Yolcular, şoför otobüs kapısını açana kadar sırada bekleyecekler.",
    "ua": "Пасажи́ри чека́тимуть у че́рзі, по́ки воді́й не відчи́нить две́рі авто́буса.",
    "uaPron": "pasaJIri çeKAtımut u ÇERzi, POkı voDİY ne vidÇInıt DVEri avTObusa",
    "correctIndex": 3,
    "options": [
      {
        "en": "The passengers will wait in the line until the driver will open the bus door.",
        "pron": "dı PEsıncırz vil veyt in dı layn anTİL dı DRAYvır vil OUpın dı bas door",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('opens') gereklidir."
      },
      {
        "en": "The passengers will wait in the line because of the driver opens the bus door.",
        "pron": "dı PEsıncırz vil veyt in dı layn biKOZ ov dı DRAYvır OUpınz dı bas door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; süreklilik bitişi ('-e kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "The passengers will wait in the line or the driver opens the bus door.",
        "pron": "dı PEsıncırz vil veyt in dı layn oor dı DRAYvır OUpınz dı bas door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; zaman sınırı bildirmek için 'until' gereklidir."
      },
      {
        "en": "The passengers will wait in the line until the driver opens the bus door.",
        "pron": "dı PEsıncırz vil veyt in dı layn anTİL dı DRAYvır OUpınz dı bas door",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although the passengers will wait in the line, but the driver opens the bus door.",
        "pron": "oolDOU dı PEsıncırz vil veyt in dı layn, bat dı DRAYvır OUpınz dı bas door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'Until' (-e kadar) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('opens') kullanılır.",
    "expEN": "Never use 'will' after 'until'; use the Present Simple ('opens') even when referring to a future endpoint.",
    "expUA": "Ніколи не вживайте 'will' після 'until' — навіть для майбутнього часу використовуйте Present Simple ('opens')."
  },
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Yerel sakinler dünkü kaza yüzünden köprü hakkında endişelendiler.",
    "ua": "Місце́ві жи́телі хвилюва́лися за міст че́рез учора́шню ава́рію.",
    "uaPron": "misTSEvi JIteli hvılyuVAlısya za mist ÇErez uçoRAŞnyu aVAriyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Local residents worried about the bridge because of the accident yesterday.",
        "pron": "LOUkıl REzıdınts VÖrid ıBAUT dı bric biKOZ ov di EKsıdınt YEStırdey",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "Local residents worried about the bridge because the accident yesterday.",
        "pron": "LOUkıl REzıdınts VÖrid ıBAUT dı bric biKOZ di EKsıdınt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the accident yesterday' (dünkü kaza) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "Local residents worried about the bridge so the accident yesterday.",
        "pron": "LOUkıl REzıdınts VÖrid ıBAUT dı bric sou di EKsıdınt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "Local residents worried about the bridge although the accident yesterday.",
        "pron": "LOUkıl REzıdınts VÖrid ıBAUT dı bric oolDOU di EKsıdınt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of local residents worried about the bridge, there was an accident yesterday.",
        "pron": "biKOZ ov LOUkıl REzıdınts VÖrid ıBAUT dı bric, deer vaz en EKsıdınt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('local residents worried...') önüne gelemez."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the accident yesterday') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the accident yesterday') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменниковою групою ('the accident yesterday') без дієслова."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Güçlü Zıtlık Bağlacı (even though vs. but)",
    "tr": "Antrenörüm sonuçtan şüphe etmesine rağmen takım arkadaşlarım stadyumdaki maçı kazandı.",
    "ua": "На́віть по́при те, що мій тре́нер сумніва́вся в результа́ті, мої́ това́риші по кома́нді ви́грали гру на стадіо́ні.",
    "uaPron": "NAvit POprı te, şço miy TREner sumnivAVsya v rezulTAti, moYİ toVArışi po koMANdi VIhralı hru na stadiOni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Even though my coach doubted the result, but my teammates won the game at the stadium.",
        "pron": "İİvın dou may kouç DAUdıd dı riZALT, bat may TİİMmeyts van dı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Even though' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of my coach doubted the result, my teammates won the game at the stadium.",
        "pron": "biKOZ ov may kouç DAUdıd dı riZALT, may TİİMmeyts van dı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez; burada güçlü zıtlık ('-mesine rağmen') için 'Even though' kullanılmalıdır."
      },
      {
        "en": "Even though my coach will doubt the result, my teammates won the game at the stadium.",
        "pron": "İİvın dou may kouç vil daut dı riZALT, may TİİMmeyts van dı geym et dı STEYdiım",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will doubt' gelecek zaman kipi kullanılmaz; geçmiş zaman ('doubted') gereklidir."
      },
      {
        "en": "My coach doubted the result, until my teammates won the game at the stadium.",
        "pron": "may kouç DAUdıd dı riZALT, anTİL may TİİMmeyts van dı geym et dı STEYdiım",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada beklenmedik bir zıtlık ifade edilmektedir."
      },
      {
        "en": "Even though my coach doubted the result, my teammates won the game at the stadium.",
        "pron": "İİvın dou may kouç DAUdıd dı riZALT, may TİİMmeyts van dı geym et dı STEYdiım",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Even though' ('although' bağlacının daha vurgulu halidir) güçlü bir zıtlık bildirir; iki cümle arasına yalnızca virgül konur ve asla 'but' eklenmez.",
    "expEN": "'Even though' expresses strong contrast followed by a full clause; separate the clauses with a comma only—never add 'but'.",
    "expUA": "'Even though' виражає сильне протиставлення; між частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Müşteri fişi kontrol ederken yönetici neden kuralı açıklıyor?",
    "ua": "Чому́ ме́неджер поя́снює пра́вило, по́ки кліє́нт перевіря́є чек?",
    "uaPron": "çoMU MEnejer poYASnyuye PRAvılo, POkı kliYENT pereviRYAye çek",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why the manager explains the rule while the customer checks the receipt?",
        "pron": "vay dı MEnıcır iksPLEYNZ dı ruul vayl dı KAStımır çeks dı riSİİT",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'the manager' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "Why does the manager explain the rule so the customer checks the receipt?",
        "pron": "vay daz dı MEnıcır iksPLEYN dı ruul sou dı KAStımır çeks dı riSİİT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı kişinin eylemini kıyaslarken 'while' kullanılmalıdır."
      },
      {
        "en": "Why does the manager explain the rule while the customer checks the receipt?",
        "pron": "vay daz dı MEnıcır iksPLEYN dı ruul vayl dı KAStımır çeks dı riSİİT",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why does the manager explain the rule while the customer will check the receipt?",
        "pron": "vay daz dı MEnıcır iksPLEYN dı ruul vayl dı KAStımır vil çek dı riSİİT",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('checks') gereklidir."
      },
      {
        "en": "Why does the manager explain the rule because of the customer checks the receipt?",
        "pron": "vay daz dı MEnıcır iksPLEYN dı ruul biKOZ ov dı KAStımır çeks dı riSİİT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — MİKRO PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Mantıksal Sonuç Bağlacı (therefore — bu nedenle / dolayısıyla)",
    "tr": "Meslektaşım üniversitede iyi bir deneyim kazandı; bu nedenle yeni hedefine ulaştı.",
    "ua": "Мій коле́га мав до́брий до́свід в університе́ті; тому́ він дося́г своє́ї ново́ї мети́.",
    "uaPron": "miy koLEha mav DOBrıy DOSvid v universıTEti; toMU vin doSYAH svoYEyi noVOyi meTI",
    "correctIndex": 3,
    "options": [
      {
        "en": "My colleague had a good experience at the university; although, he reached his new goal.",
        "pron": "may KAliig hed e gud iksPİriıns et dı yuunıVÖÖRsıti; oolDOU hii riiçt hiz nyuu goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir ve noktalı virgülden sonra bu şekilde kullanılmaz; sonuç için 'therefore' gereklidir."
      },
      {
        "en": "My colleague had a good experience at the university; however, he reached his new goal.",
        "pron": "may KAliig hed e gud iksPİriıns et dı yuunıVÖÖRsıti; hauEvır hii riiçt hiz nyuu goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'however' (ancak / fakat) zıtlık bildirir; kazanılan deneyimin doğal sonucunu ('bu nedenle') aktarmak için 'therefore' kullanılmalıdır."
      },
      {
        "en": "My colleague had a good experience at the university; because of he reached his new goal.",
        "pron": "may KAliig hed e gud iksPİriıns et dı yuunıVÖÖRsıti; biKOZ ov hii riiçt hiz nyuu goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam bir cümlenin önüne gelmez hem de sebep-sonuç yönünü ters kurar."
      },
      {
        "en": "My colleague had a good experience at the university; therefore, he reached his new goal.",
        "pron": "may KAliig hed e gud iksPİriıns et dı yuunıVÖÖRsıti; DEERfoor hii riiçt hiz nyuu goul",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "My colleague had a good experience at the university; or he reached his new goal.",
        "pron": "may KAliig hed e gud iksPİriıns et dı yuunıVÖÖRsıti; oor hii riiçt hiz nyuu goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; mantıksal sonuç bildirmek için 'therefore' kullanılır."
      }
    ],
    "expTR": "'Therefore' (bu nedenle / dolayısıyla) iki cümle arasında mantıksal bir sonuç ilişkisi kurar; noktalı virgül veya noktadan sonra virgülle kullanılır.",
    "expEN": "Use 'therefore' (typically after a semicolon or period and followed by a comma) to express a logical consequence.",
    "expUA": "Вживайте 'therefore' (зазвичай після крапки з комою або крапки та з комою після нього), щоб виразити логічний наслідок."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — bulur bulmaz)",
    "tr": "Gönüllü cüzdanı bulur bulmaz polis memuruna verecek.",
    "ua": "Волонте́р відда́сть гамане́ць поліце́йському, що́йно зна́йде його́.",
    "uaPron": "volonTER vidDAST hamaNETS poliTSEYSkomu, ŞÇOYno ZNAYde yoHO",
    "correctIndex": 0,
    "options": [
      {
        "en": "The volunteer will give the wallet to the police officer as soon as he finds it.",
        "pron": "dı vaalınTİİR vil giv dı VOlIt tu dı pıLİİS Ofısır ez suun ez hii fayndz it",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The volunteer will give the wallet to the police officer as soon as he will find it.",
        "pron": "dı vaalınTİİR vil giv dı VOlIt tu dı pıLİİS Ofısır ez suun ez hii vil faynd it",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('finds') gereklidir."
      },
      {
        "en": "The volunteer will give the wallet to the police officer because of he finds it.",
        "pron": "dı vaalınTİİR vil giv dı VOlIt tu dı pıLİİS Ofısır biKOZ ov hii fayndz it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; anlık zaman uyumu ('bulur bulmaz') için 'as soon as' kullanılmalıdır."
      },
      {
        "en": "The volunteer will give the wallet to the police officer or he finds it.",
        "pron": "dı vaalınTİİR vil giv dı VOlIt tu dı pıLİİS Ofısır oor hii fayndz it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; zaman sıralaması için 'as soon as' gereklidir."
      },
      {
        "en": "Although the volunteer will give the wallet to the police officer, but he finds it.",
        "pron": "oolDOU dı vaalınTİİR vil giv dı VOlIt tu dı pıLİİS Ofısır, bat hii fayndz it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'As soon as' (-er -mez) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('finds') kullanılır.",
    "expEN": "Never use 'will' after 'as soon as'; use the Present Simple ('finds') even when referring to a future action.",
    "expUA": "Ніколи не вживайте 'will' після 'as soon as' — навіть для майбутньої дії використовуйте Present Simple ('finds')."
  },
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "E-postadaki programı kontrol et, yoksa toplantıyı kaçıracaksın!",
    "ua": "Переві́р ро́зклад в електро́нному листі́, іна́кше ти про́пустиш зу́стріч!",
    "uaPron": "pereVİR ROZklad v elekTRONnomu lısTİ, iNAKşe tı proPUStış ZUStriç",
    "correctIndex": 4,
    "options": [
      {
        "en": "Check the schedule in the email, because you will miss the meeting!",
        "pron": "çek dı SKEcuul in di İİmeyl, biKOZ yuu vil mis dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Check the schedule in the email, so you will miss the meeting!",
        "pron": "çek dı SKEcuul in di İİmeyl, sou yuu vil mis dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('programı kontrol et bu yüzden toplantıyı kaçıracaksın' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Check the schedule in the email, although you will miss the meeting!",
        "pron": "çek dı SKEcuul in di İİmeyl, oolDOU yuu vil mis dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Check the schedule in the email, until you will miss the meeting!",
        "pron": "çek dı SKEcuul in di İİmeyl, anTİL yuu vil mis dı Mİİting",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      },
      {
        "en": "Check the schedule in the email, or you will miss the meeting!",
        "pron": "çek dı SKEcuul in di İİmeyl, oor yuu vil mis dı Mİİting",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir emir veya uyarı cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the instruction is ignored.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Güçlü Zıtlık Bağlacı (even though vs. but)",
    "tr": "Mahallede gürültü olmasına rağmen öğrenciler kütüphanede projeyi tartıştılar.",
    "ua": "На́віть по́при те, що в райо́ні був шум, студе́нти обговори́ли проє́кт у бібліоте́ці.",
    "uaPron": "NAvit POprı te, şço v raYOni buv şum, stuDENtı obhovoRIlı proYEKT u biblioTEtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Even though there was noise in the neighborhood, but the students discussed the project at the library.",
        "pron": "İİvın dou deer vaz noyz in dı NEYbırhud, bat dı STYUUdınts dısKAST dı PRAAcekt et dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Even though' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Even though there was noise in the neighborhood, the students discussed the project at the library.",
        "pron": "İİvın dou deer vaz noyz in dı NEYbırhud, dı STYUUdınts dısKAST dı PRAAcekt et dı LAYbreri",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Because of there was noise in the neighborhood, the students discussed the project at the library.",
        "pron": "biKOZ ov deer vaz noyz in dı NEYbırhud, dı STYUUdınts dısKAST dı PRAAcekt et dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez; burada güçlü zıtlık ('-masına rağmen') için 'Even though' kullanılmalıdır."
      },
      {
        "en": "Even though there will be noise in the neighborhood, the students discussed the project at the library.",
        "pron": "İİvın dou deer vil bii noyz in dı NEYbırhud, dı STYUUdınts dısKAST dı PRAAcekt et dı LAYbreri",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will be' gelecek zaman kipi kullanılmaz; geçmiş zaman ('was') gereklidir."
      },
      {
        "en": "There was noise in the neighborhood, until the students discussed the project at the library.",
        "pron": "deer vaz noyz in dı NEYbırhud, anTİL dı STYUUdınts dısKAST dı PRAAcekt et dı LAYbreri",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada beklenmedik bir zıtlık ifade edilmektedir."
      }
    ],
    "expTR": "'Even though' ('although' bağlacının daha vurgulu halidir) güçlü bir zıtlık bildirir; iki cümle arasına yalnızca virgül konur ve asla 'but' eklenmez.",
    "expEN": "'Even though' expresses strong contrast followed by a full clause; separate the clauses with a comma only—never add 'but'.",
    "expUA": "'Even though' виражає сильне протиставлення; між частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Tamirci arabayı tamir ederken müşteri neden şirketini arıyor?",
    "ua": "Чому́ кліє́нт телефо́нує у свою́ компа́нію, по́ки меха́нік ремонту́є маши́ну?",
    "uaPron": "çoMU kliYENT telefoNUye u svoYU komPAniyu, POkı meHAnik remonTUye maŞInu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why the customer is calling his company while the mechanic repairs the car?",
        "pron": "vay dı KAStımır iz KOOling hiz KAMpıni vayl dı mıKEnik riPEERZ dı kar",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Şimdiki Zaman Wh- sorularında 'is' yardımcı fiili özneden ('the customer') önce gelmelidir."
      },
      {
        "en": "Why is the customer calling his company so the mechanic repairs the car?",
        "pron": "vay iz dı KAStımır KOOling hiz KAMpıni sou dı mıKEnik riPEERZ dı kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı kişinin eylemini kıyaslarken 'while' kullanılmalıdır."
      },
      {
        "en": "Why is the customer calling his company while the mechanic repairs the car?",
        "pron": "vay iz dı KAStımır KOOling hiz KAMpıni vayl dı mıKEnik riPEERZ dı kar",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why is the customer calling his company while the mechanic will repair the car?",
        "pron": "vay iz dı KAStımır KOOling hiz KAMpıni vayl dı mıKEnik vil riPEER dı kar",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('repairs') gereklidir."
      },
      {
        "en": "Why is the customer calling his company because of the mechanic repairs the car?",
        "pron": "vay iz dı KAStımır KOOling hiz KAMpıni biKOZ ov dı mıKEnik riPEERZ dı kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — MİKRO PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Mantıksal Sonuç Bağlacı (therefore — bu nedenle / dolayısıyla)",
    "tr": "Ortağım hatasını fark etti; bu nedenle müşteriden özür diledi.",
    "ua": "Мій партне́р усвідо́мив свою́ по́милку; тому́ він ви́бачився пе́ред кліє́нтом.",
    "uaPron": "miy partNER usviDOmıv svoYU POmılku; toMU vin VIbaçıvsya PEred kliYENtom",
    "correctIndex": 2,
    "options": [
      {
        "en": "My partner realized his mistake; although, he apologized to the customer.",
        "pron": "may PARTnır RİIlayzd hiz mısTEYK; oolDOU hii ıPAlıcayzd tu dı KAStımır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir ve noktalı virgülden sonra bu şekilde kullanılmaz; sonuç için 'therefore' gereklidir."
      },
      {
        "en": "My partner realized his mistake; however, he apologized to the customer.",
        "pron": "may PARTnır RİIlayzd hiz mısTEYK; hauEvır hii ıPAlıcayzd tu dı KAStımır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'however' (ancak / fakat) zıtlık bildirir; hatayı fark etmenin doğal sonucunu ('bu nedenle') aktarmak için 'therefore' kullanılmalıdır."
      },
      {
        "en": "My partner realized his mistake; therefore, he apologized to the customer.",
        "pron": "may PARTnır RİIlayzd hiz mısTEYK; DEERfoor hii ıPAlıcayzd tu dı KAStımır",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "My partner realized his mistake; because of he apologized to the customer.",
        "pron": "may PARTnır RİIlayzd hiz mısTEYK; biKOZ ov hii ıPAlıcayzd tu dı KAStımır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam bir cümlenin önüne gelmez hem de sebep-sonuç yönünü ters kurar."
      },
      {
        "en": "My partner realized his mistake; or he apologized to the customer.",
        "pron": "may PARTnır RİIlayzd hiz mısTEYK; oor hii ıPAlıcayzd tu dı KAStımır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; mantıksal sonuç bildirmek için 'therefore' kullanılır."
      }
    ],
    "expTR": "'Therefore' (bu nedenle / dolayısıyla) iki cümle arasında mantıksal bir sonuç ilişkisi kurar; noktalı virgül veya noktadan sonra virgülle kullanılır.",
    "expEN": "Use 'therefore' (typically after a semicolon or period and followed by a comma) to express a logical consequence.",
    "expUA": "Вживайте 'therefore' (зазвичай після крапки з комою або крапки та з комою після нього), щоб виразити логічний наслідок."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (until — -e kadar)",
    "tr": "Gençler, antrenör spor salonuna gelene kadar kalabalığın içinde bekleyecekler.",
    "ua": "Мо́лодь чека́тиме в на́товпі, по́ки тре́нер не при́йде до спортза́лу.",
    "uaPron": "MOlod çeKAtıme v NAtovpi, POkı TREner ne PRIYde do sportZAlu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Young people will wait in the crowd until the coach will arrive at the gym.",
        "pron": "yang Pİİpıl vil veyt in dı kraud anTİL dı kouç vil ıRAYV et dı cim",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('arrives') gereklidir."
      },
      {
        "en": "Young people will wait in the crowd because of the coach arrives at the gym.",
        "pron": "yang Pİİpıl vil veyt in dı kraud biKOZ ov dı kouç ıRAYVZ et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; süreklilik bitişi ('-e kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "Young people will wait in the crowd or the coach arrives at the gym.",
        "pron": "yang Pİİpıl vil veyt in dı kraud oor dı kouç ıRAYVZ et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; zaman sınırı bildirmek için 'until' gereklidir."
      },
      {
        "en": "Although young people will wait in the crowd, but the coach arrives at the gym.",
        "pron": "oolDOU yang Pİİpıl vil veyt in dı kraud, bat dı kouç ıRAYVZ et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      },
      {
        "en": "Young people will wait in the crowd until the coach arrives at the gym.",
        "pron": "yang Pİİpıl vil veyt in dı kraud anTİL dı kouç ıRAYVZ et dı cim",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Until' (-e kadar) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('arrives') kullanılır.",
    "expEN": "Never use 'will' after 'until'; use the Present Simple ('arrives') even when referring to a future endpoint.",
    "expUA": "Ніколи не вживайте 'will' після 'until' — навіть для майбутнього часу використовуйте Present Simple ('arrives')."
  },
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "İtfaiyeci kalabalık yüzünden köprüyü geçmedi.",
    "ua": "Поже́жник не перейшо́в міст че́рез на́товп.",
    "uaPron": "poJEJnık ne pereyŞOV mist ÇErez NAtovp",
    "correctIndex": 0,
    "options": [
      {
        "en": "The firefighter did not cross the bridge because of the crowd.",
        "pron": "dı FAYırfaytır did nat kroos dı bric biKOZ ov dı kraud",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "The firefighter did not cross the bridge because the crowd.",
        "pron": "dı FAYırfaytır did nat kroos dı bric biKOZ dı kraud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the crowd' (kalabalık) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "The firefighter did not cross the bridge so the crowd.",
        "pron": "dı FAYırfaytır did nat kroos dı bric sou dı kraud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "The firefighter did not cross the bridge although the crowd.",
        "pron": "dı FAYırfaytır did nat kroos dı bric oolDOU dı kraud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of the firefighter did not cross the bridge, there was a crowd.",
        "pron": "biKOZ ov dı FAYırfaytır did nat kroos dı bric, deer vaz e kraud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('the firefighter did not cross...') önüne gelemez."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the crowd') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the crowd') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('the crowd') без дієслова."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Güçlü Zıtlık Bağlacı (even though vs. but)",
    "tr": "Tamirci bir hata fark etmesine rağmen akşamdan önce bisikleti tamir etti.",
    "ua": "На́віть по́при те, що меха́нік помі́тив по́милку, він полаго́див велосипе́д до ве́чора.",
    "uaPron": "NAvit POprı te, şço meHAnik poMİtıv POmılku, vin polaHOdıv velosıPED do VEçora",
    "correctIndex": 3,
    "options": [
      {
        "en": "Even though the mechanic noticed a mistake, but he repaired the bicycle before evening.",
        "pron": "İİvın dou dı mıKEnik NOUtıst e mısTEYK, bat hii riPEERD dı BAYsıkıl biFOOR İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Even though' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of the mechanic noticed a mistake, he repaired the bicycle before evening.",
        "pron": "biKOZ ov dı mıKEnik NOUtıst e mısTEYK, hii riPEERD dı BAYsıkıl biFOOR İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez; burada güçlü zıtlık ('-mesine rağmen') için 'Even though' kullanılmalıdır."
      },
      {
        "en": "Even though the mechanic will notice a mistake, he repaired the bicycle before evening.",
        "pron": "İİvın dou dı mıKEnik vil NOUtıs e mısTEYK, hii riPEERD dı BAYsıkıl biFOOR İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will notice' gelecek zaman kipi kullanılmaz; geçmiş zaman ('noticed') gereklidir."
      },
      {
        "en": "Even though the mechanic noticed a mistake, he repaired the bicycle before evening.",
        "pron": "İİvın dou dı mıKEnik NOUtıst e mısTEYK, hii riPEERD dı BAYsıkıl biFOOR İİVning",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic noticed a mistake, until he repaired the bicycle before evening.",
        "pron": "dı mıKEnik NOUtıst e mısTEYK, anTİL hii riPEERD dı BAYsıkıl biFOOR İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada beklenmedik bir zıtlık ifade edilmektedir."
      }
    ],
    "expTR": "'Even though' ('although' bağlacının daha vurgulu halidir) güçlü bir zıtlık bildirir; iki cümle arasına yalnızca virgül konur ve asla 'but' eklenmez.",
    "expEN": "'Even though' expresses strong contrast followed by a full clause; separate the clauses with a comma only—never add 'but'.",
    "expUA": "'Even though' виражає сильне протиставлення; між частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Meslektaşın banka hesabını kontrol ederken yöneticin neden sözleşmeyi tartışıyor?",
    "ua": "Чому́ твій ме́неджер обгово́рює контра́кт, по́ки твій коле́га перевіря́є ба́нківський раху́нок?",
    "uaPron": "çoMU tviy MEnejer obhoVOryuye konTRAKT, POkı tviy koLEha pereviRYAye BANkivskıy raHUnok",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why your manager discusses the contract while your colleague checks the bank account?",
        "pron": "vay yor MEnıcır dısKAsız dı KANtrekt vayl yor KAliig çeks dı benk ıKAUNT",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'your manager' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "Why does your manager discuss the contract while your colleague checks the bank account?",
        "pron": "vay daz yor MEnıcır dısKAS dı KANtrekt vayl yor KAliig çeks dı benk ıKAUNT",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why does your manager discuss the contract so your colleague checks the bank account?",
        "pron": "vay daz yor MEnıcır dısKAS dı KANtrekt sou yor KAliig çeks dı benk ıKAUNT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı kişinin eylemini kıyaslarken 'while' kullanılmalıdır."
      },
      {
        "en": "Why does your manager discuss the contract while your colleague will check the bank account?",
        "pron": "vay daz yor MEnıcır dısKAS dı KANtrekt vayl yor KAliig vil çek dı benk ıKAUNT",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('checks') gereklidir."
      },
      {
        "en": "Why does your manager discuss the contract because of your colleague checks the bank account?",
        "pron": "vay daz yor MEnıcır dısKAS dı KANtrekt biKOZ ov yor KAliig çeks dı benk ıKAUNT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — MİKRO PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Uyarı ve Sonuç (or — yoksa / aksi takdirde)",
    "tr": "Anahtarlarını akrabana ödünç ver, yoksa ofisi açamayacak!",
    "ua": "Пози́ч свої́ ключі́ свої́й ро́дичці, іна́кше вона́ не відчи́нить о́фіс!",
    "uaPron": "poZIÇ svoYİ klyuÇİ svoYİY ROdıçtsi, iNAKşe voNA ne vidÇInıt Ofis",
    "correctIndex": 4,
    "options": [
      {
        "en": "Lend your keys to your relative, because she will not open the office!",
        "pron": "lend yor kiiz tu yor RElıtiv, biKOZ şii vil nat OUpın di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because' sebep bildirir; uyarı cümlesinin ardından olumsuz ihtimali ('yoksa') belirtmek için 'or' kullanılmalıdır."
      },
      {
        "en": "Lend your keys to your relative, so she will not open the office!",
        "pron": "lend yor kiiz tu yor RElıtiv, sou şii vil nat OUpın di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' doğal sonuç bildirir ('anahtarları ver bu yüzden ofisi açamayacak' mantıksızdır); uyarı için 'or' gerekir."
      },
      {
        "en": "Lend your keys to your relative, although she will not open the office!",
        "pron": "lend yor kiiz tu yor RElıtiv, oolDOU şii vil nat OUpın di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; burada uyarı sonucu ('yoksa') için 'or' kullanılmalıdır."
      },
      {
        "en": "Lend your keys to your relative, until she will not open the office!",
        "pron": "lend yor kiiz tu yor RElıtiv, anTİL şii vil nat OUpın di Ofıs",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de 'until' zaman bağlacından sonra asla 'will' kullanılmaz."
      },
      {
        "en": "Lend your keys to your relative, or she will not open the office!",
        "pron": "lend yor kiiz tu yor RElıtiv, oor şii vil nat OUpın di Ofıs",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir emir veya tavsiye cümlesinin ardından uyulmadığında yaşanacak olumsuz sonucu ('yoksa') bildirmek için 'or' bağlacı kullanılır.",
    "expEN": "Use 'or' after an imperative sentence to warn about the negative consequence if the instruction is ignored.",
    "expUA": "Після наказового речення вживайте 'or', щоб попередити про негативний наслідок («інакше»)."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (as soon as — karar verir vermez)",
    "tr": "Patron plana karar verir vermez gönüllü programı paylaşacak.",
    "ua": "Волонте́р поді́литься ро́зкладом, що́йно бос ви́значиться з пла́ном.",
    "uaPron": "volonTER poDİlıtsya ROZkladom, ŞÇOYno bos VIznaçıtsya z PLAnom",
    "correctIndex": 1,
    "options": [
      {
        "en": "The volunteer will share the schedule as soon as the boss will decide on the plan.",
        "pron": "dı vaalınTİİR vil şeer dı SKEcuul ez suun ez dı bos vil diSAYD on dı plen",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'as soon as' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('decides') gereklidir."
      },
      {
        "en": "The volunteer will share the schedule as soon as the boss decides on the plan.",
        "pron": "dı vaalınTİİR vil şeer dı SKEcuul ez suun ez dı bos diSAYDZ on dı plen",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The volunteer will share the schedule because of the boss decides on the plan.",
        "pron": "dı vaalınTİİR vil şeer dı SKEcuul biKOZ ov dı bos diSAYDZ on dı plen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; anlık zaman uyumu ('karar verir vermez') için 'as soon as' kullanılmalıdır."
      },
      {
        "en": "The volunteer will share the schedule or the boss decides on the plan.",
        "pron": "dı vaalınTİİR vil şeer dı SKEcuul oor dı bos diSAYDZ on dı plen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; zaman sıralaması için 'as soon as' gereklidir."
      },
      {
        "en": "Although the volunteer will share the schedule, but the boss decides on the plan.",
        "pron": "oolDOU dı vaalınTİİR vil şeer dı SKEcuul, bat dı bos diSAYDZ on dı plen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'As soon as' (-er -mez) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('decides') kullanılır.",
    "expEN": "Never use 'will' after 'as soon as'; use the Present Simple ('decides') even when referring to a future action.",
    "expUA": "Ніколи не вживайте 'will' після 'as soon as' — навіть для майбутньої дії використовуйте Present Simple ('decides')."
  },
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Tam Cümleyle Sebep Bildirme (because vs. because of)",
    "tr": "İş arkadaşım kütüphaneyi tercih ediyor çünkü gürültüden nefret ediyor.",
    "ua": "Моя́ коле́га віддає́ перева́гу бібліоте́ці, тому́ що ненави́дить шум.",
    "uaPron": "moYA koLEha viddaYE pereVAhu biblioTEtsi, toMU şço neNAvıdıt şum",
    "correctIndex": 3,
    "options": [
      {
        "en": "My coworker prefers the library because of she hates noise.",
        "pron": "may KOUvörkır priFÖRZ dı LAYbreri biKOZ ov şii heyts noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' yalnızca fiilsiz isim gruplarının önüne gelir; burada özne ve fiili olan tam cümle ('she hates noise') olduğu için 'because' gerekir."
      },
      {
        "en": "My coworker prefers the library so she hates noise.",
        "pron": "may KOUvörkır priFÖRZ dı LAYbreri sou şii heyts noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; kütüphaneyi tercih etmesinin sebebini ('çünkü gürültüden nefret ediyor') açıklamak için 'because' kullanılmalıdır."
      },
      {
        "en": "Because my coworker prefers the library, so she hates noise.",
        "pron": "biKOZ may KOUvörkır priFÖRZ dı LAYbreri, sou şii heyts noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede aynı cümlede hem 'because' hem 'so' birlikte kullanılamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "My coworker prefers the library because she hates noise.",
        "pron": "may KOUvörkır priFÖRZ dı LAYbreri biKOZ şii heyts noyz",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "My coworker prefers the library although she hates noise.",
        "pron": "may KOUvörkır priFÖRZ dı LAYbreri oolDOU şii heyts noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir; sebep açıklamak için 'because' kullanılır."
      }
    ],
    "expTR": "Boşluktan sonra özne ve fiili bulunan tam bir yan cümle ('she hates noise') geliyorsa 'because of' değil 'because' kullanılır.",
    "expEN": "Use 'because' (not 'because of') when followed by a complete clause containing a subject and verb.",
    "expUA": "Вживайте 'because' (а не 'because of'), коли далі йде повне речення з підметом і присудком."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zıtlık Bağlacı & Noktalama (however — ancak / ne var ki)",
    "tr": "Yolcu havaalanında dizüstü bilgisayarını düşürdü; ancak ekran kırılmadı.",
    "ua": "Пасажи́р упусти́в свій ноу́тбук в аеропо́рті; проте́ екра́н не розби́вся.",
    "uaPron": "pasaJIR upusTIV sviy noUTbuk v aeroPORti; proTE ekRAN ne rozBIVsya",
    "correctIndex": 0,
    "options": [
      {
        "en": "The passenger dropped his laptop at the airport; however, the screen did not break.",
        "pron": "dı PEsıncır drapt hiz LEPtup et di EERport; hauEvır dı skriin did nat breyk",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "The passenger dropped his laptop at the airport; therefore, the screen did not break.",
        "pron": "dı PEsıncır drapt hiz LEPtup et di EERport; DEERfoor dı skriin did nat breyk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'therefore' (bu nedenle) sonuç bildirir; bilgisayarın düşmesine karşın ekranın kırılmaması zıtlık ('however') içerir."
      },
      {
        "en": "The passenger dropped his laptop at the airport; because of the screen did not break.",
        "pron": "dı PEsıncır drapt hiz LEPtup et di EERport; biKOZ ov dı skriin did nat breyk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam bir cümlenin önüne gelmez hem de zıtlık ('ancak') anlamı taşımaz."
      },
      {
        "en": "The passenger dropped his laptop at the airport; until the screen will not break.",
        "pron": "dı PEsıncır drapt hiz LEPtup et di EERport; anTİL dı skriin vil nat breyk",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem zaman sınırı anlamı yoktur hem de 'until' sonrasında 'will' kullanılamaz."
      },
      {
        "en": "The passenger dropped his laptop at the airport; so the screen did not break.",
        "pron": "dı PEsıncır drapt hiz LEPtup et di EERport; sou dı skriin did nat breyk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; burada şaşırtıcı bir zıtlık geçişi için 'however' kullanılmalıdır."
      }
    ],
    "expTR": "'However' (ancak / ne var ki) önceki cümleye zıt bir düşünce ekler ve genellikle noktalı virgül (veya nokta) ile virgül arasında kullanılır.",
    "expEN": "Use 'however' (typically preceded by a semicolon or period and followed by a comma) to introduce a contrasting statement.",
    "expUA": "Вживайте 'however' (зазвичай після крапки з комою або крапки та з комою після нього), щоб ввести протилежну думку."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Müşteri kredi kartıyla ödeme yaparken meslektaşın neden fatura hakkında şikayet ediyor?",
    "ua": "Чому́ твій коле́га ска́ржиться на раху́нок, по́ки кліє́нт пла́тить креди́тною ка́рткою?",
    "uaPron": "çoMU tviy koLEha SKARjıtsya na raHUnok, POkı kliYENT PLAtıt kreDITnoyu KARTkoyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why your colleague complains about the bill while the customer pays by credit card?",
        "pron": "vay yor KAliig kımPLEYNZ ıBAUT dı bil vayl dı KAStımır peyz bay KREdıt kard",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında tekil 'your colleague' öznesinden önce 'does' yardımcı fiili zorunludur."
      },
      {
        "en": "Why does your colleague complain about the bill so the customer pays by credit card?",
        "pron": "vay daz yor KAliig kımPLEYN ıBAUT dı bil sou dı KAStımır peyz bay KREdıt kard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı kişinin eylemini kıyaslarken 'while' kullanılmalıdır."
      },
      {
        "en": "Why does your colleague complain about the bill while the customer pays by credit card?",
        "pron": "vay daz yor KAliig kımPLEYN ıBAUT dı bil vayl dı KAStımır peyz bay KREdıt kard",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why does your colleague complain about the bill while the customer will pay by credit card?",
        "pron": "vay daz yor KAliig kımPLEYN ıBAUT dı bil vayl dı KAStımır vil pey bay KREdıt kard",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('pays') gereklidir."
      },
      {
        "en": "Why does your colleague complain about the bill because of the customer pays by credit card?",
        "pron": "vay daz yor KAliig kımPLEYN ıBAUT dı bil biKOZ ov dı KAStımır peyz bay KREdıt kard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — MİKRO PAKET 10 (SORULAR: 46 - 50 / BÜYÜK FİNAL)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "Mantıksal Sonuç Bağlacı (therefore — bu nedenle / dolayısıyla)",
    "tr": "Yönetici maaşımı artırmayı kabul etti; bu nedenle şirkette kaldım.",
    "ua": "Ме́неджер пого́дився підня́ти мою́ зарпла́ту; тому́ я залиши́вся в компа́нії.",
    "uaPron": "MEnejer poHOdıvsya pidNYAtı moYU zarPLAtu; toMU ya zalıŞIVsya v komPAniyi",
    "correctIndex": 1,
    "options": [
      {
        "en": "The manager agreed to raise my salary; although, I stayed at the company.",
        "pron": "dı MEnıcır ıGRİİD tu reyz may SEləri; oolDOU ay steyd et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) zıtlık bildirir ve noktalı virgülden sonra bu şekilde kullanılmaz; sonuç için 'therefore' gereklidir."
      },
      {
        "en": "The manager agreed to raise my salary; therefore, I stayed at the company.",
        "pron": "dı MEnıcır ıGRİİD tu reyz may SEləri; DEERfoor ay steyd et dı KAMpıni",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "The manager agreed to raise my salary; however, I stayed at the company.",
        "pron": "dı MEnıcır ıGRİİD tu reyz may SEləri; hauEvır ay steyd et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'however' (ancak / fakat) zıtlık bildirir; maaş artışının doğal sonucunu ('bu nedenle') aktarmak için 'therefore' kullanılmalıdır."
      },
      {
        "en": "The manager agreed to raise my salary; because of I stayed at the company.",
        "pron": "dı MEnıcır ıGRİİD tu reyz may SEləri; biKOZ ov ay steyd et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' hem tam bir cümlenin önüne gelmez hem de sebep-sonuç yönünü ters kurar."
      },
      {
        "en": "The manager agreed to raise my salary; or I stayed at the company.",
        "pron": "dı MEnıcır ıGRİİD tu reyz may SEləri; oor ay steyd et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; mantıksal sonuç bildirmek için 'therefore' kullanılır."
      }
    ],
    "expTR": "'Therefore' (bu nedenle / dolayısıyla) iki cümle arasında mantıksal bir sonuç ilişkisi kurar; noktalı virgül veya noktadan sonra virgülle kullanılır.",
    "expEN": "Use 'therefore' (typically after a semicolon or period and followed by a comma) to express a logical consequence.",
    "expUA": "Вживайте 'therefore' (зазвичай після крапки з комою або крапки та з комою після нього), щоб виразити логічний наслідок."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Zaman Bağlacında 'will' Yasağı (until — -e kadar)",
    "tr": "İtfaiyeciler yolu açana kadar sürücüler otoyolda bekleyecekler.",
    "ua": "Водії́ чека́тимуть на шосе́, по́ки поже́жники не відкри́ють доро́гу.",
    "uaPron": "vodiYİ çeKAtımut na şoSE, POkı poJEJnıkı ne vidKRIyut doROhu",
    "correctIndex": 3,
    "options": [
      {
        "en": "The drivers will wait on the highway until the firefighters will open the road.",
        "pron": "dı DRAYvırz vil veyt on dı HAYvey anTİL dı FAYırfaytırz vil OUpın dı roud",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' zaman bağlacından hemen sonra gelecek zaman anlamı olsa bile ASLA 'will' kullanılmaz; geniş zaman ('open') gereklidir."
      },
      {
        "en": "The drivers will wait on the highway because of the firefighters open the road.",
        "pron": "dı DRAYvırz vil veyt on dı HAYvey biKOZ ov dı FAYırfaytırz OUpın dı roud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; süreklilik bitişi ('-e kadar') için 'until' kullanılmalıdır."
      },
      {
        "en": "The drivers will wait on the highway or the firefighters open the road.",
        "pron": "dı DRAYvırz vil veyt on dı HAYvey oor dı FAYırfaytırz OUpın dı roud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'or' uyarı veya alternatif bildirir; zaman sınırı bildirmek için 'until' gereklidir."
      },
      {
        "en": "The drivers will wait on the highway until the firefighters open the road.",
        "pron": "dı DRAYvırz vil veyt on dı HAYvey anTİL dı FAYırfaytırz OUpın dı roud",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Although the drivers will wait on the highway, but the firefighters open the road.",
        "pron": "oolDOU dı DRAYvırz vil veyt on dı HAYvey, bat dı FAYırfaytırz OUpın dı roud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam uymaz hem de aynı cümlede 'Although' ile 'but' birlikte kullanılamaz."
      }
    ],
    "expTR": "'Until' (-e kadar) zaman bağlacından sonra gelecek zaman anlamı taşısa dahi kesinlikle 'will' kullanılmaz; Present Simple ('open') kullanılır.",
    "expEN": "Never use 'will' after 'until'; use the Present Simple ('open') even when referring to a future endpoint.",
    "expUA": "Ніколи не вживайте 'will' після 'until' — навіть для майбутнього часу використовуйте Present Simple ('open')."
  },
  {
    "level": "B1",
    "sentenceType": "REASON_RESULT",
    "category": "İsimle Sebep Bildirme (because of vs. because)",
    "tr": "Yolcular yaralanma yüzünden maça katılmadılar.",
    "ua": "Пасажи́ри не приєдна́лися до гри че́рез тра́вму.",
    "uaPron": "pasaJIri ne prıyeDNAlısya do hrı ÇErez TRAVmu",
    "correctIndex": 0,
    "options": [
      {
        "en": "The passengers did not join the game because of the injury.",
        "pron": "dı PEsıncırz did nat coyn dı geym biKOZ ov di İNcıri",
        "tag": "Reason, Result & Choice",
        "tagClass": "kt-reason",
        "whyNotTR": ""
      },
      {
        "en": "The passengers did not join the game because the injury.",
        "pron": "dı PEsıncırz did nat coyn dı geym biKOZ di İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the injury' (yaralanma) fiilsiz bir isim öbeğidir; tek başına isimlerden önce 'because' değil 'because of' kullanılmalıdır."
      },
      {
        "en": "The passengers did not join the game so the injury.",
        "pron": "dı PEsıncırz did nat coyn dı geym sou di İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir ve bir isim öbeğinin önüne gelmez; sebep bildirmek için 'because of' gereklidir."
      },
      {
        "en": "The passengers did not join the game although the injury.",
        "pron": "dı PEsıncırz did nat coyn dı geym oolDOU di İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'although' (-e rağmen) yalnızca özne ve fiili olan tam cümlelerin başına gelir ve zıtlık bildirir."
      },
      {
        "en": "Because of the passengers did not join the game, there was an injury.",
        "pron": "biKOZ ov dı PEsıncırz did nat coyn dı geym, deer vaz en İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam bir cümlenin ('the passengers did not join...') önüne gelemez."
      }
    ],
    "expTR": "Sebep bildiren ifade fiilsiz bir isim öbeği ('the injury') olduğunda 'because' yerine 'because of' kullanılır.",
    "expEN": "Use 'because of' instead of 'because' when the reason is a noun phrase ('the injury') without a verb.",
    "expUA": "Вживайте 'because of' замість 'because', коли причина виражена іменником ('the injury') без дієслова."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Güçlü Zıtlık Bağlacı (even though vs. but)",
    "tr": "El fenerinin pili bitmesine rağmen gönüllüler köprüyü buldular.",
    "ua": "На́віть по́при те, що батаре́йка в ліхта́рику сі́ла, волонте́ри знайшли́ міст.",
    "uaPron": "NAvit POprı te, şço bataREYka v lihTArıku Sİla, volonTErı znayŞLI mist",
    "correctIndex": 4,
    "options": [
      {
        "en": "Even though the flashlight battery died, but the volunteers found the bridge.",
        "pron": "İİvın dou dı FLEŞlayt BEtıri dayd, bat dı vaalınTİİRZ faund dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle 'Even though' ile başladığında ikinci cümlenin başına tekrar 'but' konulamaz (çift bağlaç çarpışması)."
      },
      {
        "en": "Because of the flashlight battery died, the volunteers found the bridge.",
        "pron": "biKOZ ov dı FLEŞlayt BEtıri dayd, dı vaalınTİİRZ faund dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez; burada güçlü zıtlık ('-mesine rağmen') için 'Even though' kullanılmalıdır."
      },
      {
        "en": "Even though the flashlight battery will die, the volunteers found the bridge.",
        "pron": "İİvın dou dı FLEŞlayt BEtıri vil day, dı vaalınTİİRZ faund dı bric",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte yaşanmış bir olayı anlatırken 'will die' gelecek zaman kipi kullanılmaz; geçmiş zaman ('died') gereklidir."
      },
      {
        "en": "The flashlight battery died, until the volunteers found the bridge.",
        "pron": "dı FLEŞlayt BEtıri dayd, anTİL dı vaalınTİİRZ faund dı bric",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'until' (-e kadar) zaman sınırı bildirir; burada beklenmedik bir zıtlık ifade edilmektedir."
      },
      {
        "en": "Even though the flashlight battery died, the volunteers found the bridge.",
        "pron": "İİvın dou dı FLEŞlayt BEtıri dayd, dı vaalınTİİRZ faund dı bric",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Even though' ('although' bağlacının daha vurgulu halidir) güçlü bir zıtlık bildirir; iki cümle arasına yalnızca virgül konur ve asla 'but' eklenmez.",
    "expEN": "'Even though' expresses strong contrast followed by a full clause; separate the clauses with a comma only—never add 'but'.",
    "expUA": "'Even though' виражає сильне протиставлення; між частинами ставиться лише кома — слово 'but' не додається."
  },
  {
    "level": "B1",
    "sentenceType": "CONTRAST_TIME",
    "category": "Wh- Sorusu & Eşzamanlı Kıyaslama (while vs. so)",
    "tr": "Antrenörün planı açıklarken takım arkadaşların neden tavsiyeyi tartışıyor?",
    "ua": "Чому́ твої́ това́риші по кома́нді обгово́рюють пора́ду, по́ки твій тре́нер поя́снює план?",
    "uaPron": "çoMU tvoYİ toVArışi po koMANdi obhoVOryuyut poRAdu, POkı tviy TREner poYASnyuye plan",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why your teammates discuss the advice while your coach explains the plan?",
        "pron": "vay yor TİİMmeyts dısKAS di ıdVAYS vayl yor kouç iksPLEYNZ dı plen",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında çoğul 'your teammates' öznesinden önce 'do' yardımcı fiili zorunludur."
      },
      {
        "en": "Why do your teammates discuss the advice so your coach explains the plan?",
        "pron": "vay duu yor TİİMmeyts dısKAS di ıdVAYS sou yor kouç iksPLEYNZ dı plen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'so' sonuç bildirir; aynı anda gerçekleşen iki farklı eylemi ('antrenörün planı açıklarken') kıyaslarken 'while' kullanılmalıdır."
      },
      {
        "en": "Why do your teammates discuss the advice while your coach explains the plan?",
        "pron": "vay duu yor TİİMmeyts dısKAS di ıdVAYS vayl yor kouç iksPLEYNZ dı plen",
        "tag": "Contrast & Time",
        "tagClass": "kt-contrast",
        "whyNotTR": ""
      },
      {
        "en": "Why do your teammates discuss the advice while your coach will explain the plan?",
        "pron": "vay duu yor TİİMmeyts dısKAS di ıdVAYS vayl yor kouç vil iksPLEYN dı plen",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'while' zaman bağlacından hemen sonra 'will' yardımcı fiili kullanılmaz; geniş zaman ('explains') gereklidir."
      },
      {
        "en": "Why do your teammates discuss the advice because of your coach explains the plan?",
        "pron": "vay duu yor TİİMmeyts dısKAS di ıdVAYS biKOZ ov yor kouç iksPLEYNZ dı plen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'because of' tam cümlenin önüne gelmez ve sebep bildirir; eşzamanlılık ve kıyaslama için 'while' gerekir."
      }
    ],
    "expTR": "'While' (-iken) aynı anda gerçekleşen iki farklı kişinin eylemini birleştirir; sonuç bağlacı 'so' ile karıştırılmaz ve zaman yan cümlesinde asla 'will' almaz.",
    "expEN": "'While' connects two simultaneous actions by different people; do not confuse it with 'so' or follow it with 'will'.",
    "expUA": "'While' поєднує дві одночасні дії різних людей; не плутайте його з 'so' і не вживайте після нього 'will'."
  }
];