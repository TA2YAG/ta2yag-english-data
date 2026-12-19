const PPS_QUESTION_BANK = [
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Tren Garı (had + V3 vs. V2)",
    "tr": "Tren istasyonuna vardığımızda son tren çoktan hareket etmişti.",
    "ua": "Коли́ ми прибули́ на залізни́чний вокза́л, оста́нній по́їзд уже́ виру́шив.",
    "uaPron": "koLI mı prıbuLI na zalizNIÇnıy vokZAL, oSTANniy POyizd uJE VIruşıv",
    "correctIndex": 1,
    "options": [
      {
        "en": "When we had arrived at the train station, the last train had already left.",
        "pron": "ven vii hed ıRAYVD et dı treyn STEYşın, dı lest treyn hed oolREdi left",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki geçmiş eyleme birden 'had + V3' konulmaz; sonra gerçekleşen varış eylemi Past Simple ('arrived') olmalıdır."
      },
      {
        "en": "When we arrived at the train station, the last train had already left.",
        "pron": "ven vii ıRAYVD et dı treyn STEYşın, dı lest treyn hed oolREdi left",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When we arrived at the train station, the last train had already leaved.",
        "pron": "ven vii ıRAYVD et dı treyn STEYşın, dı lest treyn hed oolREdi liivd",
        "tag": "Düzensiz Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'leave' düzensiz bir fiildir; 3. hali 'leaved' değil 'left' olmalıdır."
      },
      {
        "en": "When we arrived at the train station, the last train has already left.",
        "pron": "ven vii ıRAYVD et dı treyn STEYşın, dı lest treyn hez oolREdi left",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte tamamlanmış ('arrived') bir andan daha öncesini anlatırken 'has left' değil 'had left' kullanılır."
      },
      {
        "en": "When we arrive at the train station, the last train had already left.",
        "pron": "ven vii ıRAYV et dı treyn STEYşın, dı lest treyn hed oolREdi left",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki olay anlatıldığı için 'arrive' geniş zaman değil, geçmiş zaman ('arrived') olmalıdır."
      }
    ],
    "expTR": "İstasyona varmadan daha önce trenin hareket ettiğini vurgulamak için önce olan eylemde 'had + V3' (had already left), sonra olan eylemde 'V2' (arrived) kullanılır.",
    "expEN": "Use 'had + V3' (had already left) for the earlier action and 'V2' (arrived) for the later past action.",
    "expUA": "Для дії, що відбулася раніше, вживається 'had + V3' (had already left), а для пізнішої дії — 'V2' (arrived)."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Feribot İskelesi (had + V3)",
    "tr": "İskeleye ulaştığımızda feribot çoktan limandan ayrılmıştı.",
    "ua": "Коли́ ми діста́лися прича́лу, поро́м уже́ відпли́в із га́вані.",
    "uaPron": "koLI mı diSTAlısya prıÇAlu, poROM uJE vidPLIV iz HAvani",
    "correctIndex": 0,
    "options": [
      {
        "en": "When we reached the pier, the ferry had already departed from the harbor.",
        "pron": "ven vii riiçt dı piır, dı FEri hed oolREdi diPAARtıd from dı HAARbır",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When we had reached the pier, the ferry had already departed from the harbor.",
        "pron": "ven vii hed riiçt dı piır, dı FEri hed oolREdi diPAARtıd from dı HAARbır",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Her iki cümlecikte birden 'had + V3' kullanılmaz; iskeleye ulaşma eylemi Past Simple ('reached') olmalıdır."
      },
      {
        "en": "When we reached the pier, the ferry already depart from the harbor.",
        "pron": "ven vii riiçt dı piır, dı FEri oolREdi diPAART from dı HAARbır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Past Perfect yapısında 'had' yardımcı fiili ve fiilin 3. hali ('departed') eksik bırakılamaz."
      },
      {
        "en": "When we reached the pier, the ferry have already departed from the harbor.",
        "pron": "ven vii riiçt dı piır, dı FEri hev oolREdi diPAARtıd from dı HAARbır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişin geçmişi anlatılırken 'have' değil 'had' yardımcı fiili kullanılır."
      },
      {
        "en": "When we reached the pier, the ferry had already departing from the harbor.",
        "pron": "ven vii riiçt dı piır, dı FEri hed oolREdi diPAARting from dı HAARbır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' yardımcı fiilinden sonra '-ing' değil, fiilin 3. hali ('departed') gelir."
      }
    ],
    "expTR": "Biz iskeleye ulaşmadan önce feribot ayrıldığı için ilk eylem 'had departed', ikinci eylem ise 'reached' şeklinde kurulur.",
    "expEN": "Since the ferry left before we reached the pier, use 'had departed' for the first action and 'reached' for the second.",
    "expUA": "Оскільки пором відплив до того, як ми дісталися причалу, перша дія — 'had departed', друга — 'reached'."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Havaalanı Kapısı (Olumsuz / had not V3)",
    "tr": "Havaalanına geldiğimizde uçağa biniş henüz başlamamıştı.",
    "ua": "Коли́ ми приї́хали в аеропо́рт, поса́дка на літа́к ще не почала́ся.",
    "uaPron": "koLI mı prıYİhalı v aeroPORT, poSADka na liTAK şçe ne poçaLAsya",
    "correctIndex": 2,
    "options": [
      {
        "en": "When we arrived at the airport, boarding for the plane did not started yet.",
        "pron": "ven vii ıRAYVD et di EERport, BOORding foor dı pleyn did nat STAARtıd yet",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'did not' ile fiilin 2. hali ('started') birlikte kullanılmaz; ayrıca o ana kadar gerçekleşmemiş eylem için 'had not started' gerekir."
      },
      {
        "en": "When we had arrived at the airport, boarding for the plane had not started yet.",
        "pron": "ven vii hed ıRAYVD et di EERport, BOORding foor dı pleyn hed nat STAARtıd yet",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki cümlecikte birden 'had + V3' kullanılmaz; havaalanına varış eylemi Past Simple ('arrived') olmalıdır."
      },
      {
        "en": "When we arrived at the airport, boarding for the plane had not started yet.",
        "pron": "ven vii ıRAYVD et di EERport, BOORding foor dı pleyn hed nat STAARtıd yet",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When we arrived at the airport, boarding for the plane has not started yet.",
        "pron": "ven vii ıRAYVD et di EERport, BOORding foor dı pleyn hez nat STAARtıd yet",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir ana ('arrived') kadar olan süreci anlatırken 'has not' değil 'had not' kullanılır."
      },
      {
        "en": "When we arrived at the airport, boarding for the plane had not start yet.",
        "pron": "ven vii ıRAYVD et di EERport, BOORding foor dı pleyn hed nat staart yet",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had not' yardımcı fiilinden sonra fiilin yalın hali ('start') değil 3. hali ('started') gelir."
      }
    ],
    "expTR": "Past Perfect Simple olumsuz cümlelerde 'had not (hadn't) + V3' yapısı kullanılır.",
    "expEN": "Form negative sentences in the Past Perfect Simple using 'had not (hadn't) + V3'.",
    "expUA": "Заперечні речення в Past Perfect Simple утворюються за допомогою 'had not (hadn't) + V3'."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Arkadaş Buluşması (Düzensiz Fiil: had gone)",
    "tr": "Kafeye girdiğimde arkadaşlarım çoktan üst kata çıkmıştı.",
    "ua": "Коли́ я зайшо́в у кафе́, мої́ дру́зі вже підняли́ся на верхні́й по́верх.",
    "uaPron": "koLI ya zayŞOV u kaFE, moYİ DRUzi vje pidnyaLIsya na VERHniy POverh",
    "correctIndex": 3,
    "options": [
      {
        "en": "When I entered the cafe, my friends had already went upstairs.",
        "pron": "ven ay ENtırd dı kaFEY, may frendz hed oolREdi vent apSTEERZ",
        "tag": "Düzensiz Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' yardımcı fiilinden sonra fiilin 2. hali ('went') değil, 3. hali ('gone') kullanılmalıdır."
      },
      {
        "en": "When I had entered the cafe, my friends had already gone upstairs.",
        "pron": "ven ay hed ENtırd dı kaFEY, may frendz hed oolREdi gon apSTEERZ",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki eyleme birden 'had + V3' konulmaz; kafeye girme eylemi Past Simple ('entered') olmalıdır."
      },
      {
        "en": "When I entered the cafe, my friends have already gone upstairs.",
        "pron": "ven ay ENtırd dı kaFEY, may frendz hev oolREdi gon apSTEERZ",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir olaydan ('entered') önce gerçekleşen eylem için 'have gone' değil 'had gone' kullanılır."
      },
      {
        "en": "When I entered the cafe, my friends had already gone upstairs.",
        "pron": "ven ay ENtırd dı kaFEY, may frendz hed oolREdi gon apSTEERZ",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When I entered the cafe, my friends already gone upstairs.",
        "pron": "ven ay ENtırd dı kaFEY, may frendz oolREdi gon apSTEERZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. hali ('gone') tek başına kullanılamaz; önünde mutlaka 'had' yardımcı fiili bulunmalıdır."
      }
    ],
    "expTR": "'go' fiilinin 2. hali 'went', 3. hali ise 'gone'dur. Past Perfect Simple'da mutlaka 'had gone' kullanılır.",
    "expEN": "The past participle (V3) of 'go' is 'gone', not 'went'. Always use 'had gone' in the Past Perfect Simple.",
    "expUA": "Третя форма (V3) дієслова 'go' — це 'gone', а не 'went'. У Past Perfect Simple завжди вживається 'had gone'."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Wh- Sorusu (What had ... V3)",
    "tr": "Yağmur başlamadan önce turistler yeni şehirde neler görmüştü?",
    "ua": "Що тури́сти поба́чили в ново́му мі́сті до то́го, як поча́вся дощ?",
    "uaPron": "şço tuRIStı poBAçılı v noVOmu MİSti do TOho, yak poÇAVsya doşç",
    "correctIndex": 4,
    "options": [
      {
        "en": "What had the tourists saw in the new city before the rain started?",
        "pron": "vat hed dı TUUrısts soo in dı nyuu Sİti biFOOR dı reyn STAARtıd",
        "tag": "Düzensiz Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'see' fiilinin 3. hali 'saw' (V2) değil, 'seen' (V3) olmalıdır ('had ... seen')."
      },
      {
        "en": "What the tourists had seen in the new city before the rain started?",
        "pron": "vat dı TUUrısts hed siin in dı nyuu Sİti biFOOR dı reyn STAARtıd",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizce soru cümlelerinde 'had' yardımcı fiili özneden ('the tourists') önce gelmelidir."
      },
      {
        "en": "What had the tourists seen in the new city before the rain had started?",
        "pron": "vat hed dı TUUrısts siin in dı nyuu Sİti biFOOR dı reyn hed STAARtıd",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('started') kullanılır, 'had started' değil."
      },
      {
        "en": "What have the tourists seen in the new city before the rain started?",
        "pron": "vat hev dı TUUrısts siin in dı nyuu Sİti biFOOR dı reyn STAARtıd",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Yağmurun başlamasından ('started') önce olan eylem sorulduğu için 'have' değil 'had' kullanılmalıdır."
      },
      {
        "en": "What had the tourists seen in the new city before the rain started?",
        "pron": "vat hed dı TUUrısts siin in dı nyuu Sİti biFOOR dı reyn STAARtıd",
        "tag": "Earlier Action (Wh- Sorusu)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      }
    ],
    "expTR": "Past Perfect Simple Wh- soruları 'Soru Kelimesi + had + Özne + V3' sırasıyla kurulur ('What had the tourists seen...').",
    "expEN": "Form Wh- questions in the Past Perfect Simple using 'Question Word + had + Subject + V3'.",
    "expUA": "Спеціальні питання в Past Perfect Simple будуються за схемою 'Питальне слово + had + Підмет + V3'."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - After Bağlacı (After + had V3, V2)",
    "tr": "Çantalarını teslim ettikten sonra havaalanı kafesinde arkadaşlarıyla kahve içti.",
    "ua": "Пі́сля то́го як вона́ здала́ бага́ж, вона́ ви́пила ка́ви з дру́зями в кафе́ аеропо́рту.",
    "uaPron": "Pİslya TOho yak voNA zdaLA baHAJ, voNA VIpıla KAvı z DRUzyamı v kaFE aeroPORtu",
    "correctIndex": 1,
    "options": [
      {
        "en": "After she checked her bags, she had drunk coffee with her friends at the airport cafe.",
        "pron": "AFtır şii çekt hör begz, şii hed drank KOfi vit hör frendz et di EERport kaFEY",
        "tag": "Before / After Sıra Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Önce gerçekleşen eylem çantaları teslim etmektir; 'After' sonrasında 'had checked', ikinci eylemde ise 'drank' gelmelidir."
      },
      {
        "en": "After she had checked her bags, she drank coffee with her friends at the airport cafe.",
        "pron": "AFtır şii hed çekt hör begz, şii drenk KOfi vit hör frendz et di EERport kaFEY",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After she had checked her bags, she had drunk coffee with her friends at the airport cafe.",
        "pron": "AFtır şii hed çekt hör begz, şii hed drank KOfi vit hör frendz et di EERport kaFEY",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki eyleme birden 'had + V3' konulmaz; ikinci eylem olan kahve içme eylemi Past Simple ('drank') olmalıdır."
      },
      {
        "en": "After she had check her bags, she drank coffee with her friends at the airport cafe.",
        "pron": "AFtır şii hed çek hör begz, şii drenk KOfi vit hör frendz et di EERport kaFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' yardımcı fiilinden sonra fiilin 3. hali ('checked') kullanılmalıdır."
      },
      {
        "en": "After she has checked her bags, she drank coffee with her friends at the airport cafe.",
        "pron": "AFtır şii hez çekt hör begz, şii drenk KOfi vit hör frendz et di EERport kaFEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir olaydan ('drank') önce tamamlanan eylem için 'has checked' değil 'had checked' kullanılır."
      }
    ],
    "expTR": "'After' (-den sonra) bağlacından hemen sonra ilk gerçekleşen eylem (had + V3), ana cümlede ise ikinci eylem (V2) yer alır.",
    "expEN": "Place the first action (had + V3) right after 'after', and the second action (V2) in the main clause.",
    "expUA": "Одразу після сполучника 'after' вживається перша дія (had + V3), а в головному реченні — друга дія (V2)."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Before Bağlacı (had V3 + before + V2)",
    "tr": "Spor salonu kapanmadan önce bütün egzersizlerimizi bitirmiştik.",
    "ua": "Ми закі́нчили всі на́ші впра́ви до то́го, як спортза́л закри́вся.",
    "uaPron": "mı zaKİNçılı vsi NAşi VPRAvı do TOho, yak sportZAL zaKRIVsya",
    "correctIndex": 0,
    "options": [
      {
        "en": "We had finished all our exercises before the gym closed.",
        "pron": "vii hed Fİnişt ool aur EK sırsayzız biFOOR dı cim klouzd",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "We finished all our exercises before the gym had closed.",
        "pron": "vii Fİnişt ool aur EK sırsayzız biFOOR dı cim hed klouzd",
        "tag": "Before / After Sıra Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' bağlacından sonra ikinci gerçekleşen eylem gelir ve Past Simple ('closed') kullanılır; ilk eylem ('had finished') 'had + V3' olmalıdır."
      },
      {
        "en": "We had finished all our exercises before the gym had closed.",
        "pron": "vii hed Fİnişt ool aur EK sırsayzız biFOOR dı cim hed klouzd",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki eylemde birden 'had + V3' kullanılmaz; 'before the gym closed' olmalıdır."
      },
      {
        "en": "We have finished all our exercises before the gym closed.",
        "pron": "vii hev Fİnişt ool aur EK sırsayzız biFOOR dı cim klouzd",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki kapanma anından ('closed') daha önce biten eylem için 'have finished' değil 'had finished' kullanılır."
      },
      {
        "en": "We had finish all our exercises before the gym closed.",
        "pron": "vii hed Fİniş ool aur EK sırsayzız biFOOR dı cim klouzd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' yardımcı fiilinden sonra fiilin 3. hali ('finished') gelmelidir."
      }
    ],
    "expTR": "'Before' (-den önce) bağlacından sonra ikinci eylem (V2: closed), diğer tarafta ise daha önce biten ilk eylem (had + V3: had finished) kullanılır.",
    "expEN": "Use V2 (closed) after 'before' for the second event, and 'had + V3' (had finished) for the earlier event.",
    "expUA": "Після 'before' вживається друга дія (V2: closed), а для ранішої дії — 'had + V3' (had finished)."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Düzensiz Fiil (After + had eaten)",
    "tr": "Yolcular akşam yemeklerini yedikten sonra bekleme salonuna geçtiler.",
    "ua": "Пі́сля то́го як пасажи́ри повече́ряли, вони́ перейшли́ до за́ли очі́кування.",
    "uaPron": "Pİslya TOho yak pasaJIrı poveÇEryalı, voNI pereyŞLI do ZAlı oÇİkuvannya",
    "correctIndex": 2,
    "options": [
      {
        "en": "After the passengers had ate their dinner, they moved to the waiting lounge.",
        "pron": "AFtır dı PEsıncırz hed eyt deır Dİnır, dey muuvd tu dı VEYting launc",
        "tag": "Düzensiz Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'eat' fiilinin 3. hali 'ate' (V2) değil, 'eaten' (V3) olmalıdır ('had eaten')."
      },
      {
        "en": "After the passengers ate their dinner, they had moved to the waiting lounge.",
        "pron": "AFtır dı PEsıncırz eyt deır Dİnır, dey hed muuvd tu dı VEYting launc",
        "tag": "Before / After Sıra Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'After' sonrasında ilk eylem olan yemek yeme ('had eaten'), ikinci eylemde ise Past Simple ('moved') gelmelidir."
      },
      {
        "en": "After the passengers had eaten their dinner, they moved to the waiting lounge.",
        "pron": "AFtır dı PEsıncırz hed İİtın deır Dİnır, dey muuvd tu dı VEYting launc",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After the passengers had eaten their dinner, they had moved to the waiting lounge.",
        "pron": "AFtır dı PEsıncırz hed İİtın deır Dİnır, dey hed muuvd tu dı VEYting launc",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki eyleme birden 'had + V3' konulmaz; ikinci eylem Past Simple ('moved') olmalıdır."
      },
      {
        "en": "After the passengers have eaten their dinner, they moved to the waiting lounge.",
        "pron": "AFtır dı PEsıncırz hev İİtın deır Dİnır, dey muuvd tu dı VEYting launc",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki hareketten ('moved') önce gerçekleşen yemek yeme eylemi için 'have eaten' değil 'had eaten' kullanılır."
      }
    ],
    "expTR": "'eat' fiilinin 3. hali 'eaten'dır. 'After' ile kurulan zaman cümlesinde 'After + özne + had eaten' yapısı kullanılır.",
    "expEN": "The past participle of 'eat' is 'eaten'. Use 'After + subject + had eaten' for the first action.",
    "expUA": "Третя форма дієслова 'eat' — 'eaten'. У реченні з 'After' вживається конструкція 'After + підмет + had eaten'."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - By the time Bağlacı",
    "tr": "Biz tiyatroya vardığımızda gösteri çoktan başlamıştı.",
    "ua": "На той час, як ми приї́хали до теа́тру, виста́ва вже почала́ся.",
    "uaPron": "na toy ças, yak mı prıYİhalı do teATru, vıSTAva vje poçaLAsya",
    "correctIndex": 3,
    "options": [
      {
        "en": "By the time we had arrived at the theater, the show had already begun.",
        "pron": "bay dı taym vii hed ıRAYVD et dı Tİİıtır, dı şou hed oolREdi biGAN",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'By the time' yan cümlesinde Past Simple ('arrived'), ana cümlede ise Past Perfect ('had already begun') kullanılır."
      },
      {
        "en": "By the time we arrived at the theater, the show had already began.",
        "pron": "bay dı taym vii ıRAYVD et dı Tİİıtır, dı şou hed oolREdi biGEN",
        "tag": "Düzensiz Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'begin' fiilinin 3. hali 'began' (V2) değil, 'begun' (V3) olmalıdır."
      },
      {
        "en": "By the time we arrived at the theater, the show has already begun.",
        "pron": "bay dı taym vii ıRAYVD et dı Tİİıtır, dı şou hez oolREdi biGAN",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir zamana ('arrived') kadar tamamlanmış eylem için 'has' değil 'had' kullanılır."
      },
      {
        "en": "By the time we arrived at the theater, the show had already begun.",
        "pron": "bay dı taym vii ıRAYVD et dı Tİİıtır, dı şou hed oolREdi biGAN",
        "tag": "Time Clause (By the time)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "By the time we arrive at the theater, the show had already begun.",
        "pron": "bay dı taym vii ıRAYV et dı Tİİıtır, dı şou hed oolREdi biGAN",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir olay anlatıldığı için 'arrive' yerine 'arrived' kullanılmalıdır."
      }
    ],
    "expTR": "'By the time + V2' (-e gelindiğinde / vardığımızda) kalıbı, ana cümlede 'had + V3' ile kullanılır.",
    "expEN": "The structure 'By the time + V2' pairs with 'had + V3' in the main clause.",
    "expUA": "Конструкція 'By the time + V2' у головному реченні поєднується з 'had + V3'."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Wh- Sorusu + before (Why had ... V3)",
    "tr": "Otobüs gelmeden önce turistler oteli neden terk etmişti?",
    "ua": "Чому́ тури́сти зали́шили готе́ль до то́го, як приї́хав авто́бус?",
    "uaPron": "çoMU tuRIStı zaLIşılı hoTEL do TOho, yak prıYİhav avTObus",
    "correctIndex": 4,
    "options": [
      {
        "en": "Why had the tourists leaved the hotel before the bus arrived?",
        "pron": "vay hed dı TUUrısts liivd dı houTEL biFOOR dı bas ıRAYVD",
        "tag": "Düzensiz Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'leave' düzensiz bir fiildir; 3. hali 'leaved' değil 'left' olmalıdır."
      },
      {
        "en": "Why did the tourists had left the hotel before the bus arrived?",
        "pron": "vay did dı TUUrısts hed left dı houTEL biFOOR dı bas ıRAYVD",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Past Perfect sorusunda 'did' ve 'had' yardımcı fiilleri yan yana kullanılmaz; sadece 'Why had the tourists left' olmalıdır."
      },
      {
        "en": "Why the tourists had left the hotel before the bus arrived?",
        "pron": "vay dı TUUrısts hed left dı houTEL biFOOR dı bas ıRAYVD",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'had' yardımcı fiili özneden önce gelmelidir."
      },
      {
        "en": "Why had the tourists left the hotel before the bus had arrived?",
        "pron": "vay hed dı TUUrısts left dı houTEL biFOOR dı bas hed ıRAYVD",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('arrived') kullanılır."
      },
      {
        "en": "Why had the tourists left the hotel before the bus arrived?",
        "pron": "vay hed dı TUUrısts left dı houTEL biFOOR dı bas ıRAYVD",
        "tag": "Time Clause (Wh- + before)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'before + V2' yan cümlesiyle birlikte soru sorulurken ilk gerçekleşen eylem 'Why + had + özne + V3' şeklinde kurulur.",
    "expEN": "When asking a question with 'before + V2', form the earlier action using 'Why + had + subject + V3'.",
    "expUA": "У питанні з 'before + V2' раніша дія утворюється за схемою 'Why + had + підмет + V3'."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Spor ve Heyecan (because + had V3)",
    "tr": "Takımımız çok heyecanlıydı çünkü final maçını kazanmıştık.",
    "ua": "На́ша кома́нда була́ ду́же схвильо́вана, бо ми ви́грали фіна́льний матч.",
    "uaPron": "NAşa koMANda buLA DUje shvıLYOvana, bo mı VIhralı fiNALnıy maç",
    "correctIndex": 1,
    "options": [
      {
        "en": "Our team was very excited because we have won the final match.",
        "pron": "aur tiim vaz VEri ikSAYtıd biKOZ vii hev van dı FAYnıl meç",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir heyecanın ('was excited') daha önceki sebebini anlatırken 'have won' değil 'had won' kullanılır."
      },
      {
        "en": "Our team was very excited because we had won the final match.",
        "pron": "aur tiim vaz VEri ikSAYtıd biKOZ vii hed van dı FAYnıl meç",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "Our team had been very excited because we had won the final match.",
        "pron": "aur tiim hed biin VEri ikSAYtıd biKOZ vii hed van dı FAYnıl meç",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki eyleme birden 'had + V3' konulmaz; sonuç olan duygu durumu Past Simple ('was') olmalıdır."
      },
      {
        "en": "Our team was very excited because we had win the final match.",
        "pron": "aur tiim vaz VEri ikSAYtıd biKOZ vii hed vin dı FAYnıl meç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'win' fiilinin 3. hali 'win' değil 'won' olmalıdır ('had won')."
      },
      {
        "en": "Our team is very excited because we had won the final match.",
        "pron": "aur tiim iz VEri ikSAYtıd biKOZ vii hed van dı FAYnıl meç",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir duygu anlatıldığı için 'is' yerine 'was' kullanılmalıdır."
      }
    ],
    "expTR": "Geçmişteki bir duygunun (was excited) daha önce gerçekleşmiş sebebini açıklamak için 'because + had + V3' (because we had won) kullanılır.",
    "expEN": "Use 'because + had + V3' (because we had won) to explain the earlier cause of a past emotion (was excited).",
    "expUA": "Щоб пояснити попередню причину минулої емоції (was excited), вживається 'because + had + V3' (because we had won)."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Unutkanlık ve Şaşırma (had forgotten)",
    "tr": "Arkadaşım istasyonda şaşırmıştı çünkü tren biletini evde unutmuştu.",
    "ua": "Мій друг був здиво́ваний на вокза́лі, бо забу́в свій квито́к на по́їзд вдо́ма.",
    "uaPron": "miy druh buv zdıVOvanıy na vokZAli, bo zaBUV sviy kvıTOK na POyizd VDOma",
    "correctIndex": 0,
    "options": [
      {
        "en": "My friend was surprised at the station because he had forgotten his train ticket at home.",
        "pron": "may frend vaz sırPRAYZD et dı STEYşın biKOZ hii hed fırGAtın hiz treyn Tİkıt et houm",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "My friend was surprised at the station because he had forgot his train ticket at home.",
        "pron": "may frend vaz sırPRAYZD et dı STEYşın biKOZ hii hed fırGAT hiz treyn Tİkıt et houm",
        "tag": "Düzensiz Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'forget' fiilinin 3. hali 'forgot' (V2) değil, 'forgotten' (V3) olmalıdır ('had forgotten')."
      },
      {
        "en": "My friend had been surprised at the station because he had forgotten his train ticket at home.",
        "pron": "may frend hed biin sırPRAYZD et dı STEYşın biKOZ hii hed fırGAtın hiz treyn Tİkıt et houm",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki cümlecikte birden 'had + V3' kullanılmaz; şaşırma anı Past Simple ('was surprised') olmalıdır."
      },
      {
        "en": "My friend was surprised at the station because he has forgotten his train ticket at home.",
        "pron": "may frend vaz sırPRAYZD et dı STEYşın biKOZ hii hez fırGAtın hiz treyn Tİkıt et houm",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir durumun ('was surprised') öncesindeki sebep için 'has forgotten' değil 'had forgotten' kullanılır."
      },
      {
        "en": "My friend was surprised at the station because he forgotten his train ticket at home.",
        "pron": "may frend vaz sırPRAYZD et dı STEYşın biKOZ hii fırGAtın hiz treyn Tİkıt et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. hali ('forgotten') tek başına kullanılamaz; önünde 'had' yardımcı fiili bulunmalıdır."
      }
    ],
    "expTR": "'forget' fiilinin 3. hali 'forgotten'dır. İstasyonda şaşırmadan önce bileti unuttuğu için 'because he had forgotten' kullanılır.",
    "expEN": "The past participle of 'forget' is 'forgotten'. Since he forgot the ticket before arriving, use 'because he had forgotten'.",
    "expUA": "Третя форма дієслова 'forget' — 'forgotten'. Оскільки він забув квиток до приходу на вокзал, вживається 'because he had forgotten'."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Rahatlama Duygusu (because + had booked)",
    "tr": "Çok rahatlamıştık çünkü otel odamızı haftalar öncesinden ayırtmıştık.",
    "ua": "Ми відчу́ли вели́ке поле́гшення, бо забронюва́ли но́мер у готе́лі за кі́лька ти́жнів до по́їздки.",
    "uaPron": "mı vidÇUlı veLIke poLEHşennya, bo zabronyuVAlı NOmer u hoTEli za KİLka TIJniv do POyizdkı",
    "correctIndex": 2,
    "options": [
      {
        "en": "We felt very relieved because we have booked our hotel room weeks earlier.",
        "pron": "vii felt VEri riLİİVD biKOZ vii hev bukt aur houTEL ruum viiks ÖRliır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki rahatlama hissinin ('felt') öncesindeki sebep için 'have booked' değil 'had booked' kullanılmalıdır."
      },
      {
        "en": "We had felt very relieved because we had booked our hotel room weeks earlier.",
        "pron": "vii hed felt VEri riLİİVD biKOZ vii hed bukt aur houTEL ruum viiks ÖRliır",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki eyleme birden 'had + V3' konulmaz; sonuç olan his Past Simple ('felt') olmalıdır."
      },
      {
        "en": "We felt very relieved because we had booked our hotel room weeks earlier.",
        "pron": "vii felt VEri riLİİVD biKOZ vii hed bukt aur houTEL ruum viiks ÖRliır",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "We felt very relieved because we had book our hotel room weeks earlier.",
        "pron": "vii felt VEri riLİİVD biKOZ vii hed buk aur houTEL ruum viiks ÖRliır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' yardımcı fiilinden sonra fiilin 3. hali ('booked') gelmelidir."
      },
      {
        "en": "We feel very relieved because we had booked our hotel room weeks earlier.",
        "pron": "vii fiil VEri riLİİVD biKOZ vii hed bukt aur houTEL ruum viiks ÖRliır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir olay anlatıldığı için 'feel' geniş zaman değil, Past Simple ('felt') olmalıdır."
      }
    ],
    "expTR": "Geçmişte yaşanan rahatlama duygusunun (felt relieved) daha önceki sebebini anlatmak için 'because we had booked' kullanılır.",
    "expEN": "Use 'because we had booked' to show the earlier action that caused us to feel relieved in the past.",
    "expUA": "Використовуйте 'because we had booked', щоб показати ранішу дію, яка викликала полегшення в минулому."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Olumsuz Sebep (because + hadn't V3)",
    "tr": "Yolcular yorgundu çünkü gece uçuşunda hiç uyumamışlardı.",
    "ua": "Пасажи́ри бу́ли вто́млені, бо зо́всім не спа́ли під час нічно́го перельо́ту.",
    "uaPron": "pasaJIrı BUlı VTOMleni, bo ZOVsim ne SPAlı pid ças niÇNOho pereLYOtu",
    "correctIndex": 3,
    "options": [
      {
        "en": "The passengers were tired because they had not slepted on the night flight.",
        "pron": "dı PEsıncırz vör TAYırd biKOZ dey hed nat sleptıd on dı nayt flayt",
        "tag": "Düzensiz Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'sleep' fiilinin 3. hali 'slepted' değil, 'slept' olmalıdır ('had not slept')."
      },
      {
        "en": "The passengers were tired because they have not slept on the night flight.",
        "pron": "dı PEsıncırz vör TAYırd biKOZ dey hev nat slept on dı nayt flayt",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki yorgunluğun ('were tired') daha önceki sebebi için 'have not' değil 'had not' kullanılır."
      },
      {
        "en": "The passengers had been tired because they had not slept on the night flight.",
        "pron": "dı PEsıncırz hed biin TAYırd biKOZ dey hed nat slept on dı nayt flayt",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki tarafta birden 'had + V3' kullanılmaz; yorgun olma durumu Past Simple ('were tired') olmalıdır."
      },
      {
        "en": "The passengers were tired because they had not slept on the night flight.",
        "pron": "dı PEsıncırz vör TAYırd biKOZ dey hed nat slept on dı nayt flayt",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "The passengers were tired because they did not slept on the night flight.",
        "pron": "dı PEsıncırz vör TAYırd biKOZ dey did nat slept on dı nayt flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'did not' ile fiilin geçmiş zaman hali ('slept') kullanılmaz; ayrıca daha önceki sebep için 'had not slept' gerekir."
      }
    ],
    "expTR": "'sleep' fiilinin 3. hali 'slept'tir. Yorgunluktan daha önce gerçekleşen olumsuz sebep 'because they had not slept' şeklinde ifade edilir.",
    "expEN": "The past participle of 'sleep' is 'slept'. Express the earlier negative cause using 'because they had not slept'.",
    "expUA": "Третя форма дієслова 'sleep' — 'slept'. Попередня заперечна причина передається через 'because they had not slept'."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Yağmurlu Gün Sürprizi (because + had taken)",
    "tr": "Yağmurlu günde ıslanmadık çünkü yanımıza şemsiye almıştık.",
    "ua": "Ми не промо́кли в дощови́й день, бо взя́ли із собо́ю парасо́льки.",
    "uaPron": "mı ne proMOkli v doşçoVIY dey, bo VZYAlı iz soBOyu paraSOLkı",
    "correctIndex": 4,
    "options": [
      {
        "en": "We did not get wet on the rainy day because we had took umbrellas with us.",
        "pron": "vii did nat get vet on dı REYni dey biKOZ vii hed tuk amBRElız vit as",
        "tag": "Düzensiz Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'take' fiilinin 3. hali 'took' (V2) değil, 'taken' (V3) olmalıdır ('had taken')."
      },
      {
        "en": "We had not gotten wet on the rainy day because we had taken umbrellas with us.",
        "pron": "vii hed nat GAtın vet on dı REYni dey biKOZ vii hed TEYkın amBRElız vit as",
        "tag": "Çift had + V3 Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki eyleme birden 'had + V3' konulmaz; sonuç olan ıslanmama eylemi Past Simple ('did not get wet') olmalıdır."
      },
      {
        "en": "We did not get wet on the rainy day because we have taken umbrellas with us.",
        "pron": "vii did nat get vet on dı REYni dey biKOZ vii hev TEYkın amBRElız vit as",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir olayın ('did not get wet') öncesindeki sebep için 'have taken' değil 'had taken' kullanılır."
      },
      {
        "en": "We did not got wet on the rainy day because we had taken umbrellas with us.",
        "pron": "vii did nat gat vet on dı REYni dey biKOZ vii hed TEYkın amBRElız vit as",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'did not' yardımcı fiilinden sonra ana fiil yalın halde ('get') kullanılmalıdır."
      },
      {
        "en": "We did not get wet on the rainy day because we had taken umbrellas with us.",
        "pron": "vii did nat get vet on dı REYni dey biKOZ vii hed TEYkın amBRElız vit as",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'take' fiilinin 2. hali 'took', 3. hali 'taken'dır. Önce şemsiyeleri yanımıza aldığımız için 'because we had taken' kullanılır.",
    "expEN": "The past participle of 'take' is 'taken'. Use 'because we had taken' for the action completed beforehand.",
    "expUA": "Третя форма дієслова 'take' — 'taken'. Використовуйте 'because we had taken' для дії, виконаної заздалегідь."
  },
  /* ==========================================================================
     A1 — PAKET 1 (SORULAR: 1–5 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Yemek ve Arama (when + V2, had + V3)",
    "tr": "O aradığında onlar akşam yemeğini yemişti.",
    "ua": "Коли́ він зателефонува́в, вони́ вже повече́ряли.",
    "uaPron": "koLI vin zatelefonuVAV, voNI vje poveÇEryalı",
    "correctIndex": 2,
    "options": [
      {
        "en": "When he had called, they ate dinner.",
        "pron": "ven hii hed koold, dey eyt Dİnır",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen yemek yeme eylemine 'had eaten', sonra gerçekleşen arama eylemine 'called' verilmelidir."
      },
      {
        "en": "When he called, they had ate dinner.",
        "pron": "ven hii koold, dey hed eyt Dİnır",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'eat' fiilinin 2. hali 'ate' değil, 3. hali 'eaten' kullanılmalıdır ('had eaten')."
      },
      {
        "en": "When he called, they had eaten dinner.",
        "pron": "ven hii koold, dey hed İİtın Dİnır",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When he called, they have eaten dinner.",
        "pron": "ven hii koold, dey hev İİtın Dİnır",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('called') bittiği için 'have eaten' değil 'had eaten' kullanılır."
      },
      {
        "en": "They had eaten dinner yesterday.",
        "pron": "dey hed İİtın Dİnır YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Ortada kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Arama eyleminden ('called') daha önce tamamlanan yemek yeme eylemi için 'had + V3' ('had eaten') kullanılır.",
    "expEN": "Use 'had + V3' ('had eaten') for the dinner that happened before the phone call ('called').",
    "expUA": "Для дії, що завершилася до дзвінка ('called'), вживається 'had + V3' ('had eaten')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    "tr": "Biz gelmeden önce o öğle yemeğini pişirmişti.",
    "ua": "Вона́ приготува́ла обі́д до то́го, як ми прийшли́.",
    "uaPron": "voNA prıhotuVAla oBİD do TOho, yak mı prıyŞLI",
    "correctIndex": 0,
    "options": [
      {
        "en": "She had cooked lunch before we came.",
        "pron": "şii hed kukt lanç biFOOR vii keym",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "She had cooked lunch before we had come.",
        "pron": "şii hed kukt lanç biFOOR vii hed kam",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        "en": "She cooked lunch before we had come.",
        "pron": "şii kukt lanç biFOOR vii hed kam",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan yemek pişirme eylemi 'had cooked', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        "en": "She has cooked lunch before we came.",
        "pron": "şii hez kukt lanç biFOOR vii keym",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'has cooked' değil 'had cooked' kullanılır."
      },
      {
        "en": "She had cooked lunch in the kitchen.",
        "pron": "şii hed kukt lanç in dı Kİçın",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce biten ilk eylem ('had cooked' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had cooked') for the earlier event.",
    "expUA": "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had cooked')."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    "tr": "O su içti çünkü koşmuştu.",
    "ua": "Він ви́пив води́, тому́ що бі́гав.",
    "uaPron": "vin VIpıv voDI, toMU şço Bİhav",
    "correctIndex": 4,
    "options": [
      {
        "en": "He drank water because he had ran.",
        "pron": "hii drenk VOtır biKOZ hii hed ren",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'run' fiilinin 2. hali 'ran'dır; 'had' sonrasında 3. hali olan 'run' kullanılmalıdır ('had run')."
      },
      {
        "en": "He had drunk water because he ran.",
        "pron": "hii hed drank VOtır biKOZ hii ren",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce koşma eylemi ('had run'), sonra su içme eylemi ('drank') gerçekleşmiştir."
      },
      {
        "en": "He drank water because he has run.",
        "pron": "hii drenk VOtır biKOZ hii hez ran",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki su içme eyleminin ('drank') önceki sebebi için 'has run' değil 'had run' kullanılır."
      },
      {
        "en": "He had run in the park today.",
        "pron": "hii hed ran in dı paark tıDEY",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "He drank water because he had run.",
        "pron": "hii drenk VOtır biKOZ hii hed ran",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte su içmesinin ('drank') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had run') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had run') to show the earlier reason why he drank water.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('drank'), вживається 'because + had + V3' ('because he had run')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - After Bağlacı (After + had + V3, V2)",
    "tr": "Ders çalıştıktan sonra eve gittim.",
    "ua": "Пі́сля то́го як я повчи́вся, я пішо́в додо́му.",
    "uaPron": "Pİslya TOho yak ya povÇIVsya, ya piŞOV doDOmu",
    "correctIndex": 1,
    "options": [
      {
        "en": "After I studied, I had gone home.",
        "pron": "AFtır ay STAdiid, ay hed gon houm",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had studied'), ana cümlede ikinci eylem ('went') olmalıdır."
      },
      {
        "en": "After I had studied, I went home.",
        "pron": "AFtır ay hed STAdiid, ay vent houm",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After I had studied, I had went home.",
        "pron": "AFtır ay hed STAdiid, ay hed vent houm",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: Hem iki eyleme birden 'had' konulmaz hem de 'go' fiilinin 3. hali 'went' değil 'gone'dur."
      },
      {
        "en": "After I have studied, I went home.",
        "pron": "AFtır ay hev STAdiid, ay vent houm",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki eve gidişten ('went') önce tamamlanan eylem için 'have' değil 'had' kullanılır."
      },
      {
        "en": "I had studied at school every day.",
        "pron": "ay hed STAdiid et skuul EVri dey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had studied'), ana cümlede ise ikinci eylem ('went') kullanılır.",
    "expEN": "Place the earlier action ('had studied') right after 'After', followed by the second action ('went').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had studied'), а в головному реченні — друга дія ('went')."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzensiz Fiil (had gone)",
    "tr": "Sen aradığında babam gitmişti.",
    "ua": "Коли́ ти зателефонува́в, мій та́то вже пішо́в.",
    "uaPron": "koLI tı zatelefonuVAV, miy TAto vje piŞOV",
    "correctIndex": 3,
    "options": [
      {
        "en": "When you called, my father had went.",
        "pron": "ven yuu koold, may FAdır hed vent",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'go' fiilinin 2. hali 'went' değil, 3. hali 'gone' kullanılmalıdır ('had gone')."
      },
      {
        "en": "When you had called, my father went.",
        "pron": "ven yuu hed koold, may FAdır vent",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen gitme eylemi 'had gone', sonra olan arama eylemi 'called' olmalıdır."
      },
      {
        "en": "When you called, my father has gone.",
        "pron": "ven yuu koold, may FAdır hez gon",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki arama anından ('called') önce olan eylem için 'has gone' değil 'had gone' kullanılır."
      },
      {
        "en": "When you called, my father had gone.",
        "pron": "ven yuu koold, may FAdır hed gon",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "My father had gone to the store.",
        "pron": "may FAdır hed gon tu dı stoor",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'go' fiilinin 3. hali 'gone'dur; arama anından ('called') önce gerçekleşen gitme eylemi 'had gone' ile kurulur.",
    "expEN": "The past participle (V3) of 'go' is 'gone'; use 'had gone' for the departure before the call ('called').",
    "expUA": "Третя форма дієслова 'go' — 'gone'; для дії, що відбулася до дзвінка ('called'), вживається 'had gone'."
  },
  /* ==========================================================================
     A1 — PAKET 2 (SORULAR: 6–10 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Ulaşım ve Ödeme (when + V2, had + V3)",
    "tr": "Otobüs geldiğinde biz ödeme yapmıştık.",
    "ua": "Коли́ приї́хав авто́бус, ми вже заплати́ли.",
    "uaPron": "koLI prıYİhav avTObus, mı vje zaplaTİlı",
    "correctIndex": 1,
    "options": [
      {
        "en": "When the bus had come, we paid.",
        "pron": "ven dı bas hed kam, vii peyd",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen ödeme eylemine 'had paid', sonra olan otobüsün gelişine 'came' verilmelidir."
      },
      {
        "en": "When the bus came, we had paid.",
        "pron": "ven dı bas keym, vii hed peyd",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When the bus came, we had pay.",
        "pron": "ven dı bas keym, vii hed pey",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'pay' fiilinin yalın hali değil, 3. hali olan 'paid' kullanılmalıdır ('had paid')."
      },
      {
        "en": "When the bus came, we have paid.",
        "pron": "ven dı bas keym, vii hev peyd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'have paid' değil 'had paid' kullanılır."
      },
      {
        "en": "We had paid on the bus yesterday.",
        "pron": "vii hed peyd on dı bas YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Otobüs gelmeden ('came') daha önce tamamlanan ödeme eylemi için 'had + V3' ('had paid') kullanılır.",
    "expEN": "Use 'had + V3' ('had paid') for the payment completed before the bus arrived ('came').",
    "expUA": "Для оплати, здійсненої до прибуття автобуса ('came'), вживається 'had + V3' ('had paid')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    "tr": "Biz gelmeden önce onlar yiyecek satın almıştı.",
    "ua": "Вони́ купи́ли ї́жу до то́го, як ми прийшли́.",
    "uaPron": "voNI kuPİlı Yİju do TOho, yak mı prıyŞLI",
    "correctIndex": 3,
    "options": [
      {
        "en": "They bought food before we had come.",
        "pron": "dey boot fuud biFOOR vii hed kam",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan satın alma eylemi 'had bought', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        "en": "They had bought food before we had come.",
        "pron": "dey hed boot fuud biFOOR vii hed kam",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        "en": "They have bought food before we came.",
        "pron": "dey hev boot fuud biFOOR vii keym",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'have bought' değil 'had bought' kullanılır."
      },
      {
        "en": "They had bought food before we came.",
        "pron": "dey hed boot fuud biFOOR vii keym",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "They had bought food at the store.",
        "pron": "dey hed boot fuud et dı stoor",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce biten ilk eylem ('had bought' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had bought') for the earlier event.",
    "expUA": "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had bought')."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    "tr": "Erkek kardeşim uyudu çünkü çalışmıştı.",
    "ua": "Мій брат спав, тому́ що він працюва́в.",
    "uaPron": "miy brat spav, toMU şço vin pratsyuVAV",
    "correctIndex": 0,
    "options": [
      {
        "en": "My brother slept because he had worked.",
        "pron": "may BRAıdır slept biKOZ hii hed vörkt",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "My brother had slept because he worked.",
        "pron": "may BRAıdır hed slept biKOZ hii vörkt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce çalışma eylemi ('had worked'), sonra uyuma eylemi ('slept') gerçekleşmiştir."
      },
      {
        "en": "My brother slept because he has worked.",
        "pron": "may BRAıdır slept biKOZ hii hez vörkt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyuma eyleminin ('slept') önceki sebebi için 'has worked' değil 'had worked' kullanılır."
      },
      {
        "en": "My brother slept because he had work.",
        "pron": "may BRAıdır slept biKOZ hii hed vörk",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('work') değil 3. hali ('worked') gelmelidir."
      },
      {
        "en": "My brother had worked in his room.",
        "pron": "may BRAıdır hed vörkt in hiz ruum",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Geçmişte uyumasının ('slept') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had worked') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had worked') to explain the earlier reason why he slept.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('slept'), вживається 'because + had + V3' ('because he had worked')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - After Bağlacı (After + had + V3, V2)",
    "tr": "Öğrenci yazdıktan sonra gitti.",
    "ua": "Пі́сля то́го як студе́нт написа́в, він пішо́в.",
    "uaPron": "Pİslya TOho yak stuDENT napıSAV, vin piŞOV",
    "correctIndex": 4,
    "options": [
      {
        "en": "After the student wrote, he had gone.",
        "pron": "AFtır dı STUUdınt rout, hii hed gon",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had written'), ana cümlede ikinci eylem ('went') olmalıdır."
      },
      {
        "en": "After the student had wrote, he went.",
        "pron": "AFtır dı STUUdınt hed rout, hii vent",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'write' fiilinin 2. hali 'wrote' değil, 3. hali 'written' kullanılmalıdır ('had written')."
      },
      {
        "en": "After the student has written, he went.",
        "pron": "AFtır dı STUUdınt hez Rİtın, hii vent",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki gidişten ('went') önce tamamlanan eylem için 'has' değil 'had' kullanılır."
      },
      {
        "en": "The student had written at school today.",
        "pron": "dı STUUdınt hed Rİtın et skuul tıDEY",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "After the student had written, he went.",
        "pron": "AFtır dı STUUdınt hed Rİtın, hii vent",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'write' fiilinin 3. hali 'written'dır; 'After' sonrasında ilk eylem ('had written'), ana cümlede ikinci eylem ('went') yer alır.",
    "expEN": "The past participle of 'write' is 'written'; place 'had written' right after 'After', followed by 'went'.",
    "expUA": "Третя форма дієслова 'write' — 'written'; після 'After' вживається 'had written', а в головному реченні — 'went'."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzensiz Fiil (had seen)",
    "tr": "Onlar geldiğinde seni görmüştüm.",
    "ua": "Коли́ вони́ прийшли́, я вже ба́чив тебе́.",
    "uaPron": "koLI voNI prıyŞLI, ya vje BAçıv teBE",
    "correctIndex": 2,
    "options": [
      {
        "en": "When they came, I had saw you.",
        "pron": "ven dey keym, ay hed soo yuu",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'see' fiilinin 2. hali 'saw' değil, 3. hali 'seen' kullanılmalıdır ('had seen')."
      },
      {
        "en": "When they had come, I saw you.",
        "pron": "ven dey hed kam, ay soo yuu",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen görme eylemi 'had seen', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        "en": "When they came, I had seen you.",
        "pron": "ven dey keym, ay hed siin yuu",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When they came, I have seen you.",
        "pron": "ven dey keym, ay hev siin yuu",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki gelme anından ('came') önce olan eylem için 'have seen' değil 'had seen' kullanılır."
      },
      {
        "en": "I had seen you in the park.",
        "pron": "ay hed siin yuu in dı paark",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'see' fiilinin 3. hali 'seen'dir; onlar gelmeden ('came') önce gerçekleşen görme eylemi 'had seen' ile kurulur.",
    "expEN": "The past participle (V3) of 'see' is 'seen'; use 'had seen' for the action before they arrived ('came').",
    "expUA": "Третя форма дієслова 'see' — 'seen'; для дії, що відбулася до їхнього приходу ('came'), вживається 'had seen'."
  },
  /* ==========================================================================
     A1 — PAKET 3 (SORULAR: 11–15 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Ev İşleri ve Sıralama (when + V2, had + V3)",
    "tr": "Annem geldiğinde kız kardeşim odayı temizlemişti.",
    "ua": "Коли́ прийшла́ ма́ма, моя́ сестра́ вже прибра́ла кімна́ту.",
    "uaPron": "koLI prıyŞLA MAma, moYA sesTRA vje prıbRAla kimNAtu",
    "correctIndex": 4,
    "options": [
      {
        "en": "When my mother had arrived, my sister cleaned the room.",
        "pron": "ven may MAdır hed ıRAYVD, may SİStır kliind dı ruum",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan oda temizleme eylemine 'had cleaned', sonra gerçekleşen varışa Past Simple verilmelidir."
      },
      {
        "en": "When my mother arrived, my sister had clean the room.",
        "pron": "ven may MAdır ıRAYVD, may SİStır hed kliin dı ruum",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('clean') değil, 3. hali ('cleaned') gelmelidir."
      },
      {
        "en": "When my mother arrived, my sister has cleaned the room.",
        "pron": "ven may MAdır ıRAYVD, may SİStır hez kliind dı ruum",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte tamamlandığı için 'has cleaned' değil 'had cleaned' kullanılır."
      },
      {
        "en": "My sister had cleaned the room yesterday.",
        "pron": "may SİStır hed kliind dı ruum YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "When my mother arrived, my sister had cleaned the room.",
        "pron": "ven may MAdır ıRAYVD, may SİStır hed kliind dı ruum",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      }
    ],
    "expTR": "Annem gelmeden daha önce tamamlanan temizleme eylemi için 'had + V3' ('had cleaned') kullanılır.",
    "expEN": "Use 'had + V3' ('had cleaned') for the cleaning completed before my mother arrived.",
    "expUA": "Для прибирання, завершеного до приходу мами, вживається 'had + V3' ('had cleaned')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    "tr": "Biz oturmadan önce öğretmen kapıyı açmıştı.",
    "ua": "Вчи́тель відчини́в две́рі до то́го, як ми сі́ли.",
    "uaPron": "VÇItel vidçıNIV DVEri do TOho, yak mı Sİlı",
    "correctIndex": 2,
    "options": [
      {
        "en": "The teacher opened the door before we had sat.",
        "pron": "dı Tİİçır OUpınd dı door biFOOR vii hed set",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan kapıyı açma eylemi 'had opened', sonra olan oturma eylemi 'sat' olmalıdır."
      },
      {
        "en": "The teacher had opened the door before we had sat.",
        "pron": "dı Tİİçır hed OUpınd dı door biFOOR vii hed set",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('sat') gelir."
      },
      {
        "en": "The teacher had opened the door before we sat.",
        "pron": "dı Tİİçır hed OUpınd dı door biFOOR vii set",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "The teacher has opened the door before we sat.",
        "pron": "dı Tİİçır hez OUpınd dı door biFOOR vii set",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'sat' eyleminden öncesini anlatırken 'has opened' değil 'had opened' kullanılır."
      },
      {
        "en": "The teacher had opened the class door.",
        "pron": "dı Tİİçır hed OUpınd dı kles door",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('sat' — V2), ana cümlede ise daha önce biten ilk eylem ('had opened' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('sat') after 'before' for the second event, and 'had + V3' ('had opened') for the earlier event.",
    "expUA": "Після 'before' вживається друга дія ('sat' — V2), а в головному реченні — раніша дія ('had opened')."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    "tr": "Çocuk yürüdü çünkü araba durmuştu.",
    "ua": "Дити́на пішла́ пі́шки, тому́ що маши́на зупини́лася.",
    "uaPron": "dıTIna piŞLA PİŞkı, toMU şço maŞIna zupıNIlasya",
    "correctIndex": 1,
    "options": [
      {
        "en": "The child had walked because the car stopped.",
        "pron": "dı çayld hed vookt biKOZ dı kaar stapt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce arabanın durması ('had stopped'), sonra çocuğun yürümesi ('walked') gerçekleşmiştir."
      },
      {
        "en": "The child walked because the car had stopped.",
        "pron": "dı çayld vookt biKOZ dı kaar hed stapt",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "The child walked because the car has stopped.",
        "pron": "dı çayld vookt biKOZ dı kaar hez stapt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yürüme eyleminin ('walked') önceki sebebi için 'has stopped' değil 'had stopped' kullanılır."
      },
      {
        "en": "The child walked because the car had stop.",
        "pron": "dı çayld vookt biKOZ dı kaar hed stap",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('stop') değil 3. hali ('stopped') gelmelidir."
      },
      {
        "en": "The car had stopped in the street.",
        "pron": "dı kaar hed stapt in dı striit",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Geçmişte yürümesinin ('walked') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because the car had stopped') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because the car had stopped') to explain the earlier reason why the child walked.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('walked'), вживається 'because + had + V3' ('because the car had stopped')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - After Bağlacı (After + had + V3, V2)",
    "tr": "Kitabı okuduktan sonra ben uyandım.",
    "ua": "Пі́сля то́го як я прочита́в кни́гу, я проки́нувся.",
    "uaPron": "Pİslya TOho yak ya proçıTAV KNIhu, ya proKInuvsya",
    "correctIndex": 3,
    "options": [
      {
        "en": "After I read the book, I had woken up.",
        "pron": "AFtır ay red dı buk, ay hed VOUkın ap",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had read'), ana cümlede ikinci eylem ('woke up') olmalıdır."
      },
      {
        "en": "After I had readed the book, I woke up.",
        "pron": "AFtır ay hed REdıd dı buk, ay vouk ap",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'read' düzensiz bir fiildir; 3. hali 'readed' değil 'read' (telaffuzu: red) olarak yazılır."
      },
      {
        "en": "After I have read the book, I woke up.",
        "pron": "AFtır ay hev red dı buk, ay vouk ap",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyanmadan ('woke up') önce tamamlanan eylem için 'have' değil 'had' kullanılır."
      },
      {
        "en": "After I had read the book, I woke up.",
        "pron": "AFtır ay hed red dı buk, ay vouk ap",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "I had read the book in bed.",
        "pron": "ay hed red dı buk in bed",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'read' fiilinin 3. hali yazılış olarak aynıdır ('read', okunuşu 'red'); 'After' sonrasında ilk eylem ('had read'), ana cümlede ikinci eylem ('woke up') yer alır.",
    "expEN": "The past participle of 'read' is spelled 'read' (pronounced 'red'); place 'had read' right after 'After', followed by 'woke up'.",
    "expUA": "Третя форма дієслова 'read' пишеться так само ('read', читається 'red'); після 'After' вживається 'had read', а в головному реченні — 'woke up'."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzensiz Fiil (had taken)",
    "tr": "Doktor baktığında kedi çantayı almıştı.",
    "ua": "Коли́ лі́кар подиви́вся, кіт уже́ взяв су́мку.",
    "uaPron": "koLI Lİkar podıVIVsya, kit uJE vzyav SUMku",
    "correctIndex": 0,
    "options": [
      {
        "en": "When the doctor looked, the cat had taken the bag.",
        "pron": "ven dı DAKtır lukt, dı ket hed TEYkın dı beg",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When the doctor looked, the cat had took the bag.",
        "pron": "ven dı DAKtır lukt, dı ket hed tuk dı beg",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'take' fiilinin 2. hali 'took' değil, 3. hali 'taken' kullanılmalıdır ('had taken')."
      },
      {
        "en": "When the doctor had looked, the cat took the bag.",
        "pron": "ven dı DAKtır hed lukt, dı ket tuk dı beg",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen çantayı alma eylemi 'had taken', sonra olan bakma eylemi 'looked' olmalıdır."
      },
      {
        "en": "When the doctor looked, the cat has taken the bag.",
        "pron": "ven dı DAKtır lukt, dı ket hez TEYkın dı beg",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki bakma anından ('looked') önce olan eylem için 'has taken' değil 'had taken' kullanılır."
      },
      {
        "en": "The cat had taken the bag yesterday.",
        "pron": "dı ket hed TEYkın dı beg YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'take' fiilinin 3. hali 'taken'dır; doktor bakmadan ('looked') önce gerçekleşen alma eylemi 'had taken' ile kurulur.",
    "expEN": "The past participle (V3) of 'take' is 'taken'; use 'had taken' for the action before the doctor looked ('looked').",
    "expUA": "Третя форма дієслова 'take' — 'taken'; для дії, що відбулася до того, як лікар подивився ('looked'), вживається 'had taken'."
  },
  /* ==========================================================================
     A1 — PAKET 4 (SORULAR: 16–20 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Yardım ve Varış (when + V2, had + V3)",
    "tr": "Onlar geldiğinde erkek kardeşim yardım etmişti.",
    "ua": "Коли́ вони́ прийшли́, мій брат уже́ допомі́г.",
    "uaPron": "koLI voNI prıyŞLI, miy brat uJE dopoMİH",
    "correctIndex": 3,
    "options": [
      {
        "en": "When they had come, my brother helped.",
        "pron": "ven dey hed kam, may BRAıdır helpt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan yardım eylemine 'had helped', sonra gerçekleşen gelişe 'came' verilmelidir."
      },
      {
        "en": "When they came, my brother had help.",
        "pron": "ven dey keym, may BRAıdır hed help",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('help') değil, 3. hali ('helped') gelmelidir."
      },
      {
        "en": "When they came, my brother has helped.",
        "pron": "ven dey keym, may BRAıdır hez helpt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'has helped' değil 'had helped' kullanılır."
      },
      {
        "en": "When they came, my brother had helped.",
        "pron": "ven dey keym, may BRAıdır hed helpt",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "My brother had helped at school today.",
        "pron": "may BRAıdır hed helpt et skuul tıDEY",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Onlar gelmeden ('came') daha önce tamamlanan yardım eylemi için 'had + V3' ('had helped') kullanılır.",
    "expEN": "Use 'had + V3' ('had helped') for the help completed before they arrived ('came').",
    "expUA": "Для допомоги, наданої до їхнього приходу ('came'), вживається 'had + V3' ('had helped')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Before Bağlacı ve Düzensiz Fiil (had drunk)",
    "tr": "Sen gelmeden önce biz kahve içmiştik.",
    "ua": "Ми ви́пили ка́ви до то́го, як ти прийшо́в.",
    "uaPron": "mı VIpılı KAvı do TOho, yak tı prıyŞOV",
    "correctIndex": 1,
    "options": [
      {
        "en": "We had drank coffee before you came.",
        "pron": "vii hed drenk KOfi biFOOR yuu keym",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'drink' fiilinin 2. hali 'drank' değil, 3. hali 'drunk' kullanılmalıdır ('had drunk')."
      },
      {
        "en": "We had drunk coffee before you came.",
        "pron": "vii hed drank KOfi biFOOR yuu keym",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "We had drunk coffee before you had come.",
        "pron": "vii hed drank KOfi biFOOR yuu hed kam",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        "en": "We drank coffee before you had come.",
        "pron": "vii drenk KOfi biFOOR yuu hed kam",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan kahve içme eylemi 'had drunk', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        "en": "We have drunk coffee before you came.",
        "pron": "vii hev drank KOfi biFOOR yuu keym",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'have drunk' değil 'had drunk' kullanılır."
      }
    ],
    "expTR": "'drink' fiilinin 3. hali 'drunk'tır; 'before' bağlacından sonra ikinci eylem ('came'), ana cümlede ise ilk eylem ('had drunk') yer alır.",
    "expEN": "The past participle of 'drink' is 'drunk'; use 'came' after 'before' and 'had drunk' for the earlier action.",
    "expUA": "Третя форма дієслова 'drink' — 'drunk'; після 'before' вживається 'came', а для ранішої дії — 'had drunk'."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    "tr": "O ekmek yedi çünkü koşmuştu.",
    "ua": "Вона́ з'ї́ла хліб, тому́ що бі́гала.",
    "uaPron": "voNA ZYİla hlib, toMU şço Bİhala",
    "correctIndex": 4,
    "options": [
      {
        "en": "She ate bread because she had ran.",
        "pron": "şii eyt bred biKOZ şii hed ren",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'run' fiilinin 2. hali 'ran' değil, 3. hali 'run' kullanılmalıdır ('had run')."
      },
      {
        "en": "She had eaten bread because she ran.",
        "pron": "şii hed İİtın bred biKOZ şii ren",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce koşma eylemi ('had run'), sonra ekmek yeme eylemi ('ate') gerçekleşmiştir."
      },
      {
        "en": "She ate bread because she has run.",
        "pron": "şii eyt bred biKOZ şii hez ran",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yeme eyleminin ('ate') önceki sebebi için 'has run' değil 'had run' kullanılır."
      },
      {
        "en": "She had run home yesterday morning.",
        "pron": "şii hed ran houm YEStırdey MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "She ate bread because she had run.",
        "pron": "şii eyt bred biKOZ şii hed ran",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte ekmek yemesinin ('ate') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because she had run') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because she had run') to explain the earlier reason why she ate bread.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('ate'), вживається 'because + had + V3' ('because she had run')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - After Bağlacı (After + had + V3, V2)",
    "tr": "Sen kapıyı kapattıktan sonra ben uyudum.",
    "ua": "Пі́сля то́го як ти зачини́в две́рі, я засну́в.",
    "uaPron": "Pİslya TOho yak tı zaçıNIV DVEri, ya zasNUV",
    "correctIndex": 0,
    "options": [
      {
        "en": "After you had closed the door, I slept.",
        "pron": "AFtır yuu hed klouzd dı door, ay slept",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After you closed the door, I had slept.",
        "pron": "AFtır yuu klouzd dı door, ay hed slept",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had closed'), ana cümlede ikinci eylem ('slept') olmalıdır."
      },
      {
        "en": "After you had close the door, I slept.",
        "pron": "AFtır yuu hed klouz dı door, ay slept",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('close') değil 3. hali ('closed') gelmelidir."
      },
      {
        "en": "After you have closed the door, I slept.",
        "pron": "AFtır yuu hev klouzd dı door, ay slept",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyuma eyleminden ('slept') önce tamamlanan eylem için 'have' değil 'had' kullanılır."
      },
      {
        "en": "You had closed the kitchen door yesterday.",
        "pron": "yuu hed klouzd dı Kİçın door YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had closed'), ana cümlede ise ikinci eylem ('slept') kullanılır.",
    "expEN": "Place the earlier action ('had closed') right after 'After', followed by the second action ('slept').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had closed'), а в головному реченні — друга дія ('slept')."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzensiz Fiil (had eaten)",
    "tr": "Ben baktığımda köpek yemek yemişti.",
    "ua": "Коли́ я подиви́вся, соба́ка вже пої́в.",
    "uaPron": "koLI ya podıVIVsya, soBAka vje poYİV",
    "correctIndex": 2,
    "options": [
      {
        "en": "When I looked, the dog had ate.",
        "pron": "ven ay lukt, dı dog hed eyt",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'eat' fiilinin 2. hali 'ate' değil, 3. hali 'eaten' kullanılmalıdır ('had eaten')."
      },
      {
        "en": "When I had looked, the dog ate.",
        "pron": "ven ay hed lukt, dı dog eyt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen yemek yeme eylemi 'had eaten', sonra olan bakma eylemi 'looked' olmalıdır."
      },
      {
        "en": "When I looked, the dog had eaten.",
        "pron": "ven ay lukt, dı dog hed İİtın",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When I looked, the dog has eaten.",
        "pron": "ven ay lukt, dı dog hez İİtın",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki bakma anından ('looked') önce olan eylem için 'has eaten' değil 'had eaten' kullanılır."
      },
      {
        "en": "The dog had eaten food at home.",
        "pron": "dı dog hed İİtın fuud et houm",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'eat' fiilinin 3. hali 'eaten'dır; ben bakmadan ('looked') önce gerçekleşen yemek yeme eylemi 'had eaten' ile kurulur.",
    "expEN": "The past participle (V3) of 'eat' is 'eaten'; use 'had eaten' for the action before I looked ('looked').",
    "expUA": "Третя форма дієслова 'eat' — 'eaten'; для дії, що відбулася до того, як я подивився ('looked'), вживається 'had eaten'."
  },
  /* ==========================================================================
     A1 — PAKET 5 (SORULAR: 21–25 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzensiz Fiil (had known)",
    "tr": "Sen aradığında öğretmen bilmişti.",
    "ua": "Коли́ ти зателефонува́в, вчи́тель уже́ знав.",
    "uaPron": "koLI tı zatelefonuVAV, VÇItel uJE znav",
    "correctIndex": 0,
    "options": [
      {
        "en": "When you called, the teacher had known.",
        "pron": "ven yuu koold, dı Tİİçır hed noun",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When you called, the teacher had knew.",
        "pron": "ven yuu koold, dı Tİİçır hed nyuu",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'know' fiilinin 2. hali 'knew' değil, 3. hali 'known' kullanılmalıdır ('had known')."
      },
      {
        "en": "When you had called, the teacher knew.",
        "pron": "ven yuu hed koold, dı Tİİçır nyuu",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen bilme durumuna 'had known', sonra olan arama eylemine 'called' verilmelidir."
      },
      {
        "en": "When you called, the teacher has known.",
        "pron": "ven yuu koold, dı Tİİçır hez noun",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('called') bittiği için 'has known' değil 'had known' kullanılır."
      },
      {
        "en": "The teacher had known at school today.",
        "pron": "dı Tİİçır hed noun et skuul tıDEY",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'know' fiilinin 2. hali 'knew', 3. hali 'known'dur; arama anından ('called') önce gerçekleşen durum için 'had known' kullanılır.",
    "expEN": "The past participle (V3) of 'know' is 'known'; use 'had known' for what happened before the call ('called').",
    "expUA": "Третя форма дієслова 'know' — 'known'; для дії, що відбулася до дзвінка ('called'), вживається 'had known'."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    "tr": "Yağmur başlamadan önce çocuklar eve yürümüştü.",
    "ua": "Ді́ти прийшли́ пі́шки додо́му до то́го, як поча́вся дощ.",
    "uaPron": "Dİtı prıyŞLI PİŞkı doDOmu do TOho, yak poÇAVsya doşç",
    "correctIndex": 2,
    "options": [
      {
        "en": "The children walked home before the rain had started.",
        "pron": "dı ÇİLdrın vookt houm biFOOR dı reyn hed STAARtıd",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan yürüme eylemi 'had walked', sonra olan yağmurun başlaması 'started' olmalıdır."
      },
      {
        "en": "The children had walked home before the rain had started.",
        "pron": "dı ÇİLdrın hed vookt houm biFOOR dı reyn hed STAARtıd",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('started') gelir."
      },
      {
        "en": "The children had walked home before the rain started.",
        "pron": "dı ÇİLdrın hed vookt houm biFOOR dı reyn STAARtıd",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "The children have walked home before the rain started.",
        "pron": "dı ÇİLdrın hev vookt houm biFOOR dı reyn STAARtıd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'started' eyleminden öncesini anlatırken 'have walked' değil 'had walked' kullanılır."
      },
      {
        "en": "The children had walked in the park yesterday.",
        "pron": "dı ÇİLdrın hed vookt in dı paark YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('started' — V2), ana cümlede ise daha önce biten ilk eylem ('had walked' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('started') after 'before' for the second event, and 'had + V3' ('had walked') for the earlier event.",
    "expUA": "Після 'before' вживається друга дія ('started' — V2), а в головному реченні — раніша дія ('had walked')."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    "tr": "O çay içti çünkü yürümüştü.",
    "ua": "Вона́ ви́пила ча́ю, тому́ що гуля́ла.",
    "uaPron": "voNA VIpıla ÇAyu, toMU şço huLYAla",
    "correctIndex": 4,
    "options": [
      {
        "en": "She had drunk tea because she walked.",
        "pron": "şii hed drank tii biKOZ şii vookt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yürüme eylemi ('had walked'), sonra çay içme eylemi ('drank') gerçekleşmiştir."
      },
      {
        "en": "She drank tea because she has walked.",
        "pron": "şii drenk tii biKOZ şii hez vookt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki çay içme eyleminin ('drank') önceki sebebi için 'has walked' değil 'had walked' kullanılır."
      },
      {
        "en": "She drank tea because she had walk.",
        "pron": "şii drenk tii biKOZ şii hed vook",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('walk') değil 3. hali ('walked') gelmelidir."
      },
      {
        "en": "She had walked in the park today.",
        "pron": "şii hed vookt in dı paark tıDEY",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "She drank tea because she had walked.",
        "pron": "şii drenk tii biKOZ şii hed vookt",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte çay içmesinin ('drank') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because she had walked') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because she had walked') to explain the earlier reason why she drank tea.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('drank'), вживається 'because + had + V3' ('because she had walked')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - After Bağlacı (After + had + V3, V2)",
    "tr": "O yıkandıktan sonra kahvaltı etti.",
    "ua": "Пі́сля то́го як він уми́вся, він посні́дав.",
    "uaPron": "Pİslya TOho yak vin uMIVsya, vin posNİdav",
    "correctIndex": 1,
    "options": [
      {
        "en": "After he washed, he had eaten breakfast.",
        "pron": "AFtır hii vaşt, hii hed İİtın BREKfıst",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had washed'), ana cümlede ikinci eylem ('ate') olmalıdır."
      },
      {
        "en": "After he had washed, he ate breakfast.",
        "pron": "AFtır hii hed vaşt, hii eyt BREKfıst",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After he had wash, he ate breakfast.",
        "pron": "AFtır hii hed vaş, hii eyt BREKfıst",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('wash') değil 3. hali ('washed') gelmelidir."
      },
      {
        "en": "After he has washed, he ate breakfast.",
        "pron": "AFtır hii hez vaşt, hii eyt BREKfıst",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki kahvaltıdan ('ate') önce tamamlanan eylem için 'has' değil 'had' kullanılır."
      },
      {
        "en": "He had washed in the morning yesterday.",
        "pron": "hii hed vaşt in dı MOORning YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had washed'), ana cümlede ise ikinci eylem ('ate') kullanılır.",
    "expEN": "Place the earlier action ('had washed') right after 'After', followed by the second action ('ate').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had washed'), а в головному реченні — друга дія ('ate')."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzenli Fiil (when + V2, had + V3)",
    "tr": "O geldiğinde kız kardeşim oynamıştı.",
    "ua": "Коли́ вона́ прийшла́, моя́ сестра́ вже погра́лася.",
    "uaPron": "koLI voNA prıyŞLA, moYA sesTRA vje pohRAlasya",
    "correctIndex": 3,
    "options": [
      {
        "en": "When she had come, my sister played.",
        "pron": "ven şii hed kam, may SİStır pleyd",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen oyun oynama eylemi 'had played', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        "en": "When she came, my sister had play.",
        "pron": "ven şii keym, may SİStır hed pley",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('play') değil 3. hali ('played') gelmelidir."
      },
      {
        "en": "When she came, my sister has played.",
        "pron": "ven şii keym, may SİStır hez pleyd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki gelme anından ('came') önce olan eylem için 'has played' değil 'had played' kullanılır."
      },
      {
        "en": "When she came, my sister had played.",
        "pron": "ven şii keym, may SİStır hed pleyd",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "My sister had played in the room.",
        "pron": "may SİStır hed pleyd in dı ruum",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "O gelmeden ('came') daha önce tamamlanan oyun oynama eylemi için 'had + V3' ('had played') kullanılır.",
    "expEN": "Use 'had + V3' ('had played') for the action completed before she arrived ('came').",
    "expUA": "Для дії, що завершилася до її приходу ('came'), вживається 'had + V3' ('had played')."
  },
  /* ==========================================================================
     A1 — PAKET 6 (SORULAR: 26–30 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzensiz Fiil (had spoken)",
    "tr": "Arkadaşım aradığında biz konuşmuştuk.",
    "ua": "Коли́ мій друг зателефонува́в, ми вже поговори́ли.",
    "uaPron": "koLI miy druh zatelefonuVAV, mı vje pohovoRIlı",
    "correctIndex": 2,
    "options": [
      {
        "en": "When my friend called, we had spoke.",
        "pron": "ven may frend koold, vii hed spouk",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'speak' fiilinin 2. hali 'spoke' değil, 3. hali 'spoken' kullanılmalıdır ('had spoken')."
      },
      {
        "en": "When my friend had called, we spoke.",
        "pron": "ven may frend hed koold, vii spouk",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen konuşma eylemine 'had spoken', sonra olan arama eylemine 'called' verilmelidir."
      },
      {
        "en": "When my friend called, we had spoken.",
        "pron": "ven may frend koold, vii hed SPOUkın",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When my friend called, we have spoken.",
        "pron": "ven may frend koold, vii hev SPOUkın",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('called') bittiği için 'have spoken' değil 'had spoken' kullanılır."
      },
      {
        "en": "We had spoken at school yesterday.",
        "pron": "vii hed SPOUkın et skuul YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'speak' fiilinin 2. hali 'spoke', 3. hali 'spoken'dır; arama anından ('called') önce gerçekleşen konuşma eylemi 'had spoken' ile kurulur.",
    "expEN": "The past participle (V3) of 'speak' is 'spoken'; use 'had spoken' for the conversation completed before the call ('called').",
    "expUA": "Третя форма дієслова 'speak' — 'spoken'; для розмови, що відбулася до дзвінка ('called'), вживається 'had spoken'."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    "tr": "Sen gelmeden önce ben parayı ödemiştim.",
    "ua": "Я заплати́в гро́ші до то́го, як ти прийшо́в.",
    "uaPron": "ya zaplaTIV HROşi do TOho, yak tı prıyŞOV",
    "correctIndex": 4,
    "options": [
      {
        "en": "I paid money before you had come.",
        "pron": "ay peyd MAni biFOOR yuu hed kam",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan ödeme eylemi 'had paid', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        "en": "I had paid money before you had come.",
        "pron": "ay hed peyd MAni biFOOR yuu hed kam",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        "en": "I have paid money before you came.",
        "pron": "ay hev peyd MAni biFOOR yuu keym",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'have paid' değil 'had paid' kullanılır."
      },
      {
        "en": "I had paid money at the store.",
        "pron": "ay hed peyd MAni et dı stoor",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "I had paid money before you came.",
        "pron": "ay hed peyd MAni biFOOR yuu keym",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce biten ilk eylem ('had paid' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had paid') for the earlier event.",
    "expUA": "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had paid')."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    "tr": "Arkadaşım uyudu çünkü ders çalışmıştı.",
    "ua": "Мій друг спав, тому́ що він вчи́вся.",
    "uaPron": "miy druh spav, toMU şço vin VÇIVsya",
    "correctIndex": 1,
    "options": [
      {
        "en": "My friend had slept because he studied.",
        "pron": "may frend hed slept biKOZ hii STAdiid",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce ders çalışma eylemi ('had studied'), sonra uyuma eylemi ('slept') gerçekleşmiştir."
      },
      {
        "en": "My friend slept because he had studied.",
        "pron": "may frend slept biKOZ hii hed STAdiid",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "My friend slept because he has studied.",
        "pron": "may frend slept biKOZ hii hez STAdiid",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyuma eyleminin ('slept') önceki sebebi için 'has studied' değil 'had studied' kullanılır."
      },
      {
        "en": "My friend slept because he had study.",
        "pron": "may frend slept biKOZ hii hed STAdi",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('study') değil 3. hali ('studied') gelmelidir."
      },
      {
        "en": "My friend had studied at home yesterday.",
        "pron": "may frend hed STAdiid et houm YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Geçmişte uyumasının ('slept') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had studied') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had studied') to explain the earlier reason why your friend slept.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('slept'), вживається 'because + had + V3' ('because he had studied')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - After Bağlacı ve Düzensiz Fiil (After + had come)",
    "tr": "O eve geldikten sonra biz yemek yedik.",
    "ua": "Пі́сля то́го як він прийшо́в додо́му, ми пої́ли.",
    "uaPron": "Pİslya TOho yak vin prıyŞOV doDOmu, mı poYİlı",
    "correctIndex": 3,
    "options": [
      {
        "en": "After he came home, we had eaten.",
        "pron": "AFtır hii keym houm, vii hed İİtın",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had come'), ana cümlede ikinci eylem ('ate') olmalıdır."
      },
      {
        "en": "After he had came home, we ate.",
        "pron": "AFtır hii hed keym houm, vii eyt",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'come' fiilinin 2. hali 'came' değil, 3. hali olan 'come' kullanılmalıdır ('had come')."
      },
      {
        "en": "After he has come home, we ate.",
        "pron": "AFtır hii hez kam houm, vii eyt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yemekten ('ate') önce tamamlanan eylem için 'has come' değil 'had come' kullanılır."
      },
      {
        "en": "After he had come home, we ate.",
        "pron": "AFtır hii hed kam houm, vii eyt",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "He had come home in the evening.",
        "pron": "hii hed kam houm in di İİVning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'come' fiilinin 2. hali 'came', 3. hali ise 'come'dır; 'After' sonrasında ilk eylem ('had come'), ana cümlede ikinci eylem ('ate') yer alır.",
    "expEN": "The past participle of 'come' is 'come'; place 'had come' right after 'After', followed by 'ate'.",
    "expUA": "Третя форма дієслова 'come' — 'come'; після 'After' вживається 'had come', а в головному реченні — 'ate'."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzenli Fiil (when + V2, had + V3)",
    "tr": "Sen uyandığında ben yemek pişirmiştim.",
    "ua": "Коли́ ти проки́нувся, я вже приготува́в ї́сти.",
    "uaPron": "koLI tı proKInuvsya, ya vje prıhotuVAV Yİstı",
    "correctIndex": 0,
    "options": [
      {
        "en": "When you woke up, I had cooked.",
        "pron": "ven yuu vouk ap, ay hed kukt",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When you had woken up, I cooked.",
        "pron": "ven yuu hed VOUkın ap, ay kukt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen yemek pişirme eylemi 'had cooked', sonra olan uyanma eylemi 'woke up' olmalıdır."
      },
      {
        "en": "When you woke up, I had cook.",
        "pron": "ven yuu vouk ap, ay hed kuk",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('cook') değil 3. hali ('cooked') gelmelidir."
      },
      {
        "en": "When you woke up, I have cooked.",
        "pron": "ven yuu vouk ap, ay hev kukt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyanma anından ('woke up') önce olan eylem için 'have cooked' değil 'had cooked' kullanılır."
      },
      {
        "en": "I had cooked breakfast in the kitchen.",
        "pron": "ay hed kukt BREKfıst in dı Kİçın",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Sen uyanmadan ('woke up') daha önce tamamlanan yemek pişirme eylemi için 'had + V3' ('had cooked') kullanılır.",
    "expEN": "Use 'had + V3' ('had cooked') for the cooking completed before you woke up ('woke up').",
    "expUA": "Для приготування їжі, завершеного до того, як ти прокинувся ('woke up'), вживається 'had + V3' ('had cooked')."
  },
  /* ==========================================================================
     A1 — PAKET 7 (SORULAR: 31–35 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Alışveriş ve Geliş (when + V2, had + V3)",
    "tr": "O geldiğinde biz ekmek satın almıştık.",
    "ua": "Коли́ він прийшо́в, ми вже купи́ли хліб.",
    "uaPron": "koLI vin prıyŞOV, mı vje kuPİlı hlib",
    "correctIndex": 4,
    "options": [
      {
        "en": "When he had come, we bought bread.",
        "pron": "ven hii hed kam, vii boot bred",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan satın alma eylemine 'had bought', sonra gerçekleşen gelişe 'came' verilmelidir."
      },
      {
        "en": "When he came, we had buy bread.",
        "pron": "ven hii keym, vii hed bay bred",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('buy') değil, 3. hali ('bought') gelmelidir."
      },
      {
        "en": "When he came, we have bought bread.",
        "pron": "ven hii keym, vii hev boot bred",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'have bought' değil 'had bought' kullanılır."
      },
      {
        "en": "We had bought bread at the store.",
        "pron": "vii hed boot bred et dı stoor",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "When he came, we had bought bread.",
        "pron": "ven hii keym, vii hed boot bred",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      }
    ],
    "expTR": "O gelmeden ('came') daha önce tamamlanan satın alma eylemi için 'had + V3' ('had bought') kullanılır.",
    "expEN": "Use 'had + V3' ('had bought') for the purchase completed before he arrived ('came').",
    "expUA": "Для покупки, здійсненої до його приходу ('came'), вживається 'had + V3' ('had bought')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    "tr": "Ders başlamadan önce öğrenciler kitaplarını açmıştı.",
    "ua": "У́чні відкри́ли свої́ книжки́ до то́го, як поча́вся уро́к.",
    "uaPron": "UÇni vidKRIlı svoYİ knıjKI do TOho, yak poÇAVsya uROK",
    "correctIndex": 1,
    "options": [
      {
        "en": "The students opened their books before the class had started.",
        "pron": "dı STUUdınts OUpınd deır buks biFOOR dı kles hed STAARtıd",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan kitap açma eylemi 'had opened', sonra olan dersin başlaması 'started' olmalıdır."
      },
      {
        "en": "The students had opened their books before the class started.",
        "pron": "dı STUUdınts hed OUpınd deır buks biFOOR dı kles STAARtıd",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "The students had opened their books before the class had started.",
        "pron": "dı STUUdınts hed OUpınd deır buks biFOOR dı kles hed STAARtıd",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('started') gelir."
      },
      {
        "en": "The students have opened their books before the class started.",
        "pron": "dı STUUdınts hev OUpınd deır buks biFOOR dı kles STAARtıd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'started' eyleminden öncesini anlatırken 'have opened' değil 'had opened' kullanılır."
      },
      {
        "en": "The students had opened their books at school yesterday.",
        "pron": "dı STUUdınts hed OUpınd deır buks et skuul YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('started' — V2), ana cümlede ise daha önce biten ilk eylem ('had opened' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('started') after 'before' for the second event, and 'had + V3' ('had opened') for the earlier event.",
    "expUA": "Після 'before' вживається друга дія ('started' — V2), а в головному реченні — раніша дія ('had opened')."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    "tr": "Kız kardeşim oturdu çünkü yürümüştü.",
    "ua": "Моя́ сестра́ сі́ла, тому́ що гуля́ла.",
    "uaPron": "moYA sesTRA Sİla, toMU şço huLYAla",
    "correctIndex": 3,
    "options": [
      {
        "en": "My sister had sat because she walked.",
        "pron": "may SİStır hed set biKOZ şii vookt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yürüme eylemi ('had walked'), sonra oturma eylemi ('sat') gerçekleşmiştir."
      },
      {
        "en": "My sister sat because she has walked.",
        "pron": "may SİStır set biKOZ şii hez vookt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki oturma eyleminin ('sat') önceki sebebi için 'has walked' değil 'had walked' kullanılır."
      },
      {
        "en": "My sister sat because she had walk.",
        "pron": "may SİStır set biKOZ şii hed vook",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('walk') değil 3. hali ('walked') gelmelidir."
      },
      {
        "en": "My sister sat because she had walked.",
        "pron": "may SİStır set biKOZ şii hed vookt",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "My sister had walked in the park.",
        "pron": "may SİStır hed vookt in dı paark",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Geçmişte oturmasının ('sat') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because she had walked') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because she had walked') to explain the earlier reason why your sister sat.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('sat'), вживається 'because + had + V3' ('because she had walked')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - After Bağlacı (After + had + V3, V2)",
    "tr": "O okuduktan sonra annem uyudu.",
    "ua": "Пі́сля то́го як вона́ прочита́ла, ма́ма засну́ла.",
    "uaPron": "Pİslya TOho yak voNA proçıTAla, MAma zasNUla",
    "correctIndex": 0,
    "options": [
      {
        "en": "After she had read, my mother slept.",
        "pron": "AFtır şii hed red, may MAdır slept",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After she read, my mother had slept.",
        "pron": "AFtır şii red, may MAdır hed slept",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had read'), ana cümlede ikinci eylem ('slept') olmalıdır."
      },
      {
        "en": "After she had readed, my mother slept.",
        "pron": "AFtır şii hed REdıd, may MAdır slept",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'read' düzensiz bir fiildir; 3. hali 'readed' değil 'read' (okunuşu: red) olarak yazılır."
      },
      {
        "en": "After she has read, my mother slept.",
        "pron": "AFtır şii hez red, may MAdır slept",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyuma eyleminden ('slept') önce tamamlanan eylem için 'has' değil 'had' kullanılır."
      },
      {
        "en": "My mother had slept in her room.",
        "pron": "may MAdır hed slept in hör ruum",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had read'), ana cümlede ise ikinci eylem ('slept') kullanılır.",
    "expEN": "Place the earlier action ('had read') right after 'After', followed by the second action ('slept').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had read'), а в головному реченні — друга дія ('slept')."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzensiz Fiil (had woken up)",
    "tr": "Sen aradığında o uyanmıştı.",
    "ua": "Коли́ ти зателефонува́в, вона́ вже проки́нулася.",
    "uaPron": "koLI tı zatelefonuVAV, voNA vje proKInulasya",
    "correctIndex": 2,
    "options": [
      {
        "en": "When you called, she had woke up.",
        "pron": "ven yuu koold, şii hed vouk ap",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'wake up' fiilinin 2. hali 'woke up' değil, 3. hali 'woken up' kullanılmalıdır ('had woken up')."
      },
      {
        "en": "When you had called, she woke up.",
        "pron": "ven yuu hed koold, şii vouk ap",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen uyanma eylemine 'had woken up', sonra olan arama eylemine 'called' verilmelidir."
      },
      {
        "en": "When you called, she had woken up.",
        "pron": "ven yuu koold, şii hed VOUkın ap",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When you called, she has woken up.",
        "pron": "ven yuu koold, şii hez VOUkın ap",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki arama anından ('called') önce olan eylem için 'has woken up' değil 'had woken up' kullanılır."
      },
      {
        "en": "She had woken up in the morning.",
        "pron": "şii hed VOUkın ap in dı MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'wake up' fiilinin 2. hali 'woke up', 3. hali 'woken up'tır; arama anından ('called') önce gerçekleşen uyanma eylemi 'had woken up' ile kurulur.",
    "expEN": "The past participle (V3) of 'wake up' is 'woken up'; use 'had woken up' for waking up before the call ('called').",
    "expUA": "Третя форма дієслова 'wake up' — 'woken up'; для дії, що відбулася до дзвінка ('called'), вживається 'had woken up'."
  },
  /* ==========================================================================
     A1 — PAKET 8 (SORULAR: 36–40 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Hazırlık ve Geliş (when + V2, had + V3)",
    "tr": "O geldiğinde biz elmaları yıkamıştık.",
    "ua": "Коли́ він прийшо́в, ми вже поми́ли я́блука.",
    "uaPron": "koLI vin prıyŞOV, mı vje poMIlı YABluka",
    "correctIndex": 1,
    "options": [
      {
        "en": "When he had come, we washed apples.",
        "pron": "ven hii hed kam, vii vaşt Epılz",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan yıkama eylemine 'had washed', sonra gerçekleşen gelişe 'came' verilmelidir."
      },
      {
        "en": "When he came, we had washed apples.",
        "pron": "ven hii keym, vii hed vaşt Epılz",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When he came, we had wash apples.",
        "pron": "ven hii keym, vii hed vaş Epılz",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('wash') değil, 3. hali ('washed') gelmelidir."
      },
      {
        "en": "When he came, we have washed apples.",
        "pron": "ven hii keym, vii hev vaşt Epılz",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'have washed' değil 'had washed' kullanılır."
      },
      {
        "en": "We had washed apples in the kitchen.",
        "pron": "vii hed vaşt Epılz in dı Kİçın",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "O gelmeden ('came') daha önce tamamlanan elma yıkama eylemi için 'had + V3' ('had washed') kullanılır.",
    "expEN": "Use 'had + V3' ('had washed') for the washing completed before he arrived ('came').",
    "expUA": "Для миття яблук, завершеного до його приходу ('came'), вживається 'had + V3' ('had washed')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    "tr": "O gelmeden önce o elmalar satın almıştı.",
    "ua": "Він купи́в я́блука до то́го, як вона́ прийшла́.",
    "uaPron": "vin kuPIV YABluka do TOho, yak voNA prıyŞLA",
    "correctIndex": 3,
    "options": [
      {
        "en": "He bought apples before she had come.",
        "pron": "hii boot Epılz biFOOR şii hed kam",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan satın alma eylemi 'had bought', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        "en": "He had bought apples before she had come.",
        "pron": "hii hed boot Epılz biFOOR şii hed kam",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        "en": "He has bought apples before she came.",
        "pron": "hii hez boot Epılz biFOOR şii keym",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'has bought' değil 'had bought' kullanılır."
      },
      {
        "en": "He had bought apples before she came.",
        "pron": "hii hed boot Epılz biFOOR şii keym",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "He had bought apples at the store.",
        "pron": "hii hed boot Epılz et dı stoor",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce biten ilk eylem ('had bought' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had bought') for the earlier event.",
    "expUA": "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had bought')."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Because Bağlacı ve Düzensiz Fiil (had stood)",
    "tr": "Öğrenci oturdu çünkü ayakta durmuştu.",
    "ua": "Студе́нтка сі́ла, тому́ що стоя́ла.",
    "uaPron": "stuDENTka Sİla, toMU şço stoYAla",
    "correctIndex": 0,
    "options": [
      {
        "en": "The student sat because she had stood.",
        "pron": "dı STUUdınt set biKOZ şii hed stud",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "The student had sat because she stood.",
        "pron": "dı STUUdınt hed set biKOZ şii stud",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce ayakta durma eylemi ('had stood'), sonra oturma eylemi ('sat') gerçekleşmiştir."
      },
      {
        "en": "The student sat because she has stood.",
        "pron": "dı STUUdınt set biKOZ şii hez stud",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki oturma eyleminin ('sat') önceki sebebi için 'has stood' değil 'had stood' kullanılır."
      },
      {
        "en": "The student sat because she had stand.",
        "pron": "dı STUUdınt set biKOZ şii hed stend",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('stand') değil 3. hali ('stood') gelmelidir."
      },
      {
        "en": "The student had stood in the class.",
        "pron": "dı STUUdınt hed stud in dı kles",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'stand' fiilinin 3. hali 'stood'dur; geçmişte oturmasının ('sat') daha önce gerçekleşen sebebi 'because she had stood' ile ifade edilir.",
    "expEN": "The past participle of 'stand' is 'stood'; use 'because she had stood' to explain the earlier reason why the student sat.",
    "expUA": "Третя форма дієслова 'stand' — 'stood'; попередня причина того, чому студентка сіла ('sat'), передається через 'because she had stood'."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - After Bağlacı (After + had + V3, V2)",
    "tr": "O dinledikten sonra ben konuştum.",
    "ua": "Пі́сля то́го як вона́ послу́хала, я заговори́в.",
    "uaPron": "Pİslya TOho yak voNA poSLUhala, ya zahovoRIV",
    "correctIndex": 4,
    "options": [
      {
        "en": "After she listened, I had spoken.",
        "pron": "AFtır şii Lİsınd, ay hed SPOUkın",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had listened'), ana cümlede ikinci eylem ('spoke') olmalıdır."
      },
      {
        "en": "After she had listen, I spoke.",
        "pron": "AFtır şii hed Lİsın, ay spouk",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('listen') değil 3. hali ('listened') gelmelidir."
      },
      {
        "en": "After she has listened, I spoke.",
        "pron": "AFtır şii hez Lİsınd, ay spouk",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki konuşmadan ('spoke') önce tamamlanan eylem için 'has' değil 'had' kullanılır."
      },
      {
        "en": "She had listened at home yesterday.",
        "pron": "şii hed Lİsınd et houm YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "After she had listened, I spoke.",
        "pron": "AFtır şii hed Lİsınd, ay spouk",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had listened'), ana cümlede ise ikinci eylem ('spoke') kullanılır.",
    "expEN": "Place the earlier action ('had listened') right after 'After', followed by the second action ('spoke').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had listened'), а в головному реченні — друга дія ('spoke')."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzensiz Fiil (had written)",
    "tr": "O geldiğinde o kitaplar yazmıştı.",
    "ua": "Коли́ він прийшо́в, вона́ вже написа́ла кни́ги.",
    "uaPron": "koLI vin prıyŞOV, voNA vje napıSAla KNIhı",
    "correctIndex": 2,
    "options": [
      {
        "en": "When he came, she had wrote books.",
        "pron": "ven hii keym, şii hed rout buks",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'write' fiilinin 2. hali 'wrote' değil, 3. hali 'written' kullanılmalıdır ('had written')."
      },
      {
        "en": "When he had come, she wrote books.",
        "pron": "ven hii hed kam, şii rout buks",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen yazma eylemine 'had written', sonra olan gelişe 'came' verilmelidir."
      },
      {
        "en": "When he came, she had written books.",
        "pron": "ven hii keym, şii hed Rİtın buks",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When he came, she has written books.",
        "pron": "ven hii keym, şii hez Rİtın buks",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki gelme anından ('came') önce olan eylem için 'has written' değil 'had written' kullanılır."
      },
      {
        "en": "She had written books at home.",
        "pron": "şii hed Rİtın buks et houm",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'write' fiilinin 2. hali 'wrote', 3. hali 'written'dır; o gelmeden ('came') önce gerçekleşen yazma eylemi 'had written' ile kurulur.",
    "expEN": "The past participle (V3) of 'write' is 'written'; use 'had written' for the writing completed before he arrived ('came').",
    "expUA": "Третя форма дієслова 'write' — 'written'; для написання книг до його приходу ('came') вживається 'had written'."
  },
  /* ==========================================================================
     A1 — PAKET 9 (SORULAR: 41–45 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzenli Fiil (when + V2, had + V3)",
    "tr": "Sen aradığında onlar pencereleri açmıştı.",
    "ua": "Коли́ ти зателефонува́в, вони́ вже відчини́ли ві́кна.",
    "uaPron": "koLI tı zatelefonuVAV, voNI vje vidçıNIlı VİKna",
    "correctIndex": 3,
    "options": [
      {
        "en": "When you had called, they opened windows.",
        "pron": "ven yuu hed koold, dey OUpınd VİNd跟踪 -> VİNd跟踪",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan açma eylemine 'had opened', sonra gerçekleşen aramaya 'called' verilmelidir."
      },
      {
        "en": "When you called, they had open windows.",
        "pron": "ven yuu koold, dey hed OUpın VİNd跟踪",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('open') değil, 3. hali ('opened') gelmelidir."
      },
      {
        "en": "When you called, they have opened windows.",
        "pron": "ven yuu koold, dey hev OUpınd VİNd跟踪",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('called') bittiği için 'have opened' değil 'had opened' kullanılır."
      },
      {
        "en": "When you called, they had opened windows.",
        "pron": "ven yuu koold, dey hed OUpınd VİNd跟踪",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "They had opened windows in the morning.",
        "pron": "dey hed OUpınd VİNd跟踪 in dı MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Sen aramadan ('called') daha önce tamamlanan pencere açma eylemi için 'had + V3' ('had opened') kullanılır.",
    "expEN": "Use 'had + V3' ('had opened') for the action completed before you called ('called').",
    "expUA": "Для дії, завершеної до того, як ти зателефонував ('called'), вживається 'had + V3' ('had opened')."
  },
  /* ==========================================================================
     A1 — PAKET 10 (SORULAR: 46–50 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzenli Fiil (when + V2, had + V3)",
    "tr": "O geldiğinde biz kitapları açmıştık.",
    "ua": "Коли́ вона́ прийшла́, ми вже відкри́ли кни́ги.",
    "uaPron": "koLI voNA prıyŞLA, mı vje vidKRIlı KNIhı",
    "correctIndex": 2,
    "options": [
      {
        "en": "When she had come, we opened books.",
        "pron": "ven şii hed kam, vii OUpınd buks",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan açma eylemine 'had opened', sonra gerçekleşen gelişe 'came' verilmelidir."
      },
      {
        "en": "When she came, we had open books.",
        "pron": "ven şii keym, vii hed OUpın buks",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('open') değil, 3. hali ('opened') gelmelidir."
      },
      {
        "en": "When she came, we had opened books.",
        "pron": "ven şii keym, vii hed OUpınd buks",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When she came, we have opened books.",
        "pron": "ven şii keym, vii hev OUpınd buks",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'have opened' değil 'had opened' kullanılır."
      },
      {
        "en": "We had opened books in the morning.",
        "pron": "vii hed OUpınd buks in dı MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "O gelmeden ('came') daha önce tamamlanan kitap açma eylemi için 'had + V3' ('had opened') kullanılır.",
    "expEN": "Use 'had + V3' ('had opened') for the action completed before she arrived ('came').",
    "expUA": "Для дії, завершеної до її приходу ('came'), вживається 'had + V3' ('had opened')."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Before Bağlacı ve Düzensiz Fiil (had drunk + before + V2)",
    "tr": "Biz gelmeden önce o çayı içmişti.",
    "ua": "Він ви́пив ча́ю до то́го, як ми прийшли́.",
    "uaPron": "vin VIpıv ÇAyu do TOho, yak mı prıyŞLI",
    "correctIndex": 4,
    "options": [
      {
        "en": "He had drank tea before we came.",
        "pron": "hii hed drenk tii biFOOR vii keym",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'drink' fiilinin 2. hali 'drank' değil, 3. hali olan 'drunk' kullanılmalıdır ('had drunk')."
      },
      {
        "en": "He had drunk tea before we had come.",
        "pron": "hii hed drank tii biFOOR vii hed kam",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        "en": "He drank tea before we had come.",
        "pron": "hii drenk tii biFOOR vii hed kam",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen içme eylemi 'had drunk', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        "en": "He has drunk tea before we came.",
        "pron": "hii hez drank tii biFOOR vii keym",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'has drunk' değil 'had drunk' kullanılır."
      },
      {
        "en": "He had drunk tea before we came.",
        "pron": "hii hed drank tii biFOOR vii keym",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce gerçekleşen ilk eylem ('had drunk' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had drunk') for the earlier event.",
    "expUA": "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had drunk')."
  },
  {
    "level": "A1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Because Bağlacı ve Düzensiz Fiil (V2 + because + had gone)",
    "tr": "Ben yürüdüm çünkü otobüs gitmişti.",
    "ua": "Я пішо́в пі́шки, тому́ що авто́бус пої́хав.",
    "uaPron": "ya piŞOV PİŞkı, toMU şço avTObus poYİhav",
    "correctIndex": 1,
    "options": [
      {
        "en": "I had walked because the bus went.",
        "pron": "ay hed vookt biKOZ dı bas vent",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce otobüsün gitmesi ('had gone'), sonra yürüme eylemi ('walked') gerçekleşmiştir."
      },
      {
        "en": "I walked because the bus had gone.",
        "pron": "ay vookt biKOZ dı bas hed gon",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "I walked because the bus had went.",
        "pron": "ay vookt biKOZ dı bas hed vent",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'go' fiilinin 2. hali 'went' değil, 3. hali olan 'gone' kullanılmalıdır ('had gone')."
      },
      {
        "en": "I walked because the bus has gone.",
        "pron": "ay vookt biKOZ dı bas hez gon",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yürüme eyleminin ('walked') önceki sebebi için 'has gone' değil 'had gone' kullanılır."
      },
      {
        "en": "The bus had gone in the street.",
        "pron": "dı bas hed gon in dı striit",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'go' fiilinin 3. hali 'gone'dur; geçmişte yürümenin ('walked') daha önce gerçekleşen sebebini anlatmak için 'because the bus had gone' kullanılır.",
    "expEN": "The past participle of 'go' is 'gone'; use 'because the bus had gone' to explain the earlier reason why you walked.",
    "expUA": "Третя форма дієслова 'go' — 'gone'; попередня причина того, чому я пішов пішки ('walked'), передається через 'because the bus had gone'."
  },
  {
    "level": "A1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - After Bağlacı ve Düzensiz Fiil (After + had eaten, V2)",
    "tr": "Biz yemek yedikten sonra masaları temizledik.",
    "ua": "Пі́сля то́го як ми пої́ли, ми прибра́ли столи́.",
    "uaPron": "Pİslya TOho yak mı poYİlı, mı prıbRAlı stoLI",
    "correctIndex": 3,
    "options": [
      {
        "en": "After we ate, we had cleaned tables.",
        "pron": "AFtır vii eyt, vii hed kliind TEYbılz",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had eaten'), ana cümlede ikinci eylem ('cleaned') olmalıdır."
      },
      {
        "en": "After we had ate, we cleaned tables.",
        "pron": "AFtır vii hed eyt, vii kliind TEYbılz",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'eat' fiilinin 2. hali 'ate' değil, 3. hali olan 'eaten' kullanılmalıdır ('had eaten')."
      },
      {
        "en": "After we have eaten, we cleaned tables.",
        "pron": "AFtır vii hev İİtın, vii kliind TEYbılz",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki temizlikten ('cleaned') önce tamamlanan eylem için 'have' değil 'had' kullanılır."
      },
      {
        "en": "After we had eaten, we cleaned tables.",
        "pron": "AFtır vii hed İİtın, vii kliind TEYbılz",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "We had eaten food in the kitchen.",
        "pron": "vii hed İİtın fuud in dı Kİçın",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'eat' fiilinin 3. hali 'eaten'dır; 'After' bağlacından hemen sonra ilk eylem ('had eaten'), ana cümlede ise ikinci eylem ('cleaned') kullanılır.",
    "expEN": "The past participle of 'eat' is 'eaten'; place 'had eaten' right after 'After', followed by 'cleaned'.",
    "expUA": "Третя форма дієслова 'eat' — 'eaten'; одразу після 'After' вживається 'had eaten', а в головному реченні — 'cleaned'."
  },
  {
    "level": "A1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Düzensiz Fiil (when + V2, had slept)",
    "tr": "Sen aradığında kız kardeşim uyumuştu.",
    "ua": "Коли́ ти зателефонува́в, моя́ сестра́ вже засну́ла.",
    "uaPron": "koLI tı zatelefonuVAV, moYA sesTRA vje zasNUla",
    "correctIndex": 0,
    "options": [
      {
        "en": "When you called, my sister had slept.",
        "pron": "ven yuu koold, may SİStır hed slept",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When you called, my sister had sleep.",
        "pron": "ven yuu koold, may SİStır hed sliip",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'sleep' fiilinin yalın hali ('sleep') değil, 3. hali olan 'slept' kullanılmalıdır ('had slept')."
      },
      {
        "en": "When you had called, my sister slept.",
        "pron": "ven yuu hed koold, may SİStır slept",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen uyuma eylemine 'had slept', sonra olan aramaya 'called' verilmelidir."
      },
      {
        "en": "When you called, my sister has slept.",
        "pron": "ven yuu koold, may SİStır hez slept",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki arama anından ('called') önce olan eylem için 'has slept' değil 'had slept' kullanılır."
      },
      {
        "en": "My sister had slept in her room.",
        "pron": "may SİStır hed slept in hör ruum",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'sleep' fiilinin 3. hali 'slept'tir; sen aramadan ('called') önce gerçekleşen uyuma eylemi 'had slept' ile kurulur.",
    "expEN": "The past participle (V3) of 'sleep' is 'slept'; use 'had slept' for sleeping before you called ('called').",
    "expUA": "Третя форма дієслова 'sleep' — 'slept'; для дії, що відбулася до твого дзвінка ('called'), вживається 'had slept'."
  },
  /* ==========================================================================
     A2 — PAKET 1 (SORULAR: 1–5 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Havaalanı ve Ayrılış (when + V2, had + V3)",
    "tr": "Kuzenim havaalanına vardığında herkes gitmişti.",
    "ua": "Коли́ мій двою́рідний брат прибу́в в аеропо́рт, усі́ вже пішли́.",
    "uaPron": "koLI miy dvoYUrıdnıy brat prıBUv v aeroPORT, uSİ vje piŞLI",
    "correctIndex": 1,
    "options": [
      {
        "en": "When my cousin had arrived at the airport, everybody left.",
        "pron": "ven may KAzın hed ıRAYVD et di EERport, EVribadi left",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen ayrılma eylemine 'had left', sonra olan varışa 'arrived' verilmelidir."
      },
      {
        "en": "When my cousin arrived at the airport, everybody had left.",
        "pron": "ven may KAzın ıRAYVD et di EERport, EVribadi hed left",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When my cousin arrived at the airport, everybody had leaved.",
        "pron": "ven may KAzın ıRAYVD et di EERport, EVribadi hed liivd",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'leave' düzensiz bir fiildir; 3. hali 'leaved' değil 'left' olmalıdır ('had left')."
      },
      {
        "en": "When my cousin arrived at the airport, everybody has left.",
        "pron": "ven may KAzın ıRAYVD et di EERport, EVribadi hez left",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('arrived') bittiği için 'has left' değil 'had left' kullanılır."
      },
      {
        "en": "Everybody had left the airport yesterday morning.",
        "pron": "EVribadi hed left di EERport YEStırdey MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Kuzenim havaalanına varmadan ('arrived') daha önce herkesin ayrıldığını anlatmak için 'had + V3' ('had left') kullanılır.",
    "expEN": "Use 'had + V3' ('had left') to show that everybody departed before your cousin arrived ('arrived') at the airport.",
    "expUA": "Щоб показати, що всі пішли до того, як двоюрідний брат прибув ('arrived') в аеропорт, вживається 'had + V3' ('had left')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Tatil Hazırlığı (had + V3 + before + V2)",
    "tr": "Annem ve babam tatile çıkmadan önce bavullarını hazırlamıştı.",
    "ua": "Мої́ батьки́ спакува́ли валі́зи до то́го, як пої́хали у відпу́стку.",
    "uaPron": "moYİ batKI spakuVAlı vaLİzı do TOho, yak poYİhalı u vidPUSTku",
    "correctIndex": 3,
    "options": [
      {
        "en": "My parents packed their suitcases before they had left for vacation.",
        "pron": "may PErınts pekt deır SUUTkeysız biFOOR dey hed left foor veyKEYşın",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan bavul hazırlama eylemi 'had packed', sonra olan yola çıkma eylemi 'left' olmalıdır."
      },
      {
        "en": "My parents had packed their suitcases before they had left for vacation.",
        "pron": "may PErınts hed pekt deır SUUTkeysız biFOOR dey hed left foor veyKEYşın",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('left') gelir."
      },
      {
        "en": "My parents have packed their suitcases before they left for vacation.",
        "pron": "may PErınts hev pekt deır SUUTkeysız biFOOR dey left foor veyKEYşın",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'left' eyleminden öncesini anlatırken 'have packed' değil 'had packed' kullanılır."
      },
      {
        "en": "My parents had packed their suitcases before they left for vacation.",
        "pron": "may PErınts hed pekt deır SUUTkeysız biFOOR dey left foor veyKEYşın",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My parents had packed their suitcases in the bedroom.",
        "pron": "may PErınts hed pekt deır SUUTkeysız in dı BEDruum",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('left' — V2), ana cümlede ise daha önce biten ilk eylem ('had packed' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('left') after 'before' for the second event, and 'had + V3' ('had packed') for the earlier preparation.",
    "expUA": "Після 'before' вживається друга дія ('left' — V2), а в головному реченні — раніша дія ('had packed')."
  },
  {
    "level": "A2",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Seyahat Sorunu (V2 + because + had + V3)",
    "tr": "Misafir otelde kaldı çünkü pasaportunu kaybetmişti.",
    "ua": "Гість залиши́вся в готе́лі, тому́ що загуби́в свій па́спорт.",
    "uaPron": "hist zalıŞIVsya v hoTEli, toMU şço zahuBIV sviy PASport",
    "correctIndex": 0,
    "options": [
      {
        "en": "The guest stayed at the hotel because he had lost his passport.",
        "pron": "dı gest steyd et dı houTEL biKOZ hii hed lost hiz PESport",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "The guest had stayed at the hotel because he lost his passport.",
        "pron": "dı gest hed steyd et dı houTEL biKOZ hii lost hiz PESport",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce pasaportu kaybetme eylemi ('had lost'), sonra otelde kalma eylemi ('stayed') gerçekleşmiştir."
      },
      {
        "en": "The guest stayed at the hotel because he has lost his passport.",
        "pron": "dı gest steyd et dı houTEL biKOZ hii hez lost hiz PESport",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki otelde kalma eyleminin ('stayed') önceki sebebi için 'has lost' değil 'had lost' kullanılır."
      },
      {
        "en": "The guest stayed at the hotel because he had lose his passport.",
        "pron": "dı gest steyd et dı houTEL biKOZ hii hed luuz hiz PESport",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('lose') değil 3. hali ('lost') gelmelidir."
      },
      {
        "en": "The guest had lost his passport at the airport.",
        "pron": "dı gest hed lost hiz PESport et di EERport",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Misafirin geçmişte otelde kalmasının ('stayed') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had lost') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had lost') to explain the earlier reason why the guest stayed at the hotel.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('stayed'), вживається 'because + had + V3' ('because he had lost')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Alışveriş Sıralaması (After + had + V3, V2)",
    "tr": "Teyzem bir hediye seçtikten sonra kasiyere ödeme yaptı.",
    "ua": "Пі́сля то́го як ті́тка обра́ла подару́нок, вона́ заплати́ла каси́ру.",
    "uaPron": "Pİslya TOho yak TİTka obRAla podaRUnok, voNA zaplaTIla kaSIru",
    "correctIndex": 4,
    "options": [
      {
        "en": "After my aunt chose a gift, she had paid the cashier.",
        "pron": "AFtır may ent çouz a gift, şii hed peyd dı keŞİIR",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had chosen'), ana cümlede ikinci eylem ('paid') olmalıdır."
      },
      {
        "en": "After my aunt had chose a gift, she paid the cashier.",
        "pron": "AFtır may ent hed çouz a gift, şii peyd dı keŞİIR",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'choose' fiilinin 2. hali 'chose' değil, 3. hali olan 'chosen' kullanılmalıdır ('had chosen')."
      },
      {
        "en": "After my aunt has chosen a gift, she paid the cashier.",
        "pron": "AFtır may ent hez ÇOUzın a gift, şii peyd dı keŞİIR",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki ödemeden ('paid') önce tamamlanan eylem için 'has' değil 'had' kullanılır."
      },
      {
        "en": "My aunt had chosen a gift at the shopping mall.",
        "pron": "may ent hed ÇOUzın a gift et dı ŞAping mool",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "After my aunt had chosen a gift, she paid the cashier.",
        "pron": "AFtır may ent hed ÇOUzın a gift, şii peyd dı keŞİIR",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'choose' fiilinin 2. hali 'chose', 3. hali 'chosen'dır; 'After' sonrasında ilk eylem ('had chosen'), ana cümlede ikinci eylem ('paid') yer alır.",
    "expEN": "The past participle of 'choose' is 'chosen'; place 'had chosen' right after 'After', followed by 'paid'.",
    "expUA": "Третя форма дієслова 'choose' — 'chosen'; після 'After' вживається 'had chosen', а в головному реченні — 'paid'."
  },
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Ofis ve İletişim (when + V2, had + V3)",
    "tr": "Şoför ofise vardığında birisi e-postayı göndermişti.",
    "ua": "Коли́ воді́й приї́хав в о́фіс, хтось уже́ надісла́в електро́нний лист.",
    "uaPron": "koLI voDİY prıYİhav v Ofis, htos uJE nadisLAV elekTRONnıy lıst",
    "correctIndex": 2,
    "options": [
      {
        "en": "When the driver had arrived at the office, someone sent the email.",
        "pron": "ven dı DRAYvır hed ıRAYVD et di Ofis, SAMvan sent di İİmeyl",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen gönderme eylemine 'had sent', sonra olan varışa 'arrived' verilmelidir."
      },
      {
        "en": "When the driver arrived at the office, someone had send the email.",
        "pron": "ven dı DRAYvır ıRAYVD et di Ofis, SAMvan hed send di İİmeyl",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'send' fiilinin yalın hali ('send') değil, 3. hali olan 'sent' kullanılmalıdır ('had sent')."
      },
      {
        "en": "When the driver arrived at the office, someone had sent the email.",
        "pron": "ven dı DRAYvır ıRAYVD et di Ofis, SAMvan hed sent di İİmeyl",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When the driver arrived at the office, someone has sent the email.",
        "pron": "ven dı DRAYvır ıRAYVD et di Ofis, SAMvan hez sent di İİmeyl",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki varış anından ('arrived') önce olan eylem için 'has sent' değil 'had sent' kullanılır."
      },
      {
        "en": "Someone had sent the email in the morning.",
        "pron": "SAMvan hed sent di İİmeyl in dı MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'send' fiilinin 3. hali 'sent'tir; şoför ofise varmadan ('arrived') önce gerçekleşen gönderme eylemi 'had sent' ile kurulur.",
    "expEN": "The past participle (V3) of 'send' is 'sent'; use 'had sent' for the email sent before the driver arrived ('arrived').",
    "expUA": "Третя форма дієслова 'send' — 'sent'; для дії, що відбулася до приїзду водія ('arrived') в офіс, вживається 'had sent'."
  },
  /* ==========================================================================
     A2 — PAKET 2 (SORULAR: 6–10 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Sinema ve Zamanlama (when + V2, had already + V3)",
    "tr": "Oda arkadaşım sinema salonuna vardığında film çoktan başlamıştı.",
    "ua": "Коли́ мій сусі́д по кімна́ті прибу́в до кінотеа́тру, фільм уже́ поча́вся.",
    "uaPron": "koLI miy suSİD po kimNAti prıBUv do kinoteATru, film uJE poÇAVsya",
    "correctIndex": 4,
    "options": [
      {
        "en": "When my roommate had arrived at the movie theater, the movie already started.",
        "pron": "ven may RUUMmeyt hed ıRAYVD et dı MUUvi Tİİıtır, dı MUUvi oolREdi STAARtıd",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce başlayan filme 'had already started', sonra olan varışa 'arrived' verilmelidir."
      },
      {
        "en": "When my roommate arrived at the movie theater, the movie had already start.",
        "pron": "ven may RUUMmeyt ıRAYVD et dı MUUvi Tİİıtır, dı MUUvi hed oolREdi staart",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('start') değil, 3. hali ('started') gelmelidir."
      },
      {
        "en": "When my roommate arrived at the movie theater, the movie has already started.",
        "pron": "ven may RUUMmeyt ıRAYVD et dı MUUvi Tİİıtır, dı MUUvi hez oolREdi STAARtıd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('arrived') bittiği için 'has started' değil 'had started' kullanılır."
      },
      {
        "en": "The movie had already started at the movie theater yesterday.",
        "pron": "dı MUUvi hed oolREdi STAARtıd et dı MUUvi Tİİıtır YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "When my roommate arrived at the movie theater, the movie had already started.",
        "pron": "ven may RUUMmeyt ıRAYVD et dı MUUvi Tİİıtır, dı MUUvi hed oolREdi STAARtıd",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      }
    ],
    "expTR": "Oda arkadaşım sinema salonuna varmadan ('arrived') daha önce filmin başladığını anlatmak için 'had + V3' ('had already started') kullanılır.",
    "expEN": "Use 'had + V3' ('had already started') to show that the movie began before your roommate arrived ('arrived') at the movie theater.",
    "expUA": "Щоб показати, що фільм почався до того, як сусід по кімнаті прибув ('arrived') до кінотеатру, вживається 'had + V3' ('had already started')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Restoran Hazırlığı (had + V3 + before + V2)",
    "tr": "Biz restoranda sipariş vermeden önce garson masayı hazırlamıştı.",
    "ua": "Офіціа́нт підготува́в стіл до то́го, як ми зроби́ли замо́влення в рестора́ні.",
    "uaPron": "ofitsiANT pidhotuVAV stil do TOho, yak mı zroBIlı zaMOVlennya v restoRAni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The waiter had prepared the table before we ordered at the restaurant.",
        "pron": "dı VEYtır hed priPEERD dı TEYbıl biFOOR vii OORdırd et dı REStırant",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "The waiter had prepared the table before we had ordered at the restaurant.",
        "pron": "dı VEYtır hed priPEERD dı TEYbıl biFOOR vii hed OORdırd et dı REStırant",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('ordered') gelir."
      },
      {
        "en": "The waiter prepared the table before we had ordered at the restaurant.",
        "pron": "dı VEYtır priPEERD dı TEYbıl biFOOR vii hed OORdırd et dı REStırant",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan masa hazırlığı 'had prepared', sonra olan sipariş verme eylemi 'ordered' olmalıdır."
      },
      {
        "en": "The waiter has prepared the table before we ordered at the restaurant.",
        "pron": "dı VEYtır hez priPEERD dı TEYbıl biFOOR vii OORdırd et dı REStırant",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'ordered' eyleminden öncesini anlatırken 'has prepared' değil 'had prepared' kullanılır."
      },
      {
        "en": "The waiter had prepared the table at the restaurant.",
        "pron": "dı VEYtır hed priPEERD dı TEYbıl et dı REStırant",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('ordered' — V2), ana cümlede ise daha önce biten ilk eylem ('had prepared' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('ordered') after 'before' for the second event, and 'had + V3' ('had prepared') for the earlier preparation.",
    "expUA": "Після 'before' вживається друга дія ('ordered' — V2), а в головному реченні — раніша дія ('had prepared')."
  },
  {
    "level": "A2",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Tren İstasyonu ve Unutkanlık (V2 + because + had + V3)",
    "tr": "Turist tren istasyonunda bekledi çünkü biletini unutmuştu.",
    "ua": "Тури́стка чека́ла на залізни́чному вокза́лі, тому́ що забу́ла свій квито́к.",
    "uaPron": "tuRISTka çeKAla na zalizNIÇnomu vokZAli, toMU şço zaBUla sviy kvıTOK",
    "correctIndex": 2,
    "options": [
      {
        "en": "The tourist waited at the train station because she had forgot her ticket.",
        "pron": "dı TUUrıst VEYtıd et dı treyn STEYşın biKOZ şii hed fırGAT hör Tİkıt",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'forget' fiilinin 2. hali 'forgot' değil, 3. hali olan 'forgotten' kullanılmalıdır ('had forgotten')."
      },
      {
        "en": "The tourist had waited at the train station because she forgot her ticket.",
        "pron": "dı TUUrıst hed VEYtıd et dı treyn STEYşın biKOZ şii fırGAT hör Tİkıt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce bileti unutma eylemi ('had forgotten'), sonra istasyonda bekleme eylemi ('waited') gerçekleşmiştir."
      },
      {
        "en": "The tourist waited at the train station because she had forgotten her ticket.",
        "pron": "dı TUUrıst VEYtıd et dı treyn STEYşın biKOZ şii hed fırGAtın hör Tİkıt",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "The tourist waited at the train station because she has forgotten her ticket.",
        "pron": "dı TUUrıst VEYtıd et dı treyn STEYşın biKOZ şii hez fırGAtın hör Tİkıt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki bekleme eyleminin ('waited') önceki sebebi için 'has forgotten' değil 'had forgotten' kullanılır."
      },
      {
        "en": "The tourist had forgotten her ticket at home yesterday.",
        "pron": "dı TUUrıst hed fırGAtın hör Tİkıt et houm YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'forget' fiilinin 3. hali 'forgotten'dır; istasyonda beklemesinin ('waited') daha önce gerçekleşen sebebini anlatmak için 'because she had forgotten' kullanılır.",
    "expEN": "The past participle of 'forget' is 'forgotten'; use 'because she had forgotten' to explain the earlier reason why she waited.",
    "expUA": "Третя форма дієслова 'forget' — 'forgotten'; попередня причина того, чому туристка чекала ('waited'), передається через 'because she had forgotten'."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Mesaj ve Tamir (After + had + V3, V2)",
    "tr": "Amcam mesajımı aldıktan sonra evdeki sorunu çözdü.",
    "ua": "Пі́сля то́го як мій дя́дько отри́мав моє́ повідо́млення, він вирі́шив пробле́му вдо́ма.",
    "uaPron": "Pİslya TOho yak miy DYADko otRImav moYE poviDOMlennya, vin VIrişıv probLEmu VDOma",
    "correctIndex": 1,
    "options": [
      {
        "en": "After my uncle received my message, he had fixed the problem at home.",
        "pron": "AFtır may ANkıl riSİİVD may MEsıc, hii hed fikst dı PRAblım et houm",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had received'), ana cümlede ikinci eylem ('fixed') olmalıdır."
      },
      {
        "en": "After my uncle had received my message, he fixed the problem at home.",
        "pron": "AFtır may ANkıl hed riSİİVD may MEsıc, hii fikst dı PRAblım et houm",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After my uncle had receive my message, he fixed the problem at home.",
        "pron": "AFtır may ANkıl hed riSİİV may MEsıc, hii fikst dı PRAblım et houm",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('receive') değil, 3. hali ('received') gelmelidir."
      },
      {
        "en": "After my uncle has received my message, he fixed the problem at home.",
        "pron": "AFtır may ANkıl hez riSİİVD may MEsıc, hii fikst dı PRAblım et houm",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki çözümden ('fixed') önce tamamlanan eylem için 'has received' değil 'had received' kullanılır."
      },
      {
        "en": "My uncle had received my message in the evening.",
        "pron": "may ANkıl hed riSİİVD may MEsıc in di İİVning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had received'), ana cümlede ise ikinci eylem ('fixed') kullanılır.",
    "expEN": "Place the earlier action ('had received') right after 'After', followed by the second action ('fixed').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had received'), а в головному реченні — друга дія ('fixed')."
  },
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Hastane ve Düzensiz Fiil (when + V2, had + V3)",
    "tr": "Hemşire hastaneye geldiğinde komşum ilacı bulmuştu.",
    "ua": "Коли́ медсестра́ прийшла́ до ліка́рні, мій сусі́д уже́ знайшо́в лі́ки.",
    "uaPron": "koLI medsesTRA prıyŞLA do liKARni, miy suSİD uJE znayŞOV Lİkı",
    "correctIndex": 3,
    "options": [
      {
        "en": "When the nurse had come to the hospital, my neighbor found the medicine.",
        "pron": "ven dı nörs hed kam tu dı HAspıtıl, may NEYbır faund dı MEdısın",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan ilacı bulma eylemine 'had found', sonra olan gelişe 'came' verilmelidir."
      },
      {
        "en": "When the nurse came to the hospital, my neighbor had find the medicine.",
        "pron": "ven dı nörs keym tu dı HAspıtıl, may NEYbır hed faynd dı MEdısın",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'find' fiilinin yalın hali ('find') değil, 3. hali olan 'found' kullanılmalıdır ('had found')."
      },
      {
        "en": "When the nurse came to the hospital, my neighbor has found the medicine.",
        "pron": "ven dı nörs keym tu dı HAspıtıl, may NEYbır hez faund dı MEdısın",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki geliş anından ('came') önce olan eylem için 'has found' değil 'had found' kullanılır."
      },
      {
        "en": "When the nurse came to the hospital, my neighbor had found the medicine.",
        "pron": "ven dı nörs keym tu dı HAspıtıl, may NEYbır hed faund dı MEdısın",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor had found the medicine in the room.",
        "pron": "may NEYbır hed faund dı MEdısın in dı ruum",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'find' fiilinin 3. hali 'found'dur; hemşire hastaneye gelmeden ('came') önce gerçekleşen bulma eylemi 'had found' ile kurulur.",
    "expEN": "The past participle (V3) of 'find' is 'found'; use 'had found' for finding the medicine before the nurse arrived ('came').",
    "expUA": "Третя форма дієслова 'find' — 'found'; для дії, що відбулася до приходу медсестри ('came') в лікарню, вживається 'had found'."
  },
  /* ==========================================================================
     A2 — PAKET 3 (SORULAR: 11–15 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Alışveriş Merkezi ve Harcama (when + V2, had + V3)",
    "tr": "Biz alışveriş merkezinde buluştuğumuzda kuzenim bütün parasını harcamıştı.",
    "ua": "Коли́ ми зустрі́лися в торго́вому це́нтрі, мій двою́рідний брат уже́ витра́тив усі́ свої́ гро́ші.",
    "uaPron": "koLI mı zustRİlısya v torHOvomu TSENtri, miy dvoYUrıdnıy brat uJE VItratıv uSİ svoYİ HROşi",
    "correctIndex": 0,
    "options": [
      {
        "en": "When we met at the shopping mall, my cousin had spent all his money.",
        "pron": "ven vii met et dı ŞAping mool, may KAzın hed spent ool hiz MAni",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When we had met at the shopping mall, my cousin spent all his money.",
        "pron": "ven vii hed met et dı ŞAping mool, may KAzın spent ool hiz MAni",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen para harcama eylemine 'had spent', sonra olan buluşmaya 'met' verilmelidir."
      },
      {
        "en": "When we met at the shopping mall, my cousin had spend all his money.",
        "pron": "ven vii met et dı ŞAping mool, may KAzın hed spend ool hiz MAni",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'spend' fiilinin yalın hali ('spend') değil, 3. hali olan 'spent' kullanılmalıdır ('had spent')."
      },
      {
        "en": "When we met at the shopping mall, my cousin has spent all his money.",
        "pron": "ven vii met et dı ŞAping mool, may KAzın hez spent ool hiz MAni",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('met') bittiği için 'has spent' değil 'had spent' kullanılır."
      },
      {
        "en": "My cousin had spent all his money at the grocery store.",
        "pron": "may KAzın hed spent ool hiz MAni et dı GROUsıri stoor",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'spend' fiilinin 3. hali 'spent'tir; alışveriş merkezinde buluşmadan ('met') önce gerçekleşen harcama eylemi 'had spent' ile kurulur.",
    "expEN": "The past participle (V3) of 'spend' is 'spent'; use 'had spent' for the spending completed before you met ('met').",
    "expUA": "Третя форма дієслова 'spend' — 'spent'; для витрати грошей до зустрічі ('met') вживається 'had spent'."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Süpermarket ve Kış Hazırlığı (had + V3 + before + V2)",
    "tr": "Kar yağmaya başlamadan önce süpermarketten sıcak tutan bir ceket almıştım.",
    "ua": "Я купи́в те́плу ку́ртку в суперма́ркеті до то́го, як поча́вся сніг.",
    "uaPron": "ya kuPIV TEPlu KURTku v superMARketi do TOho, yak poÇAVsya snih",
    "correctIndex": 2,
    "options": [
      {
        "en": "I bought a warm jacket at the supermarket before the snow had started.",
        "pron": "ay boot a voorm CEkıt et dı SUUpırmarkıt biFOOR dı snou hed STAARtıd",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan satın alma eylemi 'had bought', sonra olan karın başlaması 'started' olmalıdır."
      },
      {
        "en": "I had bought a warm jacket at the supermarket before the snow had started.",
        "pron": "ay hed boot a voorm CEkıt et dı SUUpırmarkıt biFOOR dı snou hed STAARtıd",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('started') gelir."
      },
      {
        "en": "I had bought a warm jacket at the supermarket before the snow started.",
        "pron": "ay hed boot a voorm CEkıt et dı SUUpırmarkıt biFOOR dı snou STAARtıd",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "I have bought a warm jacket at the supermarket before the snow started.",
        "pron": "ay hev boot a voorm CEkıt et dı SUUpırmarkıt biFOOR dı snou STAARtıd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'started' eyleminden öncesini anlatırken 'have bought' değil 'had bought' kullanılır."
      },
      {
        "en": "I had bought a warm jacket at the supermarket yesterday.",
        "pron": "ay hed boot a voorm CEkıt et dı SUUpırmarkıt YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('started' — V2), ana cümlede ise daha önce tamamlanan ilk eylem ('had bought' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('started') after 'before' for the second event, and 'had + V3' ('had bought') for the earlier purchase.",
    "expUA": "Після 'before' вживається друга дія ('started' — V2), а в головному реченні — раніша дія ('had bought')."
  },
  {
    "level": "A2",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Sınav ve Dinlenme (V2 + because + had + V3)",
    "tr": "Sınıf arkadaşım oturma odasında dinlendi çünkü sınav için çok çalışmıştı.",
    "ua": "Мій сусі́д по кімна́ті відпочи́в у віта́льні, тому́ що бага́то готува́вся до і́спиту.",
    "uaPron": "miy suSİD po kimNAti vidpoÇIV u viTALni, toMU şço baHAto hotuVAVsya do İSpıtu",
    "correctIndex": 4,
    "options": [
      {
        "en": "My roommate had rested in the living room because he studied hard for the exam.",
        "pron": "may RUUMmeyt hed REStıd in dı Lİving ruum biKOZ hii STAdiid haard foor di igZEM",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce sınava çalışma eylemi ('had studied'), sonra dinlenme eylemi ('rested') gerçekleşmiştir."
      },
      {
        "en": "My roommate rested in the living room because he has studied hard for the exam.",
        "pron": "may RUUMmeyt REStıd in dı Lİving ruum biKOZ hii hez STAdiid haard foor di igZEM",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki dinlenme eyleminin ('rested') önceki sebebi için 'has studied' değil 'had studied' kullanılır."
      },
      {
        "en": "My roommate rested in the living room because he had study hard for the exam.",
        "pron": "may RUUMmeyt REStıd in dı Lİving ruum biKOZ hii hed STAdi haard foor di igZEM",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('study') değil 3. hali ('studied') gelmelidir."
      },
      {
        "en": "My roommate had studied hard for the exam in the living room.",
        "pron": "may RUUMmeyt hed STAdiid haard foor di igZEM in dı Lİving ruum",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "My roommate rested in the living room because he had studied hard for the exam.",
        "pron": "may RUUMmeyt REStıd in dı Lİving ruum biKOZ hii hed STAdiid haard foor di igZEM",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte dinlenmesinin ('rested') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had studied') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had studied') to explain the earlier reason why your roommate rested.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('rested'), вживається 'because + had + V3' ('because he had studied')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Doğum Günü Partisi Daveti (After + had + V3, V2)",
    "tr": "Teyzem herkesi davet ettikten sonra doğum günü partisi için pasta yaptı.",
    "ua": "Пі́сля то́го як ті́тка запроси́ла всі́х, вона́ приготува́ла ї́жу на день наро́дження.",
    "uaPron": "Pİslya TOho yak TİTka zaproSIla vsih, voNA prıhotuVAla Yİju na den naROdjennya",
    "correctIndex": 1,
    "options": [
      {
        "en": "After my aunt invited everybody, she had made food for the birthday party.",
        "pron": "AFtır may ent inVAYtıd EVribadi, şii hed meyd fuud foor dı BÖRTdey PAARti",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had invited'), ana cümlede ikinci eylem ('made') olmalıdır."
      },
      {
        "en": "After my aunt had invited everybody, she made food for the birthday party.",
        "pron": "AFtır may ent hed inVAYtıd EVribadi, şii meyd fuud foor dı BÖRTdey PAARti",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After my aunt had invite everybody, she made food for the birthday party.",
        "pron": "AFtır may ent hed inVAYT EVribadi, şii meyd fuud foor dı BÖRTdey PAARti",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('invite') değil, 3. hali ('invited') gelmelidir."
      },
      {
        "en": "After my aunt has invited everybody, she made food for the birthday party.",
        "pron": "AFtır may ent hez inVAYtıd EVribadi, şii meyd fuud foor dı BÖRTdey PAARti",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki hazırlıktan ('made') önce tamamlanan eylem için 'has invited' değil 'had invited' kullanılır."
      },
      {
        "en": "My aunt had invited everybody to the birthday party yesterday.",
        "pron": "may ent hed inVAYtıd EVribadi tu dı BÖRTdey PAARti YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had invited'), ana cümlede ise ikinci eylem ('made') kullanılır.",
    "expEN": "Place the earlier action ('had invited') right after 'After', followed by the second action ('made').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had invited'), а в головному реченні — друга дія ('made')."
  },
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Metro ve İletişim (By the time + V2, had + V3)",
    "tr": "Biz metroya ulaştığımızda arkadaşım zaten bana mesaj atmıştı.",
    "ua": "На той час, як ми діста́лися метро́, мій друг уже́ написа́в мені́ повідо́млення.",
    "uaPron": "na toy ças, yak mı diSTAlısya metRO, miy druh uJE napıSAV meNİ poviDOMlennya",
    "correctIndex": 3,
    "options": [
      {
        "en": "By the time we had got to the subway, my friend texted me.",
        "pron": "bay dı taym vii hed gat tu dı SABvey, may frend TEKStıd mii",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'By the time' yan cümlesinde Past Simple ('got'), ana cümlede ise 'had texted' kullanılmalıdır."
      },
      {
        "en": "By the time we got to the subway, my friend had text me.",
        "pron": "bay dı taym vii gat tu dı SABvey, may frend hed tekst mii",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'text' fiilinin yalın hali ('text') değil, 3. hali olan 'texted' kullanılmalıdır ('had texted')."
      },
      {
        "en": "By the time we got to the subway, my friend has texted me.",
        "pron": "bay dı taym vii gat tu dı SABvey, may frend hez TEKStıd mii",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki varış anından ('got') önce tamamlanan eylem için 'has texted' değil 'had texted' kullanılır."
      },
      {
        "en": "By the time we got to the subway, my friend had texted me.",
        "pron": "bay dı taym vii gat tu dı SABvey, may frend hed TEKStıd mii",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "By the time we had got to the subway, my friend had texted me.",
        "pron": "bay dı taym vii hed gat tu dı SABvey, may frend hed TEKStıd mii",
        "tag": "'before' / 'by the time' Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'By the time' bağlacından hemen sonra 'had + V3' değil, Past Simple ('got') gelir."
      }
    ],
    "expTR": "'By the time + V2' (-e varana kadar) kalıbı, ana cümlede daha önce tamamlanmış olan 'had + V3' ('had texted') ile kullanılır.",
    "expEN": "The structure 'By the time + V2' ('By the time we got') pairs with 'had + V3' ('had texted') for the earlier message.",
    "expUA": "Конструкція 'By the time + V2' ('By the time we got') поєднується з 'had + V3' ('had texted') для ранішого повідомлення."
  },
  /* ==========================================================================
     A2 — PAKET 4 (SORULAR: 16–20 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Apartman Ziyareti ve Hazırlık (when + V2, had already + V3)",
    "tr": "Komşum daireyi ziyaret ettiğinde şarkıyı çoktan çalışmıştım.",
    "ua": "Коли́ мій сусі́д відві́дав кварти́ру, я вже попрактикува́в пі́сню.",
    "uaPron": "koLI miy suSİD vidVİdav kvarTIru, ya vje praktıkuVAV Pİsnyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "When my neighbor had visited the apartment, I already practiced the song.",
        "pron": "ven may NEYbır hed Vİzıtıd di ıPAARTmınt, ay oolREdi PREKtıst dı song",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan şarkı çalışma eylemine 'had already practiced', sonra olan ziyarete 'visited' verilmelidir."
      },
      {
        "en": "When my neighbor visited the apartment, I had already practice the song.",
        "pron": "ven may NEYbır Vİzıtıd di ıPAARTmınt, ay hed oolREdi PREKtıs dı song",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('practice') değil, 3. hali ('practiced') gelmelidir."
      },
      {
        "en": "When my neighbor visited the apartment, I had already practiced the song.",
        "pron": "ven may NEYbır Vİzıtıd di ıPAARTmınt, ay hed oolREdi PREKtıst dı song",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When my neighbor visited the apartment, I have already practiced the song.",
        "pron": "ven may NEYbır Vİzıtıd di ıPAARTmınt, ay hev oolREdi PREKtıst dı song",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('visited') bittiği için 'have practiced' değil 'had practiced' kullanılır."
      },
      {
        "en": "I had already practiced the song in the living room.",
        "pron": "ay hed oolREdi PREKtıst dı song in dı Lİving ruum",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Komşum daireyi ziyaret etmeden ('visited') daha önce tamamlanan şarkı çalışma eylemi için 'had + V3' ('had already practiced') kullanılır.",
    "expEN": "Use 'had + V3' ('had already practiced') for the practice completed before your neighbor visited ('visited') the apartment.",
    "expUA": "Для репетиції пісні, завершеної до візиту сусіда ('visited'), вживається 'had + V3' ('had already practiced')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Hastane ve Düzensiz Fiil (had brought + before + V2)",
    "tr": "Doktor hastaneden ayrılmadan önce hemşire ilacı getirmişti.",
    "ua": "Медсестра́ принесла́ лі́ки до то́го, як лі́кар пішо́в із ліка́рні.",
    "uaPron": "medsesTRA prınesLA Lİkı do TOho, yak Lİkar piŞOV iz liKARni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The nurse had bringed the medicine before the doctor left the hospital.",
        "pron": "dı nörs hed bringd dı MEdısın biFOOR dı DAKtır left dı HAspıtıl",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'bring' düzensiz bir fiildir; 3. hali 'bringed' değil 'brought' olmalıdır ('had brought')."
      },
      {
        "en": "The nurse had brought the medicine before the doctor had left the hospital.",
        "pron": "dı nörs hed broot dı MEdısın biFOOR dı DAKtır hed left dı HAspıtıl",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('left') gelir."
      },
      {
        "en": "The nurse brought the medicine before the doctor had left the hospital.",
        "pron": "dı nörs broot dı MEdısın biFOOR dı DAKtır hed left dı HAspıtıl",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan ilacı getirme eylemi 'had brought', sonra olan ayrılma eylemi 'left' olmalıdır."
      },
      {
        "en": "The nurse has brought the medicine before the doctor left the hospital.",
        "pron": "dı nörs hez broot dı MEdısın biFOOR dı DAKtır left dı HAspıtıl",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'left' eyleminden öncesini anlatırken 'has brought' değil 'had brought' kullanılır."
      },
      {
        "en": "The nurse had brought the medicine before the doctor left the hospital.",
        "pron": "dı nörs hed broot dı MEdısın biFOOR dı DAKtır left dı HAspıtıl",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'bring' fiilinin 3. hali 'brought'tur; 'before' bağlacından sonra ikinci eylem ('left' — V2), ana cümlede ise ilk eylem ('had brought') yer alır.",
    "expEN": "The past participle of 'bring' is 'brought'; use 'left' after 'before' and 'had brought' for the earlier action.",
    "expUA": "Третя форма дієслова 'bring' — 'brought'; після 'before' вживається 'left', а для ранішої дії — 'had brought'."
  },
  {
    "level": "A2",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Yolculuk ve Unutkanlık (V2 + because + had + V3)",
    "tr": "Şoför arabayı durdurdu çünkü pasaportunu evde unutmuştu.",
    "ua": "Воді́й зупини́в маши́ну, тому́ що забу́в свій па́спорт вдо́ма.",
    "uaPron": "voDİY zupıNIV maŞInu, toMU şço zaBUV sviy PASport VDOma",
    "correctIndex": 1,
    "options": [
      {
        "en": "The driver stopped the car because he had forgot his passport at home.",
        "pron": "dı DRAYvır stapt dı kaar biKOZ hii hed fırGAT hiz PESport et houm",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'forget' fiilinin 2. hali 'forgot' değil, 3. hali olan 'forgotten' kullanılmalıdır ('had forgotten')."
      },
      {
        "en": "The driver stopped the car because he had forgotten his passport at home.",
        "pron": "dı DRAYvır stapt dı kaar biKOZ hii hed fırGAtın hiz PESport et houm",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "The driver had stopped the car because he forgot his passport at home.",
        "pron": "dı DRAYvır hed stapt dı kaar biKOZ hii fırGAT hiz PESport et houm",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce pasaportu unutma eylemi ('had forgotten'), sonra arabayı durdurma eylemi ('stopped') gerçekleşmiştir."
      },
      {
        "en": "The driver stopped the car because he has forgotten his passport at home.",
        "pron": "dı DRAYvır stapt dı kaar biKOZ hii hez fırGAtın hiz PESport et houm",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki durdurma eyleminin ('stopped') önceki sebebi için 'has forgotten' değil 'had forgotten' kullanılır."
      },
      {
        "en": "The driver had forgotten his passport at home yesterday morning.",
        "pron": "dı DRAYvır hed fırGAtın hiz PESport et houm YEStırdey MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'forget' fiilinin 3. hali 'forgotten'dır; arabayı durdurmasının ('stopped') daha önce gerçekleşen sebebini anlatmak için 'because he had forgotten' kullanılır.",
    "expEN": "The past participle of 'forget' is 'forgotten'; use 'because he had forgotten' to explain the earlier reason why he stopped.",
    "expUA": "Третя форма дієслова 'forget' — 'forgotten'; попередня причина того, чому водій зупинив авто ('stopped'), передається через 'because he had forgotten'."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Hafta Sonu Seyahati (After + had + V3, V2)",
    "tr": "Annem ve babam işlerini bitirdikten sonra hafta sonu için seyahat ettiler.",
    "ua": "Пі́сля то́го як мої́ батьки́ закі́нчили робо́ту, вони́ пої́хали на вихідні́.",
    "uaPron": "Pİslya TOho yak moYİ batKI zaKİNçılı roBOtu, voNI poYİhalı na vıhidNİ",
    "correctIndex": 3,
    "options": [
      {
        "en": "After my parents finished their work, they had traveled for the weekend.",
        "pron": "AFtır may PErınts Fİnişt deır vörk, dey hed TREvıld for dı VİİKend",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had finished'), ana cümlede ikinci eylem ('traveled') olmalıdır."
      },
      {
        "en": "After my parents had finish their work, they traveled for the weekend.",
        "pron": "AFtır may PErınts hed Fİniş deır vörk, dey TREvıld for dı VİİKend",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('finish') değil, 3. hali ('finished') gelmelidir."
      },
      {
        "en": "After my parents have finished their work, they traveled for the weekend.",
        "pron": "AFtır may PErınts hev Fİnişt deır vörk, dey TREvıld for dı VİİKend",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki seyahatten ('traveled') önce tamamlanan eylem için 'have finished' değil 'had finished' kullanılır."
      },
      {
        "en": "After my parents had finished their work, they traveled for the weekend.",
        "pron": "AFtır may PErınts hed Fİnişt deır vörk, dey TREvıld for dı VİİKend",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My parents had finished their work at the office yesterday.",
        "pron": "may PErınts hed Fİnişt deır vörk et di Ofis YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had finished'), ana cümlede ise ikinci eylem ('traveled') kullanılır.",
    "expEN": "Place the earlier action ('had finished') right after 'After', followed by the second action ('traveled').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had finished'), а в головному реченні — друга дія ('traveled')."
  },
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Restoran ve Düzensiz Fiil (when + V2, had already + V3)",
    "tr": "Garson masaya geldiğinde misafir parayı çoktan vermişti.",
    "ua": "Коли́ офіціа́нт підійшо́в до сто́лу, гість уже́ дав гро́ші.",
    "uaPron": "koLI ofitsiANT pidiyŞOV do STOlu, hist uJE dav HROşi",
    "correctIndex": 0,
    "options": [
      {
        "en": "When the waiter arrived at the table, the guest had already given the money.",
        "pron": "ven dı VEYtır ıRAYVD et dı TEYbıl, dı gest hed oolREdi Gİvın dı MAni",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When the waiter arrived at the table, the guest had already gave the money.",
        "pron": "ven dı VEYtır ıRAYVD et dı TEYbıl, dı gest hed oolREdi geyv dı MAni",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'give' fiilinin 2. hali 'gave' değil, 3. hali olan 'given' kullanılmalıdır ('had given')."
      },
      {
        "en": "When the waiter had arrived at the table, the guest already gave the money.",
        "pron": "ven dı VEYtır hed ıRAYVD et dı TEYbıl, dı gest oolREdi geyv dı MAni",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan para verme eylemine 'had already given', sonra olan varışa 'arrived' verilmelidir."
      },
      {
        "en": "When the waiter arrived at the table, the guest has already given the money.",
        "pron": "ven dı VEYtır ıRAYVD et dı TEYbıl, dı gest hez oolREdi Gİvın dı MAni",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki varış anından ('arrived') önce olan eylem için 'has given' değil 'had given' kullanılır."
      },
      {
        "en": "The guest had already given the money at the restaurant.",
        "pron": "dı gest hed oolREdi Gİvın dı MAni et dı REStırant",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'give' fiilinin 2. hali 'gave', 3. hali 'given'dır; garson masaya gelmeden ('arrived') önce gerçekleşen ödeme eylemi 'had already given' ile kurulur.",
    "expEN": "The past participle (V3) of 'give' is 'given'; use 'had already given' for giving the money before the waiter arrived ('arrived').",
    "expUA": "Третя форма дієслова 'give' — 'given'; для дії, що відбулася до підходу офіціанта ('arrived') до столу, вживається 'had already given'."
  },
  /* ==========================================================================
     A2 — PAKET 5 (SORULAR: 21–25 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Havaalanı Yolculuğu ve Düzensiz Fiil (when + V2, had already + V3)",
    "tr": "Amcam havaalanına araba sürdüğünde kıyafetlerimi çoktan bavula koymuştum.",
    "ua": "Коли́ мій дя́дько пої́хав в аеропо́рт, я вже покла́в свій о́дяг у валі́зу.",
    "uaPron": "koLI miy DYADko poYİhav v aeroPORT, ya vje pokLAV sviy Odyah u vaLİzu",
    "correctIndex": 3,
    "options": [
      {
        "en": "When my uncle had driven to the airport, I already put my clothes in the suitcase.",
        "pron": "ven may ANkıl hed DRİvın tu di EERport, ay oolREdi put may kloudz in dı SUUTkeys",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan kıyafet koyma eylemine 'had already put', sonra olan araba sürme eylemine 'drove' verilmelidir."
      },
      {
        "en": "When my uncle drove to the airport, I had already putted my clothes in the suitcase.",
        "pron": "ven may ANkıl drouv tu di EERport, ay hed oolREdi PUtıd may kloudz in dı SUUTkeys",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'put' düzensiz bir fiildir; 3. hali 'putted' değil yine 'put' olarak yazılır ('had already put')."
      },
      {
        "en": "When my uncle drove to the airport, I have already put my clothes in the suitcase.",
        "pron": "ven may ANkıl drouv tu di EERport, ay hev oolREdi put may kloudz in dı SUUTkeys",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('drove') bittiği için 'have put' değil 'had put' kullanılır."
      },
      {
        "en": "When my uncle drove to the airport, I had already put my clothes in the suitcase.",
        "pron": "ven may ANkıl drouv tu di EERport, ay hed oolREdi put may kloudz in dı SUUTkeys",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "I had already put my clothes in the suitcase in the bedroom.",
        "pron": "ay hed oolREdi put may kloudz in dı SUUTkeys in dı BEDruum",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'put' fiilinin 3. hali yine 'put'tur; amcam havaalanına doğru yola çıkmadan ('drove') önce tamamlanan hazırlık 'had already put' ile kurulur.",
    "expEN": "The past participle (V3) of 'put' is 'put'; use 'had already put' for packing before your uncle drove ('drove') to the airport.",
    "expUA": "Третя форма дієслова 'put' — 'put'; для дії, завершеної до того, як дядько поїхав ('drove') в аеропорт, вживається 'had already put'."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Hava Durumu ve Düzensiz Fiil (had + V3 + before + V2)",
    "tr": "Yağmur başlamadan önce turistler suda yüzmüştü.",
    "ua": "Тури́сти попла́вали у воді́ до то́го, як поча́вся дощ.",
    "uaPron": "tuRIStı popLAvalı u voDİ do TOho, yak poÇAVsya doşç",
    "correctIndex": 1,
    "options": [
      {
        "en": "The tourists swam in the water before the rain had started.",
        "pron": "dı TUUrısts svem in dı VOtır biFOOR dı reyn hed STAARtıd",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen yüzme eylemi 'had swum', sonra olan yağmurun başlaması 'started' olmalıdır."
      },
      {
        "en": "The tourists had swum in the water before the rain started.",
        "pron": "dı TUUrısts hed svam in dı VOtır biFOOR dı reyn STAARtıd",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "The tourists had swam in the water before the rain started.",
        "pron": "dı TUUrısts hed svem in dı VOtır biFOOR dı reyn STAARtıd",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'swim' fiilinin 2. hali 'swam' değil, 3. hali olan 'swum' kullanılmalıdır ('had swum')."
      },
      {
        "en": "The tourists had swum in the water before the rain had started.",
        "pron": "dı TUUrısts hed svam in dı VOtır biFOOR dı reyn hed STAARtıd",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('started') gelir."
      },
      {
        "en": "The tourists have swum in the water before the rain started.",
        "pron": "dı TUUrısts hev svam in dı VOtır biFOOR dı reyn STAARtıd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'started' eyleminden öncesini anlatırken 'have swum' değil 'had swum' kullanılır."
      }
    ],
    "expTR": "'swim' fiilinin 2. hali 'swam', 3. hali 'swum'dır; 'before' bağlacından sonra ikinci eylem ('started'), ana cümlede ise ilk eylem ('had swum') yer alır.",
    "expEN": "The past participle of 'swim' is 'swum'; use 'started' after 'before' and 'had swum' for the earlier swim.",
    "expUA": "Третя форма дієслова 'swim' — 'swum'; після 'before' вживається 'started', а для ранішої дії — 'had swum'."
  },
  {
    "level": "A2",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Egzersiz ve Dinlenme (V2 + because + had + V3)",
    "tr": "Kız kardeşim yatağa gitti çünkü egzersiz yapmıştı.",
    "ua": "Моя́ сестра́ лягла́ спа́ти, тому́ що вона́ потренува́лася.",
    "uaPron": "moYA sesTRA lyahLA SPAtı, toMU şço voNA potrenuVAlasya",
    "correctIndex": 4,
    "options": [
      {
        "en": "My sister had gone to bed because she exercised.",
        "pron": "may SİStır hed gon tu bed biKOZ şii EKsırsayzd",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce egzersiz yapma eylemi ('had exercised'), sonra yatağa gitme eylemi ('went') gerçekleşmiştir."
      },
      {
        "en": "My sister went to bed because she has exercised.",
        "pron": "may SİStır vent tu bed biKOZ şii hez EKsırsayzd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yatağa gitme eyleminin ('went') önceki sebebi için 'has exercised' değil 'had exercised' kullanılır."
      },
      {
        "en": "My sister went to bed because she had exercise.",
        "pron": "may SİStır vent tu bed biKOZ şii hed EKsırsayz",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('exercise') değil, 3. hali ('exercised') gelmelidir."
      },
      {
        "en": "My sister had exercised at home yesterday evening.",
        "pron": "may SİStır hed EKsırsayzd et houm YEStırdey İİVning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "My sister went to bed because she had exercised.",
        "pron": "may SİStır vent tu bed biKOZ şii hed EKsırsayzd",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte yatağa gitmesinin ('went') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because she had exercised') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because she had exercised') to explain the earlier reason why your sister went to bed.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('went'), вживається 'because + had + V3' ('because she had exercised')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Sınıf İletişimi ve Düzensiz Fiil (After + had + V3, V2)",
    "tr": "Öğretmen fikri söyledikten sonra herkes sorunu anladı.",
    "ua": "Пі́сля то́го як вчи́тель розпові́в іде́ю, усі́ зрозумі́ли пробле́му.",
    "uaPron": "Pİslya TOho yak VÇItel rozpoVİV iDEyu, uSİ zrozuMİlı probLEmu",
    "correctIndex": 0,
    "options": [
      {
        "en": "After the teacher had told the idea, everybody understood the problem.",
        "pron": "AFtır dı Tİİçır hed tould di ayDİİa, EVribadi andırSTUD dı PRAblım",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After the teacher told the idea, everybody had understood the problem.",
        "pron": "AFtır dı Tİİçır tould di ayDİİa, EVribadi hed andırSTUD dı PRAblım",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had told'), ana cümlede ikinci eylem ('understood') olmalıdır."
      },
      {
        "en": "After the teacher had tell the idea, everybody understood the problem.",
        "pron": "AFtır dı Tİİçır hed tel di ayDİİa, EVribadi andırSTUD dı PRAblım",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'tell' fiilinin yalın hali ('tell') değil, 3. hali olan 'told' kullanılmalıdır ('had told')."
      },
      {
        "en": "After the teacher has told the idea, everybody understood the problem.",
        "pron": "AFtır dı Tİİçır hez tould di ayDİİa, EVribadi andırSTUD dı PRAblım",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki anlama eyleminden ('understood') önce tamamlanan eylem için 'has told' değil 'had told' kullanılır."
      },
      {
        "en": "The teacher had told the idea in class yesterday.",
        "pron": "dı Tİİçır hed tould di ayDİİa in kles YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'tell' fiilinin 3. hali 'told'dur; 'After' bağlacından hemen sonra ilk eylem ('had told'), ana cümlede ise ikinci eylem ('understood') yer alır.",
    "expEN": "The past participle of 'tell' is 'told'; place 'had told' right after 'After', followed by 'understood'.",
    "expUA": "Третя форма дієслова 'tell' — 'told'; одразу після 'After' вживається 'had told', а в головному реченні — 'understood'."
  },
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Alışveriş ve Hatırlama (By the time + V2, had + V3)",
    "tr": "Biz bakkala vardığımızda annem çantasını hatırlamıştı.",
    "ua": "На той час, як ми діста́лися продукто́вого магази́ну, ма́ма вже згада́ла про свою́ су́мку.",
    "uaPron": "na toy ças, yak mı diSTAlısya produkTOvoho mahaZInu, MAma vje zhaDAla pro svoYU SUMku",
    "correctIndex": 2,
    "options": [
      {
        "en": "By the time we had got to the grocery store, my mother remembered her bag.",
        "pron": "bay dı taym vii hed gat tu dı GROUsıri stoor, may MAdır riMEMbırd hör beg",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'By the time' yan cümlesinde Past Simple ('got'), ana cümlede ise 'had remembered' kullanılmalıdır."
      },
      {
        "en": "By the time we got to the grocery store, my mother had remember her bag.",
        "pron": "bay dı taym vii gat tu dı GROUsıri stoor, may MAdır hed riMEMbır hör beg",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'remember' fiilinin yalın hali ('remember') değil, 3. hali olan 'remembered' kullanılmalıdır ('had remembered')."
      },
      {
        "en": "By the time we got to the grocery store, my mother had remembered her bag.",
        "pron": "bay dı taym vii gat tu dı GROUsıri stoor, may MAdır hed riMEMbırd hör beg",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "By the time we got to the grocery store, my mother has remembered her bag.",
        "pron": "bay dı taym vii gat tu dı GROUsıri stoor, may MAdır hez riMEMbırd hör beg",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki varış anından ('got') önce tamamlanan eylem için 'has remembered' değil 'had remembered' kullanılır."
      },
      {
        "en": "By the time we had got to the grocery store, my mother had remembered her bag.",
        "pron": "bay dı taym vii hed gat tu dı GROUsıri stoor, may MAdır hed riMEMbırd hör beg",
        "tag": "'before' / 'by the time' Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'By the time' bağlacından hemen sonra 'had + V3' değil, Past Simple ('got') gelir."
      }
    ],
    "expTR": "'By the time + V2' (-e varana kadar) kalıbı, ana cümlede daha önce tamamlanmış olan 'had + V3' ('had remembered') ile kullanılır.",
    "expEN": "The structure 'By the time + V2' ('By the time we got') pairs with 'had + V3' ('had remembered') for the earlier realization.",
    "expUA": "Конструкція 'By the time + V2' ('By the time we got') поєднується з 'had + V3' ('had remembered') для ранішої дії."
  },
  /* ==========================================================================
     A2 — PAKET 6 (SORULAR: 26–30 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Kafe Kapanışı ve Zamanlama (when + V2, had already + V3)",
    "tr": "Kafeye vardığımızda kasiyer kapıyı çoktan kapatmıştı.",
    "ua": "Коли́ ми прийшли́ до кафе́, каси́р уже́ зачини́в две́рі.",
    "uaPron": "koLI mı prıyŞLI do kaFE, kaSIR uJE zaçıNIV DVEri",
    "correctIndex": 4,
    "options": [
      {
        "en": "When we had arrived at the cafe, the cashier already closed the door.",
        "pron": "ven vii hed ıRAYVD et dı kaFEY, dı keŞİİR oolREdi klouzd dı door",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan kapı kapatma eylemine 'had already closed', sonra olan varışa 'arrived' verilmelidir."
      },
      {
        "en": "When we arrived at the cafe, the cashier had already close the door.",
        "pron": "ven vii ıRAYVD et dı kaFEY, dı keŞİİR hed oolREdi klouz dı door",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('close') değil, 3. hali ('closed') gelmelidir."
      },
      {
        "en": "When we arrived at the cafe, the cashier has already closed the door.",
        "pron": "ven vii ıRAYVD et dı kaFEY, dı keŞİİR hez oolREdi klouzd dı door",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('arrived') bittiği için 'has closed' değil 'had closed' kullanılır."
      },
      {
        "en": "The cashier had already closed the door at the cafe yesterday evening.",
        "pron": "dı keŞİİR hed oolREdi klouzd dı door et dı kaFEY YEStırdey İİVning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "When we arrived at the cafe, the cashier had already closed the door.",
        "pron": "ven vii ıRAYVD et dı kaFEY, dı keŞİİR hed oolREdi klouzd dı door",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kafeye varmadan ('arrived') daha önce kapının kapatıldığını anlatmak için 'had + V3' ('had already closed') kullanılır.",
    "expEN": "Use 'had + V3' ('had already closed') to show that the cashier closed the door before you arrived ('arrived') at the cafe.",
    "expUA": "Щоб показати, що касир зачинив двері до того, як ми прийшли ('arrived') до кафе, вживається 'had + V3' ('had already closed')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Dışarı Çıkış ve Düzensiz Fiil (had worn + before + V2)",
    "tr": "Kuzenim metroya yürümeden önce ceketini giymişti.",
    "ua": "Мій двою́рідний брат одягну́в ку́ртку до то́го, як пішо́в до метро́.",
    "uaPron": "miy dvoYUrıdnıy brat odyahNUV KURTku do TOho, yak piŞOV do metRO",
    "correctIndex": 0,
    "options": [
      {
        "en": "My cousin had worn his jacket before he walked to the subway.",
        "pron": "may KAzın hed voorn hiz CEkıt biFOOR hii vookt tu dı SABvey",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My cousin had wore his jacket before he walked to the subway.",
        "pron": "may KAzın hed voor hiz CEkıt biFOOR hii vookt tu dı SABvey",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'wear' fiilinin 2. hali 'wore' değil, 3. hali olan 'worn' kullanılmalıdır ('had worn')."
      },
      {
        "en": "My cousin had worn his jacket before he had walked to the subway.",
        "pron": "may KAzın hed voorn hiz CEkıt biFOOR hii hed vookt tu dı SABvey",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('walked') gelir."
      },
      {
        "en": "My cousin wore his jacket before he had walked to the subway.",
        "pron": "may KAzın voor hiz CEkıt biFOOR hii hed vookt tu dı SABvey",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan giyinme eylemi 'had worn', sonra olan yürüme eylemi 'walked' olmalıdır."
      },
      {
        "en": "My cousin has worn his jacket before he walked to the subway.",
        "pron": "may KAzın hez voorn hiz CEkıt biFOOR hii vookt tu dı SABvey",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'walked' eyleminden öncesini anlatırken 'has worn' değil 'had worn' kullanılır."
      }
    ],
    "expTR": "'wear' fiilinin 2. hali 'wore', 3. hali 'worn'dur; 'before' bağlacından sonra ikinci eylem ('walked'), ana cümlede ise ilk eylem ('had worn') yer alır.",
    "expEN": "The past participle of 'wear' is 'worn'; use 'walked' after 'before' and 'had worn' for putting on the jacket earlier.",
    "expUA": "Третя форма дієслова 'wear' — 'worn'; після 'before' вживається 'walked', а для ранішої дії — 'had worn'."
  },
  {
    "level": "A2",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Alışveriş ve Birikim (V2 + because + had + V3)",
    "tr": "Oda arkadaşım alışveriş merkezinden ayakkabı satın aldı çünkü para biriktirmişti.",
    "ua": "Мій сусі́д по кімна́ті купи́в взуття́ в торго́вому це́нтрі, тому́ що заоща́див гро́ші.",
    "uaPron": "miy suSİD po kimNAti kuPIV vzutTYA v torHOvomu TSENtri, toMU şço zaoŞÇAdıv HROşi",
    "correctIndex": 2,
    "options": [
      {
        "en": "My roommate had bought shoes at the shopping mall because he saved money.",
        "pron": "may RUUMmeyt hed boot şuuz et dı ŞAping mool biKOZ hii seyvd MAni",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce para biriktirme eylemi ('had saved'), sonra ayakkabı alma eylemi ('bought') gerçekleşmiştir."
      },
      {
        "en": "My roommate bought shoes at the shopping mall because he has saved money.",
        "pron": "may RUUMmeyt boot şuuz et dı ŞAping mool biKOZ hii hez seyvd MAni",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki satın alma eyleminin ('bought') önceki sebebi için 'has saved' değil 'had saved' kullanılır."
      },
      {
        "en": "My roommate bought shoes at the shopping mall because he had saved money.",
        "pron": "may RUUMmeyt boot şuuz et dı ŞAping mool biKOZ hii hed seyvd MAni",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "My roommate bought shoes at the shopping mall because he had save money.",
        "pron": "may RUUMmeyt boot şuuz et dı ŞAping mool biKOZ hii hed seyv MAni",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('save') değil, 3. hali ('saved') gelmelidir."
      },
      {
        "en": "My roommate had saved money at home yesterday morning.",
        "pron": "may RUUMmeyt hed seyvd MAni et houm YEStırdey MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Geçmişte ayakkabı almasının ('bought') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had saved') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had saved') to explain the earlier reason why your roommate bought shoes.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('bought'), вживається 'because + had + V3' ('because he had saved')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Restoran ve Düzensiz Fiil (After + had brought, V2)",
    "tr": "Garson öğle yemeğimizi getirdikten sonra restoranda sohbet ettik.",
    "ua": "Пі́сля то́го як офіціа́нт прині́с наш обі́д, ми поспілкува́лися в рестора́ні.",
    "uaPron": "Pİslya TOho yak ofitsiANT prıNİS naş oBİD, mı pospilkuVAlısya v restoRAni",
    "correctIndex": 1,
    "options": [
      {
        "en": "After the waiter brought our lunch, we had chatted at the restaurant.",
        "pron": "AFtır dı VEYtır broot aur lanç, vii hed ÇEtıd et dı REStırant",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had brought'), ana cümlede ikinci eylem ('chatted') olmalıdır."
      },
      {
        "en": "After the waiter had brought our lunch, we chatted at the restaurant.",
        "pron": "AFtır dı VEYtır hed broot aur lanç, vii ÇEtıd et dı REStırant",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After the waiter had bringed our lunch, we chatted at the restaurant.",
        "pron": "AFtır dı VEYtır hed bringd aur lanç, vii ÇEtıd et dı REStırant",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'bring' düzensiz bir fiildir; 3. hali 'bringed' değil 'brought' olmalıdır ('had brought')."
      },
      {
        "en": "After the waiter has brought our lunch, we chatted at the restaurant.",
        "pron": "AFtır dı VEYtır hez broot aur lanç, vii ÇEtıd et dı REStırant",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki sohbetten ('chatted') önce tamamlanan eylem için 'has brought' değil 'had brought' kullanılır."
      },
      {
        "en": "The waiter had brought our lunch at the restaurant yesterday.",
        "pron": "dı VEYtır hed broot aur lanç et dı REStırant YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'bring' fiilinin 3. hali 'brought'tur; 'After' bağlacından hemen sonra ilk eylem ('had brought'), ana cümlede ise ikinci eylem ('chatted') yer alır.",
    "expEN": "The past participle of 'bring' is 'brought'; place 'had brought' right after 'After', followed by 'chatted'.",
    "expUA": "Третя форма дієслова 'bring' — 'brought'; одразу після 'After' вживається 'had brought', а в головному реченні — 'chatted'."
  },
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Ofis Teslimatı ve Düzensiz Fiil (By the time + V2, had + V3)",
    "tr": "Komşum ofise vardığında şoför mektubu almıştı.",
    "ua": "На той час, як мій сусі́д приї́хав в о́фіс, воді́й уже́ забра́в лист.",
    "uaPron": "na toy ças, yak miy suSİD prıYİhav v Ofis, voDİY uJE zabRAV lıst",
    "correctIndex": 3,
    "options": [
      {
        "en": "By the time my neighbor had arrived at the office, the driver took the letter.",
        "pron": "bay dı taym may NEYbır hed ıRAYVD et di Ofis, dı DRAYvır tuk dı LEtır",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'By the time' yan cümlesinde Past Simple ('arrived'), ana cümlede ise 'had taken' kullanılmalıdır."
      },
      {
        "en": "By the time my neighbor arrived at the office, the driver had took the letter.",
        "pron": "bay dı taym may NEYbır ıRAYVD et di Ofis, dı DRAYvır hed tuk dı LEtır",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'take' fiilinin 2. hali 'took' değil, 3. hali olan 'taken' kullanılmalıdır ('had taken')."
      },
      {
        "en": "By the time my neighbor arrived at the office, the driver has taken the letter.",
        "pron": "bay dı taym may NEYbır ıRAYVD et di Ofis, dı DRAYvır hez TEYkın dı LEtır",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki varış anından ('arrived') önce tamamlanan eylem için 'has taken' değil 'had taken' kullanılır."
      },
      {
        "en": "By the time my neighbor arrived at the office, the driver had taken the letter.",
        "pron": "bay dı taym may NEYbır ıRAYVD et di Ofis, dı DRAYvır hed TEYkın dı LEtır",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "By the time my neighbor had arrived at the office, the driver had taken the letter.",
        "pron": "bay dı taym may NEYbır hed ıRAYVD et di Ofis, dı DRAYvır hed TEYkın dı LEtır",
        "tag": "'before' / 'by the time' Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'By the time' bağlacından hemen sonra 'had + V3' değil, Past Simple ('arrived') gelir."
      }
    ],
    "expTR": "'take' fiilinin 2. hali 'took', 3. hali 'taken'dır; 'By the time + V2' kalıbı ana cümlede daha önce tamamlanmış olan 'had taken' ile kullanılır.",
    "expEN": "The past participle of 'take' is 'taken'; 'By the time + V2' ('arrived') pairs with 'had taken' for the earlier action.",
    "expUA": "Третя форма дієслова 'take' — 'taken'; конструкція 'By the time + V2' ('arrived') поєднується з 'had taken' для ранішої дії."
  },
  /* ==========================================================================
     A2 — PAKET 7 (SORULAR: 31–35 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Tatil ve Ayrılış (when + V2, had already + V3)",
    "tr": "Amcam oteli ziyaret ettiğinde herkes tatil için çoktan ayrılmıştı.",
    "ua": "Коли́ мій дя́дько відві́дав готе́ль, усі́ вже пої́хали на свя́то.",
    "uaPron": "koLI miy DYADko vidVİdav hoTEL, uSİ vje poYİhalı na SVYAto",
    "correctIndex": 1,
    "options": [
      {
        "en": "When my uncle had visited the hotel, everybody already left for the holiday.",
        "pron": "ven may ANkıl hed Vİzıtıd dı houTEL, EVribadi oolREdi left foor dı HAlıdey",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan ayrılma eylemine 'had already left', sonra olan ziyarete 'visited' verilmelidir."
      },
      {
        "en": "When my uncle visited the hotel, everybody had already left for the holiday.",
        "pron": "ven may ANkıl Vİzıtıd dı houTEL, EVribadi hed oolREdi left foor dı HAlıdey",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When my uncle visited the hotel, everybody had already leaved for the holiday.",
        "pron": "ven may ANkıl Vİzıtıd dı houTEL, EVribadi hed oolREdi liivd foor dı HAlıdey",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'leave' düzensiz bir fiildir; 3. hali 'leaved' değil 'left' olmalıdır ('had left')."
      },
      {
        "en": "When my uncle visited the hotel, everybody has already left for the holiday.",
        "pron": "ven may ANkıl Vİzıtıd dı houTEL, EVribadi hez oolREdi left foor dı HAlıdey",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('visited') bittiği için 'has left' değil 'had left' kullanılır."
      },
      {
        "en": "Everybody had already left the hotel for the holiday yesterday.",
        "pron": "EVribadi hed oolREdi left dı houTEL foor dı HAlıdey YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Amcam oteli ziyaret etmeden ('visited') daha önce herkesin tatil için ayrıldığını anlatmak için 'had + V3' ('had already left') kullanılır.",
    "expEN": "Use 'had + V3' ('had already left') to show that everybody departed before your uncle visited ('visited') the hotel.",
    "expUA": "Щоб показати, що всі поїхали до того, як дядько відвідав ('visited') готель, вживається 'had + V3' ('had already left')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - İstasyon ve Bilet Hazırlığı (had + V3 + before + V2)",
    "tr": "Otobüs gelmeden önce annem ve babam tren istasyonunda biletleri satın almıştı.",
    "ua": "Мої́ батьки́ купи́ли квитки́ на залізни́чному вокза́лі до то́го, як приї́хав авто́бус.",
    "uaPron": "moYİ batKI kuPIlı kvıtKI na zalizNIÇnomu vokZAli do TOho, yak prıYİhav avTObus",
    "correctIndex": 3,
    "options": [
      {
        "en": "My parents bought the tickets at the train station before the bus had arrived.",
        "pron": "may PErınts boot dı Tİkıts et dı treyn STEYşın biFOOR dı bas hed ıRAYVD",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan bilet alma eylemi 'had bought', sonra olan otobüsün gelişi 'arrived' olmalıdır."
      },
      {
        "en": "My parents had bought the tickets at the train station before the bus had arrived.",
        "pron": "may PErınts hed boot dı Tİkıts et dı treyn STEYşın biFOOR dı bas hed ıRAYVD",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('arrived') gelir."
      },
      {
        "en": "My parents have bought the tickets at the train station before the bus arrived.",
        "pron": "may PErınts hev boot dı Tİkıts et dı treyn STEYşın biFOOR dı bas ıRAYVD",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'arrived' eyleminden öncesini anlatırken 'have bought' değil 'had bought' kullanılır."
      },
      {
        "en": "My parents had bought the tickets at the train station before the bus arrived.",
        "pron": "may PErınts hed boot dı Tİkıts et dı treyn STEYşın biFOOR dı bas ıRAYVD",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My parents had bought the tickets at the train station yesterday morning.",
        "pron": "may PErınts hed boot dı Tİkıts et dı treyn STEYşın YEStırdey MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('arrived' — V2), ana cümlede ise daha önce biten ilk eylem ('had bought' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('arrived') after 'before' for the second event, and 'had + V3' ('had bought') for the earlier purchase.",
    "expUA": "Після 'before' вживається друга дія ('arrived' — V2), а в головному реченні — раніша дія ('had bought')."
  },
  {
    "level": "A2",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Sağlık ve Kayıp Eşya (V2 + because + had + V3)",
    "tr": "Turist hemşireyi aradı çünkü ilacını kaybetmişti.",
    "ua": "Тури́стка покли́кала медсестру́, тому́ що загуби́ла свої́ лі́ки.",
    "uaPron": "tuRISTka pokLIkala medsesTRU, toMU şço zahuBIla svoYİ Lİkı",
    "correctIndex": 0,
    "options": [
      {
        "en": "The tourist called the nurse because she had lost her medicine.",
        "pron": "dı TUUrıst koold dı nörs biKOZ şii hed lost hör MEdısın",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "The tourist had called the nurse because she lost her medicine.",
        "pron": "dı TUUrıst hed koold dı nörs biKOZ şii lost hör MEdısın",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce ilacı kaybetme eylemi ('had lost'), sonra hemşireyi arama eylemi ('called') gerçekleşmiştir."
      },
      {
        "en": "The tourist called the nurse because she has lost her medicine.",
        "pron": "dı TUUrıst koold dı nörs biKOZ şii hez lost hör MEdısın",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki arama eyleminin ('called') önceki sebebi için 'has lost' değil 'had lost' kullanılır."
      },
      {
        "en": "The tourist called the nurse because she had lose her medicine.",
        "pron": "dı TUUrıst koold dı nörs biKOZ şii hed luuz hör MEdısın",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('lose') değil, 3. hali ('lost') gelmelidir."
      },
      {
        "en": "The tourist had lost her medicine at the hotel yesterday.",
        "pron": "dı TUUrıst hed lost hör MEdısın et dı houTEL YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Turistin geçmişte hemşireyi aramasının ('called') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because she had lost') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because she had lost') to explain the earlier reason why the tourist called the nurse.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('called'), вживається 'because + had + V3' ('because she had lost')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - E-posta ve Telefon Görüşmesi (After + had + V3, V2)",
    "tr": "Oda arkadaşım e-postayı okuduktan sonra telefonda teyzemle konuştu.",
    "ua": "Пі́сля то́го як мій сусі́д по кімна́ті прочита́в електро́нний лист, він поговори́в із моє́ю ті́ткою по телефо́ну.",
    "uaPron": "Pİslya TOho yak miy suSİD po kimNAti proçıTAV elekTRONnıy lıst, vin pohovoRIV iz moYEyu TİTkoju po teleFOnu",
    "correctIndex": 4,
    "options": [
      {
        "en": "After my roommate read the email, he had talked to my aunt on the phone.",
        "pron": "AFtır may RUUMmeyt red di İİmeyl, hii hed tookt tu may ent on dı foun",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had read'), ana cümlede ikinci eylem ('talked') olmalıdır."
      },
      {
        "en": "After my roommate had readed the email, he talked to my aunt on the phone.",
        "pron": "AFtır may RUUMmeyt hed REdıd di İİmeyl, hii tookt tu may ent on dı foun",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'read' düzensiz bir fiildir; 3. hali 'readed' değil 'read' (telaffuzu: red) olarak yazılır."
      },
      {
        "en": "After my roommate has read the email, he talked to my aunt on the phone.",
        "pron": "AFtır may RUUMmeyt hez red di İİmeyl, hii tookt tu may ent on dı foun",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki konuşmadan ('talked') önce tamamlanan eylem için 'has read' değil 'had read' kullanılır."
      },
      {
        "en": "My roommate had read the email in the living room yesterday.",
        "pron": "may RUUMmeyt hed red di İİmeyl in dı Lİving ruum YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "After my roommate had read the email, he talked to my aunt on the phone.",
        "pron": "AFtır may RUUMmeyt hed red di İİmeyl, hii tookt tu may ent on dı foun",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'read' fiilinin 3. hali yazılış olarak aynıdır ('read', okunuşu 'red'); 'After' sonrasında ilk eylem ('had read'), ana cümlede ikinci eylem ('talked') yer alır.",
    "expEN": "The past participle of 'read' is spelled 'read' (pronounced 'red'); place 'had read' right after 'After', followed by 'talked'.",
    "expUA": "Третя форма дієслова 'read' пишеться так само ('read', читається 'red'); після 'After' вживається 'had read', а в головному реченні — 'talked'."
  },
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Sinema ve Seçim (By the time + V2, had + V3)",
    "tr": "Biz sinema salonuna vardığımızda kuzenim filmi seçmişti.",
    "ua": "На той час, як ми діста́лися кінотеа́тру, мій двою́рідний брат уже́ обра́в фільм.",
    "uaPron": "na toy ças, yak mı diSTAlısya kinoteATru, miy dvoYUrıdnıy brat uJE obRAV film",
    "correctIndex": 2,
    "options": [
      {
        "en": "By the time we had got to the movie theater, my cousin chose the movie.",
        "pron": "bay dı taym vii hed gat tu dı MUUvi Tİİıtır, may KAzın çouz dı MUUvi",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'By the time' yan cümlesinde Past Simple ('got'), ana cümlede ise 'had chosen' kullanılmalıdır."
      },
      {
        "en": "By the time we got to the movie theater, my cousin had chose the movie.",
        "pron": "bay dı taym vii gat tu dı MUUvi Tİİıtır, may KAzın hed çouz dı MUUvi",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'choose' fiilinin 2. hali 'chose' değil, 3. hali olan 'chosen' kullanılmalıdır ('had chosen')."
      },
      {
        "en": "By the time we got to the movie theater, my cousin had chosen the movie.",
        "pron": "bay dı taym vii gat tu dı MUUvi Tİİıtır, may KAzın hed ÇOUzın dı MUUvi",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "By the time we got to the movie theater, my cousin has chosen the movie.",
        "pron": "bay dı taym vii gat tu dı MUUvi Tİİıtır, may KAzın hez ÇOUzın dı MUUvi",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki varış anından ('got') önce tamamlanan eylem için 'has chosen' değil 'had chosen' kullanılır."
      },
      {
        "en": "By the time we had got to the movie theater, my cousin had chosen the movie.",
        "pron": "bay dı taym vii hed gat tu dı MUUvi Tİİıtır, may KAzın hed ÇOUzın dı MUUvi",
        "tag": "'before' / 'by the time' Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'By the time' bağlacından hemen sonra 'had + V3' değil, Past Simple ('got') gelir."
      }
    ],
    "expTR": "'choose' fiilinin 2. hali 'chose', 3. hali 'chosen'dır; 'By the time + V2' kalıbı ana cümlede daha önce tamamlanmış olan 'had chosen' ile kullanılır.",
    "expEN": "The past participle of 'choose' is 'chosen'; 'By the time + V2' ('got') pairs with 'had chosen' for the earlier selection.",
    "expUA": "Третя форма дієслова 'choose' — 'chosen'; конструкція 'By the time + V2' ('got') поєднується з 'had chosen' для ранішого вибору."
  },
  /* ==========================================================================
     A2 — PAKET 8 (SORULAR: 36–40 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Ulaşım ve Düzensiz Fiil (when + V2, had already + V3)",
    "tr": "Amcam havaalanına vardığında misafir şehirden çoktan ayrılmıştı.",
    "ua": "Коли́ мій дя́дько прибу́в в аеропо́рт, гість уже́ пої́хав із мі́ста.",
    "uaPron": "koLI miy DYADko prıBUv v aeroPORT, hist uJE poYİhav iz MİSta",
    "correctIndex": 4,
    "options": [
      {
        "en": "When my uncle had arrived at the airport, the guest already left the city.",
        "pron": "ven may ANkıl hed ıRAYVD et di EERport, dı gest oolREdi left dı Sİti",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan ayrılma eylemine 'had already left', sonra olan varışa 'arrived' verilmelidir."
      },
      {
        "en": "When my uncle arrived at the airport, the guest had already leaved the city.",
        "pron": "ven may ANkıl ıRAYVD et di EERport, dı gest hed oolREdi liivd dı Sİti",
        "tag": "'had' Sonrası V2/V1 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'leave' düzensiz bir fiildir; 3. hali 'leaved' değil 'left' olmalıdır ('had left')."
      },
      {
        "en": "When my uncle arrived at the airport, the guest has already left the city.",
        "pron": "ven may ANkıl ıRAYVD et di EERport, dı gest hez oolREdi left dı Sİti",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('arrived') bittiği için 'has left' değil 'had left' kullanılır."
      },
      {
        "en": "The guest had already left the city yesterday evening.",
        "pron": "dı gest hed oolREdi left dı Sİti YEStırdey İİVning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "When my uncle arrived at the airport, the guest had already left the city.",
        "pron": "ven may ANkıl ıRAYVD et di EERport, dı gest hed oolREdi left dı Sİti",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      }
    ],
    "expTR": "Amcam havaalanına varmadan ('arrived') daha önce misafirin şehirden ayrıldığını anlatmak için 'had + V3' ('had already left') kullanılır.",
    "expEN": "Use 'had + V3' ('had already left') to show that the guest departed before your uncle arrived ('arrived') at the airport.",
    "expUA": "Щоб показати, що гість поїхав із міста до того, як дядько прибув ('arrived') в аеропорт, вживається 'had + V3' ('had already left')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Ödev ve Sınav Hazırlığı (had + V3 + before + V2)",
    "tr": "Sınav başlamadan önce öğrenci ödevini bitirmişti.",
    "ua": "Студе́нт закі́нчив дома́шнє завда́ння до то́го, як поча́вся і́спит.",
    "uaPron": "stuDENT zaKİNçıv doMAŞnye zavDANnya do TOho, yak poÇAVsya İSpıt",
    "correctIndex": 0,
    "options": [
      {
        "en": "The student had finished his homework before the exam started.",
        "pron": "dı STUUdınt hed Fİnişt hiz HOUMvörk biFOOR di igZEM STAARtıd",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "The student had finished his homework before the exam had started.",
        "pron": "dı STUUdınt hed Fİnişt hiz HOUMvörk biFOOR di igZEM hed STAARtıd",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('started') gelir."
      },
      {
        "en": "The student finished his homework before the exam had started.",
        "pron": "dı STUUdınt Fİnişt hiz HOUMvörk biFOOR di igZEM hed STAARtıd",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan ödev bitirme eylemi 'had finished', sonra olan sınavın başlaması 'started' olmalıdır."
      },
      {
        "en": "The student has finished his homework before the exam started.",
        "pron": "dı STUUdınt hez Fİnişt hiz HOUMvörk biFOOR di igZEM STAARtıd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'started' eyleminden öncesini anlatırken 'has finished' değil 'had finished' kullanılır."
      },
      {
        "en": "The student had finished his homework in the bedroom.",
        "pron": "dı STUUdınt hed Fİnişt hiz HOUMvörk in dı BEDruum",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('started' — V2), ana cümlede ise daha önce biten ilk eylem ('had finished' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('started') after 'before' for the second event, and 'had + V3' ('had finished') for the earlier work.",
    "expUA": "Після 'before' вживається друга дія ('started' — V2), а в головному реченні — раніша дія ('had finished')."
  },
  {
    "level": "A2",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Hava Durumu ve Kıyafet Seçimi (V2 + because + had + V3)",
    "tr": "Komşum ceketini giydi çünkü hava soğuk olmuştu.",
    "ua": "Мій сусі́д одягну́в ку́ртку, тому́ що пого́да ста́ла холо́дною.",
    "uaPron": "miy suSİD odyahNUV KURTku, toMU şço poHOda STAla hoLODnoyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "My neighbor wore his jacket because the weather had became cold.",
        "pron": "may NEYbır voor hiz CEkıt biKOZ dı VEdır hed biKEYM kould",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'become' yerine havuzdaki 'get' fiilinin 3. hali ('gotten') kullanılmalıdır ('had gotten')."
      },
      {
        "en": "My neighbor had worn his jacket because the weather got cold.",
        "pron": "may NEYbır hed voorn hiz CEkıt biKOZ dı VEdır gat kould",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce havanın soğuması ('had gotten'), sonra ceket giyme eylemi ('wore') gerçekleşmiştir."
      },
      {
        "en": "My neighbor wore his jacket because the weather had gotten cold.",
        "pron": "may NEYbır voor hiz CEkıt biKOZ dı VEdır hed GAtın kould",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor wore his jacket because the weather has gotten cold.",
        "pron": "may NEYbır voor hiz CEkıt biKOZ dı VEdır hez GAtın kould",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki giyinme eyleminin ('wore') önceki sebebi için 'has gotten' değil 'had gotten' kullanılır."
      },
      {
        "en": "The weather had gotten cold in the garden yesterday.",
        "pron": "dı VEdır hed GAtın kould in dı GAARdın YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Amerikan İngilizcesinde 'get' fiilinin 3. hali 'gotten'dır; ceket giymesinin ('wore') daha önce gerçekleşen sebebini anlatmak için 'because the weather had gotten cold' kullanılır.",
    "expEN": "In American English, the past participle of 'get' is 'gotten'; use 'because the weather had gotten cold' for the earlier cause.",
    "expUA": "В американській англійській третя форма дієслова 'get' — 'gotten'; попередня причина передається через 'because the weather had gotten cold'."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Mektup ve İletişim (After + had + V3, V2)",
    "tr": "Teyzem mektubu gönderdikten sonra birisi cevabı aldı.",
    "ua": "Пі́сля то́го як ті́тка надісла́ла лист, хтось отри́мав ві́дповідь.",
    "uaPron": "Pİslya TOho yak TİTka nadisLAla lıst, htos otRImav VİDpovid",
    "correctIndex": 1,
    "options": [
      {
        "en": "After my aunt sent the letter, someone had received the answer.",
        "pron": "AFtır may ent sent dı LEtır, SAMvan hed riSİİVD di ENsır",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had sent'), ana cümlede ikinci eylem ('received') olmalıdır."
      },
      {
        "en": "After my aunt had sent the letter, someone received the answer.",
        "pron": "AFtır may ent hed sent dı LEtır, SAMvan riSİİVD di ENsır",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After my aunt had send the letter, someone received the answer.",
        "pron": "AFtır may ent hed send dı LEtır, SAMvan riSİİVD di ENsır",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'send' fiilinin yalın hali ('send') değil, 3. hali olan 'sent' kullanılmalıdır ('had sent')."
      },
      {
        "en": "After my aunt has sent the letter, someone received the answer.",
        "pron": "AFtır may ent hez sent dı LEtır, SAMvan riSİİVD di ENsır",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki alma eyleminden ('received') önce tamamlanan eylem için 'has sent' değil 'had sent' kullanılır."
      },
      {
        "en": "My aunt had sent the letter at the office yesterday.",
        "pron": "may ent hed sent dı LEtır et di Ofis YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'send' fiilinin 3. hali 'sent'tir; 'After' bağlacından hemen sonra ilk eylem ('had sent'), ana cümlede ise ikinci eylem ('received') yer alır.",
    "expEN": "The past participle of 'send' is 'sent'; place 'had sent' right after 'After', followed by 'received'.",
    "expUA": "Третя форма дієслова 'send' — 'sent'; одразу після 'After' вживається 'had sent', а в головному реченні — 'received'."
  },
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Kafe ve İletişim (By the time + V2, had + V3)",
    "tr": "Biz kafeye vardığımızda herkes bir fikir seçmişti.",
    "ua": "На той час, як ми прийшли́ в кафе́, усі́ вже обра́ли іде́ю.",
    "uaPron": "na toy ças, yak mı prıyŞLI v kaFE, uSİ vje obRAlı iDEyu",
    "correctIndex": 3,
    "options": [
      {
        "en": "By the time we had arrived at the cafe, everybody chose an idea.",
        "pron": "bay dı taym vii hed ıRAYVD et dı kaFEY, EVribadi çouz en ayDİİa",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'By the time' yan cümlesinde Past Simple ('arrived'), ana cümlede ise 'had chosen' kullanılmalıdır."
      },
      {
        "en": "By the time we arrived at the cafe, everybody had chose an idea.",
        "pron": "bay dı taym vii ıRAYVD et dı kaFEY, EVribadi hed çouz en ayDİİa",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'choose' fiilinin 2. hali 'chose' değil, 3. hali olan 'chosen' kullanılmalıdır ('had chosen')."
      },
      {
        "en": "By the time we arrived at the cafe, everybody has chosen an idea.",
        "pron": "bay dı taym vii ıRAYVD et dı kaFEY, EVribadi hez ÇOUzın en ayDİİa",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki varış anından ('arrived') önce tamamlanan eylem için 'has chosen' değil 'had chosen' kullanılır."
      },
      {
        "en": "By the time we arrived at the cafe, everybody had chosen an idea.",
        "pron": "bay dı taym vii ıRAYVD et dı kaFEY, EVribadi hed ÇOUzın en ayDİİa",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "By the time we had arrived at the cafe, everybody had chosen an idea.",
        "pron": "bay dı taym vii hed ıRAYVD et dı kaFEY, EVribadi hed ÇOUzın en ayDİİa",
        "tag": "'before' / 'by the time' Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'By the time' bağlacından hemen sonra 'had + V3' değil, Past Simple ('arrived') gelir."
      }
    ],
    "expTR": "'choose' fiilinin 3. hali 'chosen'dır; 'By the time + V2' kalıbı ana cümlede daha önce tamamlanmış olan 'had chosen' ile kullanılır.",
    "expEN": "The past participle of 'choose' is 'chosen'; 'By the time + V2' ('arrived') pairs with 'had chosen' for the earlier choice.",
    "expUA": "Третя форма дієслова 'choose' — 'chosen'; конструкція 'By the time + V2' ('arrived') поєднується з 'had chosen'."
  },
  /* ==========================================================================
     A2 — PAKET 9 (SORULAR: 41–45 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Ev Ziyareti ve Hazırlık (when + V2, had already + V3)",
    "tr": "Amcam eve geldiğinde annem ve babam yemeği çoktan hazırlamıştı.",
    "ua": "Коли́ мій дя́дько прийшо́в додо́му, мої́ батьки́ вже приготува́ли ї́жу.",
    "uaPron": "koLI miy DYADko prıyŞOV doDOmu, moYİ batKI vje prıhotuVAlı Yİju",
    "correctIndex": 2,
    "options": [
      {
        "en": "When my uncle had come home, my parents already prepared the food.",
        "pron": "ven may ANkıl hed kam houm, may PErınts oolREdi priPEERD dı fuud",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan yemek hazırlama eylemine 'had already prepared', sonra olan eve gelişe 'came' verilmelidir."
      },
      {
        "en": "When my uncle came home, my parents had already prepare the food.",
        "pron": "ven may ANkıl keym houm, may PErınts hed oolREdi priPEER dı fuud",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('prepare') değil, 3. hali ('prepared') gelmelidir."
      },
      {
        "en": "When my uncle came home, my parents had already prepared the food.",
        "pron": "ven may ANkıl keym houm, may PErınts hed oolREdi priPEERD dı fuud",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When my uncle came home, my parents have already prepared the food.",
        "pron": "ven may ANkıl keym houm, may PErınts hev oolREdi priPEERD dı fuud",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'have prepared' değil 'had prepared' kullanılır."
      },
      {
        "en": "My parents had already prepared the food in the kitchen yesterday.",
        "pron": "may PErınts hed oolREdi priPEERD dı fuud in dı Kİçın YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Amcam eve gelmeden ('came') daha önce yemeğin hazırlandığını anlatmak için 'had + V3' ('had already prepared') kullanılır.",
    "expEN": "Use 'had + V3' ('had already prepared') to show that your parents prepared the food before your uncle came ('came') home.",
    "expUA": "Щоб показати, що батьки приготували їжу до того, як дядько прийшов ('came') додому, вживається 'had + V3' ('had already prepared')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Taşınma ve Hazırlık (had + V3 + before + V2)",
    "tr": "Oda arkadaşım daireye taşınmadan önce çantasını hazırlamıştı.",
    "ua": "Мій сусі́д по кімна́ті спакува́в свою́ су́мку до то́го, як переї́хав у кварти́ру.",
    "uaPron": "miy suSİD po kimNAti spakuVAV svoYU SUMku do TOho, yak pereYİhav u kvarTIru",
    "correctIndex": 4,
    "options": [
      {
        "en": "My roommate packed his bag before he had moved to the apartment.",
        "pron": "may RUUMmeyt pekt hiz beg biFOOR hii hed muuvd tu di ıPAARTmınt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan çanta hazırlama eylemi 'had packed', sonra olan taşınma eylemi 'moved' olmalıdır."
      },
      {
        "en": "My roommate had packed his bag before he had moved to the apartment.",
        "pron": "may RUUMmeyt hed pekt hiz beg biFOOR hii hed muuvd tu di ıPAARTmınt",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('moved') gelir."
      },
      {
        "en": "My roommate has packed his bag before he moved to the apartment.",
        "pron": "may RUUMmeyt hez pekt hiz beg biFOOR hii muuvd tu di ıPAARTmınt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'moved' eyleminden öncesini anlatırken 'has packed' değil 'had packed' kullanılır."
      },
      {
        "en": "My roommate had packed his bag in the bedroom yesterday.",
        "pron": "may RUUMmeyt hed pekt hiz beg in dı BEDruum YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "My roommate had packed his bag before he moved to the apartment.",
        "pron": "may RUUMmeyt hed pekt hiz beg biFOOR hii muuvd tu di ıPAARTmınt",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('moved' — V2), ana cümlede ise daha önce biten ilk eylem ('had packed' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('moved') after 'before' for the second event, and 'had + V3' ('had packed') for the earlier packing.",
    "expUA": "Після 'before' вживається друга дія ('moved' — V2), а в головному реченні — раніша дія ('had packed')."
  },
  {
    "level": "A2",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Evde Kalma ve Kayıp Eşya (V2 + because + had + V3)",
    "tr": "Komşum evde kaldı çünkü telefonunu kaybetmişti.",
    "ua": "Мій сусі́д залиши́вся вдо́ма, тому́ що загуби́в свій телефо́н.",
    "uaPron": "miy suSİD zalıŞIVsya VDOma, toMU şço zahuBIV sviy teleFON",
    "correctIndex": 1,
    "options": [
      {
        "en": "My neighbor had stayed at home because he lost his phone.",
        "pron": "may NEYbır hed steyd et houm biKOZ hii lost hiz foun",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce telefonu kaybetme eylemi ('had lost'), sonra evde kalma eylemi ('stayed') gerçekleşmiştir."
      },
      {
        "en": "My neighbor stayed at home because he had lost his phone.",
        "pron": "may NEYbır steyd et houm biKOZ hii hed lost hiz foun",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor stayed at home because he has lost his phone.",
        "pron": "may NEYbır steyd et houm biKOZ hii hez lost hiz foun",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki evde kalma eyleminin ('stayed') önceki sebebi için 'has lost' değil 'had lost' kullanılır."
      },
      {
        "en": "My neighbor stayed at home because he had lose his phone.",
        "pron": "may NEYbır steyd et houm biKOZ hii hed luuz hiz foun",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('lose') değil, 3. hali ('lost') gelmelidir."
      },
      {
        "en": "My neighbor had lost his phone in the park yesterday.",
        "pron": "may NEYbır hed lost hiz foun in dı paark YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Komşumun geçmişte evde kalmasının ('stayed') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had lost') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had lost') to explain the earlier reason why your neighbor stayed at home.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('stayed'), вживається 'because + had + V3' ('because he had lost')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Müzik ve Sohbet (After + had + V3, V2)",
    "tr": "Teyzem müziği dinledikten sonra arkadaşlarıyla sohbet etti.",
    "ua": "Пі́сля то́го як ті́тка послу́хала му́зику, вона́ поспілкува́лася зі свої́ми дру́зями.",
    "uaPron": "Pİslya TOho yak TİTka poSLUhala MUzıku, voNA pospilkuVAlasya zi svoYİmı DRUzyamı",
    "correctIndex": 3,
    "options": [
      {
        "en": "After my aunt listened to the music, she had chatted with her friends.",
        "pron": "AFtır may ent Lİsınd tu dı MYUUzik, şii hed ÇEtıd vit hör frendz",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had listened'), ana cümlede ikinci eylem ('chatted') olmalıdır."
      },
      {
        "en": "After my aunt had listen to the music, she chatted with her friends.",
        "pron": "AFtır may ent hed Lİsın tu dı MYUUzik, şii ÇEtıd vit hör frendz",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('listen') değil, 3. hali ('listened') gelmelidir."
      },
      {
        "en": "After my aunt has listened to the music, she chatted with her friends.",
        "pron": "AFtır may ent hez Lİsınd tu dı MYUUzik, şii ÇEtıd vit hör frendz",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki sohbetten ('chatted') önce tamamlanan eylem için 'has listened' değil 'had listened' kullanılır."
      },
      {
        "en": "After my aunt had listened to the music, she chatted with her friends.",
        "pron": "AFtır may ent hed Lİsınd tu dı MYUUzik, şii ÇEtıd vit hör frendz",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My aunt had listened to the music in the living room yesterday.",
        "pron": "may ent hed Lİsınd tu dı MYUUzik in dı Lİving ruum YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had listened'), ana cümlede ise ikinci eylem ('chatted') kullanılır.",
    "expEN": "Place the earlier action ('had listened') right after 'After', followed by the second action ('chatted').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had listened'), а в головному реченні — друга дія ('chatted')."
  },
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Parti ve Düzensiz Fiil (By the time + V2, had + V3)",
    "tr": "Biz partiye vardığımızda misafir hediyeyi getirmişti.",
    "ua": "На той час, як ми прийшли́ на вечі́рку, гість уже́ прині́с подару́нок.",
    "uaPron": "na toy ças, yak mı prıyŞLI na veÇİRku, hist uJE prıNİS podaRUnok",
    "correctIndex": 0,
    "options": [
      {
        "en": "By the time we arrived at the party, the guest had brought the gift.",
        "pron": "bay dı taym vii ıRAYVD et dı PAARti, dı gest hed broot dı gift",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "By the time we arrived at the party, the guest had bringed the gift.",
        "pron": "bay dı taym vii ıRAYVD et dı PAARti, dı gest hed bringd dı gift",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'bring' düzensiz bir fiildir; 3. hali 'bringed' değil 'brought' olmalıdır ('had brought')."
      },
      {
        "en": "By the time we had arrived at the party, the guest brought the gift.",
        "pron": "bay dı taym vii hed ıRAYVD et dı PAARti, dı gest broot dı gift",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'By the time' yan cümlesinde Past Simple ('arrived'), ana cümlede ise 'had brought' kullanılmalıdır."
      },
      {
        "en": "By the time we arrived at the party, the guest has brought the gift.",
        "pron": "bay dı taym vii ıRAYVD et dı PAARti, dı gest hez broot dı gift",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki varış anından ('arrived') önce tamamlanan eylem için 'has brought' değil 'had brought' kullanılır."
      },
      {
        "en": "By the time we had arrived at the party, the guest had brought the gift.",
        "pron": "bay dı taym vii hed ıRAYVD et dı PAARti, dı gest hed broot dı gift",
        "tag": "'before' / 'by the time' Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'By the time' bağlacından hemen sonra 'had + V3' değil, Past Simple ('arrived') gelir."
      }
    ],
    "expTR": "'bring' fiilinin 3. hali 'brought'tur; 'By the time + V2' kalıbı ana cümlede daha önce tamamlanmış olan 'had brought' ile kullanılır.",
    "expEN": "The past participle of 'bring' is 'brought'; 'By the time + V2' ('arrived') pairs with 'had brought' for the earlier arrival of the gift.",
    "expUA": "Третя форма дієслова 'bring' — 'brought'; конструкція 'By the time + V2' ('arrived') поєднується з 'had brought'."
  },
  /* ==========================================================================
     A2 — PAKET 10 (SORULAR: 46–50 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Kafe ve Düzensiz Fiil (when + V2, had already + V3)",
    "tr": "Turist kafeye vardığında kasiyer çayı çoktan içmişti.",
    "ua": "Коли́ тури́ст прийшо́в у кафе́, каси́р уже́ ви́пив чай.",
    "uaPron": "koLI tuRIST prıyŞOV u kaFE, kaSIR uJE VIpıv çay",
    "correctIndex": 4,
    "options": [
      {
        "en": "When the tourist had arrived at the cafe, the cashier already drank the tea.",
        "pron": "ven dı TUUrıst hed ıRAYVD et dı kaFEY, dı keŞİİR oolREdi drenk dı tii",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan çay içme eylemine 'had already drunk', sonra olan varışa 'arrived' verilmelidir."
      },
      {
        "en": "When the tourist arrived at the cafe, the cashier had already drank the tea.",
        "pron": "ven dı TUUrıst ıRAYVD et dı kaFEY, dı keŞİİR hed oolREdi drenk dı tii",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'drink' fiilinin 2. hali 'drank' değil, 3. hali olan 'drunk' kullanılmalıdır ('had drunk')."
      },
      {
        "en": "When the tourist arrived at the cafe, the cashier has already drunk the tea.",
        "pron": "ven dı TUUrıst ıRAYVD et dı kaFEY, dı keŞİİR hez oolREdi drank dı tii",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('arrived') bittiği için 'has drunk' değil 'had drunk' kullanılır."
      },
      {
        "en": "The cashier had already drunk the tea at the cafe yesterday.",
        "pron": "dı keŞİİR hed oolREdi drank dı tii et dı kaFEY YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "When the tourist arrived at the cafe, the cashier had already drunk the tea.",
        "pron": "ven dı TUUrıst ıRAYVD et dı kaFEY, dı keŞİİR hed oolREdi drank dı tii",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      }
    ],
    "expTR": "'drink' fiilinin 2. hali 'drank', 3. hali 'drunk'tır; turist kafeye varmadan ('arrived') önce tamamlanan çay içme eylemi 'had already drunk' ile kurulur.",
    "expEN": "The past participle (V3) of 'drink' is 'drunk'; use 'had already drunk' for drinking the tea before the tourist arrived ('arrived').",
    "expUA": "Третя форма дієслова 'drink' — 'drunk'; для дії, завершеної до приходу туриста ('arrived') в кафе, вживається 'had already drunk'."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Sınav ve Soru Sorma (had + V3 + before + V2)",
    "tr": "Kuzenim teste başlamadan önce öğretmene sormuştu.",
    "ua": "Мій двою́рідний брат запита́в вчи́теля до то́го, як поча́в тест.",
    "uaPron": "miy dvoYUrıdnıy brat zapıTAV VÇItelya do TOho, yak poÇAV test",
    "correctIndex": 1,
    "options": [
      {
        "en": "My cousin asked the teacher before he had started the test.",
        "pron": "may KAzın eskt dı Tİİçır biFOOR hii hed STAARtıd dı test",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan sorma eylemi 'had asked', sonra olan teste başlama eylemi 'started' olmalıdır."
      },
      {
        "en": "My cousin had asked the teacher before he started the test.",
        "pron": "may KAzın hed eskt dı Tİİçır biFOOR hii STAARtıd dı test",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My cousin had asked the teacher before he had started the test.",
        "pron": "may KAzın hed eskt dı Tİİçır biFOOR hii hed STAARtıd dı test",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('started') gelir."
      },
      {
        "en": "My cousin has asked the teacher before he started the test.",
        "pron": "may KAzın hez eskt dı Tİİçır biFOOR hii STAARtıd dı test",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'started' eyleminden öncesini anlatırken 'has asked' değil 'had asked' kullanılır."
      },
      {
        "en": "My cousin had asked the teacher in class yesterday.",
        "pron": "may KAzın hed eskt dı Tİİçır in kles YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('started' — V2), ana cümlede ise daha önce biten ilk eylem ('had asked' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('started') after 'before' for the second event, and 'had + V3' ('had asked') for the earlier question.",
    "expUA": "Після 'before' вживається друга дія ('started' — V2), а в головному реченні — раніша дія ('had asked')."
  },
  {
    "level": "A2",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Bahçe İşi ve Temizlik (V2 + because + had + V3)",
    "tr": "Şoför banyoda yıkandı çünkü bahçede çalışmıştı.",
    "ua": "Воді́й поми́вся у ва́нній кімна́ті, тому́ що працюва́в у саду́.",
    "uaPron": "voDİY poMIVsya u VANniy kimNAti, toMU şço pratsyuVAV u saDU",
    "correctIndex": 3,
    "options": [
      {
        "en": "The driver had washed in the bathroom because he worked in the garden.",
        "pron": "dı DRAYvır hed vaşt in dı BETHruum biKOZ hii vörkt in dı GAARdın",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce bahçede çalışma eylemi ('had worked'), sonra banyoda yıkanma eylemi ('washed') gerçekleşmiştir."
      },
      {
        "en": "The driver washed in the bathroom because he has worked in the garden.",
        "pron": "dı DRAYvır vaşt in dı BETHruum biKOZ hii hez vörkt in dı GAARdın",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yıkanma eyleminin ('washed') önceki sebebi için 'has worked' değil 'had worked' kullanılır."
      },
      {
        "en": "The driver washed in the bathroom because he had work in the garden.",
        "pron": "dı DRAYvır vaşt in dı BETHruum biKOZ hii hed vörk in dı GAARdın",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('work') değil, 3. hali ('worked') gelmelidir."
      },
      {
        "en": "The driver washed in the bathroom because he had worked in the garden.",
        "pron": "dı DRAYvır vaşt in dı BETHruum biKOZ hii hed vörkt in dı GAARdın",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "The driver had worked in the garden yesterday morning.",
        "pron": "dı DRAYvır hed vörkt in dı GAARdın YEStırdey MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Şoförün geçmişte banyoda yıkanmasının ('washed') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had worked') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had worked') to explain the earlier reason why the driver washed in the bathroom.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('washed'), вживається 'because + had + V3' ('because he had worked')."
  },
  {
    "level": "A2",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Oyun Öğrenme ve Park (After + had + V3, V2)",
    "tr": "Öğrenci oyunu öğrendikten sonra parkta arkadaşlarıyla oynadı.",
    "ua": "Пі́сля то́го як студе́нт ви́вчив гру, він погра́вся зі свої́ми дру́зями в па́рку.",
    "uaPron": "Pİslya TOho yak stuDENT VIVçıv hru, vin pohRAVsya zi svoYİmı DRUzyamı v PARku",
    "correctIndex": 0,
    "options": [
      {
        "en": "After the student had learned the game, he played with his friends in the park.",
        "pron": "AFtır dı STUUdınt hed lörnd dı geym, hii pleyd vit hiz frendz in dı paark",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After the student learned the game, he had played with his friends in the park.",
        "pron": "AFtır dı STUUdınt lörnd dı geym, hii hed pleyd vit hiz frendz in dı paark",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had learned'), ana cümlede ikinci eylem ('played') olmalıdır."
      },
      {
        "en": "After the student had learn the game, he played with his friends in the park.",
        "pron": "AFtır dı STUUdınt hed lörn dı geym, hii pleyd vit hiz frendz in dı paark",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('learn') değil, 3. hali ('learned') gelmelidir."
      },
      {
        "en": "After the student has learned the game, he played with his friends in the park.",
        "pron": "AFtır dı STUUdınt hez lörnd dı geym, hii pleyd vit hiz frendz in dı paark",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki oyundan ('played') önce tamamlanan eylem için 'has learned' değil 'had learned' kullanılır."
      },
      {
        "en": "The student had learned the game at school yesterday.",
        "pron": "dı STUUdınt hed lörnd dı geym et skuul YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Amerikan İngilizcesinde 'learn' fiilinin 3. hali 'learned'dır; 'After' sonrasında ilk eylem ('had learned'), ana cümlede ise ikinci eylem ('played') yer alır.",
    "expEN": "In American English, the past participle of 'learn' is 'learned'; place 'had learned' right after 'After', followed by 'played'.",
    "expUA": "В американській англійській третя форма дієслова 'learn' — 'learned'; одразу після 'After' вживається 'had learned', а в головному реченні — 'played'."
  },
  {
    "level": "A2",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Ofis ve Düzensiz Fiil (By the time + V2, nobody had + V3)",
    "tr": "Doktor ofise vardığında hiç kimse ilacı almamıştı.",
    "ua": "На той час, як лі́кар прибу́в в о́фіс, ніхто́ не прийня́в лі́ки.",
    "uaPron": "na toy ças, yak Lİkar prıBUv v Ofis, nihTO ne prıyNYAV Lİkı",
    "correctIndex": 2,
    "options": [
      {
        "en": "By the time the doctor had arrived at the office, nobody took the medicine.",
        "pron": "bay dı taym dı DAKtır hed ıRAYVD et di Ofis, NOUbadi tuk dı MEdısın",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'By the time' yan cümlesinde Past Simple ('arrived'), ana cümlede ise 'had taken' kullanılmalıdır."
      },
      {
        "en": "By the time the doctor arrived at the office, nobody had took the medicine.",
        "pron": "bay dı taym dı DAKtır ıRAYVD et di Ofis, NOUbadi hed tuk dı MEdısın",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'take' fiilinin 2. hali 'took' değil, 3. hali olan 'taken' kullanılmalıdır ('had taken')."
      },
      {
        "en": "By the time the doctor arrived at the office, nobody had taken the medicine.",
        "pron": "bay dı taym dı DAKtır ıRAYVD et di Ofis, NOUbadi hed TEYkın dı MEdısın",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "By the time the doctor arrived at the office, nobody has taken the medicine.",
        "pron": "bay dı taym dı DAKtır ıRAYVD et di Ofis, NOUbadi hez TEYkın dı MEdısın",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki varış anından ('arrived') önce tamamlanan durum için 'has taken' değil 'had taken' kullanılır."
      },
      {
        "en": "By the time the doctor had arrived at the office, nobody had taken the medicine.",
        "pron": "bay dı taym dı DAKtır hed ıRAYVD et di Ofis, NOUbadi hed TEYkın dı MEdısın",
        "tag": "'before' / 'by the time' Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'By the time' bağlacından hemen sonra 'had + V3' değil, Past Simple ('arrived') gelir."
      }
    ],
    "expTR": "'take' fiilinin 2. hali 'took', 3. hali 'taken'dır; 'By the time + V2' kalıbı ana cümlede o ana kadar gerçekleşmemiş olan 'nobody had taken' ile kullanılır.",
    "expEN": "The past participle of 'take' is 'taken'; 'By the time + V2' ('arrived') pairs with 'nobody had taken' for the earlier situation.",
    "expUA": "Третя форма дієслова 'take' — 'taken'; конструкція 'By the time + V2' ('arrived') поєднується з 'nobody had taken'."
  },
  /* ==========================================================================
     B1 — PAKET 1 (SORULAR: 1–5 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - İş Toplantısı ve Zamanlama (when + V2, had already + V3)",
    "tr": "İş arkadaşım şirket toplantısına ulaştığında müdür sözleşmeyi çoktan açıklamıştı.",
    "ua": "Коли́ мій коле́га діста́вся зу́стрічі в компа́нії, ме́неджер уже́ поясни́в контра́кт.",
    "uaPron": "koLI miy koLEha diSTAVsya ZUStriçi v komPAniyi, MEnejer uJE poYASnıv konTRAKT",
    "correctIndex": 3,
    "options": [
      {
        "en": "When my colleague had reached the company meeting, the manager already explained the contract.",
        "pron": "ven may KAliig hed riiçt dı KAMpıni Mİİting, dı MEnıcır oolREdi ikSPLEYND dı KANtrekt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan açıklama eylemine 'had already explained', sonra olan ulaşma eylemine 'reached' verilmelidir."
      },
      {
        "en": "When my colleague reached the company meeting, the manager had already explain the contract.",
        "pron": "ven may KAliig riiçt dı KAMpıni Mİİting, dı MEnıcır hed oolREdi ikSPLEYN dı KANtrekt",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('explain') değil, 3. hali ('explained') gelmelidir."
      },
      {
        "en": "When my colleague reached the company meeting, the manager has already explained the contract.",
        "pron": "ven may KAliig riiçt dı KAMpıni Mİİting, dı MEnıcır hez oolREdi ikSPLEYND dı KANtrekt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('reached') bittiği için 'has explained' değil 'had explained' kullanılır."
      },
      {
        "en": "When my colleague reached the company meeting, the manager had already explained the contract.",
        "pron": "ven may KAliig riiçt dı KAMpıni Mİİting, dı MEnıcır hed oolREdi ikSPLEYND dı KANtrekt",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "The manager had already explained the contract at the company meeting yesterday.",
        "pron": "dı MEnıcır hed oolREdi ikSPLEYND dı KANtrekt et dı KAMpıni Mİİting YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "İş arkadaşım toplantıya ulaşmadan ('reached') daha önce müdürün sözleşmeyi açıkladığını anlatmak için 'had + V3' ('had already explained') kullanılır.",
    "expEN": "Use 'had + V3' ('had already explained') to show that the manager explained the contract before your colleague reached ('reached') the meeting.",
    "expUA": "Щоб показати, що менеджер пояснив контракт до того, як колега дістався ('reached') зустрічі, вживається 'had + V3' ('had already explained')."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Spor Müsabakası Hazırlığı (had + V3 + before + V2)",
    "tr": "Takım arkadaşım stadyumda yarışmadan önce antrenörüyle sıkı antrenman yapmıştı.",
    "ua": "Мій това́риш по кома́нді наполе́гливо тренува́вся зі свої́м тре́нером до то́го, як змага́вся на стадіо́ні.",
    "uaPron": "miy toVAriş po koMANdi napoLEHlıvo trenuVAVsya zi svoYİM TREnerom do TOho, yak zmaHAVsya na stadiOni",
    "correctIndex": 1,
    "options": [
      {
        "en": "My teammate trained hard with his coach before he had competed at the stadium.",
        "pron": "may TİİMmeyt treynd haard vit hiz kouç biFOOR hii hed kımPİİtıd et dı STEYdiım",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan antrenman eylemi 'had trained', sonra olan yarışma eylemi 'competed' olmalıdır."
      },
      {
        "en": "My teammate had trained hard with his coach before he competed at the stadium.",
        "pron": "may TİİMmeyt hed treynd haard vit hiz kouç biFOOR hii kımPİİtıd et dı STEYdiım",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My teammate had trained hard with his coach before he had competed at the stadium.",
        "pron": "may TİİMmeyt hed treynd haard vit hiz kouç biFOOR hii hed kımPİİtıd et dı STEYdiım",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('competed') gelir."
      },
      {
        "en": "My teammate has trained hard with his coach before he competed at the stadium.",
        "pron": "may TİİMmeyt hez treynd haard vit hiz kouç biFOOR hii kımPİİtıd et dı STEYdiım",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'competed' eyleminden öncesini anlatırken 'has trained' değil 'had trained' kullanılır."
      },
      {
        "en": "My teammate had trained hard with his coach at the gym yesterday.",
        "pron": "may TİİMmeyt hed treynd haard vit hiz kouç et dı cim YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('competed' — V2), ana cümlede ise daha önce biten ilk eylem ('had trained' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('competed') after 'before' for the second event, and 'had + V3' ('had trained') for the earlier training.",
    "expUA": "Після 'before' вживається друга дія ('competed' — V2), а в головному реченні — раніша дія ('had trained')."
  },
  {
    "level": "B1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Fark Etme ve Kırık Eşya (realized + had + V3)",
    "tr": "Yolcu dizüstü bilgisayarının ekranını sırt çantasında kırdığını fark etti.",
    "ua": "Пасажи́рка зрозумі́ла, що розби́ла екра́н свого́ ноутбу́ка в рюкзаку́.",
    "uaPron": "pasaJIRka zrozuMİla, şço rozBIla ekRAN svoHO noutBUka v ryukzaKU",
    "correctIndex": 4,
    "options": [
      {
        "en": "The passenger realized that she had broke her laptop screen in her backpack.",
        "pron": "dı PEsıncır Rİİılayzd det şii hed brouk hör LEPtap skriin in hör BEKpek",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'break' fiilinin 2. hali 'broke' değil, 3. hali olan 'broken' kullanılmalıdır ('had broken')."
      },
      {
        "en": "The passenger had realized that she broke her laptop screen in her backpack.",
        "pron": "dı PEsıncır hed Rİİılayzd det şii brouk hör LEPtap skriin in hör BEKpek",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce ekranın kırılması ('had broken'), sonra fark etme eylemi ('realized') gerçekleşmiştir."
      },
      {
        "en": "The passenger realized that she has broken her laptop screen in her backpack.",
        "pron": "dı PEsıncır Rİİılayzd det şii hez BROUkın hör LEPtap skriin in hör BEKpek",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki fark etme anından ('realized') önce gerçekleşen olay için 'has broken' değil 'had broken' kullanılır."
      },
      {
        "en": "The passenger had broken her laptop screen in her backpack yesterday.",
        "pron": "dı PEsıncır hed BROUkın hör LEPtap skriin in hör BEKpek YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "The passenger realized that she had broken her laptop screen in her backpack.",
        "pron": "dı PEsıncır Rİİılayzd det şii hed BROUkın hör LEPtap skriin in hör BEKpek",
        "tag": "Cause & Effect (realized + had V3)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'break' fiilinin 2. hali 'broke', 3. hali 'broken'dır; fark etme anından ('realized') daha önce gerçekleşen kırılma eylemi 'had broken' ile ifade edilir.",
    "expEN": "The past participle of 'break' is 'broken'; use 'had broken' for the damage that happened before the passenger realized ('realized') it.",
    "expUA": "Третя форма дієслова 'break' — 'broken'; для пошкодження, яке сталося до того, як пасажирка це зрозуміла ('realized'), вживається 'had broken'."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Tamir ve Test Sürüşü (After + had + V3, V2)",
    "tr": "Tamirci bisikleti onardıktan sonra ortağım şehir merkezine doğru sürdü.",
    "ua": "Пі́сля то́го як меха́нік відремонтува́в велосипе́д, мій партне́р пої́хав у центр мі́ста.",
    "uaPron": "Pİslya TOho yak meHAnik vidremontuVAV velosıPED, miy partNER poYİhav u tsentr MİSta",
    "correctIndex": 0,
    "options": [
      {
        "en": "After the mechanic had repaired the bicycle, my partner rode it downtown.",
        "pron": "AFtır dı mıKEnik hed riPEERD dı BAYsıkıl, may PAARTnır roud it DAUNtaun",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After the mechanic repaired the bicycle, my partner had ridden it downtown.",
        "pron": "AFtır dı mıKEnik riPEERD dı BAYsıkıl, may PAARTnır hed Rİdın it DAUNtaun",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had repaired'), ana cümlede ikinci eylem ('rode') olmalıdır."
      },
      {
        "en": "After the mechanic had repair the bicycle, my partner rode it downtown.",
        "pron": "AFtır dı mıKEnik hed riPEER dı BAYsıkıl, may PAARTnır roud it DAUNtaun",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('repair') değil, 3. hali ('repaired') gelmelidir."
      },
      {
        "en": "After the mechanic has repaired the bicycle, my partner rode it downtown.",
        "pron": "AFtır dı mıKEnik hez riPEERD dı BAYsıkıl, may PAARTnır roud it DAUNtaun",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki sürüşten ('rode') önce tamamlanan onarım için 'has repaired' değil 'had repaired' kullanılır."
      },
      {
        "en": "The mechanic had repaired the bicycle in the neighborhood yesterday.",
        "pron": "dı mıKEnik hed riPEERD dı BAYsıkıl in dı NEYbırhud YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen onarım eylemi ('had repaired'), ana cümlede ise ikinci eylem ('rode') kullanılır.",
    "expEN": "Place the earlier repair ('had repaired') right after 'After', followed by the second action ('rode').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had repaired'), а в головному реченні — друга дія ('rode')."
  },
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Wh- Sorusu ve Köprü İnşaatı (Why had ... V3 before + V2)",
    "tr": "Trafik köprüye ulaşmadan önce polis memuru yolu neden kapatmıştı?",
    "ua": "Чому́ поліце́йський перекри́в доро́гу до то́го, як тра́нспорт діста́вся мо́сту?",
    "uaPron": "çoMU politSEYskıy perekRIV doROhu do TOho, yak TRANsport diSTAVsya MOStu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why did the police officer had closed the road before the traffic reached the bridge?",
        "pron": "vay did dı pıLİİS Ofısır hed klouzd dı roud biFOOR dı TREfik riiçt dı bric",
        "tag": "Hatalı Soru Kalıbı",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Kalıbı Hatası: Past Perfect sorusunda 'did' ve 'had' birlikte kullanılmaz; 'Why had the police officer closed' şeklinde kurulmalıdır."
      },
      {
        "en": "Why had the police officer closed the road before the traffic had reached the bridge?",
        "pron": "vay hed dı pıLİİS Ofısır klouzd dı roud biFOOR dı TREfik hed riiçt dı bric",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('reached') kullanılır."
      },
      {
        "en": "Why had the police officer closed the road before the traffic reached the bridge?",
        "pron": "vay hed dı pıLİİS Ofısır klouzd dı roud biFOOR dı TREfik riiçt dı bric",
        "tag": "Earlier Action (Wh- Sorusu)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "Why has the police officer closed the road before the traffic reached the bridge?",
        "pron": "vay hez dı pıLİİS Ofısır klouzd dı roud biFOOR dı TREfik riiçt dı bric",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Trafiğin ulaşmasından ('reached') önce yapılan işlem için 'has' değil 'had' kullanılmalıdır."
      },
      {
        "en": "Why had the police officer close the road before the traffic reached the bridge?",
        "pron": "vay hed dı pıLİİS Ofısır klouz dı roud biFOOR dı TREfik riiçt dı bric",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('close') değil, 3. hali ('closed') gelmelidir."
      }
    ],
    "expTR": "'before + V2' yan cümlesiyle birlikte soru sorulurken daha önce gerçekleşen eylem 'Why + had + özne + V3' ('Why had the police officer closed') şeklinde kurulur.",
    "expEN": "When asking a question with 'before + V2', form the earlier action using 'Why + had + subject + V3'.",
    "expUA": "У питанні з 'before + V2' раніша дія утворюється за схемою 'Why + had + підмет + V3'."
  },
  /* ==========================================================================
     B1 — PAKET 2 (SORULAR: 6–10 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - İş Programı ve İptal (By the time + V2, had already + V3)",
    "tr": "İş arkadaşım üniversiteye ulaştığında müdür toplantıyı çoktan iptal etmişti.",
    "ua": "На той час, як мій коле́га діста́вся університе́ту, ме́неджер уже́ скасува́в зу́стріч.",
    "uaPron": "na toy ças, yak miy koLEha diSTAVsya universıTEtu, MEnejer uJE skasuVAV ZUStriç",
    "correctIndex": 0,
    "options": [
      {
        "en": "By the time my coworker reached the university, the manager had already canceled the meeting.",
        "pron": "bay dı taym may KOUvörkır riiçt dı yuunıVÖRsıti, dı MEnıcır hed oolREdi KENsıld dı Mİİting",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "By the time my coworker had reached the university, the manager already canceled the meeting.",
        "pron": "bay dı taym may KOUvörkır hed riiçt dı yuunıVÖRsıti, dı MEnıcır oolREdi KENsıld dı Mİİting",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'By the time' yan cümlesinde Past Simple ('reached'), ana cümlede ise 'had already canceled' kullanılmalıdır."
      },
      {
        "en": "By the time my coworker reached the university, the manager had already cancel the meeting.",
        "pron": "bay dı taym may KOUvörkır riiçt dı yuunıVÖRsıti, dı MEnıcır hed oolREdi KENsıl dı Mİİting",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('cancel') değil, 3. hali ('canceled') gelmelidir."
      },
      {
        "en": "By the time my coworker reached the university, the manager has already canceled the meeting.",
        "pron": "bay dı taym may KOUvörkır riiçt dı yuunıVÖRsıti, dı MEnıcır hez oolREdi KENsıld dı Mİİting",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('reached') bittiği için 'has canceled' değil 'had canceled' kullanılır."
      },
      {
        "en": "By the time my coworker had reached the university, the manager had already canceled the meeting.",
        "pron": "bay dı taym may KOUvörkır hed riiçt dı yuunıVÖRsıti, dı MEnıcır hed oolREdi KENsıld dı Mİİting",
        "tag": "'before' / 'by the time' Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'By the time' bağlacından hemen sonra 'had + V3' değil, Past Simple ('reached') gelir."
      }
    ],
    "expTR": "'By the time + V2' (-e varana kadar) kalıbı, ana cümlede daha önce tamamlanmış olan 'had + V3' ('had already canceled') ile kullanılır.",
    "expEN": "The structure 'By the time + V2' ('reached') pairs with 'had + V3' ('had already canceled') for the earlier cancellation.",
    "expUA": "Конструкція 'By the time + V2' ('reached') поєднується з 'had + V3' ('had already canceled') для ранішого скасування."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Gönüllüler ve İnşaat (had + V3 + before + V2)",
    "tr": "Yağmur başlamadan önce gönüllüler mahallede yeni bir köprü inşa etmişti.",
    "ua": "Волонте́ри збудува́ли нови́й міст у райо́ні до то́го, як поча́вся дощ.",
    "uaPron": "volonTErı zbuduVAlı noVIY mist u raYOni do TOho, yak poÇAVsya doşç",
    "correctIndex": 2,
    "options": [
      {
        "en": "The volunteers built a new bridge in the neighborhood before the rain had started.",
        "pron": "dı valınTİİRZ bilt a nyuu bric in dı NEYbırhud biFOOR dı reyn hed STAARtıd",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan inşa eylemi 'had built', sonra olan yağmurun başlaması 'started' olmalıdır."
      },
      {
        "en": "The volunteers had builded a new bridge in the neighborhood before the rain started.",
        "pron": "dı valınTİİRZ hed BİLdId a nyuu bric in dı NEYbırhud biFOOR dı reyn STAARtıd",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'build' düzensiz bir fiildir; 3. hali 'builded' değil 'built' olmalıdır ('had built')."
      },
      {
        "en": "The volunteers had built a new bridge in the neighborhood before the rain started.",
        "pron": "dı valınTİİRZ hed bilt a nyuu bric in dı NEYbırhud biFOOR dı reyn STAARtıd",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "The volunteers had built a new bridge in the neighborhood before the rain had started.",
        "pron": "dı valınTİİRZ hed bilt a nyuu bric in dı NEYbırhud biFOOR dı reyn hed STAARtıd",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('started') gelir."
      },
      {
        "en": "The volunteers have built a new bridge in the neighborhood before the rain started.",
        "pron": "dı valınTİİRZ hev bilt a nyuu bric in dı NEYbırhud biFOOR dı reyn STAARtıd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'started' eyleminden öncesini anlatırken 'have built' değil 'had built' kullanılır."
      }
    ],
    "expTR": "'build' fiilinin 3. hali 'built'tir; 'before' bağlacından sonra ikinci eylem ('started' — V2), ana cümlede ise ilk eylem ('had built') yer alır.",
    "expEN": "The past participle of 'build' is 'built'; use 'started' after 'before' and 'had built' for the earlier construction.",
    "expUA": "Третя форма дієслова 'build' — 'built'; після 'before' вживається 'started', а для ранішого будівництва — 'had built'."
  },
  {
    "level": "B1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Fark Etme ve Cüzdan Kaybı (noticed + had + V3)",
    "tr": "Müşteri kasada cüzdanını ve kredi kartını düşürdüğünü fark etti.",
    "ua": "Кліє́нт помі́тив бі́ля ка́си, що впусти́в свій гамане́ць і креди́тну ка́ртку.",
    "uaPron": "kliYENT poMİtıv Bİlya KAsı, şço vpusTIV sviy hamaNETS i kreDITnu KARTku",
    "correctIndex": 4,
    "options": [
      {
        "en": "The customer had noticed at the cashier that he dropped his wallet and credit card.",
        "pron": "dı KAStımır hed NOUtıst et dı keŞİİR det hii drapt hiz VAlıt end KREdıt kaard",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce düşürme eylemi ('had dropped'), sonra fark etme eylemi ('noticed') gerçekleşmiştir."
      },
      {
        "en": "The customer noticed at the cashier that he has dropped his wallet and credit card.",
        "pron": "dı KAStımır NOUtıst et dı keŞİİR det hii hez drapt hiz VAlıt end KREdıt kaard",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki fark etme anından ('noticed') önce gerçekleşen olay için 'has dropped' değil 'had dropped' kullanılır."
      },
      {
        "en": "The customer noticed at the cashier that he had drop his wallet and credit card.",
        "pron": "dı KAStımır NOUtıst et dı keŞİİR det hii hed drap hiz VAlıt end KREdıt kaard",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('drop') değil, 3. hali ('dropped') gelmelidir."
      },
      {
        "en": "The customer had dropped his wallet and credit card in the store yesterday.",
        "pron": "dı KAStımır hed drapt hiz VAlıt end KREdıt kaard in dı stoor YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "The customer noticed at the cashier that he had dropped his wallet and credit card.",
        "pron": "dı KAStımır NOUtıst et dı keŞİİR det hii hed drapt hiz VAlıt end KREdıt kaard",
        "tag": "Cause & Effect (noticed + had V3)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      }
    ],
    "expTR": "Fark etme anından ('noticed') daha önce gerçekleşen düşürme eylemi 'had + V3' ('had dropped') ile ifade edilir.",
    "expEN": "Use 'had + V3' ('had dropped') for the action that occurred before the customer noticed ('noticed') it.",
    "expUA": "Для дії, що відбулася до того, як клієнт це помітив ('noticed'), вживається 'had + V3' ('had dropped')."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Kütüphane ve Proje Raporu (After + had + V3, V2)",
    "tr": "Akrabam kütüphanede raporu kontrol ettikten sonra projeyi müdürle tartıştı.",
    "ua": "Пі́сля то́го як мій ро́дич переві́рив звіт у бібліоте́ці, він обговори́в проє́кт із ме́неджером.",
    "uaPron": "Pİslya TOho yak miy ROdıç pereVİrıv zvit u biblioTEtsi, vin obhovoRIV proYEKT iz MEnejerom",
    "correctIndex": 1,
    "options": [
      {
        "en": "After my relative checked the report at the library, he had discussed the project with the manager.",
        "pron": "AFtır may RElıtıv çekt dı riPOORT et dı LAYbreri, hii hed dıSKAST dı PRAcekt vit dı MEnıcır",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had checked'), ana cümlede ikinci eylem ('discussed') olmalıdır."
      },
      {
        "en": "After my relative had checked the report at the library, he discussed the project with the manager.",
        "pron": "AFtır may RElıtıv hed çekt dı riPOORT et dı LAYbreri, hii dıSKAST dı PRAcekt vit dı MEnıcır",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After my relative had check the report at the library, he discussed the project with the manager.",
        "pron": "AFtır may RElıtıv hed çek dı riPOORT et dı LAYbreri, hii dıSKAST dı PRAcekt vit dı MEnıcır",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('check') değil, 3. hali ('checked') gelmelidir."
      },
      {
        "en": "After my relative has checked the report at the library, he discussed the project with the manager.",
        "pron": "AFtır may RElıtıv hez çekt dı riPOORT et dı LAYbreri, hii dıSKAST dı PRAcekt vit dı MEnıcır",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki tartışmadan ('discussed') önce tamamlanan kontrol için 'has checked' değil 'had checked' kullanılır."
      },
      {
        "en": "My relative had checked the report at the library yesterday afternoon.",
        "pron": "may RElıtıv hed çekt dı riPOORT et dı LAYbreri YEStırdey eftırNUUN",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen kontrol eylemi ('had checked'), ana cümlede ise ikinci eylem ('discussed') kullanılır.",
    "expEN": "Place the earlier check ('had checked') right after 'After', followed by the second action ('discussed').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had checked'), а в головному реченні — друга дія ('discussed')."
  },
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Wh- Sorusu ve Ulaşım (Which + had + Özne + V3 before + V2)",
    "tr": "Otoyolda kaza olmadan önce yerel sakinler hangi otobüsü yakalamıştı?",
    "ua": "На яки́й авто́бус всти́гли місце́ві жи́телі до то́го, як на шосе́ ста́лася ава́рія?",
    "uaPron": "na yaKIY avTObus VSTIHlı misTSEvi JIteli do TOho, yak na şoSE STAlasya aVAriya",
    "correctIndex": 3,
    "options": [
      {
        "en": "Which bus did local residents had caught before the accident happened on the highway?",
        "pron": "viç bas did LOUkıl REzıdınts hed koot biFOOR di EKsıdınt HEpınd on dı HAYvey",
        "tag": "Hatalı Soru Kalıbı",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Kalıbı Hatası: Past Perfect sorusunda 'did' ve 'had' birlikte kullanılmaz; 'Which bus had local residents caught' şeklinde kurulmalıdır."
      },
      {
        "en": "Which bus had local residents catched before the accident happened on the highway?",
        "pron": "viç bas hed LOUkıl REzıdınts keçt biFOOR di EKsıdınt HEpınd on dı HAYvey",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'catch' düzensiz bir fiildir; 3. hali 'catched' değil 'caught' olmalıdır ('had ... caught')."
      },
      {
        "en": "Which bus had local residents caught before the accident had happened on the highway?",
        "pron": "viç bas hed LOUkıl REzıdınts koot biFOOR di EKsıdınt hed HEpınd on dı HAYvey",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('happened') kullanılır."
      },
      {
        "en": "Which bus had local residents caught before the accident happened on the highway?",
        "pron": "viç bas hed LOUkıl REzıdınts koot biFOOR di EKsıdınt HEpınd on dı HAYvey",
        "tag": "Earlier Action (Wh- Sorusu)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "Which bus have local residents caught before the accident happened on the highway?",
        "pron": "viç bas hev LOUkıl REzıdınts koot biFOOR di EKsıdınt HEpınd on dı HAYvey",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Kazadan ('happened') önce gerçekleşen eylem sorulduğu için 'have' değil 'had' kullanılmalıdır."
      }
    ],
    "expTR": "'catch' fiilinin 3. hali 'caught'tur; 'before + V2' yan cümlesiyle birlikte soru sorulurken daha önce gerçekleşen eylem 'Which + isim + had + özne + V3' sırasıyla kurulur.",
    "expEN": "The past participle of 'catch' is 'caught'; form the earlier action in a question using 'Which + noun + had + subject + V3'.",
    "expUA": "Третя форма дієслова 'catch' — 'caught'; раніша дія в питанні утворюється за схемою 'Which + іменник + had + підмет + V3'."
  },
  /* ==========================================================================
     B1 — PAKET 3 (SORULAR: 11–15 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Acil Durum ve Zamanlama (when + V2, had already + V3)",
    "tr": "İtfaiyeci fabrikaya ulaştığında kalabalık çoktan ayrılmıştı.",
    "ua": "Коли́ поже́жник діста́вся фа́брики, на́товп уже́ розійшо́вся.",
    "uaPron": "koLI poJEJnık diSTAVsya FAbrıkı, NAtovp uJE roziyŞOVsya",
    "correctIndex": 2,
    "options": [
      {
        "en": "When the firefighter had reached the factory, the crowd already left.",
        "pron": "ven dı FAYırfaytır hed riiçt dı FEktıri, dı kraud oolREdi left",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan ayrılma eylemine 'had already left', sonra olan ulaşma eylemine 'reached' verilmelidir."
      },
      {
        "en": "When the firefighter reached the factory, the crowd had already leaved.",
        "pron": "ven dı FAYırfaytır riiçt dı FEktıri, dı kraud hed oolREdi liivd",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'leave' düzensiz bir fiildir; 3. hali 'leaved' değil 'left' olmalıdır ('had left')."
      },
      {
        "en": "When the firefighter reached the factory, the crowd had already left.",
        "pron": "ven dı FAYırfaytır riiçt dı FEktıri, dı kraud hed oolREdi left",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When the firefighter reached the factory, the crowd has already left.",
        "pron": "ven dı FAYırfaytır riiçt dı FEktıri, dı kraud hez oolREdi left",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('reached') bittiği için 'has left' değil 'had left' kullanılır."
      },
      {
        "en": "The crowd had already left the factory yesterday afternoon.",
        "pron": "dı kraud hed oolREdi left dı FEktıri YEStırdey eftırNUUN",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "İtfaiyeci fabrikaya ulaşmadan ('reached') daha önce kalabalığın ayrıldığını anlatmak için 'had + V3' ('had already left') kullanılır.",
    "expEN": "Use 'had + V3' ('had already left') to show that the crowd departed before the firefighter reached ('reached') the factory.",
    "expUA": "Щоб показати, що натовп розійшовся до того, як пожежник дістався ('reached') фабрики, вживається 'had + V3' ('had already left')."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - İş Planlaması (had + V3 + before + V2)",
    "tr": "İş arkadaşlarım gelmeden önce patronum programı planlamıştı.",
    "ua": "Мій бос спланува́в гра́фік до то́го, як прийшли́ мої́ коле́ги.",
    "uaPron": "miy bos splanuVAV HRAfik do TOho, yak prıyŞLI moYİ koLEhı",
    "correctIndex": 4,
    "options": [
      {
        "en": "My boss planned the schedule before my colleagues had arrived.",
        "pron": "may bos plend dı SKEcuul biFOOR may KAliigz hed ıRAYVD",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan planlama eylemi 'had planned', sonra olan varış eylemi 'arrived' olmalıdır."
      },
      {
        "en": "My boss had planned the schedule before my colleagues had arrived.",
        "pron": "may bos hed plend dı SKEcuul biFOOR may KAliigz hed ıRAYVD",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('arrived') gelir."
      },
      {
        "en": "My boss has planned the schedule before my colleagues arrived.",
        "pron": "may bos hez plend dı SKEcuul biFOOR may KAliigz ıRAYVD",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'arrived' eyleminden öncesini anlatırken 'has planned' değil 'had planned' kullanılır."
      },
      {
        "en": "My boss had planned the schedule at the office yesterday.",
        "pron": "may bos hed plend dı SKEcuul et di Ofıs YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "My boss had planned the schedule before my colleagues arrived.",
        "pron": "may bos hed plend dı SKEcuul biFOOR may KAliigz ıRAYVD",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('arrived' — V2), ana cümlede ise daha önce biten ilk eylem ('had planned' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('arrived') after 'before' for the second event, and 'had + V3' ('had planned') for the earlier planning.",
    "expUA": "Після 'before' вживається друга дія ('arrived' — V2), а в головному реченні — раніша дія ('had planned')."
  },
  {
    "level": "B1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Şikayet ve Kayıp Makbuz (V2 + because + had + V3)",
    "tr": "Müşteri müdüre şikayette bulundu çünkü makbuzunu kaybetmişti.",
    "ua": "Кліє́нт поска́ржився ме́неджеру, тому́ що загуби́в свій чек.",
    "uaPron": "kliYENT posKARjıvsya MEnejeru, toMU şço zahuBIV sviy çek",
    "correctIndex": 0,
    "options": [
      {
        "en": "The customer complained to the manager because he had lost his receipt.",
        "pron": "dı KAStımır kımPLEYND tu dı MEnıcır biKOZ hii hed lost hiz riSİİT",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "The customer had complained to the manager because he lost his receipt.",
        "pron": "dı KAStımır hed kımPLEYND tu dı MEnıcır biKOZ hii lost hiz riSİİT",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce makbuzu kaybetme eylemi ('had lost'), sonra şikayet etme eylemi ('complained') gerçekleşmiştir."
      },
      {
        "en": "The customer complained to the manager because he has lost his receipt.",
        "pron": "dı KAStımır kımPLEYND tu dı MEnıcır biKOZ hii hez lost hiz riSİİT",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki şikayet anından ('complained') önce gerçekleşen olay için 'has lost' değil 'had lost' kullanılır."
      },
      {
        "en": "The customer complained to the manager because he had lose his receipt.",
        "pron": "dı KAStımır kımPLEYND tu dı MEnıcır biKOZ hii hed luuz hiz riSİİT",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('lose') değil, 3. hali ('lost') gelmelidir."
      },
      {
        "en": "The customer had lost his receipt at the store yesterday.",
        "pron": "dı KAStımır hed lost hiz riSİİT et dı stoor YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Geçmişte şikayet etmesinin ('complained') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had lost') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had lost') to explain the earlier reason why the customer complained.",
    "expUA": "Щоб пояснити ранішу причину минулої дії ('complained'), вживається 'because + had + V3' ('because he had lost')."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Ödünç Alma ve Yağmurlu Hava (After + had + V3, V2)",
    "tr": "İş arkadaşım bir şemsiye ödünç aldıktan sonra yağmurda şehir merkezine yürüdü.",
    "ua": "Пі́сля то́го як моя́ коле́га пози́чила парасо́льку, вона́ пішла́ під доще́м у центр мі́ста.",
    "uaPron": "Pİslya TOho yak moYA koLEha poZIçıla paraSOLku, voNA piŞLA pid doŞÇEM u tsentr MİSta",
    "correctIndex": 3,
    "options": [
      {
        "en": "After my colleague borrowed an umbrella, she had walked downtown in the rain.",
        "pron": "AFtır may KAliig BAroud en amBREla, şii hed vookt DAUNtaun in dı reyn",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had borrowed'), ana cümlede ikinci eylem ('walked') olmalıdır."
      },
      {
        "en": "After my colleague had borrow an umbrella, she walked downtown in the rain.",
        "pron": "AFtır may KAliig hed BArou en amBREla, şii vookt DAUNtaun in dı reyn",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('borrow') değil, 3. hali ('borrowed') gelmelidir."
      },
      {
        "en": "After my colleague has borrowed an umbrella, she walked downtown in the rain.",
        "pron": "AFtır may KAliig hez BAroud en amBREla, şii vookt DAUNtaun in dı reyn",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yürüyüşten ('walked') önce tamamlanan eylem için 'has borrowed' değil 'had borrowed' kullanılır."
      },
      {
        "en": "After my colleague had borrowed an umbrella, she walked downtown in the rain.",
        "pron": "AFtır may KAliig hed BAroud en amBREla, şii vookt DAUNtaun in dı reyn",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My colleague had borrowed an umbrella at the company yesterday.",
        "pron": "may KAliig hed BAroud en amBREla et dı KAMpıni YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen ödünç alma eylemi ('had borrowed'), ana cümlede ise ikinci eylem ('walked') kullanılır.",
    "expEN": "Place the earlier action ('had borrowed') right after 'After', followed by the second action ('walked').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had borrowed'), а в головному реченні — друга дія ('walked')."
  },
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Wh- Sorusu ve Fatura Gönderimi (Where had + Özne + V3 before + V2)",
    "tr": "Toplantı başlamadan önce ortağım faturayı nereye göndermişti?",
    "ua": "Куди́ мій партне́р надісла́в раху́нок до то́го, як почала́ся зу́стріч?",
    "uaPron": "kuDI miy partNER nadisLAV raHUnok do TOho, yak poçaLAsya ZUStriç",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where did my partner had sent the bill before the meeting started?",
        "pron": "veer did may PAARTnır hed sent dı bil biFOOR dı Mİİting STAARtıd",
        "tag": "Hatalı Soru Kalıbı",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Kalıbı Hatası: Past Perfect sorusunda 'did' ve 'had' birlikte kullanılmaz; 'Where had my partner sent' şeklinde kurulmalıdır."
      },
      {
        "en": "Where had my partner sent the bill before the meeting started?",
        "pron": "veer hed may PAARTnır sent dı bil biFOOR dı Mİİting STAARtıd",
        "tag": "Earlier Action (Wh- Sorusu)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "Where had my partner send the bill before the meeting started?",
        "pron": "veer hed may PAARTnır send dı bil biFOOR dı Mİİting STAARtıd",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('send') değil, 3. hali olan 'sent' gelmelidir."
      },
      {
        "en": "Where had my partner sent the bill before the meeting had started?",
        "pron": "veer hed may PAARTnır sent dı bil biFOOR dı Mİİting hed STAARtıd",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('started') kullanılır."
      },
      {
        "en": "Where has my partner sent the bill before the meeting started?",
        "pron": "veer hez may PAARTnır sent dı bil biFOOR dı Mİİting STAARtıd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Toplantı başlamadan ('started') önce yapılan gönderim sorulduğu için 'has' değil 'had' kullanılmalıdır."
      }
    ],
    "expTR": "'send' fiilinin 3. hali 'sent'tir; 'before + V2' yan cümlesiyle birlikte soru sorulurken daha önce gerçekleşen eylem 'Where + had + özne + V3' sırasıyla kurulur.",
    "expEN": "The past participle of 'send' is 'sent'; form the earlier action in a question using 'Where + had + subject + V3'.",
    "expUA": "Третя форма дієслова 'send' — 'sent'; раніша дія в питанні утворюється за схемою 'Where + had + підмет + V3'."
  },
  /* ==========================================================================
     B1 — PAKET 4 (SORULAR: 16–20 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Spor ve Organizasyon (when + V2, had already + V3)",
    "tr": "Gençler yüzme havuzuna ulaştığında antrenör antrenmanı çoktan organize etmişti.",
    "ua": "Коли́ мо́лодь діста́лася басе́йну, тре́нер уже́ організува́в тренува́ння.",
    "uaPron": "koLI MOlod diSTAlasya baSEYnu, TREner uJE orhanizuVAV trenuVANnya",
    "correctIndex": 4,
    "options": [
      {
        "en": "When young people had reached the swimming pool, the coach already organized the practice.",
        "pron": "ven yang Pİİpıl hed riiçt dı SVİming puul, dı kouç oolREdi OORgınayzd dı PREKtıs",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan organizasyon eylemine 'had already organized', sonra olan ulaşma eylemine 'reached' verilmelidir."
      },
      {
        "en": "When young people reached the swimming pool, the coach had already organize the practice.",
        "pron": "ven yang Pİİpıl riiçt dı SVİming puul, dı kouç hed oolREdi OORgınayz dı PREKtıs",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('organize') değil, 3. hali ('organized') gelmelidir."
      },
      {
        "en": "When young people reached the swimming pool, the coach has already organized the practice.",
        "pron": "ven yang Pİİpıl riiçt dı SVİming puul, dı kouç hez oolREdi OORgınayzd dı PREKtıs",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('reached') bittiği için 'has organized' değil 'had organized' kullanılır."
      },
      {
        "en": "The coach had already organized the practice at the swimming pool yesterday.",
        "pron": "dı kouç hed oolREdi OORgınayzd dı PREKtıs et dı SVİming puul YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "When young people reached the swimming pool, the coach had already organized the practice.",
        "pron": "ven yang Pİİpıl riiçt dı SVİming puul, dı kouç hed oolREdi OORgınayzd dı PREKtıs",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      }
    ],
    "expTR": "Gençler yüzme havuzuna ulaşmadan ('reached') daha önce antrenörün antrenmanı organize ettiğini anlatmak için 'had + V3' ('had already organized') kullanılır.",
    "expEN": "Use 'had + V3' ('had already organized') to show that the coach organized the practice before young people reached ('reached') the swimming pool.",
    "expUA": "Щоб показати, що тренер організував тренування до того, як молодь дісталася ('reached') басейну, вживається 'had + V3' ('had already organized')."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Yolculuk Kontrolü (had + V3 + before + V2)",
    "tr": "Yolcu otobüsü kaçırmadan önce pasaportunu ve anahtarlarını kontrol etmişti.",
    "ua": "Пасажи́р переві́рив свій па́спорт і ключі́ до то́го, як запізни́вся на авто́бус.",
    "uaPron": "pasaJIR pereVİrıv sviy PASport i klyuÇİ do TOho, yak zapizNIVsya na avTObus",
    "correctIndex": 1,
    "options": [
      {
        "en": "The passenger checked his passport and keys before he had missed the bus.",
        "pron": "dı PEsıncır çekt hiz PESport end kiiz biFOOR hii hed mist dı bas",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan kontrol eylemi 'had checked', sonra olan otobüsü kaçırma eylemi 'missed' olmalıdır."
      },
      {
        "en": "The passenger had checked his passport and keys before he missed the bus.",
        "pron": "dı PEsıncır hed çekt hiz PESport end kiiz biFOOR hii mist dı bas",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "The passenger had checked his passport and keys before he had missed the bus.",
        "pron": "dı PEsıncır hed çekt hiz PESport end kiiz biFOOR hii hed mist dı bas",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('missed') gelir."
      },
      {
        "en": "The passenger has checked his passport and keys before he missed the bus.",
        "pron": "dı PEsıncır hez çekt hiz PESport end kiiz biFOOR hii mist dı bas",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'missed' eyleminden öncesini anlatırken 'has checked' değil 'had checked' kullanılır."
      },
      {
        "en": "The passenger had checked his passport and keys at the airport yesterday.",
        "pron": "dı PEsıncır hed çekt hiz PESport end kiiz et di EERport YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('missed' — V2), ana cümlede ise daha önce biten ilk eylem ('had checked' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('missed') after 'before' for the second event, and 'had + V3' ('had checked') for the earlier check.",
    "expUA": "Після 'before' вживається друга дія ('missed' — V2), а в головному реченні — раніша дія ('had checked')."
  },
  {
    "level": "B1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Özür ve Hata (V2 + because + had + V3)",
    "tr": "İş arkadaşım özür diledi çünkü bir hata yapmıştı.",
    "ua": "Мій коле́га ви́бачився, тому́ що зроби́в поми́лку.",
    "uaPron": "miy koLEha VIbaçıvsya, toMU şço zroBIV poMILku",
    "correctIndex": 2,
    "options": [
      {
        "en": "My coworker had apologized because he made a mistake.",
        "pron": "may KOUvörkır hed ıPAlıcayzd biKOZ hii meyd a mıSTEYK",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce hata yapma eylemi ('had made'), sonra özür dileme eylemi ('apologized') gerçekleşmiştir."
      },
      {
        "en": "My coworker apologized because he has made a mistake.",
        "pron": "may KOUvörkır ıPAlıcayzd biKOZ hii hez meyd a mıSTEYK",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki özür dileme anından ('apologized') önce gerçekleşen hata için 'has made' değil 'had made' kullanılır."
      },
      {
        "en": "My coworker apologized because he had made a mistake.",
        "pron": "may KOUvörkır ıPAlıcayzd biKOZ hii hed meyd a mıSTEYK",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "My coworker apologized because he had make a mistake.",
        "pron": "may KOUvörkır ıPAlıcayzd biKOZ hii hed meyk a mıSTEYK",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('make') değil, 3. hali ('made') gelmelidir."
      },
      {
        "en": "My coworker had made a mistake at the office yesterday.",
        "pron": "may KOUvörkır hed meyd a mıSTEYK et di Ofıs YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'make' fiilinin 3. hali 'made'dir; geçmişte özür dilemesinin ('apologized') daha önce gerçekleşen sebebini anlatmak için 'because he had made' kullanılır.",
    "expEN": "The past participle of 'make' is 'made'; use 'because he had made' to explain the earlier reason why your coworker apologized.",
    "expUA": "Третя форма дієслова 'make' — 'made'; щоб пояснити ранішу причину вибачення ('apologized'), вживається 'because he had made'."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Boyama ve Proje Tartışması (After + had + V3, V2)",
    "tr": "Gönüllüler evi boyadıktan sonra yerel sakinlerle projeyi tartıştı.",
    "ua": "Пі́сля то́го як волонте́ри пофарбува́ли буди́нок, вони́ обговори́ли проє́кт із місце́вими жи́телями.",
    "uaPron": "Pİslya TOho yak volonTErı pofarbuVAlı buDInok, voNI obhovoRIlı proYEKT iz misTSEvımı JItelyamı",
    "correctIndex": 0,
    "options": [
      {
        "en": "After the volunteers had painted the house, they discussed the project with local residents.",
        "pron": "AFtır dı valınTİİRZ hed PEYNtıd dı haus, dey dıSKAST dı PRAcekt vit LOUkıl REzıdınts",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After the volunteers painted the house, they had discussed the project with local residents.",
        "pron": "AFtır dı valınTİİRZ PEYNtıd dı haus, dey hed dıSKAST dı PRAcekt vit LOUkıl REzıdınts",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had painted'), ana cümlede ikinci eylem ('discussed') olmalıdır."
      },
      {
        "en": "After the volunteers had paint the house, they discussed the project with local residents.",
        "pron": "AFtır dı valınTİİRZ hed peynt dı haus, dey dıSKAST dı PRAcekt vit LOUkıl REzıdınts",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('paint') değil, 3. hali ('painted') gelmelidir."
      },
      {
        "en": "After the volunteers have painted the house, they discussed the project with local residents.",
        "pron": "AFtır dı valınTİİRZ hev PEYNtıd dı haus, dey dıSKAST dı PRAcekt vit LOUkıl REzıdınts",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki tartışmadan ('discussed') önce tamamlanan boyama eylemi için 'has/have painted' değil 'had painted' kullanılır."
      },
      {
        "en": "The volunteers had painted the house in the neighborhood yesterday.",
        "pron": "dı valınTİİRZ hed PEYNtıd dı haus in dı NEYbırhud YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen boyama eylemi ('had painted'), ana cümlede ise ikinci eylem ('discussed') kullanılır.",
    "expEN": "Place the earlier action ('had painted') right after 'After', followed by the second action ('discussed').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had painted'), а в головному реченні — друга дія ('discussed')."
  },
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Kütüphane ve Ödünç Verme (By the time + V2, had already + V3)",
    "tr": "Arkadaşım kütüphaneye ulaştığında akrabam el fenerini çoktan ödünç vermişti.",
    "ua": "На той час, як мій друг діста́вся бібліоте́ки, мій ро́дич уже́ пози́чив ліхта́рик.",
    "uaPron": "na toy ças, yak miy druh diSTAVsya biblioTEkı, miy ROdıç uJE poZIçıv lihTArık",
    "correctIndex": 3,
    "options": [
      {
        "en": "By the time my friend had reached the library, my relative already lent the flashlight.",
        "pron": "bay dı taym may frend hed riiçt dı LAYbreri, may RElıtıv oolREdi lent dı FLEŞlayt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'By the time' yan cümlesinde Past Simple ('reached'), ana cümlede ise 'had already lent' kullanılmalıdır."
      },
      {
        "en": "By the time my friend reached the library, my relative had already lend the flashlight.",
        "pron": "bay dı taym may frend riiçt dı LAYbreri, may RElıtıv hed oolREdi lend dı FLEŞlayt",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'lend' düzensiz bir fiildir; 3. hali 'lend' değil 'lent' olmalıdır ('had lent')."
      },
      {
        "en": "By the time my friend reached the library, my relative has already lent the flashlight.",
        "pron": "bay dı taym may frend riiçt dı LAYbreri, may RElıtıv hez oolREdi lent dı FLEŞlayt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki varış anından ('reached') önce tamamlanan eylem için 'has lent' değil 'had lent' kullanılır."
      },
      {
        "en": "By the time my friend reached the library, my relative had already lent the flashlight.",
        "pron": "bay dı taym may frend riiçt dı LAYbreri, may RElıtıv hed oolREdi lent dı FLEŞlayt",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "By the time my friend had reached the library, my relative had already lent the flashlight.",
        "pron": "bay dı taym may frend hed riiçt dı LAYbreri, may RElıtıv hed oolREdi lent dı FLEŞlayt",
        "tag": "'before' / 'by the time' Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'By the time' bağlacından hemen sonra 'had + V3' değil, Past Simple ('reached') gelir."
      }
    ],
    "expTR": "'lend' fiilinin 3. hali 'lent'tir; 'By the time + V2' kalıbı ana cümlede daha önce tamamlanmış olan 'had already lent' ile kullanılır.",
    "expEN": "The past participle of 'lend' is 'lent'; 'By the time + V2' ('reached') pairs with 'had already lent' for the earlier action.",
    "expUA": "Третя форма дієслова 'lend' — 'lent'; конструкція 'By the time + V2' ('reached') поєднується з 'had already lent'."
  },
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Mağaza ve İnternet Bağlantısı (when + V2, had not + V3 + yet)",
    "tr": "Müşteriler mağazaya geldiğinde kasiyer henüz internet bağlantısını onarmamıştı.",
    "ua": "Коли́ кліє́нти прийшли́ до магази́ну, каси́р ще не відремонтува́в інтерне́т-з'є́днання.",
    "uaPron": "koLI kliYENtı prıyŞLI do mahaZInu, kaSIR şçe ne vidremontuVAV interNET-zyedNANnya",
    "correctIndex": 1,
    "options": [
      {
        "en": "When the customers had come to the store, the cashier did not repair the internet connection yet.",
        "pron": "ven dı KAStımırz hed kam tu dı stoor, dı keŞİİR did nat riPEER di İNtırnet kıNEKşın yet",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Müşterilerin gelişi Past Simple ('came'), o ana kadar tamamlanmamış onarım ise 'had not repaired' olmalıdır."
      },
      {
        "en": "When the customers came to the store, the cashier had not repaired the internet connection yet.",
        "pron": "ven dı KAStımırz keym tu dı stoor, dı keŞİİR hed nat riPEERD di İNtırnet kıNEKşın yet",
        "tag": "Earlier Action (had not + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "When the customers came to the store, the cashier had not repair the internet connection yet.",
        "pron": "ven dı KAStımırz keym tu dı stoor, dı keŞİİR hed nat riPEER di İNtırnet kıNEKşın yet",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had not' yardımcı fiilinden sonra fiilin yalın hali ('repair') değil, 3. hali ('repaired') gelmelidir."
      },
      {
        "en": "When the customers came to the store, the cashier has not repaired the internet connection yet.",
        "pron": "ven dı KAStımırz keym tu dı stoor, dı keŞİİR hez nat riPEERD di İNtırnet kıNEKşın yet",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') yaşandığı için 'has not repaired' değil 'had not repaired' kullanılır."
      },
      {
        "en": "The cashier had not repaired the internet connection at the store yesterday.",
        "pron": "dı keŞİİR hed nat riPEERD di İNtırnet kıNEKşın et dı stoor YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Müşteriler mağazaya geldiği ana ('came') kadar henüz tamamlanmamış olan eylemi anlatmak için 'had not + V3 + yet' ('had not repaired ... yet') kullanılır.",
    "expEN": "Use 'had not + V3 + yet' ('had not repaired ... yet') for an action still incomplete when the customers arrived ('came').",
    "expUA": "Для дії, яка ще не завершилася до приходу клієнтів ('came'), вживається 'had not + V3 + yet' ('had not repaired ... yet')."
  },
  /* ==========================================================================
     B1 — PAKET 7 (SORULAR: 31–35 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Koşu Pisti ve Enerji (when + V2, had already + V3)",
    "tr": "Antrenör koşu pistine vardığında takım arkadaşlarım enerjilerini çoktan harcamıştı.",
    "ua": "Коли́ тре́нер прибу́в на бігову́ дорі́жку, мої́ това́риші по кома́нді вже ви́тратили свою́ ене́ргію.",
    "uaPron": "koLI TREner prıBUv na bihoVU doRİJku, moYİ toVArişi po koMANdi vje VItratılı svoYU eNERhiyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "When the coach had arrived at the running track, my teammates already spent their energy.",
        "pron": "ven dı kouç hed ıRAYVD et dı RAning trek, may TİİMmeyts oolREdi spent deır ENırci",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan enerji harcama eylemine 'had already spent', sonra olan varışa 'arrived' verilmelidir."
      },
      {
        "en": "When the coach arrived at the running track, my teammates had already spend their energy.",
        "pron": "ven dı kouç ıRAYVD et dı RAning trek, may TİİMmeyts hed oolREdi spend deır ENırci",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'spend' düzensiz bir fiildir; 3. hali 'spend' değil 'spent' olmalıdır ('had spent')."
      },
      {
        "en": "When the coach arrived at the running track, my teammates have already spent their energy.",
        "pron": "ven dı kouç ıRAYVD et dı RAning trek, may TİİMmeyts hev oolREdi spent deır ENırci",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('arrived') bittiği için 'have spent' değil 'had spent' kullanılır."
      },
      {
        "en": "My teammates had already spent their energy at the running track yesterday.",
        "pron": "may TİİMmeyts hed oolREdi spent deır ENırci et dı RAning trek YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "When the coach arrived at the running track, my teammates had already spent their energy.",
        "pron": "ven dı kouç ıRAYVD et dı RAning trek, may TİİMmeyts hed oolREdi spent deır ENırci",
        "tag": "Earlier Action (had + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      }
    ],
    "expTR": "'spend' fiilinin 3. hali 'spent'tir; antrenör koşu pistine varmadan ('arrived') daha önce enerjinin harcandığını anlatmak için 'had already spent' kullanılır.",
    "expEN": "The past participle of 'spend' is 'spent'; use 'had already spent' for the energy used before the coach arrived ('arrived').",
    "expUA": "Третя форма дієслова 'spend' — 'spent'; для дії, що завершилася до приходу тренера ('arrived'), вживається 'had already spent'."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Banka Hesabı ve Sıra Bekleme (had + V3 + before + V2)",
    "tr": "Müşteri sırada durmadan önce banka hesabını kontrol etmişti.",
    "ua": "Кліє́нтка переві́рила свій ба́нківський раху́нок до то́го, як ста́ла в че́ргу.",
    "uaPron": "kliYENTka pereVİrıla sviy BANkivskıy raHUnok do TOho, yak STAla v ÇERhu",
    "correctIndex": 2,
    "options": [
      {
        "en": "The customer checked her bank account before she had stood in the line.",
        "pron": "dı KAStımır çekt hör benk ıKAUNT biFOOR şii hed stud in dı layn",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan kontrol eylemi 'had checked', sonra olan sırada durma eylemi 'stood' olmalıdır."
      },
      {
        "en": "The customer had check her bank account before she stood in the line.",
        "pron": "dı KAStımır hed çek hör benk ıKAUNT biFOOR şii stud in dı layn",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('check') değil, 3. hali ('checked') gelmelidir."
      },
      {
        "en": "The customer had checked her bank account before she stood in the line.",
        "pron": "dı KAStımır hed çekt hör benk ıKAUNT biFOOR şii stud in dı layn",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "The customer had checked her bank account before she had stood in the line.",
        "pron": "dı KAStımır hed çekt hör benk ıKAUNT biFOOR şii hed stud in dı layn",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('stood') gelir."
      },
      {
        "en": "The customer has checked her bank account before she stood in the line.",
        "pron": "dı KAStımır hez çekt hör benk ıKAUNT biFOOR şii stud in dı layn",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'stood' eyleminden öncesini anlatırken 'has checked' değil 'had checked' kullanılır."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('stood' — V2), ana cümlede ise daha önce biten ilk eylem ('had checked' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('stood') after 'before' for the second event, and 'had + V3' ('had checked') for the earlier check.",
    "expUA": "Після 'before' вживається друга дія ('stood' — V2), а в головному реченні — раніша дія ('had checked')."
  },
  {
    "level": "B1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Güven ve Mahalle Yardımı (V2 + because + had + V3)",
    "tr": "Yerel sakinler itfaiyeciye güvendi çünkü o mahalledeki kalabalığa yardım etmişti.",
    "ua": "Місце́ві жи́телі довіря́ли поже́жнику, тому́ що він допомі́г на́товпу в райо́ні.",
    "uaPron": "misTSEvi JIteli doviRYAlı poJEJnıku, toMU şço vin dopoMİH NAtovpu v raYOni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Local residents trusted the firefighter because he had helped the crowd in the neighborhood.",
        "pron": "LOUkıl REzıdınts TRAStıd dı FAYırfaytır biKOZ hii hed helpt dı kraud in dı NEYbırhud",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "Local residents had trusted the firefighter because he helped the crowd in the neighborhood.",
        "pron": "LOUkıl REzıdınts hed TRAStıd dı FAYırfaytır biKOZ hii helpt dı kraud in dı NEYbırhud",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yardım etme eylemi ('had helped'), sonra güven duyma eylemi ('trusted') gerçekleşmiştir."
      },
      {
        "en": "Local residents trusted the firefighter because he has helped the crowd in the neighborhood.",
        "pron": "LOUkıl REzıdınts TRAStıd dı FAYırfaytır biKOZ hii hez helpt dı kraud in dı NEYbırhud",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki güven duyma anından ('trusted') önce gerçekleşen yardım için 'has helped' değil 'had helped' kullanılır."
      },
      {
        "en": "Local residents trusted the firefighter because he had help the crowd in the neighborhood.",
        "pron": "LOUkıl REzıdınts TRAStıd dı FAYırfaytır biKOZ hii hed help dı kraud in dı NEYbırhud",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('help') değil, 3. hali ('helped') gelmelidir."
      },
      {
        "en": "The firefighter had helped the crowd in the neighborhood yesterday.",
        "pron": "dı FAYırfaytır hed helpt dı kraud in dı NEYbırhud YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Yerel sakinlerin geçmişte güven duymasının ('trusted') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had helped') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had helped') to explain the earlier reason why local residents trusted the firefighter.",
    "expUA": "Щоб пояснити ранішу причину довіри ('trusted'), вживається 'because + had + V3' ('because he had helped')."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Gecikme Nedeni ve Sözleşme (After + had + V3, V2)",
    "tr": "İş arkadaşım gecikmenin nedenini açıkladıktan sonra müdür sözleşme üzerinde anlaştı.",
    "ua": "Пі́сля то́го як мій коле́га поясни́в причи́ну затри́мки, ме́неджер пого́дився що́до контра́кту.",
    "uaPron": "Pİslya TOho yak miy koLEha poYASnıv prıÇInu zaTRIMkı, MEnejer poHOdıvsya ŞÇOdo konTRAKtu",
    "correctIndex": 3,
    "options": [
      {
        "en": "After my coworker explained the reason for the delay, the manager had agreed on the contract.",
        "pron": "AFtır may KOUvörkır ikSPLEYND dı Rİİzın foor dı diLEY, dı MEnıcır hed ıGRİİD on dı KANtrekt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had explained'), ana cümlede ikinci eylem ('agreed') olmalıdır."
      },
      {
        "en": "After my coworker had explain the reason for the delay, the manager agreed on the contract.",
        "pron": "AFtır may KOUvörkır hed ikSPLEYN dı Rİİzın foor dı diLEY, dı MEnıcır ıGRİİD on dı KANtrekt",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('explain') değil, 3. hali ('explained') gelmelidir."
      },
      {
        "en": "After my coworker has explained the reason for the delay, the manager agreed on the contract.",
        "pron": "AFtır may KOUvörkır hez ikSPLEYND dı Rİİzın foor dı diLEY, dı MEnıcır ıGRİİD on dı KANtrekt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki anlaşmadan ('agreed') önce tamamlanan açıklama için 'has explained' değil 'had explained' kullanılır."
      },
      {
        "en": "After my coworker had explained the reason for the delay, the manager agreed on the contract.",
        "pron": "AFtır may KOUvörkır hed ikSPLEYND dı Rİİzın foor dı diLEY, dı MEnıcır ıGRİİD on dı KANtrekt",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My coworker had explained the reason for the delay at the meeting yesterday.",
        "pron": "may KOUvörkır hed ikSPLEYND dı Rİİzın foor dı diLEY et dı Mİİting YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen açıklama eylemi ('had explained'), ana cümlede ise ikinci eylem ('agreed') kullanılır.",
    "expEN": "Place the earlier explanation ('had explained') right after 'After', followed by the second action ('agreed').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had explained'), а в головному реченні — друга дія ('agreed')."
  },
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Wh- Miktar Sorusu ve Kazanç (How much money had + Özne + V3 before + V2)",
    "tr": "Ortağım dizüstü bilgisayarı satın almadan önce ne kadar para kazanmıştı?",
    "ua": "Скі́льки гро́шей зароби́в мій партне́р до то́го, як купи́в ноутбу́к?",
    "uaPron": "SKİLkı HROşey zaroBIV miy partNER do TOho, yak kuPIV noutBUK",
    "correctIndex": 1,
    "options": [
      {
        "en": "How much money did my partner had earned before he bought the laptop?",
        "pron": "hau maç MAni did may PAARTnır hed örnd biFOOR hii boot dı LEPtap",
        "tag": "Hatalı Soru Kalıbı",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Kalıbı Hatası: Past Perfect sorusunda 'did' ve 'had' birlikte kullanılmaz; 'How much money had my partner earned' şeklinde kurulmalıdır."
      },
      {
        "en": "How much money had my partner earned before he bought the laptop?",
        "pron": "hau maç MAni hed may PAARTnır örnd biFOOR hii boot dı LEPtap",
        "tag": "Earlier Action (Wh- Sorusu)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "How much money had my partner earn before he bought the laptop?",
        "pron": "hau maç MAni hed may PAARTnır örn biFOOR hii boot dı LEPtap",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('earn') değil, 3. hali ('earned') gelmelidir."
      },
      {
        "en": "How much money had my partner earned before he had bought the laptop?",
        "pron": "hau maç MAni hed may PAARTnır örnd biFOOR hii hed boot dı LEPtap",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('bought') kullanılır."
      },
      {
        "en": "How much money has my partner earned before he bought the laptop?",
        "pron": "hau maç MAni hez may PAARTnır örnd biFOOR hii boot dı LEPtap",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Satın alma anından ('bought') önce kazanılan miktar sorulduğu için 'has' değil 'had' kullanılmalıdır."
      }
    ],
    "expTR": "'before + V2' yan cümlesiyle birlikte miktar sorulurken daha önce gerçekleşen kazanç eylemi 'How much money + had + özne + V3' sırasıyla kurulur.",
    "expEN": "When asking about an earlier amount before 'before + V2', use 'How much money + had + subject + V3'.",
    "expUA": "У питанні про кількість грошей до 'before + V2' вживається схема 'How much money + had + підмет + V3'."
  },
  /* ==========================================================================
     B1 — PAKET 8 (SORULAR: 36–40 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - İlk Deneyim ve Düzensiz Fiil (Before + V2, had never + V3)",
    "tr": "Akrabam şirketi ziyaret etmeden önce programı hiç görmemişti.",
    "ua": "До то́го, як моя́ ро́дичка відві́дала компа́нію, вона́ ніко́ли не ба́чила гра́фік.",
    "uaPron": "do TOho, yak moYA ROdıçka vidVİdala komPAniyu, voNA niKOlI ne BAçıla HRAfik",
    "correctIndex": 2,
    "options": [
      {
        "en": "Before my relative had visited the company, she never saw the schedule.",
        "pron": "biFOOR may RElıtıv hed Vİzıtıd dı KAMpıni, şii NEvır soo dı SKEcuul",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Ziyaretten ('visited') önceki deneyim 'had never seen', 'Before' sonrası ise 'visited' olmalıdır."
      },
      {
        "en": "Before my relative visited the company, she had never saw the schedule.",
        "pron": "biFOOR may RElıtıv Vİzıtıd dı KAMpıni, şii hed NEvır soo dı SKEcuul",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'see' fiilinin 2. hali 'saw' değil, 3. hali olan 'seen' kullanılmalıdır ('had never seen')."
      },
      {
        "en": "Before my relative visited the company, she had never seen the schedule.",
        "pron": "biFOOR may RElıtıv Vİzıtıd dı KAMpıni, şii hed NEvır siin dı SKEcuul",
        "tag": "Earlier Action (had never + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "Before my relative visited the company, she has never seen the schedule.",
        "pron": "biFOOR may RElıtıv Vİzıtıd dı KAMpıni, şii hez NEvır siin dı SKEcuul",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki ziyaretten ('visited') önceki deneyimi anlatırken 'has never seen' değil 'had never seen' kullanılır."
      },
      {
        "en": "My relative had never seen the schedule at the office yesterday.",
        "pron": "may RElıtıv hed NEvır siin dı SKEcuul et di Ofıs YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'see' fiilinin 2. hali 'saw', 3. hali 'seen'dir; geçmişteki bir olaydan ('visited') önceki ilk deneyimleri anlatmak için 'had never seen' kullanılır.",
    "expEN": "The past participle of 'see' is 'seen'; use 'had never seen' for an experience that had not happened before a past visit ('visited').",
    "expUA": "Третя форма дієслова 'see' — 'seen'; для досвіду, якого не було до візиту в минулому ('visited'), вживається 'had never seen'."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Ekipman Taşıma ve Köprü Geçişi (had + V3 + before + V2)",
    "tr": "Biz köprüyü geçmeden önce gönüllü el fenerini ve pili taşımıştı.",
    "ua": "Волонте́р ніс ліхта́рик і батаре́ю до то́го, як ми перетну́ли міст.",
    "uaPron": "volonTER nis lihTArık i bataREyu do TOho, yak mı peretNUlı mist",
    "correctIndex": 0,
    "options": [
      {
        "en": "The volunteer had carried the flashlight and battery before we crossed the bridge.",
        "pron": "dı valınTİİR hed KEriid dı FLEŞlayt end BEtıri biFOOR vii krost dı bric",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "The volunteer had carried the flashlight and battery before we had crossed the bridge.",
        "pron": "dı valınTİİR hed KEriid dı FLEŞlayt end BEtıri biFOOR vii hed krost dı bric",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('crossed') gelir."
      },
      {
        "en": "The volunteer carried the flashlight and battery before we had crossed the bridge.",
        "pron": "dı valınTİİR KEriid dı FLEŞlayt end BEtıri biFOOR vii hed krost dı bric",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan taşıma eylemi 'had carried', sonra olan köprüyü geçme eylemi 'crossed' olmalıdır."
      },
      {
        "en": "The volunteer has carried the flashlight and battery before we crossed the bridge.",
        "pron": "dı valınTİİR hez KEriid dı FLEŞlayt end BEtıri biFOOR vii krost dı bric",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'crossed' eyleminden öncesini anlatırken 'has carried' değil 'had carried' kullanılır."
      },
      {
        "en": "The volunteer had carried the flashlight and battery in the neighborhood yesterday.",
        "pron": "dı valınTİİR hed KEriid dı FLEŞlayt end BEtıri in dı NEYbırhud YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('crossed' — V2), ana cümlede ise daha önce biten ilk eylem ('had carried' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('crossed') after 'before' for the second event, and 'had + V3' ('had carried') for the earlier action.",
    "expUA": "Після 'before' вживається друга дія ('crossed' — V2), а в головному реченні — раніша дія ('had carried')."
  },
  {
    "level": "B1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Fark Etme ve Anahtarlar (noticed + that + had + V3)",
    "tr": "Tamirci birisinin anahtarları bisikletin üzerine düşürdüğünü fark etti.",
    "ua": "Меха́нік помі́тив, що хтось упусти́в ключі́ на велосипе́д.",
    "uaPron": "meHAnik poMİtıv, şço htos upusTIV klyuÇİ na velosıPED",
    "correctIndex": 4,
    "options": [
      {
        "en": "The mechanic had noticed that someone dropped the keys on the bicycle.",
        "pron": "dı mıKEnik hed NOUtıst det SAMvan drapt dı kiiz on dı BAYsıkıl",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce düşürme eylemi ('had dropped'), sonra fark etme eylemi ('noticed') gerçekleşmiştir."
      },
      {
        "en": "The mechanic noticed that someone has dropped the keys on the bicycle.",
        "pron": "dı mıKEnik NOUtıst det SAMvan hez drapt dı kiiz on dı BAYsıkıl",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki fark etme anından ('noticed') önce gerçekleşen olay için 'has dropped' değil 'had dropped' kullanılır."
      },
      {
        "en": "The mechanic noticed that someone had drop the keys on the bicycle.",
        "pron": "dı mıKEnik NOUtıst det SAMvan hed drap dı kiiz on dı BAYsıkıl",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('drop') değil, 3. hali ('dropped') gelmelidir."
      },
      {
        "en": "Someone had dropped the keys on the bicycle in the street yesterday.",
        "pron": "SAMvan hed drapt dı kiiz on dı BAYsıkıl in dı striit YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "The mechanic noticed that someone had dropped the keys on the bicycle.",
        "pron": "dı mıKEnik NOUtıst det SAMvan hed drapt dı kiiz on dı BAYsıkıl",
        "tag": "Cause & Effect (noticed + had V3)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      }
    ],
    "expTR": "Fark etme anından ('noticed') daha önce gerçekleşen düşürme eylemi 'had + V3' ('had dropped') ile ifade edilir.",
    "expEN": "Use 'had + V3' ('had dropped') for the action that happened before the mechanic noticed ('noticed') it.",
    "expUA": "Для дії, що відбулася до того, як механік це помітив ('noticed'), вживається 'had + V3' ('had dropped')."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Seçenek Önerisi ve Proje Kararı (After + had + V3, V2)",
    "tr": "Patronum bir seçenek önerdikten sonra ortaklar proje üzerinde karar verdi.",
    "ua": "Пі́сля то́го як мій бос запропонува́в ви́бір, партне́ри ухвали́ли рі́шення що́до проє́кту.",
    "uaPron": "Pİslya TOho yak miy bos zaproponuVAV VIbir, partNErı uhvaLIlı Rİşennya ŞÇOdo proYEKtu",
    "correctIndex": 1,
    "options": [
      {
        "en": "After my boss suggested a choice, the partners had decided on the project.",
        "pron": "AFtır may bos sıCEStıd a çoys, dı PAARTnırz hed diSAYdıd on dı PRAcekt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had suggested'), ana cümlede ikinci eylem ('decided') olmalıdır."
      },
      {
        "en": "After my boss had suggested a choice, the partners decided on the project.",
        "pron": "AFtır may bos hed sıCEStıd a çoys, dı PAARTnırz diSAYdıd on dı PRAcekt",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After my boss had suggest a choice, the partners decided on the project.",
        "pron": "AFtır may bos hed sıCEST a çoys, dı PAARTnırz diSAYdıd on dı PRAcekt",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' yardımcı fiilinden sonra fiilin yalın hali ('suggest') değil, 3. hali ('suggested') gelmelidir."
      },
      {
        "en": "After my boss has suggested a choice, the partners decided on the project.",
        "pron": "AFtır may bos hez sıCEStıd a çoys, dı PAARTnırz diSAYdıd on dı PRAcekt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki karardan ('decided') önce tamamlanan öneri için 'has suggested' değil 'had suggested' kullanılır."
      },
      {
        "en": "My boss had suggested a choice at the company meeting yesterday.",
        "pron": "may bos hed sıCEStıd a çoys et dı KAMpıni Mİİting YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen öneri eylemi ('had suggested'), ana cümlede ise ikinci eylem ('decided') kullanılır.",
    "expEN": "Place the earlier suggestion ('had suggested') right after 'After', followed by the second action ('decided').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had suggested'), а в головному реченні — друга дія ('decided')."
  },
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Wh- Sorusu ve Spor Salonu Gelişimi (What had + Özne + V3 before + V2)",
    "tr": "Gençler yarışmadan önce spor salonunda neleri geliştirmişti?",
    "ua": "Що мо́лодь покра́щила в спортза́лі до то́го, як змага́лася?",
    "uaPron": "şço MOlod pokRAşçıla v sportZAli do TOho, yak zmaHAlasya",
    "correctIndex": 3,
    "options": [
      {
        "en": "What did young people had improved at the gym before they competed?",
        "pron": "vat did yang Pİİpıl hed imPRUUVD et dı cim biFOOR dey kımPİİtıd",
        "tag": "Hatalı Soru Kalıbı",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Kalıbı Hatası: Past Perfect sorusunda 'did' ve 'had' birlikte kullanılmaz; 'What had young people improved' şeklinde kurulmalıdır."
      },
      {
        "en": "What had young people improve at the gym before they competed?",
        "pron": "vat hed yang Pİİpıl imPRUUV et dı cim biFOOR dey kımPİİtıd",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' yardımcı fiilinden sonra fiilin yalın hali ('improve') değil, 3. hali ('improved') gelmelidir."
      },
      {
        "en": "What had young people improved at the gym before they had competed?",
        "pron": "vat hed yang Pİİpıl imPRUUVD et dı cim biFOOR dey hed kımPİİtıd",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('competed') kullanılır."
      },
      {
        "en": "What had young people improved at the gym before they competed?",
        "pron": "vat hed yang Pİİpıl imPRUUVD et dı cim biFOOR dey kımPİİtıd",
        "tag": "Earlier Action (Wh- Sorusu)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "What have young people improved at the gym before they competed?",
        "pron": "vat hev yang Pİİpıl imPRUUVD et dı cim biFOOR dey kımPİİtıd",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Yarışmadan ('competed') önce gerçekleşen gelişim sorulduğu için 'have' değil 'had' kullanılmalıdır."
      }
    ],
    "expTR": "'before + V2' yan cümlesiyle birlikte soru sorulurken daha önce gerçekleşen eylem 'What + had + özne + V3' ('What had young people improved') sırasıyla kurulur.",
    "expEN": "When asking a question with 'before + V2', form the earlier action using 'What + had + subject + V3'.",
    "expUA": "У питанні з 'before + V2' раніша дія утворюється за схемою 'What + had + підмет + V3'."
  },
  /* ==========================================================================
     B1 — PAKET 9 (SORULAR: 41–45 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Geçmiş Deneyim ve Düzensiz Fiil (had never + V3 + before + V2)",
    "tr": "Gönüllü şehir merkezine taşınmadan önce otoyolda hiç bisiklet sürmemişti.",
    "ua": "Волонте́рка ніко́ли не ї́здила на велосипе́ді по шосе́ до то́го, як переї́хала в центр мі́ста.",
    "uaPron": "volonTERka niKOlI ne YİZdıla na velosıPEdi po şoSE do TOho, yak pereYİhala v tsentr MİSta",
    "correctIndex": 0,
    "options": [
      {
        "en": "The volunteer had never ridden a bicycle on the highway before she moved downtown.",
        "pron": "dı valınTİİR hed NEvır Rİdın a BAYsıkıl on dı HAYvey biFOOR şii muuvd DAUNtaun",
        "tag": "Earlier Action (had never + V3)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "The volunteer had never rode a bicycle on the highway before she moved downtown.",
        "pron": "dı valınTİİR hed NEvır roud a BAYsıkıl on dı HAYvey biFOOR şii muuvd DAUNtaun",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'ride' fiilinin 2. hali 'rode' değil, 3. hali olan 'ridden' kullanılmalıdır ('had never ridden')."
      },
      {
        "en": "The volunteer never rode a bicycle on the highway before she had moved downtown.",
        "pron": "dı valınTİİR NEvır roud a BAYsıkıl on dı HAYvey biFOOR şii hed muuvd DAUNtaun",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Taşınmadan ('moved') önceki deneyim 'had never ridden', 'before' sonrası ise 'moved' olmalıdır."
      },
      {
        "en": "The volunteer has never ridden a bicycle on the highway before she moved downtown.",
        "pron": "dı valınTİİR hez NEvır Rİdın a BAYsıkıl on dı HAYvey biFOOR şii muuvd DAUNtaun",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki taşınma anından ('moved') önceki deneyimi anlatırken 'has never ridden' değil 'had never ridden' kullanılır."
      },
      {
        "en": "The volunteer had never ridden a bicycle on the highway yesterday morning.",
        "pron": "dı valınTİİR hed NEvır Rİdın a BAYsıkıl on dı HAYvey YEStırdey MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'ride' fiilinin 2. hali 'rode', 3. hali 'ridden'dır; geçmişteki bir olaydan ('moved') önceki yaşanmamış deneyimleri anlatmak için 'had never ridden' kullanılır.",
    "expEN": "The past participle of 'ride' is 'ridden'; use 'had never ridden' for an experience that had not happened before moving ('moved').",
    "expUA": "Третя форма дієслова 'ride' — 'ridden'; для досвіду, якого не було до переїзду ('moved'), вживається 'had never ridden'."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Sakatlık Kontrolü ve Stadyum (had + V3 + before + V2)",
    "tr": "Takım arkadaşım stadyuma ulaşmadan önce hastanede sakatlığını kontrol etmişti.",
    "ua": "Мій това́риш по кома́нді переві́рив свою́ тра́вму в ліка́рні до то́го, як діста́вся стадіо́ну.",
    "uaPron": "miy toVAriş po koMANdi pereVİrıv svoYU TRAVmu v liKARni do TOho, yak diSTAVsya stadiOnu",
    "correctIndex": 2,
    "options": [
      {
        "en": "My teammate checked his injury at the hospital before he had reached the stadium.",
        "pron": "may TİİMmeyt çekt hiz İNcıri et dı HAspıtıl biFOOR hii hed riiçt dı STEYdiım",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan kontrol eylemi 'had checked', sonra olan stadyuma ulaşma eylemi 'reached' olmalıdır."
      },
      {
        "en": "My teammate had check his injury at the hospital before he reached the stadium.",
        "pron": "may TİİMmeyt hed çek hiz İNcıri et dı HAspıtıl biFOOR hii riiçt dı STEYdiım",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('check') değil, 3. hali ('checked') gelmelidir."
      },
      {
        "en": "My teammate had checked his injury at the hospital before he reached the stadium.",
        "pron": "may TİİMmeyt hed çekt hiz İNcıri et dı HAspıtıl biFOOR hii riiçt dı STEYdiım",
        "tag": "Time Clause (before + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My teammate had checked his injury at the hospital before he had reached the stadium.",
        "pron": "may TİİMmeyt hed çekt hiz İNcıri et dı HAspıtıl biFOOR hii hed riiçt dı STEYdiım",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('reached') gelir."
      },
      {
        "en": "My teammate has checked his injury at the hospital before he reached the stadium.",
        "pron": "may TİİMmeyt hez çekt hiz İNcıri et dı HAspıtıl biFOOR hii riiçt dı STEYdiım",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'reached' eyleminden öncesini anlatırken 'has checked' değil 'had checked' kullanılır."
      }
    ],
    "expTR": "'before' bağlacından sonra ikinci eylem ('reached' — V2), ana cümlede ise daha önce biten ilk eylem ('had checked' — had + V3) yer alır.",
    "expEN": "Use Past Simple ('reached') after 'before' for the second event, and 'had + V3' ('had checked') for the earlier medical check.",
    "expUA": "Після 'before' вживається друга дія ('reached' — V2), а в головному реченні — раніша дія ('had checked')."
  },
  {
    "level": "B1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Maaş İsrafı ve Alışveriş (didn't + V1 + because + had + V3)",
    "tr": "İş arkadaşım dizüstü bilgisayarı satın almadı çünkü maaşını boşa harcamıştı.",
    "ua": "Мій коле́га не купи́в ноутбу́к, тому́ що змарнува́в свою́ зарпла́ту.",
    "uaPron": "miy koLEha ne kuPIV noutBUK, toMU şço zmarnuVAV svoYU zarPLAtu",
    "correctIndex": 4,
    "options": [
      {
        "en": "My coworker had not bought the laptop because he wasted his salary.",
        "pron": "may KOUvörkır hed nat boot dı LEPtap biKOZ hii VEYStıd hiz SElıri",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce maaşı boşa harcama eylemi ('had wasted'), sonra satın almama kararı ('did not buy') gerçekleşmiştir."
      },
      {
        "en": "My coworker did not buy the laptop because he has wasted his salary.",
        "pron": "may KOUvörkır did nat bay dı LEPtap biKOZ hii hez VEYStıd hiz SElıri",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki satın almama anından ('did not buy') önce gerçekleşen olay için 'has wasted' değil 'had wasted' kullanılır."
      },
      {
        "en": "My coworker did not buy the laptop because he had waste his salary.",
        "pron": "may KOUvörkır did nat bay dı LEPtap biKOZ hii hed veyst hiz SElıri",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('waste') değil, 3. hali ('wasted') gelmelidir."
      },
      {
        "en": "My coworker had wasted his salary at the shopping mall yesterday.",
        "pron": "may KOUvörkır hed VEYStıd hiz SElıri et dı ŞAping mool YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        "en": "My coworker did not buy the laptop because he had wasted his salary.",
        "pron": "may KOUvörkır did nat bay dı LEPtap biKOZ hii hed VEYStıd hiz SElıri",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte dizüstü bilgisayarı satın almamasının ('did not buy') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had wasted') kullanılır.",
    "expEN": "Use 'because + had + V3' ('because he had wasted') to explain the earlier reason why your coworker did not buy the laptop.",
    "expUA": "Щоб пояснити ранішу причину відмови від покупки ('did not buy'), вживається 'because + had + V3' ('because he had wasted')."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Program Tarifi ve Proje Planı (After + had + V3, V2)",
    "tr": "Müdür programı tarif ettikten sonra iş arkadaşlarım projeyi planladı.",
    "ua": "Пі́сля то́го як ме́неджер описа́в гра́фік, мої́ коле́ги спланува́ли проє́кт.",
    "uaPron": "Pİslya TOho yak MEnejer opıSAV HRAfik, moYİ koLEhı splanuVAlı proYEKT",
    "correctIndex": 1,
    "options": [
      {
        "en": "After the manager described the schedule, my colleagues had planned the project.",
        "pron": "AFtır dı MEnıcır diSKRAYBD dı SKEcuul, may KAliigz hed plend dı PRAcekt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had described'), ana cümlede ikinci eylem ('planned') olmalıdır."
      },
      {
        "en": "After the manager had described the schedule, my colleagues planned the project.",
        "pron": "AFtır dı MEnıcır hed diSKRAYBD dı SKEcuul, may KAliigz plend dı PRAcekt",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "After the manager had describe the schedule, my colleagues planned the project.",
        "pron": "AFtır dı MEnıcır hed diSKRAYB dı SKEcuul, may KAliigz plend dı PRAcekt",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' yardımcı fiilinden sonra fiilin yalın hali ('describe') değil, 3. hali ('described') gelmelidir."
      },
      {
        "en": "After the manager has described the schedule, my colleagues planned the project.",
        "pron": "AFtır dı MEnıcır hez diSKRAYBD dı SKEcuul, may KAliigz plend dı PRAcekt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki planlamadan ('planned') önce tamamlanan açıklama için 'has described' değil 'had described' kullanılır."
      },
      {
        "en": "The manager had described the schedule at the meeting yesterday.",
        "pron": "dı MEnıcır hed diSKRAYBD dı SKEcuul et dı Mİİting YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen tarif eylemi ('had described'), ana cümlede ise ikinci eylem ('planned') kullanılır.",
    "expEN": "Place the earlier description ('had described') right after 'After', followed by the second action ('planned').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had described'), а в головному реченні — друга дія ('planned')."
  },
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Wh- Yer Sorusu ve Makbuz (Where had + Özne + V3 before + V2)",
    "tr": "Yolcu kasiyere şikayette bulunmadan önce makbuzunu nerede bırakmıştı?",
    "ua": "Де пасажи́р зали́шив свій чек до то́го, як поска́ржився каси́ру?",
    "uaPron": "de pasaJIR zaLIşıv sviy çek do TOho, yak posKARjıvsya kaSIru",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where did the passenger had left his receipt before he complained to the cashier?",
        "pron": "veer did dı PEsıncır hed left hiz riSİİT biFOOR hii kımPLEYND tu dı keŞİİR",
        "tag": "Hatalı Soru Kalıbı",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Kalıbı Hatası: Past Perfect sorusunda 'did' ve 'had' birlikte kullanılmaz; 'Where had the passenger left' şeklinde kurulmalıdır."
      },
      {
        "en": "Where had the passenger leaved his receipt before he complained to the cashier?",
        "pron": "veer hed dı PEsıncır liivd hiz riSİİT biFOOR hii kımPLEYND tu dı keŞİİR",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'leave' düzensiz bir fiildir; 3. hali 'leaved' değil 'left' olmalıdır ('had ... left')."
      },
      {
        "en": "Where had the passenger left his receipt before he had complained to the cashier?",
        "pron": "veer hed dı PEsıncır left hiz riSİİT biFOOR hii hed kımPLEYND tu dı keŞİİR",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('complained') kullanılır."
      },
      {
        "en": "Where had the passenger left his receipt before he complained to the cashier?",
        "pron": "veer hed dı PEsıncır left hiz riSİİT biFOOR hii kımPLEYND tu dı keŞİİR",
        "tag": "Earlier Action (Wh- Sorusu)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "Where has the passenger left his receipt before he complained to the cashier?",
        "pron": "veer hez dı PEsıncır left hiz riSİİT biFOOR hii kımPLEYND tu dı keŞİİR",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Şikayetten ('complained') önce gerçekleşen eylem sorulduğu için 'has' değil 'had' kullanılmalıdır."
      }
    ],
    "expTR": "'before + V2' yan cümlesiyle birlikte yer sorulurken daha önce gerçekleşen eylem 'Where + had + özne + V3' ('Where had the passenger left') sırasıyla kurulur.",
    "expEN": "When asking about an earlier location before 'before + V2', use 'Where + had + subject + V3' ('Where had the passenger left').",
    "expUA": "У питанні про місце дії до 'before + V2' вживається схема 'Where + had + підмет + V3' ('Where had the passenger left')."
  },
  /* ==========================================================================
     B1 — PAKET 10 (SORULAR: 46–50 / 50) — past-perfect-simple-questions.js (FİNAL)
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "EARLIER",
    "category": "Earlier Action - Evet/Hayır Sorusu ve Mağaza Kontrolü (Had + Özne + V3 before + V2)",
    "tr": "Müşteri mağazadan ayrılmadan önce kredi kartını kontrol etmiş miydi?",
    "ua": "Чи переві́рив кліє́нт свою́ креди́тну ка́ртку до то́го, як пішо́в із магази́ну?",
    "uaPron": "çı pereVİrıv kliYENT svoYU kreDITnu KARTku do TOho, yak piŞOV iz mahaZInu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Did the customer had checked his credit card before he left the store?",
        "pron": "did dı KAStımır hed çekt hiz KREdıt kaard biFOOR hii left dı stoor",
        "tag": "Hatalı Soru Kalıbı",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Kalıbı Hatası: Past Perfect Evet/Hayır sorusunda 'Did' ve 'had' birlikte kullanılmaz; cümle doğrudan 'Had the customer checked' ile başlamalıdır."
      },
      {
        "en": "Had the customer check his credit card before he left the store?",
        "pron": "hed dı KAStımır çek hiz KREdıt kaard biFOOR hii left dı stoor",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'Had' yardımcı fiilinden sonra fiilin yalın hali ('check') değil, 3. hali ('checked') gelmelidir."
      },
      {
        "en": "Had the customer checked his credit card before he left the store?",
        "pron": "hed dı KAStımır çekt hiz KREdıt kaard biFOOR hii left dı stoor",
        "tag": "Earlier Action (Evet/Hayır Sorusu)",
        "tagClass": "kt-earlier",
        "whyNotTR": ""
      },
      {
        "en": "Had the customer checked his credit card before he had left the store?",
        "pron": "hed dı KAStımır çekt hiz KREdıt kaard biFOOR hii hed left dı stoor",
        "tag": "'before' Cümleciği Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('left') kullanılır."
      },
      {
        "en": "Has the customer checked his credit card before he left the store?",
        "pron": "hez dı KAStımır çekt hiz KREdıt kaard biFOOR hii left dı stoor",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Mağazadan ayrılmadan ('left') önce yapılan kontrol sorulduğu için 'Has' değil 'Had' kullanılmalıdır."
      }
    ],
    "expTR": "Geçmişteki bir eylemden ('before he left') daha önce bir şeyin yapılıp yapılmadığını sorarken 'Had + özne + V3' ('Had the customer checked') kalıbı kullanılır.",
    "expEN": "Ask whether an action happened before another past event ('before he left') using 'Had + subject + V3' ('Had the customer checked').",
    "expUA": "Щоб запитати, чи відбулася дія до іншої події в минулому ('before he left'), вживається 'Had + підмет + V3' ('Had the customer checked')."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Sözleşme Görüşmesi (By the time + V2, had already + V3)",
    "tr": "Müdür ofise ulaştığında iş arkadaşlarım sözleşmeyi çoktan tartışmıştı.",
    "ua": "На той час, як ме́неджер діста́вся о́фісу, мої́ коле́ги вже обговори́ли контра́кт.",
    "uaPron": "na toy ças, yak MEnejer diSTAVsya Ofisu, moYİ koLEhı vje obhovoRIlı konTRAKT",
    "correctIndex": 4,
    "options": [
      {
        "en": "By the time the manager had reached the office, my colleagues already discussed the contract.",
        "pron": "bay dı taym dı MEnıcır hed riiçt di Ofıs, may KAliigz oolREdi dıSKAST dı KANtrekt",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'By the time' yan cümlesinde Past Simple ('reached'), ana cümlede ise 'had already discussed' kullanılmalıdır."
      },
      {
        "en": "By the time the manager reached the office, my colleagues had already discuss the contract.",
        "pron": "bay dı taym dı MEnıcır riiçt di Ofıs, may KAliigz hed oolREdi dıSKAS dı KANtrekt",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('discuss') değil, 3. hali ('discussed') gelmelidir."
      },
      {
        "en": "By the time the manager reached the office, my colleagues have already discussed the contract.",
        "pron": "bay dı taym dı MEnıcır riiçt di Ofıs, may KAliigz hev oolREdi dıSKAST dı KANtrekt",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('reached') bittiği için 'have discussed' değil 'had discussed' kullanılır."
      },
      {
        "en": "By the time the manager had reached the office, my colleagues had already discussed the contract.",
        "pron": "bay dı taym dı MEnıcır hed riiçt di Ofıs, may KAliigz hed oolREdi dıSKAST dı KANtrekt",
        "tag": "'before' / 'by the time' Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' ve 'by the time' Cümleciği Tuzağı: 'By the time' bağlacından hemen sonra 'had + V3' değil, Past Simple ('reached') gelir."
      },
      {
        "en": "By the time the manager reached the office, my colleagues had already discussed the contract.",
        "pron": "bay dı taym dı MEnıcır riiçt di Ofıs, may KAliigz hed oolREdi dıSKAST dı KANtrekt",
        "tag": "Time Clause (by the time + V2)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      }
    ],
    "expTR": "'By the time + V2' (-e varana kadar) kalıbı, ana cümlede daha önce tamamlanmış olan 'had + V3' ('had already discussed') ile kullanılır.",
    "expEN": "The structure 'By the time + V2' ('reached') pairs with 'had + V3' ('had already discussed') for the earlier discussion.",
    "expUA": "Конструкція 'By the time + V2' ('reached') поєднується з 'had + V3' ('had already discussed') для ранішого обговорення."
  },
  {
    "level": "B1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Unutulan Anahtarlar ve Ulaşım (V2 + because + had + V3)",
    "tr": "Ortağım otobüsü kaçırdı çünkü anahtarlarını evde unutmuştu.",
    "ua": "Моя́ партне́рка запізни́лася на авто́бус, тому́ що забу́ла свої́ ключі́ вдо́ма.",
    "uaPron": "moYA partNERka zapizNIlasya na avTObus, toMU şço zaBUla svoYİ klyuÇİ VDOma",
    "correctIndex": 0,
    "options": [
      {
        "en": "My partner missed the bus because she had forgotten her keys at home.",
        "pron": "may PAARTnır mist dı bas biKOZ şii hed fırGAtın hör kiiz et houm",
        "tag": "Cause & Effect (because)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "My partner missed the bus because she had forgot her keys at home.",
        "pron": "may PAARTnır mist dı bas biKOZ şii hed fırGAT hör kiiz et houm",
        "tag": "'had' Sonrası V2 Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası V2 Kullanımı: 'forget' fiilinin 2. hali 'forgot' değil, 3. hali olan 'forgotten' kullanılmalıdır ('had forgotten')."
      },
      {
        "en": "My partner had missed the bus because she forgot her keys at home.",
        "pron": "may PAARTnır hed mist dı bas biKOZ şii fırGAT hör kiiz et houm",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce anahtarları unutma eylemi ('had forgotten'), sonra otobüsü kaçırma eylemi ('missed') gerçekleşmiştir."
      },
      {
        "en": "My partner missed the bus because she has forgotten her keys at home.",
        "pron": "may PAARTnır mist dı bas biKOZ şii hez fırGAtın hör kiiz et houm",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki otobüsü kaçırma anından ('missed') önce gerçekleşen olay için 'has forgotten' değil 'had forgotten' kullanılır."
      },
      {
        "en": "My partner had forgotten her keys at home yesterday morning.",
        "pron": "may PAARTnır hed fırGAtın hör kiiz et houm YEStırdey MOORning",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'forget' fiilinin 2. hali 'forgot', 3. hali 'forgotten'dır; otobüsü kaçırmasının ('missed') daha önce gerçekleşen sebebini anlatmak için 'because she had forgotten' kullanılır.",
    "expEN": "The past participle of 'forget' is 'forgotten'; use 'because she had forgotten' to explain the earlier reason why she missed the bus.",
    "expUA": "Третя форма дієслова 'forget' — 'forgotten'; попередня причина запізнення на автобус ('missed') передається через 'because she had forgotten'."
  },
  {
    "level": "B1",
    "sentenceType": "CLAUSE",
    "category": "Time Clauses - Tavsiye ve Hedef Belirleme (After + had + V3, V2)",
    "tr": "Patronum tavsiyeyi paylaştıktan sonra iş arkadaşlarım yeni bir hedef seçti.",
    "ua": "Пі́сля то́го як мій бос поділи́вся пора́дою, мої́ коле́ги обра́ли нову́ мету́.",
    "uaPron": "Pİslya TOho yak miy bos podiLIVsya poRAdoyu, moYİ koLEhı obRAlı noVU meTU",
    "correctIndex": 3,
    "options": [
      {
        "en": "After my boss shared the advice, my coworkers had chosen a new goal.",
        "pron": "AFtır may bos şeerd di ıDVAYS, may KOUvörkırz hed ÇOUzın a nyuu goul",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had shared'), ana cümlede ikinci eylem ('chose') olmalıdır."
      },
      {
        "en": "After my boss had share the advice, my coworkers chose a new goal.",
        "pron": "AFtır may bos hed şeer di ıDVAYS, may KOUvörkırz çouz a nyuu goul",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' yardımcı fiilinden sonra fiilin yalın hali ('share') değil, 3. hali ('shared') gelmelidir."
      },
      {
        "en": "After my boss has shared the advice, my coworkers chose a new goal.",
        "pron": "AFtır may bos hez şeerd di ıDVAYS, may KOUvörkırz çouz a nyuu goul",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki seçimden ('chose') önce tamamlanan paylaşım için 'has shared' değil 'had shared' kullanılır."
      },
      {
        "en": "After my boss had shared the advice, my coworkers chose a new goal.",
        "pron": "AFtır may bos hed şeerd di ıDVAYS, may KOUvörkırz çouz a nyuu goul",
        "tag": "Time Clause (after + had V3)",
        "tagClass": "kt-clause",
        "whyNotTR": ""
      },
      {
        "en": "My boss had shared the advice at the company meeting yesterday.",
        "pron": "may bos hed şeerd di ıDVAYS et dı KAMpıni Mİİting YEStırdey",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "'After' bağlacından hemen sonra ilk gerçekleşen paylaşma eylemi ('had shared'), ana cümlede ise ikinci eylem ('chose') kullanılır.",
    "expEN": "Place the earlier action ('had shared') right after 'After', followed by the second action ('chose').",
    "expUA": "Одразу після 'After' ставиться перша дія ('had shared'), а в головному реченні — друга дія ('chose')."
  },
  {
    "level": "B1",
    "sentenceType": "CAUSE",
    "category": "Cause & Effect - Fark Etme ve Unutulan Eşya (realized + that + had + V3)",
    "tr": "Akrabam dizüstü bilgisayarını kütüphanede bıraktığını fark etti.",
    "ua": "Мій ро́дич зрозумі́в, що зали́шив свій ноутбу́к у бібліоте́ці.",
    "uaPron": "miy ROdıç zrozuMİV, şço zaLIşıv sviy noutBUK u biblioTEtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "My relative had realized that he left his laptop at the library.",
        "pron": "may RElıtıv hed Rİİılayzd det hii left hiz LEPtap et dı LAYbreri",
        "tag": "Zaman Sırası Tersliği",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce bilgisayarı bırakma eylemi ('had left'), sonra fark etme eylemi ('realized') gerçekleşmiştir."
      },
      {
        "en": "My relative realized that he had left his laptop at the library.",
        "pron": "may RElıtıv Rİİılayzd det hii hed left hiz LEPtap et dı LAYbreri",
        "tag": "Cause & Effect (realized + had V3)",
        "tagClass": "kt-cause",
        "whyNotTR": ""
      },
      {
        "en": "My relative realized that he has left his laptop at the library.",
        "pron": "may RElıtıv Rİİılayzd det hii hez left hiz LEPtap et dı LAYbreri",
        "tag": "Present Perfect Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki fark etme anından ('realized') önce gerçekleşen olay için 'has left' değil 'had left' kullanılır."
      },
      {
        "en": "My relative realized that he had leaved his laptop at the library.",
        "pron": "may RElıtıv Rİİılayzd det hii hed liivd hiz LEPtap et dı LAYbreri",
        "tag": "'had' Sonrası Fiil Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' Sonrası Fiil Çekimi Hatası: 'leave' düzensiz bir fiildir; 3. hali 'leaved' değil 'left' olmalıdır ('had left')."
      },
      {
        "en": "My relative had left his laptop at the library yesterday afternoon.",
        "pron": "may RElıtıv hed left hiz LEPtap et dı LAYbreri YEStırdey eftırNUUN",
        "tag": "Tek Başına Past Perfect",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    "expTR": "Fark etme anından ('realized') daha önce gerçekleşen bırakma eylemi 'had + V3' ('had left') ile ifade edilir.",
    "expEN": "Use 'had + V3' ('had left') for the action that occurred before your relative realized ('realized') it.",
    "expUA": "Для дії, що відбулася до того, як родич це зрозумів ('realized'), вживається 'had + V3' ('had left')."
  },
{
    level: "B1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Maaş Birikimi ve Alışveriş (had + V3 + before + V2)",
    tr: "Ortağım dizüstü bilgisayarı satın almadan önce maaşını biriktirmişti.",
    ua: "Моя́ партне́рка заоща́дила свою́ зарпла́ту до то́го, як купи́ла ноутбу́к.",
    uaPron: "moYA partNERka zaoŞÇAdıla svoYU zarPLAtu do TOho, yak kuPIla noutBUK",
    correctIndex: 3,
    options: [
      {
        en: "My partner saved her salary before she had bought the laptop.",
        pron: "may PAARTnır seyvd hör SElıri biFOOR şii hed boot dı LEPtap",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan para biriktirme eylemi 'had saved', sonra olan satın alma eylemi 'bought' olmalıdır."
      },
      {
        en: "My partner had saved her salary before she had bought the laptop.",
        pron: "may PAARTnır hed seyvd hör SElıri biFOOR şii hed boot dı LEPtap",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('bought') gelir."
      },
      {
        en: "My partner has saved her salary before she bought the laptop.",
        pron: "may PAARTnır hez seyvd hör SElıri biFOOR şii boot dı LEPtap",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'bought' eyleminden öncesini anlatırken 'has saved' değil 'had saved' kullanılır."
      },
      {
        en: "My partner had saved her salary before she bought the laptop.",
        pron: "may PAARTnır hed seyvd hör SElıri biFOOR şii boot dı LEPtap",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "My partner had saved her salary in her bank account yesterday.",
        pron: "may PAARTnır hed seyvd hör SElıri in hör benk ıKAUNT YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'before' bağlacından sonra ikinci eylem ('bought' — V2), ana cümlede ise daha önce biten ilk eylem ('had saved' — had + V3) yer alır.",
    expEN: "Use Past Simple ('bought') after 'before' for the second event, and 'had + V3' ('had saved') for the earlier saving.",
    expUA: "Після 'before' вживається друга дія ('bought' — V2), а в головному реченні — раніша дія ('had saved')."
  },
  {
    level: "B1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Endişe ve Kayıp Sırt Çantası (V2 + because + had + V3)",
    tr: "Yolcu havaalanında endişelendi çünkü sırt çantasını kaybetmişti.",
    ua: "Пасажи́р хвилюва́вся в аеропо́рті, тому́ що загуби́в свій рюкза́к.",
    uaPron: "pasaJIR hvılyuVAVsya v aeroPORti, toMU şço zahuBIV sviy ryukZAK",
    correctIndex: 0,
    options: [
      {
        en: "The passenger worried at the airport because he had lost his backpack.",
        pron: "dı PEsıncır VÖriid et di EERport biKOZ hii hed lost hiz BEKpek",
        tag: "Cause & Effect (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The passenger had worried at the airport because he lost his backpack.",
        pron: "dı PEsıncır hed VÖriid et di EERport biKOZ hii lost hiz BEKpek",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce sırt çantasını kaybetme eylemi ('had lost'), sonra endişelenme eylemi ('worried') gerçekleşmiştir."
      },
      {
        en: "The passenger worried at the airport because he has lost his backpack.",
        pron: "dı PEsıncır VÖriid et di EERport biKOZ hii hez lost hiz BEKpek",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki endişe anından ('worried') önce gerçekleşen olay için 'has lost' değil 'had lost' kullanılır."
      },
      {
        en: "The passenger worried at the airport because he had lose his backpack.",
        pron: "dı PEsıncır VÖriid et di EERport biKOZ hii hed luuz hiz BEKpek",
        tag: "'had' Sonrası Fiil Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('lose') değil, 3. hali ('lost') gelmelidir."
      },
      {
        en: "The passenger had lost his backpack at the train station yesterday.",
        pron: "dı PEsıncır hed lost hiz BEKpek et dı treyn STEYşın YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Yolcunun geçmişte endişelenmesinin ('worried') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had lost') kullanılır.",
    expEN: "Use 'because + had + V3' ('because he had lost') to explain the earlier reason why the passenger worried at the airport.",
    expUA: "Щоб пояснити ранішу причину минулої дії ('worried'), вживається 'because + had + V3' ('because he had lost')."
  },
  {
    level: "B1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Kurallar ve Galibiyet (After + had + V3, V2)",
    tr: "Antrenörüm kuralları açıkladıktan sonra takım arkadaşlarım oyunu kazandı.",
    ua: "Пі́сля то́го як мій тре́нер поясни́в пра́вила, мої́ това́риші по кома́нді ви́грали гру.",
    uaPron: "Pİslya TOho yak miy TREner poYASnıv PRAvıla, moYİ toVArişi po koMANdi VIhralı hru",
    correctIndex: 4,
    options: [
      {
        en: "After my coach explained the rules, my teammates had won the game.",
        pron: "AFtır may kouç ikSPLEYND dı ruulz, may TİİMmeyts hed van dı geym",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had explained'), ana cümlede ikinci eylem ('won') olmalıdır."
      },
      {
        en: "After my coach had explain the rules, my teammates won the game.",
        pron: "AFtır may kouç hed ikSPLEYN dı ruulz, may TİİMmeyts van dı geym",
        tag: "'had' Sonrası Fiil Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('explain') değil, 3. hali ('explained') gelmelidir."
      },
      {
        en: "After my coach has explained the rules, my teammates won the game.",
        pron: "AFtır may kouç hez ikSPLEYND dı ruulz, may TİİMmeyts van dı geym",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki galibiyetten ('won') önce tamamlanan açıklama için 'has explained' değil 'had explained' kullanılır."
      },
      {
        en: "My coach had explained the rules at the stadium yesterday afternoon.",
        pron: "may kouç hed ikSPLEYND dı ruulz et dı STEYdiım YEStırdey eftırNUUN",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        en: "After my coach had explained the rules, my teammates won the game.",
        pron: "AFtır may kouç hed ikSPLEYND dı ruulz, may TİİMmeyts van dı geym",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      }
    ],
    expTR: "'After' bağlacından hemen sonra ilk gerçekleşen açıklama eylemi ('had explained'), ana cümlede ise ikinci eylem ('won') kullanılır.",
    expEN: "Place the earlier explanation ('had explained') right after 'After', followed by the second action ('won').",
    expUA: "Одразу після 'After' ставиться перша дія ('had explained'), а в головному реченні — друга дія ('won')."
  },
  {
    level: "B1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Wh- Sorusu ve Köprü Geçişi (Why had + Özne + V3 before + V2)",
    tr: "Biz köprüyü geçmeden önce polis memuru trafiği neden durdurmuştu?",
    ua: "Чому́ поліце́йський зупини́в рух до то́го, як ми перетну́ли міст?",
    uaPron: "çoMU politSEYskıy zupıNIV ruh do TOho, yak mı peretNUlı mist",
    correctIndex: 2,
    options: [
      {
        en: "Why did the police officer had stopped the traffic before we crossed the bridge?",
        pron: "vay did dı pıLİİS Ofısır hed stapt dı TREfik biFOOR vii krost dı bric",
        tag: "Hatalı Soru Kalıbı",
        tagClass: "kt-trap",
        whyNotTR: "Soru Kalıbı Hatası: Past Perfect sorusunda 'did' ve 'had' birlikte kullanılmaz; 'Why had the police officer stopped' şeklinde kurulmalıdır."
      },
      {
        en: "Why had the police officer stop the traffic before we crossed the bridge?",
        pron: "vay hed dı pıLİİS Ofısır stap dı TREfik biFOOR vii krost dı bric",
        tag: "'had' Sonrası Fiil Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('stop') değil, 3. hali ('stopped') gelmelidir."
      },
      {
        en: "Why had the police officer stopped the traffic before we crossed the bridge?",
        pron: "vay hed dı pıLİİS Ofısır stapt dı TREfik biFOOR vii krost dı bric",
        tag: "Earlier Action (Wh- Sorusu)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "Why had the police officer stopped the traffic before we had crossed the bridge?",
        pron: "vay hed dı pıLİİS Ofısır stapt dı TREfik biFOOR vii hed krost dı bric",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('crossed') kullanılır."
      },
      {
        en: "Why has the police officer stopped the traffic before we crossed the bridge?",
        pron: "vay hez dı pıLİİS Ofısır stapt dı TREfik biFOOR vii krost dı bric",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Köprüyü geçmeden ('crossed') önce yapılan işlem sorulduğu için 'has' değil 'had' kullanılmalıdır."
      }
    ],
    expTR: "'before + V2' yan cümlesiyle birlikte soru sorulurken daha önce gerçekleşen eylem 'Why + had + özne + V3' ('Why had the police officer stopped') sırasıyla kurulur.",
    expEN: "When asking a question with 'before + V2', form the earlier action using 'Why + had + subject + V3'.",
    expUA: "У питанні з 'before + V2' раніша дія утворюється за схемою 'Why + had + підмет + V3'."
  },
/* ==========================================================================
     B1 — PAKET 6 (SORULAR: 26–30 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "B1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Geçmiş Deneyim ve Taşınma (had never + V3 + before + V2)",
    tr: "Gençler üniversiteye taşınmadan önce şehir merkezinde hiç yaşamamıştı.",
    ua: "Мо́лодь ніко́ли не жила́ в це́нтрі мі́ста до то́го, як переї́хала до університе́ту.",
    uaPron: "MOlod niKOlI ne jıLA v TSENtri MİSta do TOho, yak pereYİhala do universıTEtu",
    correctIndex: 2,
    options: [
      {
        en: "Young people never lived downtown before they had moved to the university.",
        pron: "yang Pİİpıl NEvır livd DAUNtaun biFOOR dey hed muuvd tu dı yuunıVÖRsıti",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Taşınmadan ('moved') önceki yaşam deneyimi 'had never lived', 'before' sonrası ise 'moved' olmalıdır."
      },
      {
        en: "Young people had never live downtown before they moved to the university.",
        pron: "yang Pİİpıl hed NEvır liv DAUNtaun biFOOR dey muuvd tu dı yuunıVÖRsıti",
        tag: "'had' Sonrası Fiil Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had never' yapısından sonra fiilin yalın hali ('live') değil, 3. hali ('lived') gelmelidir."
      },
      {
        en: "Young people had never lived downtown before they moved to the university.",
        pron: "yang Pİİpıl hed NEvır livd DAUNtaun biFOOR dey muuvd tu dı yuunıVÖRsıti",
        tag: "Earlier Action (had never + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "Young people have never lived downtown before they moved to the university.",
        pron: "yang Pİİpıl hev NEvır livd DAUNtaun biFOOR dey muuvd tu dı yuunıVÖRsıti",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki taşınma anından ('moved') önceki deneyimi anlatırken 'have never lived' değil 'had never lived' kullanılır."
      },
      {
        en: "Young people had never lived downtown in the city yesterday.",
        pron: "yang Pİİpıl hed NEvır livd DAUNtaun in dı Sİti YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Geçmişteki bir olaydan ('moved') önceki hiç yaşanmamış deneyimleri ifade etmek için 'had never + V3' ('had never lived') kalıbı kullanılır.",
    expEN: "Use 'had never + V3' ('had never lived') to express an experience that had not happened before a past event ('moved').",
    expUA: "Для опису досвіду, якого не було до певної події в минулому ('moved'), вживається 'had never + V3' ('had never lived')."
  },
  {
    level: "B1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Tavsiye ve Uzlaşma (After + had + V3, V2)",
    tr: "Akrabam tavsiyeyi açıkladıktan sonra ortaklar bir hedef üzerinde anlaştı.",
    ua: "Пі́сля то́го як мій ро́дич поясни́в пора́ду, партне́ри пого́дилися що́до мети́.",
    uaPron: "Pİslya TOho yak miy ROdıç poYASnıv poRAdu, partNErı poHOdılısya ŞÇOdo meTI",
    correctIndex: 0,
    options: [
      {
        en: "After my relative had explained the advice, the partners agreed on a goal.",
        pron: "AFtır may RElıtıv hed ikSPLEYND di ıDVAYS, dı PAARTnırz ıGRİİD on a goul",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "After my relative explained the advice, the partners had agreed on a goal.",
        pron: "AFtır may RElıtıv ikSPLEYND di ıDVAYS, dı PAARTnırz hed ıGRİİD on a goul",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had explained'), ana cümlede ikinci eylem ('agreed') olmalıdır."
      },
      {
        en: "After my relative had explain the advice, the partners agreed on a goal.",
        pron: "AFtır may RElıtıv hed ikSPLEYN di ıDVAYS, dı PAARTnırz ıGRİİD on a goul",
        tag: "'had' Sonrası Fiil Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' yardımcı fiilinden sonra fiilin yalın hali ('explain') değil, 3. hali ('explained') gelmelidir."
      },
      {
        en: "After my relative has explained the advice, the partners agreed on a goal.",
        pron: "AFtır may RElıtıv hez ikSPLEYND di ıDVAYS, dı PAARTnırz ıGRİİD on a goul",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki anlaşmadan ('agreed') önce tamamlanan açıklama için 'has explained' değil 'had explained' kullanılır."
      },
      {
        en: "My relative had explained the advice at the meeting yesterday.",
        pron: "may RElıtıv hed ikSPLEYND di ıDVAYS et dı Mİİting YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'After' bağlacından hemen sonra ilk gerçekleşen açıklama eylemi ('had explained'), ana cümlede ise ikinci eylem ('agreed') kullanılır.",
    expEN: "Place the earlier explanation ('had explained') right after 'After', followed by the second action ('agreed').",
    expUA: "Одразу після 'After' ставиться перша дія ('had explained'), а в головному реченні — друга дія ('agreed')."
  },
  {
    level: "B1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Fark Etme ve Rapor Paylaşımı (noticed + had + V3)",
    tr: "Müdür birisinin toplantıdan önce raporunu paylaştığını fark etti.",
    ua: "Ме́неджер помі́тив, що хтось поділи́вся його́ зві́том до зу́стрічі.",
    uaPron: "MEnejer poMİtıv, şço htos podiLIVsya yoHO ZVİtom do ZUStriçi",
    correctIndex: 4,
    options: [
      {
        en: "The manager had noticed that someone shared his report before the meeting.",
        pron: "dı MEnıcır hed NOUtıst det SAMvan şeerd hiz riPOORT biFOOR dı Mİİting",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce paylaşma eylemi ('had shared'), sonra fark etme eylemi ('noticed') gerçekleşmiştir."
      },
      {
        en: "The manager noticed that someone has shared his report before the meeting.",
        pron: "dı MEnıcır NOUtıst det SAMvan hez şeerd hiz riPOORT biFOOR dı Mİİting",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki fark etme anından ('noticed') önce gerçekleşen olay için 'has shared' değil 'had shared' kullanılır."
      },
      {
        en: "The manager noticed that someone had share his report before the meeting.",
        pron: "dı MEnıcır NOUtıst det SAMvan hed şeer hiz riPOORT biFOOR dı Mİİting",
        tag: "'had' Sonrası Fiil Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' yardımcı fiilinden sonra fiilin yalın hali ('share') değil, 3. hali ('shared') gelmelidir."
      },
      {
        en: "Someone had shared his report at the company yesterday morning.",
        pron: "SAMvan hed şeerd hiz riPOORT et dı KAMpıni YEStırdey MOORning",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        en: "The manager noticed that someone had shared his report before the meeting.",
        pron: "dı MEnıcır NOUtıst det SAMvan hed şeerd hiz riPOORT biFOOR dı Mİİting",
        tag: "Cause & Effect (noticed + had V3)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Fark etme anından ('noticed') daha önce gerçekleşen paylaşma eylemi 'had + V3' ('had shared') ile ifade edilir.",
    expEN: "Use 'had + V3' ('had shared') for the action that occurred before the manager noticed ('noticed') it.",
    expUA: "Для дії, що відбулася до того, як менеджер це помітив ('noticed'), вживається 'had + V3' ('had shared')."
  },
  {
    level: "B1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Söz Verme ve Öneri (had + V3 + before + V2)",
    tr: "Patronum projeyi önermeden önce iş arkadaşım fikri desteklemeye söz vermişti.",
    ua: "Мій коле́га пообіця́в підтри́мати іде́ю до то́го, як мій бос запропонува́в проє́кт.",
    uaPron: "miy koLEha poobiTSYAV pidTRImatı iDEyu do TOho, yak miy bos zaproponuVAV proYEKT",
    correctIndex: 1,
    options: [
      {
        en: "My colleague promised to support the idea before my boss had suggested the project.",
        pron: "may KAliig PRAmist tu sıPOORT di ayDİİa biFOOR may bos hed sıCEStıd dı PRAcekt",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan söz verme eylemi 'had promised', sonra olan önerme eylemi 'suggested' olmalıdır."
      },
      {
        en: "My colleague had promised to support the idea before my boss suggested the project.",
        pron: "may KAliig hed PRAmist tu sıPOORT di ayDİİa biFOOR may bos sıCEStıd dı PRAcekt",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "My colleague had promised to support the idea before my boss had suggested the project.",
        pron: "may KAliig hed PRAmist tu sıPOORT di ayDİİa biFOOR may bos hed sıCEStıd dı PRAcekt",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('suggested') gelir."
      },
      {
        en: "My colleague has promised to support the idea before my boss suggested the project.",
        pron: "may KAliig hez PRAmist tu sıPOORT di ayDİİa biFOOR may bos sıCEStıd dı PRAcekt",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'suggested' eyleminden öncesini anlatırken 'has promised' değil 'had promised' kullanılır."
      },
      {
        en: "My colleague had promised to support the idea at the office yesterday.",
        pron: "may KAliig hed PRAmist tu sıPOORT di ayDİİa et di Ofıs YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'before' bağlacından sonra ikinci eylem ('suggested' — V2), ana cümlede ise daha önce biten ilk eylem ('had promised' — had + V3) yer alır.",
    expEN: "Use Past Simple ('suggested') after 'before' for the second event, and 'had + V3' ('had promised') for the earlier promise.",
    expUA: "Після 'before' вживається друга дія ('suggested' — V2), а в головному реченні — раніша дія ('had promised')."
  },
  {
    level: "B1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Wh- Özneli Soru Kalıbı (Who had + V3 before + V2)",
    tr: "Polis memuru gelmeden önce fabrikadaki gürültüyü kim fark etmişti?",
    ua: "Хто помі́тив шум на фа́бриці до то́го, як приї́хав поліце́йський?",
    uaPron: "hto poMİtıv şum na FAbrıtsi do TOho, yak prıYİhav politSEYskıy",
    correctIndex: 3,
    options: [
      {
        en: "Who did noticed the noise at the factory before the police officer arrived?",
        pron: "huu did NOUtıst dı noyz et dı FEktıri biFOOR dı pıLİİS Ofısır ıRAYVD",
        tag: "Hatalı Soru Kalıbı",
        tagClass: "kt-trap",
        whyNotTR: "Soru Kalıbı Hatası: Özneyi soran Past Perfect sorusunda 'did' değil, doğrudan 'Who had noticed' yapısı kullanılır."
      },
      {
        en: "Who had notice the noise at the factory before the police officer arrived?",
        pron: "huu hed NOUtıs dı noyz et dı FEktıri biFOOR dı pıLİİS Ofısır ıRAYVD",
        tag: "'had' Sonrası Fiil Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('notice') değil, 3. hali ('noticed') gelmelidir."
      },
      {
        en: "Who had noticed the noise at the factory before the police officer had arrived?",
        pron: "huu hed NOUtıst dı noyz et dı FEktıri biFOOR dı pıLİİS Ofısır hed ıRAYVD",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('arrived') kullanılır."
      },
      {
        en: "Who had noticed the noise at the factory before the police officer arrived?",
        pron: "huu hed NOUtıst dı noyz et dı FEktıri biFOOR dı pıLİİS Ofısır ıRAYVD",
        tag: "Earlier Action (Wh- Özneli Soru)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "Who has noticed the noise at the factory before the police officer arrived?",
        pron: "huu hez NOUtıst dı noyz et dı FEktıri biFOOR dı pıLİİS Ofısır ıRAYVD",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Polis gelmeden ('arrived') önce gerçekleşen eylem sorulduğu için 'has' değil 'had' kullanılmalıdır."
      }
    ],
    expTR: "Eylemi yapan kişiyi ('Who') sorarken 'before + V2' yan cümlesinden önce gerçekleşen eylem 'Who + had + V3' ('Who had noticed') sırasıyla kurulur.",
    expEN: "When asking who performed the earlier action before 'before + V2', use 'Who + had + V3' ('Who had noticed').",
    expUA: "Коли запитуємо, хто виконав дію до 'before + V2', використовується схема 'Who + had + V3' ('Who had noticed')."
  }
];