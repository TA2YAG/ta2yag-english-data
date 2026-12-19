  const PPS_QUESTION_BANK = [
    {
      level: "A1",
      sentenceType: "EARLIER",
      category: "Earlier Action - Tren Garı (had + V3 vs. V2)",
      tr: "Tren istasyonuna vardığımızda son tren çoktan hareket etmişti.",
      ua: "Коли́ ми прибули́ на залізни́чний вокза́л, оста́нній по́їзд уже́ виру́шив.",
      uaPron: "koLI mı prıbuLI na zalizNIÇnıy vokZAL, oSTANniy POyizd uJE VIruşıv",
      correctIndex: 1,
      options: [
        {
          en: "When we had arrived at the train station, the last train had already left.",
          pron: "ven vii hed ıRAYVD et dı treyn STEYşın, dı lest treyn hed oolREdi left",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki geçmiş eyleme birden 'had + V3' konulmaz; sonra gerçekleşen varış eylemi Past Simple ('arrived') olmalıdır."
        },
        {
          en: "When we arrived at the train station, the last train had already left.",
          pron: "ven vii ıRAYVD et dı treyn STEYşın, dı lest treyn hed oolREdi left",
          tag: "Earlier Action (had + V3)",
          tagClass: "kt-earlier",
          whyNotTR: ""
        },
        {
          en: "When we arrived at the train station, the last train had already leaved.",
          pron: "ven vii ıRAYVD et dı treyn STEYşın, dı lest treyn hed oolREdi liivd",
          tag: "Düzensiz Fiil Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'leave' düzensiz bir fiildir; 3. hali 'leaved' değil 'left' olmalıdır."
        },
        {
          en: "When we arrived at the train station, the last train has already left.",
          pron: "ven vii ıRAYVD et dı treyn STEYşın, dı lest treyn hez oolREdi left",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış ('arrived') bir andan daha öncesini anlatırken 'has left' değil 'had left' kullanılır."
        },
        {
          en: "When we arrive at the train station, the last train had already left.",
          pron: "ven vii ıRAYV et dı treyn STEYşın, dı lest treyn hed oolREdi left",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki olay anlatıldığı için 'arrive' geniş zaman değil, geçmiş zaman ('arrived') olmalıdır."
        }
      ],
      expTR: "İstasyona varmadan daha önce trenin hareket ettiğini vurgulamak için önce olan eylemde 'had + V3' (had already left), sonra olan eylemde 'V2' (arrived) kullanılır.",
      expEN: "Use 'had + V3' (had already left) for the earlier action and 'V2' (arrived) for the later past action.",
      expUA: "Для дії, що відбулася раніше, вживається 'had + V3' (had already left), а для пізнішої дії — 'V2' (arrived)."
    },
    {
      level: "A1",
      sentenceType: "EARLIER",
      category: "Earlier Action - Feribot İskelesi (had + V3)",
      tr: "İskeleye ulaştığımızda feribot çoktan limandan ayrılmıştı.",
      ua: "Коли́ ми діста́лися прича́лу, поро́м уже́ відпли́в із га́вані.",
      uaPron: "koLI mı diSTAlısya prıÇAlu, poROM uJE vidPLIV iz HAvani",
      correctIndex: 0,
      options: [
        {
          en: "When we reached the pier, the ferry had already departed from the harbor.",
          pron: "ven vii riiçt dı piır, dı FEri hed oolREdi diPAARtıd from dı HAARbır",
          tag: "Earlier Action (had + V3)",
          tagClass: "kt-earlier",
          whyNotTR: ""
        },
        {
          en: "When we had reached the pier, the ferry had already departed from the harbor.",
          pron: "ven vii hed riiçt dı piır, dı FEri hed oolREdi diPAARtıd from dı HAARbır",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "Her iki cümlecikte birden 'had + V3' kullanılmaz; iskeleye ulaşma eylemi Past Simple ('reached') olmalıdır."
        },
        {
          en: "When we reached the pier, the ferry already depart from the harbor.",
          pron: "ven vii riiçt dı piır, dı FEri oolREdi diPAART from dı HAARbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Past Perfect yapısında 'had' yardımcı fiili ve fiilin 3. hali ('departed') eksik bırakılamaz."
        },
        {
          en: "When we reached the pier, the ferry have already departed from the harbor.",
          pron: "ven vii riiçt dı piır, dı FEri hev oolREdi diPAARtıd from dı HAARbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişin geçmişi anlatılırken 'have' değil 'had' yardımcı fiili kullanılır."
        },
        {
          en: "When we reached the pier, the ferry had already departing from the harbor.",
          pron: "ven vii riiçt dı piır, dı FEri hed oolREdi diPAARting from dı HAARbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'had' yardımcı fiilinden sonra '-ing' değil, fiilin 3. hali ('departed') gelir."
        }
      ],
      expTR: "Biz iskeleye ulaşmadan önce feribot ayrıldığı için ilk eylem 'had departed', ikinci eylem ise 'reached' şeklinde kurulur.",
      expEN: "Since the ferry left before we reached the pier, use 'had departed' for the first action and 'reached' for the second.",
      expUA: "Оскільки пором відплив до того, як ми дісталися причалу, перша дія — 'had departed', друга — 'reached'."
    },
    {
      level: "A1",
      sentenceType: "EARLIER",
      category: "Earlier Action - Havaalanı Kapısı (Olumsuz / had not V3)",
      tr: "Havaalanına geldiğimizde uçağa biniş henüz başlamamıştı.",
      ua: "Коли́ ми приї́хали в аеропо́рт, поса́дка на літа́к ще не почала́ся.",
      uaPron: "koLI mı prıYİhalı v aeroPORT, poSADka na liTAK şçe ne poçaLAsya",
      correctIndex: 2,
      options: [
        {
          en: "When we arrived at the airport, boarding did not started yet.",
          pron: "ven vii ıRAYVD et di EERport, BOORding did nat STAARtıd yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did not' ile fiilin 2. hali ('started') birlikte kullanılmaz; ayrıca o ana kadar gerçekleşmemiş eylem için 'had not started' gerekir."
        },
        {
          en: "When we had arrived at the airport, boarding had not started yet.",
          pron: "ven vii hed ıRAYVD et di EERport, BOORding hed nat STAARtıd yet",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki cümlecikte birden 'had + V3' kullanılmaz; havaalanına varış eylemi Past Simple ('arrived') olmalıdır."
        },
        {
          en: "When we arrived at the airport, boarding had not started yet.",
          pron: "ven vii ıRAYVD et di EERport, BOORding hed nat STAARtıd yet",
          tag: "Earlier Action (had + V3)",
          tagClass: "kt-earlier",
          whyNotTR: ""
        },
        {
          en: "When we arrived at the airport, boarding has not started yet.",
          pron: "ven vii ıRAYVD et di EERport, BOORding hez nat STAARtıd yet",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki bir ana ('arrived') kadar olan süreci anlatırken 'has not' değil 'had not' kullanılır."
        },
        {
          en: "When we arrived at the airport, boarding had not start yet.",
          pron: "ven vii ıRAYVD et di EERport, BOORding hed nat staart yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'had not' yardımcı fiilinden sonra fiilin yalın hali ('start') değil 3. hali ('started') gelir."
        }
      ],
      expTR: "Past Perfect Simple olumsuz cümlelerde 'had not (hadn't) + V3' yapısı kullanılır.",
      expEN: "Form negative sentences in the Past Perfect Simple using 'had not (hadn't) + V3'.",
      expUA: "Заперечні речення в Past Perfect Simple утворюються за допомогою 'had not (hadn't) + V3'."
    },
    {
      level: "A1",
      sentenceType: "EARLIER",
      category: "Earlier Action - Arkadaş Buluşması (Düzensiz Fiil: had gone)",
      tr: "Kafeye girdiğimde arkadaşlarım çoktan üst kata çıkmıştı.",
      ua: "Коли́ я зайшо́в у кафе́, мої́ дру́зі вже підняли́ся на верхні́й по́верх.",
      uaPron: "koLI ya zayŞOV u kaFE, moYİ DRUzi vje pidnyaLIsya na VERHniy POverh",
      correctIndex: 3,
      options: [
        {
          en: "When I entered the cafe, my friends had already went upstairs.",
          pron: "ven ay ENtırd dı kaFEY, may frendz hed oolREdi vent apSTEERZ",
          tag: "Düzensiz Fiil Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'had' yardımcı fiilinden sonra fiilin 2. hali ('went') değil, 3. hali ('gone') kullanılmalıdır."
        },
        {
          en: "When I had entered the cafe, my friends had already gone upstairs.",
          pron: "ven ay hed ENtırd dı kaFEY, may frendz hed oolREdi gon apSTEERZ",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki eyleme birden 'had + V3' konulmaz; kafeye girme eylemi Past Simple ('entered') olmalıdır."
        },
        {
          en: "When I entered the cafe, my friends have already gone upstairs.",
          pron: "ven ay ENtırd dı kaFEY, may frendz hev oolREdi gon apSTEERZ",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki bir olaydan ('entered') önce gerçekleşen eylem için 'have gone' değil 'had gone' kullanılır."
        },
        {
          en: "When I entered the cafe, my friends had already gone upstairs.",
          pron: "ven ay ENtırd dı kaFEY, may frendz hed oolREdi gon apSTEERZ",
          tag: "Earlier Action (had + V3)",
          tagClass: "kt-earlier",
          whyNotTR: ""
        },
        {
          en: "When I entered the cafe, my friends already gone upstairs.",
          pron: "ven ay ENtırd dı kaFEY, may frendz oolREdi gon apSTEERZ",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Fiilin 3. hali ('gone') tek başına kullanılamaz; önünde mutlaka 'had' yardımcı fiili bulunmalıdır."
        }
      ],
      expTR: "'go' fiilinin 2. hali 'went', 3. hali ise 'gone'dur. Past Perfect Simple'da mutlaka 'had gone' kullanılır.",
      expEN: "The past participle (V3) of 'go' is 'gone', not 'went'. Always use 'had gone' in the Past Perfect Simple.",
      expUA: "Третя форма (V3) дієслова 'go' — це 'gone', а не 'went'. У Past Perfect Simple завжди вживається 'had gone'."
    },
    {
      level: "A1",
      sentenceType: "EARLIER",
      category: "Earlier Action - Wh- Sorusu (What had ... V3)",
      tr: "Yağmur başlamadan önce turistler yeni şehirde neler görmüştü?",
      ua: "Що тури́сти поба́чили в ново́му мі́сті до то́го, як поча́вся дощ?",
      uaPron: "şço tuRIStı poBAçılı v noVOmu MİSti do TOho, yak poÇAVsya doşç",
      correctIndex: 4,
      options: [
        {
          en: "What had the tourists saw in the new city before the rain started?",
          pron: "vat hed dı TUUrısts soo in dı nyuu Sİti biFOOR dı reyn STAARtıd",
          tag: "Düzensiz Fiil Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'see' fiilinin 3. hali 'saw' (V2) değil, 'seen' (V3) olmalıdır ('had ... seen')."
        },
        {
          en: "What the tourists had seen in the new city before the rain started?",
          pron: "vat dı TUUrısts hed siin in dı nyuu Sİti biFOOR dı reyn STAARtıd",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "İngilizce soru cümlelerinde 'had' yardımcı fiili özneden ('the tourists') önce gelmelidir."
        },
        {
          en: "What had the tourists seen in the new city before the rain had started?",
          pron: "vat hed dı TUUrısts siin in dı nyuu Sİti biFOOR dı reyn hed STAARtıd",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('started') kullanılır, 'had started' değil."
        },
        {
          en: "What have the tourists seen in the new city before the rain started?",
          pron: "vat hev dı TUUrısts siin in dı nyuu Sİti biFOOR dı reyn STAARtıd",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Yağmurun başlamasından ('started') önce olan eylem sorulduğu için 'have' değil 'had' kullanılmalıdır."
        },
        {
          en: "What had the tourists seen in the new city before the rain started?",
          pron: "vat hed dı TUUrısts siin in dı nyuu Sİti biFOOR dı reyn STAARtıd",
          tag: "Earlier Action (Wh- Sorusu)",
          tagClass: "kt-earlier",
          whyNotTR: ""
        }
      ],
      expTR: "Past Perfect Simple Wh- soruları 'Soru Kelimesi + had + Özne + V3' sırasıyla kurulur ('What had the tourists seen...').",
      expEN: "Form Wh- questions in the Past Perfect Simple using 'Question Word + had + Subject + V3'.",
      expUA: "Спеціальні питання в Past Perfect Simple будуються за схемою 'Питальне слово + had + Підмет + V3'."
    },
    {
      level: "A1",
      sentenceType: "CLAUSE",
      category: "Time Clauses - After Bağlacı (After + had V3, V2)",
      tr: "Çantalarını teslim ettikten sonra havaalanı kafesinde arkadaşlarıyla kahve içti.",
      ua: "Пі́сля то́го як вона́ здала́ бага́ж, вона́ ви́пила ка́ви з дру́зями в кафе́ аеропо́рту.",
      uaPron: "Pİslya TOho yak voNA zdaLA baHAJ, voNA VIpıla KAvı z DRUzyamı v kaFE aeroPORtu",
      correctIndex: 1,
      options: [
        {
          en: "After she checked her bags, she had drunk coffee with her friends at the airport cafe.",
          pron: "AFtır şii çekt hör begz, şii hed drank KOfi vit hör frendz et di EERport kaFEY",
          tag: "Before / After Sıra Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "Önce gerçekleşen eylem çantaları teslim etmektir; 'After' sonrasında 'had checked', ikinci eylemde ise 'drank' gelmelidir."
        },
        {
          en: "After she had checked her bags, she drank coffee with her friends at the airport cafe.",
          pron: "AFtır şii hed çekt hör begz, şii drenk KOfi vit hör frendz et di EERport kaFEY",
          tag: "Time Clause (after + had V3)",
          tagClass: "kt-clause",
          whyNotTR: ""
        },
        {
          en: "After she had checked her bags, she had drunk coffee with her friends at the airport cafe.",
          pron: "AFtır şii hed çekt hör begz, şii hed drank KOfi vit hör frendz et di EERport kaFEY",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki eyleme birden 'had + V3' konulmaz; ikinci eylem olan kahve içme eylemi Past Simple ('drank') olmalıdır."
        },
        {
          en: "After she had check her bags, she drank coffee with her friends at the airport cafe.",
          pron: "AFtır şii hed çek hör begz, şii drenk KOfi vit hör frendz et di EERport kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'had' yardımcı fiilinden sonra fiilin 3. hali ('checked') kullanılmalıdır."
        },
        {
          en: "After she has checked her bags, she drank coffee with her friends at the airport cafe.",
          pron: "AFtır şii hez çekt hör begz, şii drenk KOfi vit hör frendz et di EERport kaFEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki bir olaydan ('drank') önce tamamlanan eylem için 'has checked' değil 'had checked' kullanılır."
        }
      ],
      expTR: "'After' (-den sonra) bağlacından hemen sonra ilk gerçekleşen eylem (had + V3), ana cümlede ise ikinci eylem (V2) yer alır.",
      expEN: "Place the first action (had + V3) right after 'after', and the second action (V2) in the main clause.",
      expUA: "Одразу після сполучника 'after' вживається перша дія (had + V3), а в головному реченні — друга дія (V2)."
    },
    {
      level: "A1",
      sentenceType: "CLAUSE",
      category: "Time Clauses - Before Bağlacı (had V3 + before + V2)",
      tr: "Spor salonu kapanmadan önce bütün egzersizlerimizi bitirmiştik.",
      ua: "Ми закі́нчили всі на́ші впра́ви до то́го, як спортза́л закри́вся.",
      uaPron: "mı zaKİNçılı vsi NAşi VPRAvı do TOho, yak sportZAL zaKRIVsya",
      correctIndex: 0,
      options: [
        {
          en: "We had finished all our exercises before the gym closed.",
          pron: "vii hed Fİnişt ool aur EK sırsayzız biFOOR dı cim klouzd",
          tag: "Time Clause (before + V2)",
          tagClass: "kt-clause",
          whyNotTR: ""
        },
        {
          en: "We finished all our exercises before the gym had closed.",
          pron: "vii Fİnişt ool aur EK sırsayzız biFOOR dı cim hed klouzd",
          tag: "Before / After Sıra Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'before' bağlacından sonra ikinci gerçekleşen eylem gelir ve Past Simple ('closed') kullanılır; ilk eylem ('had finished') 'had + V3' olmalıdır."
        },
        {
          en: "We had finished all our exercises before the gym had closed.",
          pron: "vii hed Fİnişt ool aur EK sırsayzız biFOOR dı cim hed klouzd",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki eylemde birden 'had + V3' kullanılmaz; 'before the gym closed' olmalıdır."
        },
        {
          en: "We have finished all our exercises before the gym closed.",
          pron: "vii hev Fİnişt ool aur EK sırsayzız biFOOR dı cim klouzd",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki kapanma anından ('closed') daha önce biten eylem için 'have finished' değil 'had finished' kullanılır."
        },
        {
          en: "We had finish all our exercises before the gym closed.",
          pron: "vii hed Fİniş ool aur EK sırsayzız biFOOR dı cim klouzd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'had' yardımcı fiilinden sonra fiilin 3. hali ('finished') gelmelidir."
        }
      ],
      expTR: "'Before' (-den önce) bağlacından sonra ikinci eylem (V2: closed), diğer tarafta ise daha önce biten ilk eylem (had + V3: had finished) kullanılır.",
      expEN: "Use V2 (closed) after 'before' for the second event, and 'had + V3' (had finished) for the earlier event.",
      expUA: "Після 'before' вживається друга дія (V2: closed), а для ранішої дії — 'had + V3' (had finished)."
    },
    {
      level: "A1",
      sentenceType: "CLAUSE",
      category: "Time Clauses - Düzensiz Fiil (After + had eaten)",
      tr: "Yolcular akşam yemeklerini yedikten sonra bekleme salonuna geçtiler.",
      ua: "Пі́сля то́го як пасажи́ри повече́ряли, вони́ перейшли́ до за́ли очі́кування.",
      uaPron: "Pİslya TOho yak pasaJIrı poveÇEryalı, voNI pereyŞLI do ZAlı oÇİkuvannya",
      correctIndex: 2,
      options: [
        {
          en: "After the passengers had ate their dinner, they moved to the waiting lounge.",
          pron: "AFtır dı PEsıncırz hed eyt deır Dİnır, dey muuvd tu dı VEYting launc",
          tag: "Düzensiz Fiil Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'eat' fiilinin 3. hali 'ate' (V2) değil, 'eaten' (V3) olmalıdır ('had eaten')."
        },
        {
          en: "After the passengers ate their dinner, they had moved to the waiting lounge.",
          pron: "AFtır dı PEsıncırz eyt deır Dİnır, dey hed muuvd tu dı VEYting launc",
          tag: "Before / After Sıra Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'After' sonrasında ilk eylem olan yemek yeme ('had eaten'), ikinci eylemde ise Past Simple ('moved') gelmelidir."
        },
        {
          en: "After the passengers had eaten their dinner, they moved to the waiting lounge.",
          pron: "AFtır dı PEsıncırz hed İİtın deır Dİnır, dey muuvd tu dı VEYting launc",
          tag: "Time Clause (after + had V3)",
          tagClass: "kt-clause",
          whyNotTR: ""
        },
        {
          en: "After the passengers had eaten their dinner, they had moved to the waiting lounge.",
          pron: "AFtır dı PEsıncırz hed İİtın deır Dİnır, dey hed muuvd tu dı VEYting launc",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki eyleme birden 'had + V3' konulmaz; ikinci eylem Past Simple ('moved') olmalıdır."
        },
        {
          en: "After the passengers have eaten their dinner, they moved to the waiting lounge.",
          pron: "AFtır dı PEsıncırz hev İİtın deır Dİnır, dey muuvd tu dı VEYting launc",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki hareketten ('moved') önce gerçekleşen yemek yeme eylemi için 'have eaten' değil 'had eaten' kullanılır."
        }
      ],
      expTR: "'eat' fiilinin 3. hali 'eaten'dır. 'After' ile kurulan zaman cümlesinde 'After + özne + had eaten' yapısı kullanılır.",
      expEN: "The past participle of 'eat' is 'eaten'. Use 'After + subject + had eaten' for the first action.",
      expUA: "Третя форма дієслова 'eat' — 'eaten'. У реченні з 'After' вживається конструкція 'After + підмет + had eaten'."
    },
    {
      level: "A1",
      sentenceType: "CLAUSE",
      category: "Time Clauses - By the time Bağlacı",
      tr: "Biz tiyatroya vardığımızda gösteri çoktan başlamıştı.",
      ua: "На той час, як ми приї́хали до теа́тру, виста́ва вже почала́ся.",
      uaPron: "na toy ças, yak mı prıYİhalı do teATru, vıSTAva vje poçaLAsya",
      correctIndex: 3,
      options: [
        {
          en: "By the time we had arrived at the theater, the show had already begun.",
          pron: "bay dı taym vii hed ıRAYVD et dı Tİİıtır, dı şou hed oolREdi biGAN",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'By the time' yan cümlesinde Past Simple ('arrived'), ana cümlede ise Past Perfect ('had already begun') kullanılır."
        },
        {
          en: "By the time we arrived at the theater, the show had already began.",
          pron: "bay dı taym vii ıRAYVD et dı Tİİıtır, dı şou hed oolREdi biGEN",
          tag: "Düzensiz Fiil Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'begin' fiilinin 3. hali 'began' (V2) değil, 'begun' (V3) olmalıdır."
        },
        {
          en: "By the time we arrived at the theater, the show has already begun.",
          pron: "bay dı taym vii ıRAYVD et dı Tİİıtır, dı şou hez oolREdi biGAN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki bir zamana ('arrived') kadar tamamlanmış eylem için 'has' değil 'had' kullanılır."
        },
        {
          en: "By the time we arrived at the theater, the show had already begun.",
          pron: "bay dı taym vii ıRAYVD et dı Tİİıtır, dı şou hed oolREdi biGAN",
          tag: "Time Clause (By the time)",
          tagClass: "kt-clause",
          whyNotTR: ""
        },
        {
          en: "By the time we arrive at the theater, the show had already begun.",
          pron: "bay dı taym vii ıRAYV et dı Tİİıtır, dı şou hed oolREdi biGAN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki bir olay anlatıldığı için 'arrive' yerine 'arrived' kullanılmalıdır."
        }
      ],
      expTR: "'By the time + V2' (-e gelindiğinde / vardığımızda) kalıbı, ana cümlede 'had + V3' ile kullanılır.",
      expEN: "The structure 'By the time + V2' pairs with 'had + V3' in the main clause.",
      expUA: "Конструкція 'By the time + V2' у головному реченні поєднується з 'had + V3'."
    },
    {
      level: "A1",
      sentenceType: "CLAUSE",
      category: "Time Clauses - Wh- Sorusu + before (Why had ... V3)",
      tr: "Otobüs gelmeden önce turistler oteli neden terk etmişti?",
      ua: "Чому́ тури́сти зали́шили готе́ль до то́го, як приї́хав авто́бус?",
      uaPron: "çoMU tuRIStı zaLIşılı hoTEL do TOho, yak prıYİhav avTObus",
      correctIndex: 4,
      options: [
        {
          en: "Why had the tourists leaved the hotel before the bus arrived?",
          pron: "vay hed dı TUUrısts liivd dı houTEL biFOOR dı bas ıRAYVD",
          tag: "Düzensiz Fiil Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'leave' düzensiz bir fiildir; 3. hali 'leaved' değil 'left' olmalıdır."
        },
        {
          en: "Why did the tourists had left the hotel before the bus arrived?",
          pron: "vay did dı TUUrısts hed left dı houTEL biFOOR dı bas ıRAYVD",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Past Perfect sorusunda 'did' ve 'had' yardımcı fiilleri yan yana kullanılmaz; sadece 'Why had the tourists left' olmalıdır."
        },
        {
          en: "Why the tourists had left the hotel before the bus arrived?",
          pron: "vay dı TUUrısts hed left dı houTEL biFOOR dı bas ıRAYVD",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'had' yardımcı fiili özneden önce gelmelidir."
        },
        {
          en: "Why had the tourists left the hotel before the bus had arrived?",
          pron: "vay hed dı TUUrısts left dı houTEL biFOOR dı bas hed ıRAYVD",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'before' bağlacından sonra ikinci eylem gelir ve Past Simple ('arrived') kullanılır."
        },
        {
          en: "Why had the tourists left the hotel before the bus arrived?",
          pron: "vay hed dı TUUrısts left dı houTEL biFOOR dı bas ıRAYVD",
          tag: "Time Clause (Wh- + before)",
          tagClass: "kt-clause",
          whyNotTR: ""
        }
      ],
      expTR: "'before + V2' yan cümlesiyle birlikte soru sorulurken ilk gerçekleşen eylem 'Why + had + özne + V3' şeklinde kurulur.",
      expEN: "When asking a question with 'before + V2', form the earlier action using 'Why + had + subject + V3'.",
      expUA: "У питанні з 'before + V2' раніша дія утворюється за схемою 'Why + had + підмет + V3'."
    },
    {
      level: "A1",
      sentenceType: "CAUSE",
      category: "Cause & Effect - Spor ve Heyecan (because + had V3)",
      tr: "Takımımız çok heyecanlıydı çünkü final maçını kazanmıştık.",
      ua: "На́ша кома́нда була́ ду́же схвильо́вана, бо ми ви́грали фіна́льний матч.",
      uaPron: "NAşa koMANda buLA DUje shvıLYOvana, bo mı VIhralı fiNALnıy maç",
      correctIndex: 1,
      options: [
        {
          en: "Our team was very excited because we have won the final match.",
          pron: "aur tiim vaz VEri ikSAYtıd biKOZ vii hev van dı FAYnıl meç",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki bir heyecanın ('was excited') daha önceki sebebini anlatırken 'have won' değil 'had won' kullanılır."
        },
        {
          en: "Our team was very excited because we had won the final match.",
          pron: "aur tiim vaz VEri ikSAYtıd biKOZ vii hed van dı FAYnıl meç",
          tag: "Cause & Effect (because)",
          tagClass: "kt-cause",
          whyNotTR: ""
        },
        {
          en: "Our team had been very excited because we had won the final match.",
          pron: "aur tiim hed biin VEri ikSAYtıd biKOZ vii hed van dı FAYnıl meç",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki eyleme birden 'had + V3' konulmaz; sonuç olan duygu durumu Past Simple ('was') olmalıdır."
        },
        {
          en: "Our team was very excited because we had win the final match.",
          pron: "aur tiim vaz VEri ikSAYtıd biKOZ vii hed vin dı FAYnıl meç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'win' fiilinin 3. hali 'win' değil 'won' olmalıdır ('had won')."
        },
        {
          en: "Our team is very excited because we had won the final match.",
          pron: "aur tiim iz VEri ikSAYtıd biKOZ vii hed van dı FAYnıl meç",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki bir duygu anlatıldığı için 'is' yerine 'was' kullanılmalıdır."
        }
      ],
      expTR: "Geçmişteki bir duygunun (was excited) daha önce gerçekleşmiş sebebini açıklamak için 'because + had + V3' (because we had won) kullanılır.",
      expEN: "Use 'because + had + V3' (because we had won) to explain the earlier cause of a past emotion (was excited).",
      expUA: "Щоб пояснити попередню причину минулої емоції (was excited), вживається 'because + had + V3' (because we had won)."
    },
    {
      level: "A1",
      sentenceType: "CAUSE",
      category: "Cause & Effect - Unutkanlık ve Şaşırma (had forgotten)",
      tr: "Arkadaşım istasyonda şaşırmıştı çünkü tren biletini evde unutmuştu.",
      ua: "Мій друг був здиво́ваний на вокза́лі, бо забу́в свій квито́к на по́їзд вдо́ма.",
      uaPron: "miy druh buv zdıVOvanıy na vokZAli, bo zaBUV sviy kvıTOK na POyizd VDOma",
      correctIndex: 0,
      options: [
        {
          en: "My friend was surprised at the station because he had forgotten his train ticket at home.",
          pron: "may frend vaz sırPRAYZD et dı STEYşın biKOZ hii hed fırGAtın hiz treyn Tİkıt et houm",
          tag: "Cause & Effect (because)",
          tagClass: "kt-cause",
          whyNotTR: ""
        },
        {
          en: "My friend was surprised at the station because he had forgot his train ticket at home.",
          pron: "may frend vaz sırPRAYZD et dı STEYşın biKOZ hii hed fırGAT hiz treyn Tİkıt et houm",
          tag: "Düzensiz Fiil Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiilinin 3. hali 'forgot' (V2) değil, 'forgotten' (V3) olmalıdır ('had forgotten')."
        },
        {
          en: "My friend had been surprised at the station because he had forgotten his train ticket at home.",
          pron: "may frend hed biin sırPRAYZD et dı STEYşın biKOZ hii hed fırGAtın hiz treyn Tİkıt et houm",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki cümlecikte birden 'had + V3' kullanılmaz; şaşırma anı Past Simple ('was surprised') olmalıdır."
        },
        {
          en: "My friend was surprised at the station because he has forgotten his train ticket at home.",
          pron: "may frend vaz sırPRAYZD et dı STEYşın biKOZ hii hez fırGAtın hiz treyn Tİkıt et houm",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki bir durumun ('was surprised') öncesindeki sebep için 'has forgotten' değil 'had forgotten' kullanılır."
        },
        {
          en: "My friend was surprised at the station because he forgotten his train ticket at home.",
          pron: "may frend vaz sırPRAYZD et dı STEYşın biKOZ hii fırGAtın hiz treyn Tİkıt et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Fiilin 3. hali ('forgotten') tek başına kullanılamaz; önünde 'had' yardımcı fiili bulunmalıdır."
        }
      ],
      expTR: "'forget' fiilinin 3. hali 'forgotten'dır. İstasyonda şaşırmadan önce bileti unuttuğu için 'because he had forgotten' kullanılır.",
      expEN: "The past participle of 'forget' is 'forgotten'. Since he forgot the ticket before arriving, use 'because he had forgotten'.",
      expUA: "Третя форма дієслова 'forget' — 'forgotten'. Оскільки він забув квиток до приходу на вокзал, вживається 'because he had forgotten'."
    },
    {
      level: "A1",
      sentenceType: "CAUSE",
      category: "Cause & Effect - Rahatlama Duygusu (because + had booked)",
      tr: "Çok rahatlamıştık çünkü otel odamızı haftalar öncesinden ayırtmıştık.",
      ua: "Ми відчу́ли вели́ке поле́гшення, бо забронюва́ли но́мер у готе́лі за кі́лька ти́жнів до по́їздки.",
      uaPron: "mı vidÇUlı veLIke poLEHşennya, bo zabronyuVAlı NOmer u hoTEli za KİLka TIJniv do POyizdkı",
      correctIndex: 2,
      options: [
        {
          en: "We felt very relieved because we have booked our hotel room weeks earlier.",
          pron: "vii felt VEri riLİİVD biKOZ vii hev bukt aur houTEL ruum viiks ÖRliır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki rahatlama hissinin ('felt') öncesindeki sebep için 'have booked' değil 'had booked' kullanılmalıdır."
        },
        {
          en: "We had felt very relieved because we had booked our hotel room weeks earlier.",
          pron: "vii hed felt VEri riLİİVD biKOZ vii hed bukt aur houTEL ruum viiks ÖRliır",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki eyleme birden 'had + V3' konulmaz; sonuç olan his Past Simple ('felt') olmalıdır."
        },
        {
          en: "We felt very relieved because we had booked our hotel room weeks earlier.",
          pron: "vii felt VEri riLİİVD biKOZ vii hed bukt aur houTEL ruum viiks ÖRliır",
          tag: "Cause & Effect (because)",
          tagClass: "kt-cause",
          whyNotTR: ""
        },
        {
          en: "We felt very relieved because we had book our hotel room weeks earlier.",
          pron: "vii felt VEri riLİİVD biKOZ vii hed buk aur houTEL ruum viiks ÖRliır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'had' yardımcı fiilinden sonra fiilin 3. hali ('booked') gelmelidir."
        },
        {
          en: "We feel very relieved because we had booked our hotel room weeks earlier.",
          pron: "vii fiil VEri riLİİVD biKOZ vii hed bukt aur houTEL ruum viiks ÖRliır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki bir olay anlatıldığı için 'feel' geniş zaman değil, Past Simple ('felt') olmalıdır."
        }
      ],
      expTR: "Geçmişte yaşanan rahatlama duygusunun (felt relieved) daha önceki sebebini anlatmak için 'because we had booked' kullanılır.",
      expEN: "Use 'because we had booked' to show the earlier action that caused us to feel relieved in the past.",
      expUA: "Використовуйте 'because we had booked', щоб показати ранішу дію, яка викликала полегшення в минулому."
    },
    {
      level: "A1",
      sentenceType: "CAUSE",
      category: "Cause & Effect - Olumsuz Sebep (because + hadn't V3)",
      tr: "Yolcular yorgundu çünkü gece uçuşunda hiç uyumamışlardı.",
      ua: "Пасажи́ри бу́ли вто́млені, бо зо́всім не спа́ли під час нічно́го перельо́ту.",
      uaPron: "pasaJIrı BUlı VTOMleni, bo ZOVsim ne SPAlı pid ças niÇNOho pereLYOtu",
      correctIndex: 3,
      options: [
        {
          en: "The passengers were tired because they had not slepted on the night flight.",
          pron: "dı PEsıncırz vör TAYırd biKOZ dey hed nat sleptıd on dı nayt flayt",
          tag: "Düzensiz Fiil Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'sleep' fiilinin 3. hali 'slepted' değil, 'slept' olmalıdır ('had not slept')."
        },
        {
          en: "The passengers were tired because they have not slept on the night flight.",
          pron: "dı PEsıncırz vör TAYırd biKOZ dey hev nat slept on dı nayt flayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki yorgunluğun ('were tired') daha önceki sebebi için 'have not' değil 'had not' kullanılır."
        },
        {
          en: "The passengers had been tired because they had not slept on the night flight.",
          pron: "dı PEsıncırz hed biin TAYırd biKOZ dey hed nat slept on dı nayt flayt",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki tarafta birden 'had + V3' kullanılmaz; yorgun olma durumu Past Simple ('were tired') olmalıdır."
        },
        {
          en: "The passengers were tired because they had not slept on the night flight.",
          pron: "dı PEsıncırz vör TAYırd biKOZ dey hed nat slept on dı nayt flayt",
          tag: "Cause & Effect (because)",
          tagClass: "kt-cause",
          whyNotTR: ""
        },
        {
          en: "The passengers were tired because they did not slept on the night flight.",
          pron: "dı PEsıncırz vör TAYırd biKOZ dey did nat slept on dı nayt flayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did not' ile fiilin geçmiş zaman hali ('slept') kullanılmaz; ayrıca daha önceki sebep için 'had not slept' gerekir."
        }
      ],
      expTR: "'sleep' fiilinin 3. hali 'slept'tir. Yorgunluktan daha önce gerçekleşen olumsuz sebep 'because they had not slept' şeklinde ifade edilir.",
      expEN: "The past participle of 'sleep' is 'slept'. Express the earlier negative cause using 'because they had not slept'.",
      expUA: "Третя форма дієслова 'sleep' — 'slept'. Попередня заперечна причина передається через 'because they had not slept'."
    },
    {
      level: "A1",
      sentenceType: "CAUSE",
      category: "Cause & Effect - Yağmurlu Gün Sürprizi (because + had taken)",
      tr: "Yağmurlu günde ıslanmadık çünkü yanımıza şemsiye almıştık.",
      ua: "Ми не промо́кли в дощови́й день, бо взя́ли із собо́ю парасо́льки.",
      uaPron: "mı ne proMOkli v doşçoVIY dey, bo VZYAlı iz soBOyu paraSOLkı",
      correctIndex: 4,
      options: [
        {
          en: "We did not get wet on the rainy day because we had took umbrellas with us.",
          pron: "vii did nat get vet on dı REYni dey biKOZ vii hed tuk amBRElız vit as",
          tag: "Düzensiz Fiil Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'take' fiilinin 3. hali 'took' (V2) değil, 'taken' (V3) olmalıdır ('had taken')."
        },
        {
          en: "We had not gotten wet on the rainy day because we had taken umbrellas with us.",
          pron: "vii hed nat GAtın vet on dı REYni dey biKOZ vii hed TEYkın amBRElız vit as",
          tag: "Çift had + V3 Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İki eyleme birden 'had + V3' konulmaz; sonuç olan ıslanmama eylemi Past Simple ('did not get wet') olmalıdır."
        },
        {
          en: "We did not get wet on the rainy day because we have taken umbrellas with us.",
          pron: "vii did nat get vet on dı REYni dey biKOZ vii hev TEYkın amBRElız vit as",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişteki bir olayın ('did not get wet') öncesindeki sebep için 'have taken' değil 'had taken' kullanılır."
        },
        {
          en: "We did not got wet on the rainy day because we had taken umbrellas with us.",
          pron: "vii did nat gat vet on dı REYni dey biKOZ vii hed TEYkın amBRElız vit as",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did not' yardımcı fiilinden sonra ana fiil yalın halde ('get') kullanılmalıdır."
        },
        {
          en: "We did not get wet on the rainy day because we had taken umbrellas with us.",
          pron: "vii did nat get vet on dı REYni dey biKOZ vii hed TEYkın amBRElız vit as",
          tag: "Cause & Effect (because)",
          tagClass: "kt-cause",
          whyNotTR: ""
        }
      ],
      expTR: "'take' fiilinin 2. hali 'took', 3. hali 'taken'dır. Önce şemsiyeleri yanımıza aldığımız için 'because we had taken' kullanılır.",
      expEN: "The past participle of 'take' is 'taken'. Use 'because we had taken' for the action completed beforehand.",
      expUA: "Третя форма дієслова 'take' — 'taken'. Використовуйте 'because we had taken' для дії, виконаної заздалегідь."
    },
/* ==========================================================================
     A1 — PAKET 1 (SORULAR: 1–5 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Yemek ve Arama (when + V2, had + V3)",
    tr: "O aradığında onlar akşam yemeğini yemişti.",
    ua: "Коли́ він зателефонува́в, вони́ вже повече́ряли.",
    uaPron: "koLI vin zatelefonuVAV, voNI vje poveÇEryalı",
    correctIndex: 2,
    options: [
      {
        en: "When he had called, they ate dinner.",
        pron: "ven hii hed koold, dey eyt Dİnır",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen yemek yeme eylemine 'had eaten', sonra gerçekleşen arama eylemine 'called' verilmelidir."
      },
      {
        en: "When he called, they had ate dinner.",
        pron: "ven hii koold, dey hed eyt Dİnır",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'eat' fiilinin 2. hali 'ate' değil, 3. hali 'eaten' kullanılmalıdır ('had eaten')."
      },
      {
        en: "When he called, they had eaten dinner.",
        pron: "ven hii koold, dey hed İİtın Dİnır",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When he called, they have eaten dinner.",
        pron: "ven hii koold, dey hev İİtın Dİnır",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('called') bittiği için 'have eaten' değil 'had eaten' kullanılır."
      },
      {
        en: "They had eaten dinner yesterday.",
        pron: "dey hed İİtın Dİnır YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Ortada kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Arama eyleminden ('called') daha önce tamamlanan yemek yeme eylemi için 'had + V3' ('had eaten') kullanılır.",
    expEN: "Use 'had + V3' ('had eaten') for the dinner that happened before the phone call ('called').",
    expUA: "Для дії, що завершилася до дзвінка ('called'), вживається 'had + V3' ('had eaten')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    tr: "Biz gelmeden önce o öğle yemeğini pişirmişti.",
    ua: "Вона́ приготува́ла обі́д до то́го, як ми прийшли́.",
    uaPron: "voNA prıhotuVAla oBİD do TOho, yak mı prıyŞLI",
    correctIndex: 0,
    options: [
      {
        en: "She had cooked lunch before we came.",
        pron: "şii hed kukt lanç biFOOR vii keym",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "She had cooked lunch before we had come.",
        pron: "şii hed kukt lanç biFOOR vii hed kam",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        en: "She cooked lunch before we had come.",
        pron: "şii kukt lanç biFOOR vii hed kam",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan yemek pişirme eylemi 'had cooked', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        en: "She has cooked lunch before we came.",
        pron: "şii hez kukt lanç biFOOR vii keym",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'has cooked' değil 'had cooked' kullanılır."
      },
      {
        en: "She had cooked lunch in the kitchen.",
        pron: "şii hed kukt lanç in dı Kİçın",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce biten ilk eylem ('had cooked' — had + V3) yer alır.",
    expEN: "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had cooked') for the earlier event.",
    expUA: "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had cooked')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    tr: "O su içti çünkü koşmuştu.",
    ua: "Він ви́пив води́, тому́ що бі́гав.",
    uaPron: "vin VIpıv voDI, toMU şço Bİhav",
    correctIndex: 4,
    options: [
      {
        en: "He drank water because he had ran.",
        pron: "hii drenk VOtır biKOZ hii hed ren",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'run' fiilinin 2. hali 'ran'dır; 'had' sonrasında 3. hali olan 'run' kullanılmalıdır ('had run')."
      },
      {
        en: "He had drunk water because he ran.",
        pron: "hii hed drank VOtır biKOZ hii ren",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce koşma eylemi ('had run'), sonra su içme eylemi ('drank') gerçekleşmiştir."
      },
      {
        en: "He drank water because he has run.",
        pron: "hii drenk VOtır biKOZ hii hez ran",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki su içme eyleminin ('drank') önceki sebebi için 'has run' değil 'had run' kullanılır."
      },
      {
        en: "He had run in the park today.",
        pron: "hii hed ran in dı paark tıDEY",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        en: "He drank water because he had run.",
        pron: "hii drenk VOtır biKOZ hii hed ran",
        tag: "Cause & Effect (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte su içmesinin ('drank') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had run') kullanılır.",
    expEN: "Use 'because + had + V3' ('because he had run') to show the earlier reason why he drank water.",
    expUA: "Щоб пояснити ранішу причину минулої дії ('drank'), вживається 'because + had + V3' ('because he had run')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - After Bağlacı (After + had + V3, V2)",
    tr: "Ders çalıştıktan sonra eve gittim.",
    ua: "Пі́сля то́го як я повчи́вся, я пішо́в додо́му.",
    uaPron: "Pİslya TOho yak ya povÇIVsya, ya piŞOV doDOmu",
    correctIndex: 1,
    options: [
      {
        en: "After I studied, I had gone home.",
        pron: "AFtır ay STAdiid, ay hed gon houm",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had studied'), ana cümlede ikinci eylem ('went') olmalıdır."
      },
      {
        en: "After I had studied, I went home.",
        pron: "AFtır ay hed STAdiid, ay vent houm",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "After I had studied, I had went home.",
        pron: "AFtır ay hed STAdiid, ay hed vent houm",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: Hem iki eyleme birden 'had' konulmaz hem de 'go' fiilinin 3. hali 'went' değil 'gone'dur."
      },
      {
        en: "After I have studied, I went home.",
        pron: "AFtır ay hev STAdiid, ay vent houm",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki eve gidişten ('went') önce tamamlanan eylem için 'have' değil 'had' kullanılır."
      },
      {
        en: "I had studied at school every day.",
        pron: "ay hed STAdiid et skuul EVri dey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had studied'), ana cümlede ise ikinci eylem ('went') kullanılır.",
    expEN: "Place the earlier action ('had studied') right after 'After', followed by the second action ('went').",
    expUA: "Одразу після 'After' ставиться перша дія ('had studied'), а в головному реченні — друга дія ('went')."
  },
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzensiz Fiil (had gone)",
    tr: "Sen aradığında babam gitmişti.",
    ua: "Коли́ ти зателефонува́в, мій та́то вже пішо́в.",
    uaPron: "koLI tı zatelefonuVAV, miy TAto vje piŞOV",
    correctIndex: 3,
    options: [
      {
        en: "When you called, my father had went.",
        pron: "ven yuu koold, may FAdır hed vent",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'go' fiilinin 2. hali 'went' değil, 3. hali 'gone' kullanılmalıdır ('had gone')."
      },
      {
        en: "When you had called, my father went.",
        pron: "ven yuu hed koold, may FAdır vent",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen gitme eylemi 'had gone', sonra olan arama eylemi 'called' olmalıdır."
      },
      {
        en: "When you called, my father has gone.",
        pron: "ven yuu koold, may FAdır hez gon",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki arama anından ('called') önce olan eylem için 'has gone' değil 'had gone' kullanılır."
      },
      {
        en: "When you called, my father had gone.",
        pron: "ven yuu koold, may FAdır hed gon",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "My father had gone to the store.",
        pron: "may FAdır hed gon tu dı stoor",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'go' fiilinin 3. hali 'gone'dur; arama anından ('called') önce gerçekleşen gitme eylemi 'had gone' ile kurulur.",
    expEN: "The past participle (V3) of 'go' is 'gone'; use 'had gone' for the departure before the call ('called').",
    expUA: "Третя форма дієслова 'go' — 'gone'; для дії, що відбулася до дзвінка ('called'), вживається 'had gone'."
  },
/* ==========================================================================
     A1 — PAKET 2 (SORULAR: 6–10 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Ulaşım ve Ödeme (when + V2, had + V3)",
    tr: "Otobüs geldiğinde biz ödeme yapmıştık.",
    ua: "Коли́ приї́хав авто́бус, ми вже заплати́ли.",
    uaPron: "koLI prıYİhav avTObus, mı vje zaplaTİlı",
    correctIndex: 1,
    options: [
      {
        en: "When the bus had come, we paid.",
        pron: "ven dı bas hed kam, vii peyd",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen ödeme eylemine 'had paid', sonra olan otobüsün gelişine 'came' verilmelidir."
      },
      {
        en: "When the bus came, we had paid.",
        pron: "ven dı bas keym, vii hed peyd",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When the bus came, we had pay.",
        pron: "ven dı bas keym, vii hed pey",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'pay' fiilinin yalın hali değil, 3. hali olan 'paid' kullanılmalıdır ('had paid')."
      },
      {
        en: "When the bus came, we have paid.",
        pron: "ven dı bas keym, vii hev peyd",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'have paid' değil 'had paid' kullanılır."
      },
      {
        en: "We had paid on the bus yesterday.",
        pron: "vii hed peyd on dı bas YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Otobüs gelmeden ('came') daha önce tamamlanan ödeme eylemi için 'had + V3' ('had paid') kullanılır.",
    expEN: "Use 'had + V3' ('had paid') for the payment completed before the bus arrived ('came').",
    expUA: "Для оплати, здійсненої до прибуття автобуса ('came'), вживається 'had + V3' ('had paid')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    tr: "Biz gelmeden önce onlar yiyecek satın almıştı.",
    ua: "Вони́ купи́ли ї́жу до то́го, як ми прийшли́.",
    uaPron: "voNI kuPİlı Yİju do TOho, yak mı prıyŞLI",
    correctIndex: 3,
    options: [
      {
        en: "They bought food before we had come.",
        pron: "dey boot fuud biFOOR vii hed kam",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan satın alma eylemi 'had bought', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        en: "They had bought food before we had come.",
        pron: "dey hed boot fuud biFOOR vii hed kam",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        en: "They have bought food before we came.",
        pron: "dey hev boot fuud biFOOR vii keym",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'have bought' değil 'had bought' kullanılır."
      },
      {
        en: "They had bought food before we came.",
        pron: "dey hed boot fuud biFOOR vii keym",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "They had bought food at the store.",
        pron: "dey hed boot fuud et dı stoor",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce biten ilk eylem ('had bought' — had + V3) yer alır.",
    expEN: "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had bought') for the earlier event.",
    expUA: "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had bought')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    tr: "Erkek kardeşim uyudu çünkü çalışmıştı.",
    ua: "Мій брат спав, тому́ що він працюва́в.",
    uaPron: "miy brat spav, toMU şço vin pratsyuVAV",
    correctIndex: 0,
    options: [
      {
        en: "My brother slept because he had worked.",
        pron: "may BRAıdır slept biKOZ hii hed vörkt",
        tag: "Cause & Effect (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My brother had slept because he worked.",
        pron: "may BRAıdır hed slept biKOZ hii vörkt",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce çalışma eylemi ('had worked'), sonra uyuma eylemi ('slept') gerçekleşmiştir."
      },
      {
        en: "My brother slept because he has worked.",
        pron: "may BRAıdır slept biKOZ hii hez vörkt",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyuma eyleminin ('slept') önceki sebebi için 'has worked' değil 'had worked' kullanılır."
      },
      {
        en: "My brother slept because he had work.",
        pron: "may BRAıdır slept biKOZ hii hed vörk",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('work') değil 3. hali ('worked') gelmelidir."
      },
      {
        en: "My brother had worked in his room.",
        pron: "may BRAıdır hed vörkt in hiz ruum",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Geçmişte uyumasının ('slept') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had worked') kullanılır.",
    expEN: "Use 'because + had + V3' ('because he had worked') to explain the earlier reason why he slept.",
    expUA: "Щоб пояснити ранішу причину минулої дії ('slept'), вживається 'because + had + V3' ('because he had worked')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - After Bağlacı (After + had + V3, V2)",
    tr: "Öğrenci yazdıktan sonra gitti.",
    ua: "Пі́сля то́го як студе́нт написа́в, він пішо́в.",
    uaPron: "Pİslya TOho yak stuDENT napıSAV, vin piŞOV",
    correctIndex: 4,
    options: [
      {
        en: "After the student wrote, he had gone.",
        pron: "AFtır dı STUUdınt rout, hii hed gon",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had written'), ana cümlede ikinci eylem ('went') olmalıdır."
      },
      {
        en: "After the student had wrote, he went.",
        pron: "AFtır dı STUUdınt hed rout, hii vent",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'write' fiilinin 2. hali 'wrote' değil, 3. hali 'written' kullanılmalıdır ('had written')."
      },
      {
        en: "After the student has written, he went.",
        pron: "AFtır dı STUUdınt hez Rİtın, hii vent",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki gidişten ('went') önce tamamlanan eylem için 'has' değil 'had' kullanılır."
      },
      {
        en: "The student had written at school today.",
        pron: "dı STUUdınt hed Rİtın et skuul tıDEY",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        en: "After the student had written, he went.",
        pron: "AFtır dı STUUdınt hed Rİtın, hii vent",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      }
    ],
    expTR: "'write' fiilinin 3. hali 'written'dır; 'After' sonrasında ilk eylem ('had written'), ana cümlede ikinci eylem ('went') yer alır.",
    expEN: "The past participle of 'write' is 'written'; place 'had written' right after 'After', followed by 'went'.",
    expUA: "Третя форма дієслова 'write' — 'written'; після 'After' вживається 'had written', а в головному реченні — 'went'."
  },
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzensiz Fiil (had seen)",
    tr: "Onlar geldiğinde seni görmüştüm.",
    ua: "Коли́ вони́ прийшли́, я вже ба́чив тебе́.",
    uaPron: "koLI voNI prıyŞLI, ya vje BAçıv teBE",
    correctIndex: 2,
    options: [
      {
        en: "When they came, I had saw you.",
        pron: "ven dey keym, ay hed soo yuu",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'see' fiilinin 2. hali 'saw' değil, 3. hali 'seen' kullanılmalıdır ('had seen')."
      },
      {
        en: "When they had come, I saw you.",
        pron: "ven dey hed kam, ay soo yuu",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen görme eylemi 'had seen', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        en: "When they came, I had seen you.",
        pron: "ven dey keym, ay hed siin yuu",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When they came, I have seen you.",
        pron: "ven dey keym, ay hev siin yuu",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki gelme anından ('came') önce olan eylem için 'have seen' değil 'had seen' kullanılır."
      },
      {
        en: "I had seen you in the park.",
        pron: "ay hed siin yuu in dı paark",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'see' fiilinin 3. hali 'seen'dir; onlar gelmeden ('came') önce gerçekleşen görme eylemi 'had seen' ile kurulur.",
    expEN: "The past participle (V3) of 'see' is 'seen'; use 'had seen' for the action before they arrived ('came').",
    expUA: "Третя форма дієслова 'see' — 'seen'; для дії, що відбулася до їхнього приходу ('came'), вживається 'had seen'."
  },
/* ==========================================================================
     A1 — PAKET 3 (SORULAR: 11–15 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Ev İşleri ve Sıralama (when + V2, had + V3)",
    tr: "Annem geldiğinde kız kardeşim odayı temizlemişti.",
    ua: "Коли́ прийшла́ ма́ма, моя́ сестра́ вже прибра́ла кімна́ту.",
    uaPron: "koLI prıyŞLA MAma, moYA sesTRA vje prıbRAla kimNAtu",
    correctIndex: 4,
    options: [
      {
        en: "When my mother had arrived, my sister cleaned the room.",
        pron: "ven may MAdır hed ıRAYVD, may SİStır kliind dı ruum",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan oda temizleme eylemine 'had cleaned', sonra gerçekleşen varışa Past Simple verilmelidir."
      },
      {
        en: "When my mother arrived, my sister had clean the room.",
        pron: "ven may MAdır ıRAYVD, may SİStır hed kliin dı ruum",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('clean') değil, 3. hali ('cleaned') gelmelidir."
      },
      {
        en: "When my mother arrived, my sister has cleaned the room.",
        pron: "ven may MAdır ıRAYVD, may SİStır hez kliind dı ruum",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte tamamlandığı için 'has cleaned' değil 'had cleaned' kullanılır."
      },
      {
        en: "My sister had cleaned the room yesterday.",
        pron: "may SİStır hed kliind dı ruum YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        en: "When my mother arrived, my sister had cleaned the room.",
        pron: "ven may MAdır ıRAYVD, may SİStır hed kliind dı ruum",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      }
    ],
    expTR: "Annem gelmeden daha önce tamamlanan temizleme eylemi için 'had + V3' ('had cleaned') kullanılır.",
    expEN: "Use 'had + V3' ('had cleaned') for the cleaning completed before my mother arrived.",
    expUA: "Для прибирання, завершеного до приходу мами, вживається 'had + V3' ('had cleaned')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    tr: "Biz oturmadan önce öğretmen kapıyı açmıştı.",
    ua: "Вчи́тель відчини́в две́рі до то́го, як ми сі́ли.",
    uaPron: "VÇItel vidçıNIV DVEri do TOho, yak mı Sİlı",
    correctIndex: 2,
    options: [
      {
        en: "The teacher opened the door before we had sat.",
        pron: "dı Tİİçır OUpınd dı door biFOOR vii hed set",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan kapıyı açma eylemi 'had opened', sonra olan oturma eylemi 'sat' olmalıdır."
      },
      {
        en: "The teacher had opened the door before we had sat.",
        pron: "dı Tİİçır hed OUpınd dı door biFOOR vii hed set",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('sat') gelir."
      },
      {
        en: "The teacher had opened the door before we sat.",
        pron: "dı Tİİçır hed OUpınd dı door biFOOR vii set",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "The teacher has opened the door before we sat.",
        pron: "dı Tİİçır hez OUpınd dı door biFOOR vii set",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'sat' eyleminden öncesini anlatırken 'has opened' değil 'had opened' kullanılır."
      },
      {
        en: "The teacher had opened the class door.",
        pron: "dı Tİİçır hed OUpınd dı kles door",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'before' bağlacından sonra ikinci eylem ('sat' — V2), ana cümlede ise daha önce biten ilk eylem ('had opened' — had + V3) yer alır.",
    expEN: "Use Past Simple ('sat') after 'before' for the second event, and 'had + V3' ('had opened') for the earlier event.",
    expUA: "Після 'before' вживається друга дія ('sat' — V2), а в головному реченні — раніша дія ('had opened')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    tr: "Çocuk yürüdü çünkü araba durmuştu.",
    ua: "Дити́на пішла́ пі́шки, тому́ що маши́на зупини́лася.",
    uaPron: "dıTIna piŞLA PİŞkı, toMU şço maŞIna zupıNIlasya",
    correctIndex: 1,
    options: [
      {
        en: "The child had walked because the car stopped.",
        pron: "dı çayld hed vookt biKOZ dı kaar stapt",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce arabanın durması ('had stopped'), sonra çocuğun yürümesi ('walked') gerçekleşmiştir."
      },
      {
        en: "The child walked because the car had stopped.",
        pron: "dı çayld vookt biKOZ dı kaar hed stapt",
        tag: "Cause & Effect (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The child walked because the car has stopped.",
        pron: "dı çayld vookt biKOZ dı kaar hez stapt",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yürüme eyleminin ('walked') önceki sebebi için 'has stopped' değil 'had stopped' kullanılır."
      },
      {
        en: "The child walked because the car had stop.",
        pron: "dı çayld vookt biKOZ dı kaar hed stap",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('stop') değil 3. hali ('stopped') gelmelidir."
      },
      {
        en: "The car had stopped in the street.",
        pron: "dı kaar hed stapt in dı striit",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Geçmişte yürümesinin ('walked') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because the car had stopped') kullanılır.",
    expEN: "Use 'because + had + V3' ('because the car had stopped') to explain the earlier reason why the child walked.",
    expUA: "Щоб пояснити ранішу причину минулої дії ('walked'), вживається 'because + had + V3' ('because the car had stopped')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - After Bağlacı (After + had + V3, V2)",
    tr: "Kitabı okuduktan sonra ben uyandım.",
    ua: "Пі́сля то́го як я прочита́в кни́гу, я проки́нувся.",
    uaPron: "Pİslya TOho yak ya proçıTAV KNIhu, ya proKInuvsya",
    correctIndex: 3,
    options: [
      {
        en: "After I read the book, I had woken up.",
        pron: "AFtır ay red dı buk, ay hed VOUkın ap",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had read'), ana cümlede ikinci eylem ('woke up') olmalıdır."
      },
      {
        en: "After I had readed the book, I woke up.",
        pron: "AFtır ay hed REdıd dı buk, ay vouk ap",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'read' düzensiz bir fiildir; 3. hali 'readed' değil 'read' (telaffuzu: red) olarak yazılır."
      },
      {
        en: "After I have read the book, I woke up.",
        pron: "AFtır ay hev red dı buk, ay vouk ap",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyanmadan ('woke up') önce tamamlanan eylem için 'have' değil 'had' kullanılır."
      },
      {
        en: "After I had read the book, I woke up.",
        pron: "AFtır ay hed red dı buk, ay vouk ap",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "I had read the book in bed.",
        pron: "ay hed red dı buk in bed",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'read' fiilinin 3. hali yazılış olarak aynıdır ('read', okunuşu 'red'); 'After' sonrasında ilk eylem ('had read'), ana cümlede ikinci eylem ('woke up') yer alır.",
    expEN: "The past participle of 'read' is spelled 'read' (pronounced 'red'); place 'had read' right after 'After', followed by 'woke up'.",
    expUA: "Третя форма дієслова 'read' пишеться так само ('read', читається 'red'); після 'After' вживається 'had read', а в головному реченні — 'woke up'."
  },
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzensiz Fiil (had taken)",
    tr: "Doktor baktığında kedi çantayı almıştı.",
    ua: "Коли́ лі́кар подиви́вся, кіт уже́ взяв су́мку.",
    uaPron: "koLI Lİkar podıVIVsya, kit uJE vzyav SUMku",
    correctIndex: 0,
    options: [
      {
        en: "When the doctor looked, the cat had taken the bag.",
        pron: "ven dı DAKtır lukt, dı ket hed TEYkın dı beg",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When the doctor looked, the cat had took the bag.",
        pron: "ven dı DAKtır lukt, dı ket hed tuk dı beg",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'take' fiilinin 2. hali 'took' değil, 3. hali 'taken' kullanılmalıdır ('had taken')."
      },
      {
        en: "When the doctor had looked, the cat took the bag.",
        pron: "ven dı DAKtır hed lukt, dı ket tuk dı beg",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen çantayı alma eylemi 'had taken', sonra olan bakma eylemi 'looked' olmalıdır."
      },
      {
        en: "When the doctor looked, the cat has taken the bag.",
        pron: "ven dı DAKtır lukt, dı ket hez TEYkın dı beg",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki bakma anından ('looked') önce olan eylem için 'has taken' değil 'had taken' kullanılır."
      },
      {
        en: "The cat had taken the bag yesterday.",
        pron: "dı ket hed TEYkın dı beg YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'take' fiilinin 3. hali 'taken'dır; doktor bakmadan ('looked') önce gerçekleşen alma eylemi 'had taken' ile kurulur.",
    expEN: "The past participle (V3) of 'take' is 'taken'; use 'had taken' for the action before the doctor looked ('looked').",
    expUA: "Третя форма дієслова 'take' — 'taken'; для дії, що відбулася до того, як лікар подивився ('looked'), вживається 'had taken'."
  },
/* ==========================================================================
     A1 — PAKET 4 (SORULAR: 16–20 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Yardım ve Varış (when + V2, had + V3)",
    tr: "Onlar geldiğinde erkek kardeşim yardım etmişti.",
    ua: "Коли́ вони́ прийшли́, мій брат уже́ допомі́г.",
    uaPron: "koLI voNI prıyŞLI, miy brat uJE dopoMİH",
    correctIndex: 3,
    options: [
      {
        en: "When they had come, my brother helped.",
        pron: "ven dey hed kam, may BRAıdır helpt",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan yardım eylemine 'had helped', sonra gerçekleşen gelişe 'came' verilmelidir."
      },
      {
        en: "When they came, my brother had help.",
        pron: "ven dey keym, may BRAıdır hed help",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('help') değil, 3. hali ('helped') gelmelidir."
      },
      {
        en: "When they came, my brother has helped.",
        pron: "ven dey keym, may BRAıdır hez helpt",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'has helped' değil 'had helped' kullanılır."
      },
      {
        en: "When they came, my brother had helped.",
        pron: "ven dey keym, may BRAıdır hed helpt",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "My brother had helped at school today.",
        pron: "may BRAıdır hed helpt et skuul tıDEY",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Onlar gelmeden ('came') daha önce tamamlanan yardım eylemi için 'had + V3' ('had helped') kullanılır.",
    expEN: "Use 'had + V3' ('had helped') for the help completed before they arrived ('came').",
    expUA: "Для допомоги, наданої до їхнього приходу ('came'), вживається 'had + V3' ('had helped')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Before Bağlacı ve Düzensiz Fiil (had drunk)",
    tr: "Sen gelmeden önce biz kahve içmiştik.",
    ua: "Ми ви́пили ка́ви до то́го, як ти прийшо́в.",
    uaPron: "mı VIpılı KAvı do TOho, yak tı prıyŞOV",
    correctIndex: 1,
    options: [
      {
        en: "We had drank coffee before you came.",
        pron: "vii hed drenk KOfi biFOOR yuu keym",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'drink' fiilinin 2. hali 'drank' değil, 3. hali 'drunk' kullanılmalıdır ('had drunk')."
      },
      {
        en: "We had drunk coffee before you came.",
        pron: "vii hed drank KOfi biFOOR yuu keym",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "We had drunk coffee before you had come.",
        pron: "vii hed drank KOfi biFOOR yuu hed kam",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        en: "We drank coffee before you had come.",
        pron: "vii drenk KOfi biFOOR yuu hed kam",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan kahve içme eylemi 'had drunk', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        en: "We have drunk coffee before you came.",
        pron: "vii hev drank KOfi biFOOR yuu keym",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'have drunk' değil 'had drunk' kullanılır."
      }
    ],
    expTR: "'drink' fiilinin 3. hali 'drunk'tır; 'before' bağlacından sonra ikinci eylem ('came'), ana cümlede ise ilk eylem ('had drunk') yer alır.",
    expEN: "The past participle of 'drink' is 'drunk'; use 'came' after 'before' and 'had drunk' for the earlier action.",
    expUA: "Третя форма дієслова 'drink' — 'drunk'; після 'before' вживається 'came', а для ранішої дії — 'had drunk'."
  },
  {
    level: "A1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    tr: "O ekmek yedi çünkü koşmuştu.",
    ua: "Вона́ з'ї́ла хліб, тому́ що бі́гала.",
    uaPron: "voNA ZYİla hlib, toMU şço Bİhala",
    correctIndex: 4,
    options: [
      {
        en: "She ate bread because she had ran.",
        pron: "şii eyt bred biKOZ şii hed ren",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'run' fiilinin 2. hali 'ran' değil, 3. hali 'run' kullanılmalıdır ('had run')."
      },
      {
        en: "She had eaten bread because she ran.",
        pron: "şii hed İİtın bred biKOZ şii ren",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce koşma eylemi ('had run'), sonra ekmek yeme eylemi ('ate') gerçekleşmiştir."
      },
      {
        en: "She ate bread because she has run.",
        pron: "şii eyt bred biKOZ şii hez ran",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yeme eyleminin ('ate') önceki sebebi için 'has run' değil 'had run' kullanılır."
      },
      {
        en: "She had run home yesterday morning.",
        pron: "şii hed ran houm YEStırdey MOORning",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        en: "She ate bread because she had run.",
        pron: "şii eyt bred biKOZ şii hed ran",
        tag: "Cause & Effect (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte ekmek yemesinin ('ate') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because she had run') kullanılır.",
    expEN: "Use 'because + had + V3' ('because she had run') to explain the earlier reason why she ate bread.",
    expUA: "Щоб пояснити ранішу причину минулої дії ('ate'), вживається 'because + had + V3' ('because she had run')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - After Bağlacı (After + had + V3, V2)",
    tr: "Sen kapıyı kapattıktan sonra ben uyudum.",
    ua: "Пі́сля то́го як ти зачини́в две́рі, я засну́в.",
    uaPron: "Pİslya TOho yak tı zaçıNIV DVEri, ya zasNUV",
    correctIndex: 0,
    options: [
      {
        en: "After you had closed the door, I slept.",
        pron: "AFtır yuu hed klouzd dı door, ay slept",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "After you closed the door, I had slept.",
        pron: "AFtır yuu klouzd dı door, ay hed slept",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had closed'), ana cümlede ikinci eylem ('slept') olmalıdır."
      },
      {
        en: "After you had close the door, I slept.",
        pron: "AFtır yuu hed klouz dı door, ay slept",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('close') değil 3. hali ('closed') gelmelidir."
      },
      {
        en: "After you have closed the door, I slept.",
        pron: "AFtır yuu hev klouzd dı door, ay slept",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyuma eyleminden ('slept') önce tamamlanan eylem için 'have' değil 'had' kullanılır."
      },
      {
        en: "You had closed the kitchen door yesterday.",
        pron: "yuu hed klouzd dı Kİçın door YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had closed'), ana cümlede ise ikinci eylem ('slept') kullanılır.",
    expEN: "Place the earlier action ('had closed') right after 'After', followed by the second action ('slept').",
    expUA: "Одразу після 'After' ставиться перша дія ('had closed'), а в головному реченні — друга дія ('slept')."
  },
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzensiz Fiil (had eaten)",
    tr: "Ben baktığımda köpek yemek yemişti.",
    ua: "Коли́ я подиви́вся, соба́ка вже пої́в.",
    uaPron: "koLI ya podıVIVsya, soBAka vje poYİV",
    correctIndex: 2,
    options: [
      {
        en: "When I looked, the dog had ate.",
        pron: "ven ay lukt, dı dog hed eyt",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'eat' fiilinin 2. hali 'ate' değil, 3. hali 'eaten' kullanılmalıdır ('had eaten')."
      },
      {
        en: "When I had looked, the dog ate.",
        pron: "ven ay hed lukt, dı dog eyt",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen yemek yeme eylemi 'had eaten', sonra olan bakma eylemi 'looked' olmalıdır."
      },
      {
        en: "When I looked, the dog had eaten.",
        pron: "ven ay lukt, dı dog hed İİtın",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When I looked, the dog has eaten.",
        pron: "ven ay lukt, dı dog hez İİtın",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki bakma anından ('looked') önce olan eylem için 'has eaten' değil 'had eaten' kullanılır."
      },
      {
        en: "The dog had eaten food at home.",
        pron: "dı dog hed İİtın fuud et houm",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'eat' fiilinin 3. hali 'eaten'dır; ben bakmadan ('looked') önce gerçekleşen yemek yeme eylemi 'had eaten' ile kurulur.",
    expEN: "The past participle (V3) of 'eat' is 'eaten'; use 'had eaten' for the action before I looked ('looked').",
    expUA: "Третя форма дієслова 'eat' — 'eaten'; для дії, що відбулася до того, як я подивився ('looked'), вживається 'had eaten'."
  },
/* ==========================================================================
     A1 — PAKET 5 (SORULAR: 21–25 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzensiz Fiil (had known)",
    tr: "Sen aradığında öğretmen bilmişti.",
    ua: "Коли́ ти зателефонува́в, вчи́тель уже́ знав.",
    uaPron: "koLI tı zatelefonuVAV, VÇItel uJE znav",
    correctIndex: 0,
    options: [
      {
        en: "When you called, the teacher had known.",
        pron: "ven yuu koold, dı Tİİçır hed noun",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When you called, the teacher had knew.",
        pron: "ven yuu koold, dı Tİİçır hed nyuu",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'know' fiilinin 2. hali 'knew' değil, 3. hali 'known' kullanılmalıdır ('had known')."
      },
      {
        en: "When you had called, the teacher knew.",
        pron: "ven yuu hed koold, dı Tİİçır nyuu",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen bilme durumuna 'had known', sonra olan arama eylemine 'called' verilmelidir."
      },
      {
        en: "When you called, the teacher has known.",
        pron: "ven yuu koold, dı Tİİçır hez noun",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('called') bittiği için 'has known' değil 'had known' kullanılır."
      },
      {
        en: "The teacher had known at school today.",
        pron: "dı Tİİçır hed noun et skuul tıDEY",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'know' fiilinin 2. hali 'knew', 3. hali 'known'dur; arama anından ('called') önce gerçekleşen durum için 'had known' kullanılır.",
    expEN: "The past participle (V3) of 'know' is 'known'; use 'had known' for what happened before the call ('called').",
    expUA: "Третя форма дієслова 'know' — 'known'; для дії, що відбулася до дзвінка ('called'), вживається 'had known'."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    tr: "Otobüs gelmeden önce onlar beklemişti.",
    ua: "Вони́ почека́ли до то́го, як приї́хав авто́бус.",
    uaPron: "voNI poçeKAlı do TOho, yak prıYİhav avTObus",
    correctIndex: 2,
    options: [
      {
        en: "They waited before the bus had come.",
        pron: "dey VEYtıd biFOOR dı bas hed kam",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan bekleme eylemi 'had waited', sonra olan otobüsün gelişi 'came' olmalıdır."
      },
      {
        en: "They had waited before the bus had come.",
        pron: "dey hed VEYtıd biFOOR dı bas hed kam",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        en: "They had waited before the bus came.",
        pron: "dey hed VEYtıd biFOOR dı bas keym",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "They have waited before the bus came.",
        pron: "dey hev VEYtıd biFOOR dı bas keym",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'have waited' değil 'had waited' kullanılır."
      },
      {
        en: "They had waited in the street yesterday.",
        pron: "dey hed VEYtıd in dı striit YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce biten ilk eylem ('had waited' — had + V3) yer alır.",
    expEN: "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had waited') for the earlier event.",
    expUA: "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had waited')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    tr: "O çay içti çünkü yürümüştü.",
    ua: "Вона́ ви́пила ча́ю, тому́ що гуля́ла.",
    uaPron: "voNA VIpıla ÇAyu, toMU şço huLYAla",
    correctIndex: 4,
    options: [
      {
        en: "She had drunk tea because she walked.",
        pron: "şii hed drank tii biKOZ şii vookt",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yürüme eylemi ('had walked'), sonra çay içme eylemi ('drank') gerçekleşmiştir."
      },
      {
        en: "She drank tea because she has walked.",
        pron: "şii drenk tii biKOZ şii hez vookt",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki çay içme eyleminin ('drank') önceki sebebi için 'has walked' değil 'had walked' kullanılır."
      },
      {
        en: "She drank tea because she had walk.",
        pron: "şii drenk tii biKOZ şii hed vook",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('walk') değil 3. hali ('walked') gelmelidir."
      },
      {
        en: "She had walked in the park today.",
        pron: "şii hed vookt in dı paark tıDEY",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        en: "She drank tea because she had walked.",
        pron: "şii drenk tii biKOZ şii hed vookt",
        tag: "Cause & Effect (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte çay içmesinin ('drank') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because she had walked') kullanılır.",
    expEN: "Use 'because + had + V3' ('because she had walked') to explain the earlier reason why she drank tea.",
    expUA: "Щоб пояснити ранішу причину минулої дії ('drank'), вживається 'because + had + V3' ('because she had walked')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - After Bağlacı (After + had + V3, V2)",
    tr: "O yıkandıktan sonra kahvaltı etti.",
    ua: "Пі́сля то́го як він уми́вся, він посні́дав.",
    uaPron: "Pİslya TOho yak vin uMIVsya, vin posNİdav",
    correctIndex: 1,
    options: [
      {
        en: "After he washed, he had eaten breakfast.",
        pron: "AFtır hii vaşt, hii hed İİtın BREKfıst",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had washed'), ana cümlede ikinci eylem ('ate') olmalıdır."
      },
      {
        en: "After he had washed, he ate breakfast.",
        pron: "AFtır hii hed vaşt, hii eyt BREKfıst",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "After he had wash, he ate breakfast.",
        pron: "AFtır hii hed vaş, hii eyt BREKfıst",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('wash') değil 3. hali ('washed') gelmelidir."
      },
      {
        en: "After he has washed, he ate breakfast.",
        pron: "AFtır hii hez vaşt, hii eyt BREKfıst",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki kahvaltıdan ('ate') önce tamamlanan eylem için 'has' değil 'had' kullanılır."
      },
      {
        en: "He had washed in the morning yesterday.",
        pron: "hii hed vaşt in dı MOORning YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had washed'), ana cümlede ise ikinci eylem ('ate') kullanılır.",
    expEN: "Place the earlier action ('had washed') right after 'After', followed by the second action ('ate').",
    expUA: "Одразу після 'After' ставиться перша дія ('had washed'), а в головному реченні — друга дія ('ate')."
  },
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzenli Fiil (when + V2, had + V3)",
    tr: "O geldiğinde kız kardeşim oynamıştı.",
    ua: "Коли́ вона́ прийшла́, моя́ сестра́ вже погра́лася.",
    uaPron: "koLI voNA prıyŞLA, moYA sesTRA vje pohRAlasya",
    correctIndex: 3,
    options: [
      {
        en: "When she had come, my sister played.",
        pron: "ven şii hed kam, may SİStır pleyd",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen oyun oynama eylemi 'had played', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        en: "When she came, my sister had play.",
        pron: "ven şii keym, may SİStır hed pley",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('play') değil 3. hali ('played') gelmelidir."
      },
      {
        en: "When she came, my sister has played.",
        pron: "ven şii keym, may SİStır hez pleyd",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki gelme anından ('came') önce olan eylem için 'has played' değil 'had played' kullanılır."
      },
      {
        en: "When she came, my sister had played.",
        pron: "ven şii keym, may SİStır hed pleyd",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "My sister had played in the room.",
        pron: "may SİStır hed pleyd in dı ruum",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "O gelmeden ('came') daha önce tamamlanan oyun oynama eylemi için 'had + V3' ('had played') kullanılır.",
    expEN: "Use 'had + V3' ('had played') for the action completed before she arrived ('came').",
    expUA: "Для дії, що завершилася до її приходу ('came'), вживається 'had + V3' ('had played')."
  },
/* ==========================================================================
     A1 — PAKET 6 (SORULAR: 26–30 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzensiz Fiil (had spoken)",
    tr: "Arkadaşım aradığında biz konuşmuştuk.",
    ua: "Коли́ мій друг зателефонува́в, ми вже поговори́ли.",
    uaPron: "koLI miy druh zatelefonuVAV, mı vje pohovoRIlı",
    correctIndex: 2,
    options: [
      {
        en: "When my friend called, we had spoke.",
        pron: "ven may frend koold, vii hed spouk",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'speak' fiilinin 2. hali 'spoke' değil, 3. hali 'spoken' kullanılmalıdır ('had spoken')."
      },
      {
        en: "When my friend had called, we spoke.",
        pron: "ven may frend hed koold, vii spouk",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen konuşma eylemine 'had spoken', sonra olan arama eylemine 'called' verilmelidir."
      },
      {
        en: "When my friend called, we had spoken.",
        pron: "ven may frend koold, vii hed SPOUkın",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When my friend called, we have spoken.",
        pron: "ven may frend koold, vii hev SPOUkın",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('called') bittiği için 'have spoken' değil 'had spoken' kullanılır."
      },
      {
        en: "We had spoken at school yesterday.",
        pron: "vii hed SPOUkın et skuul YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'speak' fiilinin 2. hali 'spoke', 3. hali 'spoken'dır; arama anından ('called') önce gerçekleşen konuşma eylemi 'had spoken' ile kurulur.",
    expEN: "The past participle (V3) of 'speak' is 'spoken'; use 'had spoken' for the conversation completed before the call ('called').",
    expUA: "Третя форма дієслова 'speak' — 'spoken'; для розмови, що відбулася до дзвінка ('called'), вживається 'had spoken'."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    tr: "Sen gelmeden önce ben parayı ödemiştim.",
    ua: "Я заплати́в гро́ші до то́го, як ти прийшо́в.",
    uaPron: "ya zaplaTIV HROşi do TOho, yak tı prıyŞOV",
    correctIndex: 4,
    options: [
      {
        en: "I paid money before you had come.",
        pron: "ay peyd MAni biFOOR yuu hed kam",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan ödeme eylemi 'had paid', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        en: "I had paid money before you had come.",
        pron: "ay hed peyd MAni biFOOR yuu hed kam",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        en: "I have paid money before you came.",
        pron: "ay hev peyd MAni biFOOR yuu keym",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'have paid' değil 'had paid' kullanılır."
      },
      {
        en: "I had paid money at the store.",
        pron: "ay hed peyd MAni et dı stoor",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      },
      {
        en: "I had paid money before you came.",
        pron: "ay hed peyd MAni biFOOR yuu keym",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      }
    ],
    expTR: "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce biten ilk eylem ('had paid' — had + V3) yer alır.",
    expEN: "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had paid') for the earlier event.",
    expUA: "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had paid')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    tr: "Arkadaşım uyudu çünkü ders çalışmıştı.",
    ua: "Мій друг спав, тому́ що він вчи́вся.",
    uaPron: "miy druh spav, toMU şço vin VÇIVsya",
    correctIndex: 1,
    options: [
      {
        en: "My friend had slept because he studied.",
        pron: "may frend hed slept biKOZ hii STAdiid",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce ders çalışma eylemi ('had studied'), sonra uyuma eylemi ('slept') gerçekleşmiştir."
      },
      {
        en: "My friend slept because he had studied.",
        pron: "may frend slept biKOZ hii hed STAdiid",
        tag: "Cause & Effect (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My friend slept because he has studied.",
        pron: "may frend slept biKOZ hii hez STAdiid",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyuma eyleminin ('slept') önceki sebebi için 'has studied' değil 'had studied' kullanılır."
      },
      {
        en: "My friend slept because he had study.",
        pron: "may frend slept biKOZ hii hed STAdi",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('study') değil 3. hali ('studied') gelmelidir."
      },
      {
        en: "My friend had studied at home yesterday.",
        pron: "may frend hed STAdiid et houm YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Geçmişte uyumasının ('slept') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because he had studied') kullanılır.",
    expEN: "Use 'because + had + V3' ('because he had studied') to explain the earlier reason why your friend slept.",
    expUA: "Щоб пояснити ранішу причину минулої дії ('slept'), вживається 'because + had + V3' ('because he had studied')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - After Bağlacı ve Düzensiz Fiil (After + had come)",
    tr: "O eve geldikten sonra biz yemek yedik.",
    ua: "Пі́сля то́го як він прийшо́в додо́му, ми пої́ли.",
    uaPron: "Pİslya TOho yak vin prıyŞOV doDOmu, mı poYİlı",
    correctIndex: 3,
    options: [
      {
        en: "After he came home, we had eaten.",
        pron: "AFtır hii keym houm, vii hed İİtın",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had come'), ana cümlede ikinci eylem ('ate') olmalıdır."
      },
      {
        en: "After he had came home, we ate.",
        pron: "AFtır hii hed keym houm, vii eyt",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'come' fiilinin 2. hali 'came' değil, 3. hali olan 'come' kullanılmalıdır ('had come')."
      },
      {
        en: "After he has come home, we ate.",
        pron: "AFtır hii hez kam houm, vii eyt",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yemekten ('ate') önce tamamlanan eylem için 'has come' değil 'had come' kullanılır."
      },
      {
        en: "After he had come home, we ate.",
        pron: "AFtır hii hed kam houm, vii eyt",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "He had come home in the evening.",
        pron: "hii hed kam houm in di İİVning",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'come' fiilinin 2. hali 'came', 3. hali ise 'come'dır; 'After' sonrasında ilk eylem ('had come'), ana cümlede ikinci eylem ('ate') yer alır.",
    expEN: "The past participle of 'come' is 'come'; place 'had come' right after 'After', followed by 'ate'.",
    expUA: "Третя форма дієслова 'come' — 'come'; після 'After' вживається 'had come', а в головному реченні — 'ate'."
  },
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzenli Fiil (when + V2, had + V3)",
    tr: "Sen uyandığında ben yemek pişirmiştim.",
    ua: "Коли́ ти проки́нувся, я вже приготува́в ї́сти.",
    uaPron: "koLI tı proKInuvsya, ya vje prıhotuVAV Yİstı",
    correctIndex: 0,
    options: [
      {
        en: "When you woke up, I had cooked.",
        pron: "ven yuu vouk ap, ay hed kukt",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When you had woken up, I cooked.",
        pron: "ven yuu hed VOUkın ap, ay kukt",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen yemek pişirme eylemi 'had cooked', sonra olan uyanma eylemi 'woke up' olmalıdır."
      },
      {
        en: "When you woke up, I had cook.",
        pron: "ven yuu vouk ap, ay hed kuk",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('cook') değil 3. hali ('cooked') gelmelidir."
      },
      {
        en: "When you woke up, I have cooked.",
        pron: "ven yuu vouk ap, ay hev kukt",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyanma anından ('woke up') önce olan eylem için 'have cooked' değil 'had cooked' kullanılır."
      },
      {
        en: "I had cooked breakfast in the kitchen.",
        pron: "ay hed kukt BREKfıst in dı Kİçın",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Sen uyanmadan ('woke up') daha önce tamamlanan yemek pişirme eylemi için 'had + V3' ('had cooked') kullanılır.",
    expEN: "Use 'had + V3' ('had cooked') for the cooking completed before you woke up ('woke up').",
    expUA: "Для приготування їжі, завершеного до того, як ти прокинувся ('woke up'), вживається 'had + V3' ('had cooked')."
  },
/* ==========================================================================
     A1 — PAKET 7 (SORULAR: 31–35 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Alışveriş ve Geliş (when + V2, had + V3)",
    tr: "O geldiğinde biz ekmek satın almıştık.",
    ua: "Коли́ він прийшо́в, ми вже купи́ли хліб.",
    uaPron: "koLI vin prıyŞOV, mı vje kuPİlı hlib",
    correctIndex: 4,
    options: [
      {
        en: "When he had come, we bought bread.",
        pron: "ven hii hed kam, vii boot bred",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan satın alma eylemine 'had bought', sonra gerçekleşen gelişe 'came' verilmelidir."
      },
      {
        en: "When he came, we had buy bread.",
        pron: "ven hii keym, vii hed bay bred",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('buy') değil, 3. hali ('bought') gelmelidir."
      },
      {
        en: "When he came, we have bought bread.",
        pron: "ven hii keym, vii hev boot bred",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'have bought' değil 'had bought' kullanılır."
      },
      {
        en: "We had bought bread at the store.",
        pron: "vii hed boot bred et dı stoor",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        en: "When he came, we had bought bread.",
        pron: "ven hii keym, vii hed boot bred",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      }
    ],
    expTR: "O gelmeden ('came') daha önce tamamlanan satın alma eylemi için 'had + V3' ('had bought') kullanılır.",
    expEN: "Use 'had + V3' ('had bought') for the purchase completed before he arrived ('came').",
    expUA: "Для покупки, здійсненої до його приходу ('came'), вживається 'had + V3' ('had bought')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    tr: "Otobüs gelmeden önce onlar yemek yemişti.",
    ua: "Вони́ пої́ли до то́го, як приї́хав авто́бус.",
    uaPron: "voNI poYİlı do TOho, yak prıYİhav avTObus",
    correctIndex: 1,
    options: [
      {
        en: "They ate before the bus had come.",
        pron: "dey eyt biFOOR dı bas hed kam",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan yemek yeme eylemi 'had eaten', sonra olan otobüsün gelişi 'came' olmalıdır."
      },
      {
        en: "They had eaten before the bus came.",
        pron: "dey hed İİtın biFOOR dı bas keym",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "They had eaten before the bus had come.",
        pron: "dey hed İİtın biFOOR dı bas hed kam",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        en: "They have eaten before the bus came.",
        pron: "dey hev İİtın biFOOR dı bas keym",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'have eaten' değil 'had eaten' kullanılır."
      },
      {
        en: "They had eaten breakfast at home yesterday.",
        pron: "dey hed İİtın BREKfıst et houm YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce biten ilk eylem ('had eaten' — had + V3) yer alır.",
    expEN: "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had eaten') for the earlier event.",
    expUA: "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had eaten')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Because Bağlacı (V2 + because + had + V3)",
    tr: "Kız kardeşim oturdu çünkü yürümüştü.",
    ua: "Моя́ сестра́ сі́ла, тому́ що гуля́ла.",
    uaPron: "moYA sesTRA Sİla, toMU şço huLYAla",
    correctIndex: 3,
    options: [
      {
        en: "My sister had sat because she walked.",
        pron: "may SİStır hed set biKOZ şii vookt",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yürüme eylemi ('had walked'), sonra oturma eylemi ('sat') gerçekleşmiştir."
      },
      {
        en: "My sister sat because she has walked.",
        pron: "may SİStır set biKOZ şii hez vookt",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki oturma eyleminin ('sat') önceki sebebi için 'has walked' değil 'had walked' kullanılır."
      },
      {
        en: "My sister sat because she had walk.",
        pron: "may SİStır set biKOZ şii hed vook",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('walk') değil 3. hali ('walked') gelmelidir."
      },
      {
        en: "My sister sat because she had walked.",
        pron: "may SİStır set biKOZ şii hed vookt",
        tag: "Cause & Effect (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My sister had walked in the park.",
        pron: "may SİStır hed vookt in dı paark",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Geçmişte oturmasının ('sat') daha önce gerçekleşen sebebini anlatmak için 'because + had + V3' ('because she had walked') kullanılır.",
    expEN: "Use 'because + had + V3' ('because she had walked') to explain the earlier reason why your sister sat.",
    expUA: "Щоб пояснити ранішу причину минулої дії ('sat'), вживається 'because + had + V3' ('because she had walked')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - After Bağlacı (After + had + V3, V2)",
    tr: "O okuduktan sonra annem uyudu.",
    ua: "Пі́сля то́го як вона́ прочита́ла, ма́ма засну́ла.",
    uaPron: "Pİslya TOho yak voNA proçıTAla, MAma zasNUla",
    correctIndex: 0,
    options: [
      {
        en: "After she had read, my mother slept.",
        pron: "AFtır şii hed red, may MAdır slept",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "After she read, my mother had slept.",
        pron: "AFtır şii red, may MAdır hed slept",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had read'), ana cümlede ikinci eylem ('slept') olmalıdır."
      },
      {
        en: "After she had readed, my mother slept.",
        pron: "AFtır şii hed REdıd, may MAdır slept",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'read' düzensiz bir fiildir; 3. hali 'readed' değil 'read' (okunuşu: red) olarak yazılır."
      },
      {
        en: "After she has read, my mother slept.",
        pron: "AFtır şii hez red, may MAdır slept",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki uyuma eyleminden ('slept') önce tamamlanan eylem için 'has' değil 'had' kullanılır."
      },
      {
        en: "My mother had slept in her room.",
        pron: "may MAdır hed slept in hör ruum",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had read'), ana cümlede ise ikinci eylem ('slept') kullanılır.",
    expEN: "Place the earlier action ('had read') right after 'After', followed by the second action ('slept').",
    expUA: "Одразу після 'After' ставиться перша дія ('had read'), а в головному реченні — друга дія ('slept')."
  },
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzensiz Fiil (had woken up)",
    tr: "Sen aradığında o uyanmıştı.",
    ua: "Коли́ ти зателефонува́в, вона́ вже проки́нулася.",
    uaPron: "koLI tı zatelefonuVAV, voNA vje proKInulasya",
    correctIndex: 2,
    options: [
      {
        en: "When you called, she had woke up.",
        pron: "ven yuu koold, şii hed vouk ap",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'wake up' fiilinin 2. hali 'woke up' değil, 3. hali 'woken up' kullanılmalıdır ('had woken up')."
      },
      {
        en: "When you had called, she woke up.",
        pron: "ven yuu hed koold, şii vouk ap",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen uyanma eylemine 'had woken up', sonra olan arama eylemine 'called' verilmelidir."
      },
      {
        en: "When you called, she had woken up.",
        pron: "ven yuu koold, şii hed VOUkın ap",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When you called, she has woken up.",
        pron: "ven yuu koold, şii hez VOUkın ap",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki arama anından ('called') önce olan eylem için 'has woken up' değil 'had woken up' kullanılır."
      },
      {
        en: "She had woken up in the morning.",
        pron: "şii hed VOUkın ap in dı MOORning",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'wake up' fiilinin 2. hali 'woke up', 3. hali 'woken up'tır; arama anından ('called') önce gerçekleşen uyanma eylemi 'had woken up' ile kurulur.",
    expEN: "The past participle (V3) of 'wake up' is 'woken up'; use 'had woken up' for waking up before the call ('called').",
    expUA: "Третя форма дієслова 'wake up' — 'woken up'; для дії, що відбулася до дзвінка ('called'), вживається 'had woken up'."
  },
/* ==========================================================================
     A1 — PAKET 8 (SORULAR: 36–40 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Hazırlık ve Geliş (when + V2, had + V3)",
    tr: "O geldiğinde biz elmaları yıkamıştık.",
    ua: "Коли́ він прийшо́в, ми вже поми́ли я́блука.",
    uaPron: "koLI vin prıyŞOV, mı vje poMIlı YABluka",
    correctIndex: 1,
    options: [
      {
        en: "When he had come, we washed apples.",
        pron: "ven hii hed kam, vii vaşt Epılz",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan yıkama eylemine 'had washed', sonra gerçekleşen gelişe 'came' verilmelidir."
      },
      {
        en: "When he came, we had washed apples.",
        pron: "ven hii keym, vii hed vaşt Epılz",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When he came, we had wash apples.",
        pron: "ven hii keym, vii hed vaş Epılz",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('wash') değil, 3. hali ('washed') gelmelidir."
      },
      {
        en: "When he came, we have washed apples.",
        pron: "ven hii keym, vii hev vaşt Epılz",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'have washed' değil 'had washed' kullanılır."
      },
      {
        en: "We had washed apples in the kitchen.",
        pron: "vii hed vaşt Epılz in dı Kİçın",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "O gelmeden ('came') daha önce tamamlanan elma yıkama eylemi için 'had + V3' ('had washed') kullanılır.",
    expEN: "Use 'had + V3' ('had washed') for the washing completed before he arrived ('came').",
    expUA: "Для миття яблук, завершеного до його приходу ('came'), вживається 'had + V3' ('had washed')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Before Bağlacı (had + V3 + before + V2)",
    tr: "O gelmeden önce o elmalar satın almıştı.",
    ua: "Він купи́в я́блука до то́го, як вона́ прийшла́.",
    uaPron: "vin kuPIV YABluka do TOho, yak voNA prıyŞLA",
    correctIndex: 3,
    options: [
      {
        en: "He bought apples before she had come.",
        pron: "hii boot Epılz biFOOR şii hed kam",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce yapılan satın alma eylemi 'had bought', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        en: "He had bought apples before she had come.",
        pron: "hii hed boot Epılz biFOOR şii hed kam",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        en: "He has bought apples before she came.",
        pron: "hii hez boot Epılz biFOOR şii keym",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'has bought' değil 'had bought' kullanılır."
      },
      {
        en: "He had bought apples before she came.",
        pron: "hii hed boot Epılz biFOOR şii keym",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "He had bought apples at the store.",
        pron: "hii hed boot Epılz et dı stoor",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce biten ilk eylem ('had bought' — had + V3) yer alır.",
    expEN: "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had bought') for the earlier event.",
    expUA: "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had bought')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Because Bağlacı ve Düzensiz Fiil (had stood)",
    tr: "Öğrenci oturdu çünkü ayakta durmuştu.",
    ua: "Студе́нтка сі́ла, тому́ що стоя́ла.",
    uaPron: "stuDENTka Sİla, toMU şço stoYAla",
    correctIndex: 0,
    options: [
      {
        en: "The student sat because she had stood.",
        pron: "dı STUUdınt set biKOZ şii hed stud",
        tag: "Cause & Effect (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The student had sat because she stood.",
        pron: "dı STUUdınt hed set biKOZ şii stud",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce ayakta durma eylemi ('had stood'), sonra oturma eylemi ('sat') gerçekleşmiştir."
      },
      {
        en: "The student sat because she has stood.",
        pron: "dı STUUdınt set biKOZ şii hez stud",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki oturma eyleminin ('sat') önceki sebebi için 'has stood' değil 'had stood' kullanılır."
      },
      {
        en: "The student sat because she had stand.",
        pron: "dı STUUdınt set biKOZ şii hed stend",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('stand') değil 3. hali ('stood') gelmelidir."
      },
      {
        en: "The student had stood in the class.",
        pron: "dı STUUdınt hed stud in dı kles",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'stand' fiilinin 3. hali 'stood'dur; geçmişte oturmasının ('sat') daha önce gerçekleşen sebebi 'because she had stood' ile ifade edilir.",
    expEN: "The past participle of 'stand' is 'stood'; use 'because she had stood' to explain the earlier reason why the student sat.",
    expUA: "Третя форма дієслова 'stand' — 'stood'; попередня причина того, чому студентка сіла ('sat'), передається через 'because she had stood'."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - After Bağlacı (After + had + V3, V2)",
    tr: "O dinledikten sonra ben konuştum.",
    ua: "Пі́сля то́го як вона́ послу́хала, я заговори́в.",
    uaPron: "Pİslya TOho yak voNA poSLUhala, ya zahovoRIV",
    correctIndex: 4,
    options: [
      {
        en: "After she listened, I had spoken.",
        pron: "AFtır şii Lİsınd, ay hed SPOUkın",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had listened'), ana cümlede ikinci eylem ('spoke') olmalıdır."
      },
      {
        en: "After she had listen, I spoke.",
        pron: "AFtır şii hed Lİsın, ay spouk",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('listen') değil 3. hali ('listened') gelmelidir."
      },
      {
        en: "After she has listened, I spoke.",
        pron: "AFtır şii hez Lİsınd, ay spouk",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki konuşmadan ('spoke') önce tamamlanan eylem için 'has' değil 'had' kullanılır."
      },
      {
        en: "She had listened at home yesterday.",
        pron: "şii hed Lİsınd et houm YEStırdey",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      },
      {
        en: "After she had listened, I spoke.",
        pron: "AFtır şii hed Lİsınd, ay spouk",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      }
    ],
    expTR: "'After' bağlacından hemen sonra ilk gerçekleşen eylem ('had listened'), ana cümlede ise ikinci eylem ('spoke') kullanılır.",
    expEN: "Place the earlier action ('had listened') right after 'After', followed by the second action ('spoke').",
    expUA: "Одразу після 'After' ставиться перша дія ('had listened'), а в головному реченні — друга дія ('spoke')."
  },
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzensiz Fiil (had written)",
    tr: "O geldiğinde o kitaplar yazmıştı.",
    ua: "Коли́ він прийшо́в, вона́ вже написа́ла кни́ги.",
    uaPron: "koLI vin prıyŞOV, voNA vje napıSAla KNIhı",
    correctIndex: 2,
    options: [
      {
        en: "When he came, she had wrote books.",
        pron: "ven hii keym, şii hed rout buks",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'write' fiilinin 2. hali 'wrote' değil, 3. hali 'written' kullanılmalıdır ('had written')."
      },
      {
        en: "When he had come, she wrote books.",
        pron: "ven hii hed kam, şii rout buks",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen yazma eylemine 'had written', sonra olan gelişe 'came' verilmelidir."
      },
      {
        en: "When he came, she had written books.",
        pron: "ven hii keym, şii hed Rİtın buks",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When he came, she has written books.",
        pron: "ven hii keym, şii hez Rİtın buks",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki gelme anından ('came') önce olan eylem için 'has written' değil 'had written' kullanılır."
      },
      {
        en: "She had written books at home.",
        pron: "şii hed Rİtın buks et houm",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'write' fiilinin 2. hali 'wrote', 3. hali 'written'dır; o gelmeden ('came') önce gerçekleşen yazma eylemi 'had written' ile kurulur.",
    expEN: "The past participle (V3) of 'write' is 'written'; use 'had written' for the writing completed before he arrived ('came').",
    expUA: "Третя форма дієслова 'write' — 'written'; для написання книг до його приходу ('came') вживається 'had written'."
  },
/* ==========================================================================
     A1 — PAKET 9 (SORULAR: 41–45 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzenli Fiil (when + V2, had + V3)",
    tr: "Sen aradığında onlar pencereleri açmıştı.",
    ua: "Коли́ ти зателефонува́в, вони́ вже відчини́ли ві́кна.",
    uaPron: "koLI tı zatelefonuVAV, voNI vje vidçıNIlı VİKna",
    correctIndex: 3,
    options: [
      {
        en: "When you had called, they opened windows.",
        pron: "ven yuu hed koold, dey OUpınd VİNd跟踪 -> VİNd跟踪",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan açma eylemine 'had opened', sonra gerçekleşen aramaya 'called' verilmelidir."
      },
      {
        en: "When you called, they had open windows.",
        pron: "ven yuu koold, dey hed OUpın VİNd跟踪",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('open') değil, 3. hali ('opened') gelmelidir."
      },
      {
        en: "When you called, they have opened windows.",
        pron: "ven yuu koold, dey hev OUpınd VİNd跟踪",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('called') bittiği için 'have opened' değil 'had opened' kullanılır."
      },
      {
        en: "When you called, they had opened windows.",
        pron: "ven yuu koold, dey hed OUpınd VİNd跟踪",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "They had opened windows in the morning.",
        pron: "dey hed OUpınd VİNd跟踪 in dı MOORning",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "Sen aramadan ('called') daha önce tamamlanan pencere açma eylemi için 'had + V3' ('had opened') kullanılır.",
    expEN: "Use 'had + V3' ('had opened') for the action completed before you called ('called').",
    expUA: "Для дії, завершеної до того, як ти зателефонував ('called'), вживається 'had + V3' ('had opened')."
  },
/* ==========================================================================
     A1 — PAKET 10 (SORULAR: 46–50 / 50) — past-perfect-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzenli Fiil (when + V2, had + V3)",
    tr: "O geldiğinde biz kitapları açmıştık.",
    ua: "Коли́ вона́ прийшла́, ми вже відкри́ли кни́ги.",
    uaPron: "koLI voNA prıyŞLA, mı vje vidKRIlı KNIhı",
    correctIndex: 2,
    options: [
      {
        en: "When she had come, we opened books.",
        pron: "ven şii hed kam, vii OUpınd buks",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce tamamlanan açma eylemine 'had opened', sonra gerçekleşen gelişe 'came' verilmelidir."
      },
      {
        en: "When she came, we had open books.",
        pron: "ven şii keym, vii hed OUpın buks",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'had' yardımcı fiilinden sonra fiilin yalın hali ('open') değil, 3. hali ('opened') gelmelidir."
      },
      {
        en: "When she came, we had opened books.",
        pron: "ven şii keym, vii hed OUpınd buks",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When she came, we have opened books.",
        pron: "ven şii keym, vii hev OUpınd buks",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Olay geçmişte ('came') bittiği için 'have opened' değil 'had opened' kullanılır."
      },
      {
        en: "We had opened books in the morning.",
        pron: "vii hed OUpınd buks in dı MOORning",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "O gelmeden ('came') daha önce tamamlanan kitap açma eylemi için 'had + V3' ('had opened') kullanılır.",
    expEN: "Use 'had + V3' ('had opened') for the action completed before she arrived ('came').",
    expUA: "Для дії, завершеної до її приходу ('came'), вживається 'had + V3' ('had opened')."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - Before Bağlacı ve Düzensiz Fiil (had drunk + before + V2)",
    tr: "Biz gelmeden önce o çayı içmişti.",
    ua: "Він ви́пив ча́ю до то́го, як ми прийшли́.",
    uaPron: "vin VIpıv ÇAyu do TOho, yak mı prıyŞLI",
    correctIndex: 4,
    options: [
      {
        en: "He had drank tea before we came.",
        pron: "hii hed drenk tii biFOOR vii keym",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'drink' fiilinin 2. hali 'drank' değil, 3. hali olan 'drunk' kullanılmalıdır ('had drunk')."
      },
      {
        en: "He had drunk tea before we had come.",
        pron: "hii hed drank tii biFOOR vii hed kam",
        tag: "'before' Cümleciği Tuzağı",
        tagClass: "kt-trap",
        whyNotTR: "'before' ve 'by the time' Cümleciği Tuzağı: 'before' bağlacından hemen sonra 'had + V3' değil, Past Simple ('came') gelir."
      },
      {
        en: "He drank tea before we had come.",
        pron: "hii drenk tii biFOOR vii hed kam",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen içme eylemi 'had drunk', sonra olan gelme eylemi 'came' olmalıdır."
      },
      {
        en: "He has drunk tea before we came.",
        pron: "hii hez drank tii biFOOR vii keym",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki 'came' eyleminden öncesini anlatırken 'has drunk' değil 'had drunk' kullanılır."
      },
      {
        en: "He had drunk tea before we came.",
        pron: "hii hed drank tii biFOOR vii keym",
        tag: "Time Clause (before + V2)",
        tagClass: "kt-clause",
        whyNotTR: ""
      }
    ],
    expTR: "'before' bağlacından sonra ikinci eylem ('came' — V2), ana cümlede ise daha önce gerçekleşen ilk eylem ('had drunk' — had + V3) yer alır.",
    expEN: "Use Past Simple ('came') after 'before' for the second event, and 'had + V3' ('had drunk') for the earlier event.",
    expUA: "Після 'before' вживається друга дія ('came' — V2), а в головному реченні — раніша дія ('had drunk')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE",
    category: "Cause & Effect - Because Bağlacı ve Düzensiz Fiil (V2 + because + had gone)",
    tr: "Ben yürüdüm çünkü otobüs gitmişti.",
    ua: "Я пішо́в пі́шки, тому́ що авто́бус пої́хав.",
    uaPron: "ya piŞOV PİŞkı, toMU şço avTObus poYİhav",
    correctIndex: 1,
    options: [
      {
        en: "I had walked because the bus went.",
        pron: "ay hed vookt biKOZ dı bas vent",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce otobüsün gitmesi ('had gone'), sonra yürüme eylemi ('walked') gerçekleşmiştir."
      },
      {
        en: "I walked because the bus had gone.",
        pron: "ay vookt biKOZ dı bas hed gon",
        tag: "Cause & Effect (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "I walked because the bus had went.",
        pron: "ay vookt biKOZ dı bas hed vent",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'go' fiilinin 2. hali 'went' değil, 3. hali olan 'gone' kullanılmalıdır ('had gone')."
      },
      {
        en: "I walked because the bus has gone.",
        pron: "ay vookt biKOZ dı bas hez gon",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki yürüme eyleminin ('walked') önceki sebebi için 'has gone' değil 'had gone' kullanılır."
      },
      {
        en: "The bus had gone in the street.",
        pron: "dı bas hed gon in dı striit",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş eylemle kıyaslama yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'go' fiilinin 3. hali 'gone'dur; geçmişte yürümenin ('walked') daha önce gerçekleşen sebebini anlatmak için 'because the bus had gone' kullanılır.",
    expEN: "The past participle of 'go' is 'gone'; use 'because the bus had gone' to explain the earlier reason why you walked.",
    expUA: "Третя форма дієслова 'go' — 'gone'; попередня причина того, чому я пішов пішки ('walked'), передається через 'because the bus had gone'."
  },
  {
    level: "A1",
    sentenceType: "CLAUSE",
    category: "Time Clauses - After Bağlacı ve Düzensiz Fiil (After + had eaten, V2)",
    tr: "Biz yemek yedikten sonra masaları temizledik.",
    ua: "Пі́сля то́го як ми пої́ли, ми прибра́ли столи́.",
    uaPron: "Pİslya TOho yak mı poYİlı, mı prıbRAlı stoLI",
    correctIndex: 3,
    options: [
      {
        en: "After we ate, we had cleaned tables.",
        pron: "AFtır vii eyt, vii hed kliind TEYbılz",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): 'After' sonrasında ilk eylem ('had eaten'), ana cümlede ikinci eylem ('cleaned') olmalıdır."
      },
      {
        en: "After we had ate, we cleaned tables.",
        pron: "AFtır vii hed eyt, vii kliind TEYbılz",
        tag: "'had' Sonrası V2 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası V2 Kullanımı: 'eat' fiilinin 2. hali 'ate' değil, 3. hali olan 'eaten' kullanılmalıdır ('had eaten')."
      },
      {
        en: "After we have eaten, we cleaned tables.",
        pron: "AFtır vii hev İİtın, vii kliind TEYbılz",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki temizlikten ('cleaned') önce tamamlanan eylem için 'have' değil 'had' kullanılır."
      },
      {
        en: "After we had eaten, we cleaned tables.",
        pron: "AFtır vii hed İİtın, vii kliind TEYbılz",
        tag: "Time Clause (after + had V3)",
        tagClass: "kt-clause",
        whyNotTR: ""
      },
      {
        en: "We had eaten food in the kitchen.",
        pron: "vii hed İİtın fuud in dı Kİçın",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: İkinci bir geçmiş zaman referansı olmadan tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'eat' fiilinin 3. hali 'eaten'dır; 'After' bağlacından hemen sonra ilk eylem ('had eaten'), ana cümlede ise ikinci eylem ('cleaned') kullanılır.",
    expEN: "The past participle of 'eat' is 'eaten'; place 'had eaten' right after 'After', followed by 'cleaned'.",
    expUA: "Третя форма дієслова 'eat' — 'eaten'; одразу після 'After' вживається 'had eaten', а в головному реченні — 'cleaned'."
  },
  {
    level: "A1",
    sentenceType: "EARLIER",
    category: "Earlier Action - Düzensiz Fiil (when + V2, had slept)",
    tr: "Sen aradığında kız kardeşim uyumuştu.",
    ua: "Коли́ ти зателефонува́в, моя́ сестра́ вже засну́ла.",
    uaPron: "koLI tı zatelefonuVAV, moYA sesTRA vje zasNUla",
    correctIndex: 0,
    options: [
      {
        en: "When you called, my sister had slept.",
        pron: "ven yuu koold, may SİStır hed slept",
        tag: "Earlier Action (had + V3)",
        tagClass: "kt-earlier",
        whyNotTR: ""
      },
      {
        en: "When you called, my sister had sleep.",
        pron: "ven yuu koold, may SİStır hed sliip",
        tag: "'had' Sonrası V2/V1 Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'had' Sonrası Fiil Çekimi Hatası: 'sleep' fiilinin yalın hali ('sleep') değil, 3. hali olan 'slept' kullanılmalıdır ('had slept')."
      },
      {
        en: "When you had called, my sister slept.",
        pron: "ven yuu hed koold, may SİStır slept",
        tag: "Zaman Sırası Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Zaman Sırası Tersliği (V2 ile had + V3 Yer Değişimi): Önce gerçekleşen uyuma eylemine 'had slept', sonra olan aramaya 'called' verilmelidir."
      },
      {
        en: "When you called, my sister has slept.",
        pron: "ven yuu koold, may SİStır hez slept",
        tag: "Present Perfect Karışıklığı",
        tagClass: "kt-trap",
        whyNotTR: "'have/has + V3' (Present Perfect) Karışıklığı: Geçmişteki arama anından ('called') önce olan eylem için 'has slept' değil 'had slept' kullanılır."
      },
      {
        en: "My sister had slept in her room.",
        pron: "may SİStır hed slept in hör ruum",
        tag: "Tek Başına Past Perfect",
        tagClass: "kt-trap",
        whyNotTR: "Tek Başına Past Perfect Kullanımı: Kıyaslanacak ikinci bir geçmiş eylem veya zaman referansı yokken tek başına 'had + V3' kullanılmaz."
      }
    ],
    expTR: "'sleep' fiilinin 3. hali 'slept'tir; sen aramadan ('called') önce gerçekleşen uyuma eylemi 'had slept' ile kurulur.",
    expEN: "The past participle (V3) of 'sleep' is 'slept'; use 'had slept' for sleeping before you called ('called').",
    expUA: "Третя форма дієслова 'sleep' — 'slept'; для дії, що відбулася до твого дзвінка ('called'), вживається 'had slept'."
  }
  ];
