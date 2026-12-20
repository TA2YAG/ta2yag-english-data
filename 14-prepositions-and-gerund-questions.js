const COND_QUESTION_BANK = [
  {
    "level": "A1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Yüzme ve Spor (good at + V-ing)",
    "tr": "Erkek kardeşim denizde yüzmekte çok iyidir.",
    "ua": "Мій брат ду́же до́бре пла́ває в мо́рі.",
    "uaPron": "miy brat DUje DOBre PLAvaye v MOri",
    "correctIndex": 0,
    "options": [
      {
        "en": "My brother is very good at swimming in the sea.",
        "pron": "may BRAadır iz VEri gud et SVİming in dı sii",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My brother is very good at to swim in the sea.",
        "pron": "may BRAadır iz VEri gud et tuu svim in dı sii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'at' bir edattır; edattan sonra 'to + fiil' (to swim) değil, mutlaka '-ing' (swimming) gelir."
      },
      {
        "en": "My brother is very good in swimming in the sea.",
        "pron": "may BRAadır iz VEri gud in SVİming in dı sii",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konuda iyi olmayı ifade ederken 'good in' değil 'good at' kalıbı kullanılır."
      },
      {
        "en": "My brother is very good at swim in the sea.",
        "pron": "may BRAadır iz VEri gud et svim in dı sii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'at' edatından sonra fiil yalın halde (swim) bırakılamaz, '-ing' almalıdır."
      },
      {
        "en": "My brother is very good for swimming in the sea.",
        "pron": "may BRAadır iz VEri gud for SVİming in dı sii",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Yetenek ve beceri belirtirken 'good at + V-ing' kullanılır."
      }
    ],
    "expTR": "'Good at' (bir şeyde iyi olmak) sıfat + edat kalıbıdır ve 'at' edatından sonra gelen fiil '-ing' alır (swimming).",
    "expEN": "'Good at' is an adjective + preposition combination, so the verb following 'at' must take the -ing form (swimming).",
    "expUA": "Після конструкції 'good at' (добре вміти щось) дієслово завжди вживається із закінченням -ing (swimming)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Teşekkür Etme (thank for + V-ing)",
    "tr": "Havaalanında bavullarıma yardım ettiğin için teşekkür ederim.",
    "ua": "Дя́кую за допомо́гу з мої́ми валі́зами в аеропо́рті.",
    "uaPron": "DYAku-yu za dopoMOhu z moYİmı vaLİzamı v aeroPORti",
    "correctIndex": 1,
    "options": [
      {
        "en": "Thank you for to help me with my suitcases at the airport.",
        "pron": "tenk yuu for tuu help mii vit may SUUTkeysız et dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' bir edattır; edattan sonra 'to help' kullanılamaz, 'helping' olmalıdır."
      },
      {
        "en": "Thank you for helping me with my suitcases at the airport.",
        "pron": "tenk yuu for HELping mii vit may SUUTkeysız et dı EERport",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "Thank you for help me with my suitcases at the airport.",
        "pron": "tenk yuu for help mii vit may SUUTkeysız et dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra gelen fiil yalın (help) değil '-ing' (helping) olmalıdır."
      },
      {
        "en": "Thank you about helping me with my suitcases at the airport.",
        "pron": "tenk yuu ıBAUT HELping mii vit may SUUTkeysız et dı EERport",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir şey için teşekkür ederken 'thank about' değil 'thank for' kullanılır."
      },
      {
        "en": "Thank you to helping me with my suitcases at the airport.",
        "pron": "tenk yuu tuu HELping mii vit may SUUTkeysız et dı EERport",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'Thank you' kalıbı 'for' edatıyla birlikte kullanılır."
      }
    ],
    "expTR": "'Thank someone for + V-ing' (birine bir şey yaptığı için teşekkür etmek) kalıbında 'for' edatından sonra fiil '-ing' alır.",
    "expEN": "In the pattern 'thank someone for + V-ing', the verb after the preposition 'for' must end in -ing.",
    "expUA": "У виразі 'thank someone for + V-ing' після прийменника 'for' дієслово вживається із закінченням -ing."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Yemek ve Kafe (after + V-ing)",
    "tr": "Kafede öğle yemeği yedikten sonra taze kahve içiyoruz.",
    "ua": "Пі́сля обі́ду в кафе́ ми п'ємо́ сві́жу ка́ву.",
    "uaPron": "PİSLya oBİdu v kaFE mı PYEmo SVİju KAvu",
    "correctIndex": 2,
    "options": [
      {
        "en": "We drink fresh coffee after eat lunch at the cafe.",
        "pron": "vii drink freş KOfi AAFtır iit lanç et dı keFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (eat) kullanılmaz, '-ing' (eating) almalıdır."
      },
      {
        "en": "We drink fresh coffee after to eat lunch at the cafe.",
        "pron": "vii drink freş KOfi AAFtır tuu iit lanç et dı keFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' sonrasında 'to + V1' değil 'V-ing' kullanılır."
      },
      {
        "en": "We drink fresh coffee after eating lunch at the cafe.",
        "pron": "vii drink freş KOfi AAFtır İİting lanç et dı keFEY",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We drink fresh coffee before eating lunch at the cafe.",
        "pron": "vii drink freş KOfi biFOOR İİting lanç et dı keFEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' (önce) anlamına gelir; cümlede 'yedikten sonra' (after) denmektedir."
      },
      {
        "en": "We drink fresh coffee for eat lunch at the cafe.",
        "pron": "vii drink freş KOfi for iit lanç et dı keFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından sonra doğrudan fiil geliyorsa '-ing' takısı alır (after eating).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after eating).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after eating)."
  },
  {
    "level": "A1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - İlgi Alanları (interested in + V-ing)",
    "tr": "Arkadaşım yeni diller öğrenmeye çok ilgi duyuyor.",
    "ua": "Мій друг ду́же ціка́виться ви́вченням нови́х мов.",
    "uaPron": "miy druh DUje tsiKAvıtsya VIVçennyam noVIH mov",
    "correctIndex": 3,
    "options": [
      {
        "en": "My friend is very interested on learning new languages.",
        "pron": "may frend iz VEri İNtrıstıd on LÖRning nyuu LENGvicız",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'interested' sıfatı 'on' ile değil 'in' edatı ile kullanılır (interested in)."
      },
      {
        "en": "My friend is very interested in to learn new languages.",
        "pron": "may frend iz VEri İNtrıstıd in tuu lörn nyuu LENGvicız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' edatından sonra 'to learn' değil 'learning' gelir."
      },
      {
        "en": "My friend is very interested in learn new languages.",
        "pron": "may frend iz VEri İNtrıstıd in lörn nyuu LENGvicız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' edatından sonra fiil yalın bırakılamaz, '-ing' almalıdır."
      },
      {
        "en": "My friend is very interested in learning new languages.",
        "pron": "may frend iz VEri İNtrıstıd in LÖRning nyuu LENGvicız",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My friend is very interested at learning new languages.",
        "pron": "may frend iz VEri İNtrıstıd et LÖRning nyuu LENGvicız",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'interested' sıfatı 'at' değil 'in' edatını alır."
      }
    ],
    "expTR": "'Interested in' (bir şeye ilgi duymak) sıfat + edat kalıbında 'in' edatından sonra fiil '-ing' alır (learning).",
    "expEN": "'Interested in' takes the preposition 'in', and the following verb must be in the -ing form (learning).",
    "expUA": "Прикметник 'interested' вживається з прийменником 'in', а дієслово після нього має закінчення -ing (learning)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Seyahat Hazırlığı (before + V-ing)",
    "tr": "Havaalanına gitmeden önce uçuş biletlerini kontrol et.",
    "ua": "Переві́р квитки́ на літа́к пе́ред пої́здкою в аеропо́рт.",
    "uaPron": "pereVİR kvıtKI na liTAK PEred poYİZDkoyu v aeroPORT",
    "correctIndex": 4,
    "options": [
      {
        "en": "Check your flight tickets before go to the airport.",
        "pron": "çek yor flayt Tİkıts biFOOR gou tuu dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra yalın fiil (go) değil '-ing' (going) gelmelidir."
      },
      {
        "en": "Check your flight tickets before to go to the airport.",
        "pron": "çek yor flayt Tİkıts biFOOR tuu gou tuu dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' sonrasında 'to go' kullanılamaz."
      },
      {
        "en": "Check your flight tickets for going to the airport.",
        "pron": "çek yor flayt Tİkıts for GOUing tuu dı EERport",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman sırası ('gitmeden önce') için 'for' değil 'before' kullanılmalıdır."
      },
      {
        "en": "Check your flight tickets after going to the airport.",
        "pron": "çek yor flayt Tİkıts AAFtır GOUing tuu dı EERport",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' (sonra) anlamı verir, cümlede 'gitmeden önce' (before) istenmektedir."
      },
      {
        "en": "Check your flight tickets before going to the airport.",
        "pron": "çek yor flayt Tİkıts biFOOR GOUing tuu dı EERport",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before going).",
    "expEN": "A verb immediately following the preposition 'before' must take the -ing form (before going).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає форму -ing (before going)."
  },
  {
    "level": "A2",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Wh- Sorusu (afraid of + V-ing)",
    "tr": "Açık denizde tek başına yüzmekten neden korkuyorsun?",
    "ua": "Чому́ ти бої́шся пла́вати наоди́нці у відкри́тому мо́рі?",
    "uaPron": "çoMU tı boYİŞsya PLAvatı naoDINtsi u vidKRItomu MOri",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why are you afraid from swimming alone in the open sea?",
        "pron": "vay aar yuu ıFREYD from SVİming ıLOUN in dı OUpın sii",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Türkçedeki '-den korkmak' mantığıyla 'afraid from' denmez; doğru edat 'of'tur (afraid of)."
      },
      {
        "en": "Why are you afraid of swimming alone in the open sea?",
        "pron": "vay aar yuu ıFREYD ov SVİming ıLOUN in dı OUpın sii",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "Why are you afraid of to swim alone in the open sea?",
        "pron": "vay aar yuu ıFREYD ov tuu svim ıLOUN in dı OUpın sii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra 'to swim' değil 'swimming' kullanılır."
      },
      {
        "en": "Why are you afraid of swim alone in the open sea?",
        "pron": "vay aar yuu ıFREYD ov svim ıLOUN in dı OUpın sii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra yalın fiil (swim) gelemez, '-ing' almalıdır."
      },
      {
        "en": "Why do you afraid of swimming alone in the open sea?",
        "pron": "vay duu yuu ıFREYD ov SVİming ıLOUN in dı OUpın sii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'afraid' bir sıfat olduğu için soru 'do' ile değil 'are' ile sorulur."
      }
    ],
    "expTR": "'Afraid of' (-den korkmak) kalıbında 'of' edatından sonra fiil '-ing' alır (afraid of swimming).",
    "expEN": "In the structure 'afraid of', use the preposition 'of' followed by a gerund (-ing): 'afraid of swimming'.",
    "expUA": "У конструкції 'afraid of' вживається прийменник 'of' і дієслово із закінченням -ing (afraid of swimming)."
  },
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Seyahat Planı (think about + V-ing)",
    "tr": "Bu yaz arkadaşlarımızla İspanya'ya seyahat etmeyi düşünüyoruz.",
    "ua": "Ми ду́маємо про по́дорож до Іспа́нії з на́шими дру́зями цьо́го лі́та.",
    "uaPron": "mı DUmayemo pro POdoroj do isPAniyi z NAşımı DRUzyamı TSYOho Lİta",
    "correctIndex": 0,
    "options": [
      {
        "en": "We are thinking about traveling to Spain with our friends this summer.",
        "pron": "vii aar TİNking ıBAUT TREvıling tuu speyn vit aur frendz dis SAmır",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "We are thinking about to travel to Spain with our friends this summer.",
        "pron": "vii aar TİNking ıBAUT tuu TREvıl tuu speyn vit aur frendz dis SAmır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to travel' değil 'traveling' kullanılmalıdır."
      },
      {
        "en": "We are thinking about travel to Spain with our friends this summer.",
        "pron": "vii aar TİNking ıBAUT TREvıl tuu speyn vit aur frendz dis SAmır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın halde kalamaz, '-ing' almalıdır."
      },
      {
        "en": "We are thinking for traveling to Spain with our friends this summer.",
        "pron": "vii aar TİNking for TREvıling tuu speyn vit aur frendz dis SAmır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir plan üzerinde düşünmeyi anlatırken 'think for' değil 'think about' (veya 'think of') kullanılır."
      },
      {
        "en": "We are thinking on travel to Spain with our friends this summer.",
        "pron": "vii aar TİNking on TREvıl tuu speyn vit aur frendz dis SAmır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('on') yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Think about + V-ing' (bir şey yapmayı düşünmek) yapısında 'about' edatından sonra fiil '-ing' alır (traveling).",
    "expEN": "In 'think about + V-ing', the verb after 'about' must take the -ing form (traveling).",
    "expUA": "У конструкції 'think about + V-ing' дієслово після 'about' завжди має закінчення -ing (traveling)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Amaç ve Araç Edatı - Yöntem Bildirme (by + V-ing)",
    "tr": "Yabancı arkadaşlarınızla pratik yaparak İngilizcenizi geliştirebilirsiniz.",
    "ua": "Ви мо́жете покра́щити свою́ англі́йську, практикуючи́сь з інозе́мними дру́зями.",
    "uaPron": "vı MOjete pokRAşçıtı svoYU anhLİYsku, praktıkuYUÇİS z inoZEMnımı DRUzyamı",
    "correctIndex": 2,
    "options": [
      {
        "en": "You can improve your English by practice with foreign friends.",
        "pron": "yuu ken imPRUUV yor İNGliş bay PREKtis vit FOrın frendz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra yalın fiil (practice) değil '-ing' (practicing) kullanılır."
      },
      {
        "en": "You can improve your English by to practice with foreign friends.",
        "pron": "yuu ken imPRUUV yor İNGliş bay tuu PREKtis vit FOrın frendz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra 'to + fiil' getirilemez."
      },
      {
        "en": "You can improve your English by practicing with foreign friends.",
        "pron": "yuu ken imPRUUV yor İNGliş bay PREKtising vit FOrın frendz",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "You can improve your English with practice with foreign friends.",
        "pron": "yuu ken imPRUUV yor İNGliş vit PREKtis vit FOrın frendz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir işin nasıl yapıldığını ('-erek / -arak') anlatmak için 'by + V-ing' kalıbı kullanılır."
      },
      {
        "en": "You can improve your English for practicing with foreign friends.",
        "pron": "yuu ken imPRUUV yor İNGliş for PREKtising vit FOrın frendz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' amaç bildirir; yöntem ('yaparak') bildirmek için 'by' kullanılmalıdır."
      }
    ],
    "expTR": "'By + V-ing' (-erek / -arak anlamında yöntem bildirir) kalıbında 'by' edatından sonra fiil '-ing' alır (by practicing).",
    "expEN": "Use 'by + V-ing' to express how something is done (method/means): 'by practicing'.",
    "expUA": "Конструкція 'by + V-ing' вказує на спосіб дії (як саме це робиться): 'by practicing'."
  },
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Özür Dileme (apologize for + V-ing)",
    "tr": "Kafedeki buluşmaya geç kaldığı için özür diledi.",
    "ua": "Він ви́бачився за те, що запізни́вся на зу́стріч у кафе́.",
    "uaPron": "vin VIbaçıvsya za te, şço zapizNIVsya na ZUStriç u kaFE",
    "correctIndex": 3,
    "options": [
      {
        "en": "He apologized for be late to the meeting at the cafe.",
        "pron": "hii ıPAlıcayzd for bii leyt tuu dı Mİİting et dı keFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra 'be' yalın halde kullanılamaz, 'being' olmalıdır."
      },
      {
        "en": "He apologized for to be late to the meeting at the cafe.",
        "pron": "hii ıPAlıcayzd for tuu bii leyt tuu dı Mİİting et dı keFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' sonrasında 'to be' değil 'being' kullanılır."
      },
      {
        "en": "He apologized about being late to the meeting at the cafe.",
        "pron": "hii ıPAlıcayzd ıBAUT Bİİing leyt tuu dı Mİİting et dı keFEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'apologize' fiili bir eylem için özür dilerken 'about' değil 'for' edatını alır."
      },
      {
        "en": "He apologized for being late to the meeting at the cafe.",
        "pron": "hii ıPAlıcayzd for Bİİing leyt tuu dı Mİİting et dı keFEY",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "He apologized to being late to the meeting at the cafe.",
        "pron": "hii ıPAlıcayzd tuu Bİİing leyt tuu dı Mİİting et dı keFEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir kişiden özür dilerken 'apologize to someone', bir sebep için özür dilerken 'apologize for + V-ing' kullanılır."
      }
    ],
    "expTR": "'Apologize for + V-ing' (bir şey yaptığı için özür dilemek) yapısında 'for' edatından sonra fiil '-ing' alır (being).",
    "expEN": "In 'apologize for + V-ing', use the preposition 'for' followed by the -ing form (being).",
    "expUA": "У виразі 'apologize for + V-ing' після прийменника 'for' дієслово приймає форму -ing (being)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Wh- Sorusu (before + V-ing)",
    "tr": "Otelden ayrılmadan önce neyi kontrol etmeliyiz?",
    "ua": "Що нам потрíбно переві́рити пе́ред ви́ходом з готе́лю?",
    "uaPron": "şço nam potRİBno pereVİrıtı PEred VIhodom z hoTElyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "What should we check before leave the hotel?",
        "pron": "vat şud vii çek biFOOR liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra yalın fiil (leave) kullanılmaz, 'leaving' olmalıdır."
      },
      {
        "en": "What should we check before to leave the hotel?",
        "pron": "vat şud vii çek biFOOR tuu liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' sonrasında 'to leave' değil 'leaving' kullanılır."
      },
      {
        "en": "What should we check without leave the hotel?",
        "pron": "vat şud vii çek viDAUT liiv dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem anlam ('ayrılmadan önce' = before) hem de fiil çekimi ('leaving') yanlıştır."
      },
      {
        "en": "What we should check before leaving the hotel?",
        "pron": "vat vii şud çek biFOOR Lİİving dı houTEL",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde yardımcı fiil ('should') özneden ('we') önce gelmelidir."
      },
      {
        "en": "What should we check before leaving the hotel?",
        "pron": "vat şud vii çek biFOOR Lİİving dı houTEL",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "Wh- sorularında da 'before' edatından hemen sonra gelen fiil '-ing' takısı alır (before leaving).",
    "expEN": "Even in Wh- questions, a verb immediately following 'before' takes the -ing form (before leaving).",
    "expUA": "Навіть у спеціальних питаннях дієслово після прийменника 'before' приймає закінчення -ing (before leaving)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Olumsuz Durum Edatı - Kafe Sahnesi (without + V-ing)",
    "tr": "Kahvesinin parasını ödemeden kafeden ayrıldı.",
    "ua": "Він ви́йшов з кафе́, не заплати́вши за свою́ ка́ву.",
    "uaPron": "vin VIyşov z kaFE, ne zaplaTIVşı za svoYU KAvu",
    "correctIndex": 1,
    "options": [
      {
        "en": "He left the cafe without pay for his coffee.",
        "pron": "hii left dı keFEY viDAUT pey for hiz KOfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (pay) değil '-ing' (paying) gelmelidir."
      },
      {
        "en": "He left the cafe without paying for his coffee.",
        "pron": "hii left dı keFEY viDAUT PEYing for hiz KOfi",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "He left the cafe without to pay for his coffee.",
        "pron": "hii left dı keFEY viDAUT tuu pey for hiz KOfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to pay' kullanılamaz, 'paying' olmalıdır."
      },
      {
        "en": "He left the cafe instead of pay for his coffee.",
        "pron": "hii left dı keFEY inSTED ov pey for hiz KOfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' (-mek yerine) anlamı verir ve sonrasında da fiil '-ing' almalıdır."
      },
      {
        "en": "He left the cafe before pay for his coffee.",
        "pron": "hii left dı keFEY biFOOR pey for hiz KOfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden) kullanılmalı ve fiil '-ing' almalıdır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without paying).",
    "expEN": "In 'without + V-ing', the verb following 'without' must always take the -ing form (without paying).",
    "expUA": "У конструкції 'without + V-ing' (не зробивши чогось) дієслово після 'without' завжди має закінчення -ing (without paying)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "B1 İleri Tuzak - 'to' Edatı (look forward to + V-ing)",
    "tr": "Seni gelecek hafta havaalanında görmeyi dört gözle bekliyoruz.",
    "ua": "Ми з нетерпі́нням чека́ємо на зу́стріч з тобо́ю в аеропо́рті насту́пного ти́жня.",
    "uaPron": "mı z neterPİNnyam çeKAyemo na ZUStriç z toBOyu v aeroPORti nasTUPnoho TIJnya",
    "correctIndex": 0,
    "options": [
      {
        "en": "We are looking forward to seeing you at the airport next week.",
        "pron": "vii aar LUking FORvırd tuu Sİİing yuu et dı EERport nekst viik",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "We are looking forward to see you at the airport next week.",
        "pron": "vii aar LUking FORvırd tuu sii yuu et dı EERport nekst viik",
        "tag": "B1 Kritik Tuzak",
        "tagClass": "kt-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' mastar eki değil bir EDATTIR; bu yüzden fiil yalın (see) değil '-ing' (seeing) almalıdır!"
      },
      {
        "en": "We are looking forward seeing you at the airport next week.",
        "pron": "vii aar LUking FORvırd Sİİing yuu et dı EERport nekst viik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'look forward to' kalıbında 'to' edatı atlanamaz."
      },
      {
        "en": "We are looking forward for seeing you at the airport next week.",
        "pron": "vii aar LUking FORvırd for Sİİing yuu et dı EERport nekst viik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bu deyimsel kalıpta 'for' değil 'to' edatı kullanılır (look forward to + V-ing)."
      },
      {
        "en": "We look forward to saw you at the airport next week.",
        "pron": "vii luk FORvırd tuu soo yuu et dı EERport nekst viik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra geçmiş zaman fiili (saw) değil '-ing' (seeing) kullanılır."
      }
    ],
    "expTR": "'Look forward to' (dört gözle beklemek) yapısındaki 'to' kelimesi edattır; bu nedenle arkasından gelen fiil mutlaka '-ing' alır (to seeing).",
    "expEN": "In 'look forward to', the word 'to' is a preposition, so the verb that follows must be a gerund (-ing): 'to seeing'.",
    "expUA": "У виразі 'look forward to' слово 'to' є прийменником, тому дієслово після нього має закінчення -ing (to seeing)."
  },
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "B1 İleri Tuzak - Alışkanlık (be used to + V-ing)",
    "tr": "Spor salonunda her gün erken antrenman yapmaya alışkınım.",
    "ua": "Я зви́кла тренува́тися в спортза́лі ра́но щодня́.",
    "uaPron": "ya ZVIkla trenuVAtısya v sportZAli RAno şçoDNYA",
    "correctIndex": 2,
    "options": [
      {
        "en": "I am used to train early at the gym every day.",
        "pron": "ay em yuust tuu treyn ÖRli et dı cim EVri dey",
        "tag": "B1 Kritik Tuzak",
        "tagClass": "kt-trap",
        "whyNotTR": "'be used to' (alışkın olmak) yapısındaki 'to' edattır; bu yüzden fiil yalın (train) değil '-ing' (training) almalıdır."
      },
      {
        "en": "I used to training early at the gym every day.",
        "pron": "ay yuust tuu TREYning ÖRli et dı cim EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'alışkın olmak' anlamı için 'to be' fiili ('am') mutlaka bulunmalıdır (I am used to training)."
      },
      {
        "en": "I am used to training early at the gym every day.",
        "pron": "ay em yuust tuu TREYning ÖRli et dı cim EVri dey",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "I am used for training early at the gym every day.",
        "pron": "ay em yuust for TREYning ÖRli et dı cim EVri dey",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'alışkın olmak' anlamında 'used for' değil 'be used to + V-ing' kullanılır."
      },
      {
        "en": "I am used training early at the gym every day.",
        "pron": "ay em yuust TREYning ÖRli et dı cim EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'to' edatı eksik bırakılamaz."
      }
    ],
    "expTR": "'Be used to + V-ing' (bir şeye alışkın olmak) kalıbında 'to' edattır ve fiil '-ing' alır (am used to training).",
    "expEN": "In 'be used to + V-ing' (accustomed to), 'to' is a preposition and must be followed by a gerund (training).",
    "expUA": "У конструкції 'be used to + V-ing' (звикнути до чогось) слово 'to' є прийменником, тому вживається форма -ing (training)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Alternatif Edatı - Tercih (instead of + V-ing)",
    "tr": "Taksiye binmek yerine tarihi şehir merkezinde yürümeyi tercih ettik.",
    "ua": "За́мість пої́здки на таксі́ ми вирішили прогуля́тися істори́чним це́нтром мі́ста.",
    "uaPron": "ZAmist poYİZDkı na takSİ mı VIrışıli prohuLYAtısya ıstoRIÇnım TSENtrom MİSta",
    "correctIndex": 3,
    "options": [
      {
        "en": "We chose to walk in the historic city center instead of take a taxi.",
        "pron": "vii çouz tuu vook in dı hisTOrik Sİti SENtır inSTED ov teyk ı TEKsi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' (-mek yerine) edatından sonra yalın fiil (take) değil '-ing' (taking) kullanılır."
      },
      {
        "en": "We chose to walk in the historic city center instead of to take a taxi.",
        "pron": "vii çouz tuu vook in dı hisTOrik Sİti SENtır inSTED ov tuu teyk ı TEKsi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra 'to take' getirilemez."
      },
      {
        "en": "We chose to walk in the historic city center instead taking a taxi.",
        "pron": "vii çouz tuu vook in dı hisTOrik Sİti SENtır inSTED TEYking ı TEKsi",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' kalıbında 'of' edatı atlanamaz."
      },
      {
        "en": "We chose to walk in the historic city center instead of taking a taxi.",
        "pron": "vii çouz tuu vook in dı hisTOrik Sİti SENtır inSTED ov TEYking ı TEKsi",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We chose to walk in the historic city center without take a taxi.",
        "pron": "vii çouz tuu vook in dı hisTOrik Sİti SENtır viDAUT teyk ı TEKsi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('instead of' = yerine) hem de fiilin '-ing' eki eksiktir."
      }
    ],
    "expTR": "'Instead of + V-ing' (-mek yerine) birleşik edatından sonra gelen fiil her zaman '-ing' alır (instead of taking).",
    "expEN": "After the compound preposition 'instead of', the verb must always take the -ing form (instead of taking).",
    "expUA": "Після прийменника 'instead of' (замість того щоб) дієслово завжди приймає закінчення -ing (instead of taking)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Wh- Sorusu (succeed in + V-ing)",
    "tr": "Bu kadar kısa sürede yeni bir beceri öğrenmeyi nasıl başardın?",
    "ua": "Як тобі́ вдало́ся опанува́ти нову́ на́вичку за таки́й коро́ткий час?",
    "uaPron": "yak toBİ vdaLOsya opanuVAtı noVU NAviçku za taKIY koROTkıy ças",
    "correctIndex": 4,
    "options": [
      {
        "en": "How did you succeed to learn a new skill in such a short time?",
        "pron": "hau did yuu sıkSİİD tuu lörn ı nyuu skil in saç ı şort taym",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'succeed' fiili 'to + V1' ile değil 'in + V-ing' kalıbıyla kullanılır (succeed in learning)."
      },
      {
        "en": "How did you succeed in learn a new skill in such a short time?",
        "pron": "hau did yuu sıkSİİD in lörn ı nyuu skil in saç ı şort taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' edatından sonra yalın fiil (learn) değil '-ing' (learning) gelmelidir."
      },
      {
        "en": "How did you succeed on learning a new skill in such a short time?",
        "pron": "hau did yuu sıkSİİD on LÖRning ı nyuu skil in saç ı şort taym",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'succeed' fiili 'on' ile değil 'in' edatıyla birlikte kullanılır."
      },
      {
        "en": "How you succeeded in learning a new skill in such a short time?",
        "pron": "hau yuu sıkSİİdıd in LÖRning ı nyuu skil in saç ı şort taym",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman Wh- sorularında özneden önce 'did' yardımcı fiili gelmelidir."
      },
      {
        "en": "How did you succeed in learning a new skill in such a short time?",
        "pron": "hau did yuu sıkSİİD in LÖRning ı nyuu skil in saç ı şort taym",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Succeed in + V-ing' (bir şeyi yapmayı başarmak) yapısında 'in' edatından sonra fiil '-ing' alır (succeed in learning).",
    "expEN": "In 'succeed in + V-ing', use the preposition 'in' followed by the -ing form (succeed in learning).",
    "expUA": "У конструкції 'succeed in + V-ing' (досягти успіху в чомусь) після прийменника 'in' вживається форма -ing (succeed in learning)."
  },
  /* ==========================================================================
     A1 — PAKET 1 (SORULAR: 1 - 5 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Kahvaltı Hazırlığı (before + V-ing)",
    "tr": "Kahvaltı yapmadan önce elmaları yıkarız.",
    "ua": "Ми ми́ємо я́блука пе́ред сніда́нком.",
    "uaPron": "mı MIyemo YAbluka PEred sniDANkom",
    "correctIndex": 2,
    "options": [
      {
        "en": "We wash the apples before eat breakfast.",
        "pron": "vii vaş di Epılz biFOOR iit BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' bir edattır; arkasından gelen fiil yalın (eat) bırakılamaz, '-ing' (eating) almalıdır."
      },
      {
        "en": "We wash the apples before to eat breakfast.",
        "pron": "vii vaş di Epılz biFOOR tuu iit BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to eat) kullanılmaz; mutlaka '-ing' (eating) gelir."
      },
      {
        "en": "We wash the apples before eating breakfast.",
        "pron": "vii vaş di Epılz biFOOR İİting BREKfıst",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We wash the apples after eat breakfast.",
        "pron": "vii vaş di Epılz AAFtır iit BREKfıst",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "We wash the apples without eat breakfast.",
        "pron": "vii vaş di Epılz viDAUT iit BREKfıst",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = -meden) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra fiil geliyorsa mutlaka '-ing' takısı alır (before eating).",
    "expEN": "When a verb immediately follows the preposition 'before', it must take the -ing form (before eating).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'before', воно обов'язково приймає закінчення -ing (before eating)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Okuma ve Konu (about + V-ing)",
    "tr": "Kız kardeşim yemek pişirme hakkında kitaplar okur.",
    "ua": "Моя́ сестра́ чита́є кни́ги про приготува́ння ї́жі.",
    "uaPron": "moYA sesTRA çıTAye KNIhı pro prıhotuVANnya Yİji",
    "correctIndex": 0,
    "options": [
      {
        "en": "My sister reads books about cooking food.",
        "pron": "may SİStır riidz buks ıBAUT KUking fuud",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My sister reads books about cook food.",
        "pron": "may SİStır riidz buks ıBAUT kuk fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (cook) kullanılamaz, '-ing' (cooking) almalıdır."
      },
      {
        "en": "My sister reads books about to cook food.",
        "pron": "may SİStır riidz buks ıBAUT tuu kuk fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to cook) getirilemez."
      },
      {
        "en": "My sister reads books for cook food.",
        "pron": "may SİStır riidz buks for kuk fuud",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında ('about') anlamı için 'for' kullanılmaz ve fiil '-ing' almalıdır."
      },
      {
        "en": "My sister reads books on cook food.",
        "pron": "may SİStır riidz buks on kuk fuud",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra gelen fiil mutlaka '-ing' (cooking) formunda olmalıdır."
      }
    ],
    "expTR": "'About' (hakkında) bir edattır; bu yüzden arkasından gelen fiil '-ing' eki alır (about cooking).",
    "expEN": "'About' is a preposition, so any verb that follows it must take the -ing form (about cooking).",
    "expUA": "'About' (про) є прийменником, тому дієслово після нього має закінчення -ing (about cooking)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Sabah Rutini (after + V-ing)",
    "tr": "Çay içtikten sonra okula gider.",
    "ua": "Він іде́ до шко́ли, ви́пивши ча́ю.",
    "uaPron": "vin iDE do ŞKOlı, VIpıvşı ÇAyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "He goes to school after drink tea.",
        "pron": "hii gouz tuu skuul AAFtır drink tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra yalın fiil (drink) değil '-ing' (drinking) gelmelidir."
      },
      {
        "en": "He goes to school after to drink tea.",
        "pron": "hii gouz tuu skuul AAFtır tuu drink tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + fiil' (to drink) kullanılamaz."
      },
      {
        "en": "He goes to school before drink tea.",
        "pron": "hii gouz tuu skuul biFOOR drink tii",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'içtikten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "He goes to school without drink tea.",
        "pron": "hii gouz tuu skuul viDAUT drink tii",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = içmeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "He goes to school after drinking tea.",
        "pron": "hii gouz tuu skuul AAFtır DRİNking tii",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'After' (sonra) zaman edatından sonra fiil gelirse '-ing' takısı alır (after drinking).",
    "expEN": "After the preposition 'after', a verb must take the -ing form (after drinking).",
    "expUA": "Після прийменника 'after' дієслово завжди приймає закінчення -ing (after drinking)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Sınıf Ortamı (without + V-ing)",
    "tr": "Öğrenci konuşmadan kitabı açar.",
    "ua": "Студе́нт відкрива́є кни́гу, не говорячи́ нічо́го.",
    "uaPron": "stuDENT vidkrıVAye KNIhu, ne hovoRYAçı niÇOho",
    "correctIndex": 1,
    "options": [
      {
        "en": "The student opens the book without speak.",
        "pron": "dı STYUUdınt OUpınz dı buk viDAUT spiik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (speak) değil '-ing' (speaking) gelir."
      },
      {
        "en": "The student opens the book without speaking.",
        "pron": "dı STYUUdınt OUpınz dı buk viDAUT SPİİking",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The student opens the book without to speak.",
        "pron": "dı STYUUdınt OUpınz dı buk viDAUT tuu spiik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to speak) kullanılmaz."
      },
      {
        "en": "The student opens the book for speak.",
        "pron": "dı STYUUdınt OUpınz dı buk for spiik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('konuşmadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "The student opens the book by speak.",
        "pron": "dı STYUUdınt OUpınz dı buk bay spiik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) yapısında 'without' edatından sonra fiil mutlaka '-ing' alır (without speaking).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without speaking).",
    "expUA": "У конструкції 'without + V-ing' дієслово після прийменника 'without' завжди має закінчення -ing (without speaking)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Mutfak Düzeni (after + V-ing)",
    "tr": "Akşam yemeği pişirdikten sonra mutfağı temizlerim.",
    "ua": "Я прибира́ю ку́хню пі́сля приготува́ння вече́рі.",
    "uaPron": "ya prıbıRAyu KUHnyu PİSlya prıhotuVANnya veÇEri",
    "correctIndex": 3,
    "options": [
      {
        "en": "I clean the kitchen after cook dinner.",
        "pron": "ay kliin dı Kİçın AAFtır kuk Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (cook) bırakılamaz, '-ing' (cooking) olmalıdır."
      },
      {
        "en": "I clean the kitchen after to cook dinner.",
        "pron": "ay kliin dı Kİçın AAFtır tuu kuk Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + fiil' (to cook) getirilemez."
      },
      {
        "en": "I clean the kitchen before cook dinner.",
        "pron": "ay kliin dı Kİçın biFOOR kuk Dİnır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' (önce) anlamına gelir; cümlede 'pişirdikten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "I clean the kitchen after cooking dinner.",
        "pron": "ay kliin dı Kİçın AAFtır KUking Dİnır",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "I clean the kitchen without cook dinner.",
        "pron": "ay kliin dı Kİçın viDAUT kuk Dİnır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = pişirmeden) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' edatından sonra gelen fiil '-ing' takısı alır (after cooking dinner).",
    "expEN": "A verb following the preposition 'after' takes the -ing form (after cooking dinner).",
    "expUA": "Дієслово після прийменника 'after' приймає закінчення -ing (after cooking dinner)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Gece Rutini (before + V-ing)",
    "tr": "Annem uyumadan önce kapıyı kapatır.",
    "ua": "Моя́ ма́ма зачиня́є две́рі пе́ред сном.",
    "uaPron": "moYA MAma zaçıNYAye DVEri PEred snom",
    "correctIndex": 3,
    "options": [
      {
        "en": "My mother closes the door before sleep.",
        "pron": "may MAadır KLOUzız dı door biFOOR sliip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' bir edattır; arkasından yalın fiil (sleep) değil '-ing' (sleeping) gelmelidir."
      },
      {
        "en": "My mother closes the door before to sleep.",
        "pron": "may MAadır KLOUzız dı door biFOOR tuu sliip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to sleep) kullanılamaz."
      },
      {
        "en": "My mother closes the door after sleep.",
        "pron": "may MAadır KLOUzız dı door AAFtır sliip",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My mother closes the door before sleeping.",
        "pron": "may MAadır KLOUzız dı door biFOOR SLİİping",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My mother closes the door without sleep.",
        "pron": "may MAadır KLOUzız dı door viDAUT sliip",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = uyumadan) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before sleeping).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before sleeping).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково має закінчення -ing (before sleeping)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Ödeme ve Ev İşleri (pay for + V-ing)",
    "tr": "Onlar evi temizlemek için para öderler.",
    "ua": "Вони́ пла́тять за прибира́ння буди́нку.",
    "uaPron": "voNI PLAtyat za prıbıRANnya buDINku",
    "correctIndex": 1,
    "options": [
      {
        "en": "They pay for clean the house.",
        "pron": "dey pey for kliin dı haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra fiil yalın (clean) bırakılamaz, '-ing' (cleaning) olmalıdır."
      },
      {
        "en": "They pay for cleaning the house.",
        "pron": "dey pey for KLİİning dı haus",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "They pay for to clean the house.",
        "pron": "dey pey for tuu kliin dı haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra 'to + fiil' (to clean) getirilemez."
      },
      {
        "en": "They pay about cleaning the house.",
        "pron": "dey pey ıBAUT KLİİning dı haus",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir hizmet karşılığında ödeme yaparken 'pay about' değil 'pay for' kullanılır."
      },
      {
        "en": "They pay without clean the house.",
        "pron": "dey pey viDAUT kliin dı haus",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without') anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Pay for + V-ing' (bir şey yapmak için ödeme yapmak) kalıbında 'for' edatından sonra fiil '-ing' alır (cleaning).",
    "expEN": "In 'pay for + V-ing', the verb following the preposition 'for' takes the -ing form (cleaning).",
    "expUA": "У конструкції 'pay for + V-ing' після прийменника 'for' дієслово вживається із закінченням -ing (cleaning)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Eve Dönüş (after + V-ing)",
    "tr": "Çocuk eve geldikten sonra yemek yer.",
    "ua": "Дити́на їсть ї́жу пі́сля поверне́ння додо́му.",
    "uaPron": "dıTIna yist Yİju PİSlya poVERnennya doDOmu",
    "correctIndex": 4,
    "options": [
      {
        "en": "The child eats food after come home.",
        "pron": "dı çayld iits fuud AAFtır kam houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra yalın fiil (come) değil '-ing' (coming) gelmelidir."
      },
      {
        "en": "The child eats food after to come home.",
        "pron": "dı çayld iits fuud AAFtır tuu kam houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to come) kullanılmaz."
      },
      {
        "en": "The child eats food before come home.",
        "pron": "dı çayld iits fuud biFOOR kam houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'geldikten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "The child eats food without come home.",
        "pron": "dı çayld iits fuud viDAUT kam houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without') anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The child eats food after coming home.",
        "pron": "dı çayld iits fuud AAFtır KAming houm",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'After' zaman edatından sonra gelen fiil '-ing' takısı alır (after coming home).",
    "expEN": "A verb following the preposition 'after' must take the -ing form (after coming home).",
    "expUA": "Дієслово після прийменника 'after' приймає закінчення -ing (after coming home)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Sınıf ve Ders (write about + V-ing)",
    "tr": "Öğretmen sınıfta ders çalışma hakkında yazar.",
    "ua": "Вчи́тель пи́ше про навча́ння в кла́сі.",
    "uaPron": "VÇItel PIşe pro navÇANnya v KLAsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "The teacher writes about studying in class.",
        "pron": "dı Tİİçır rayts ıBAUT STAdi-ing in kles",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The teacher writes about study in class.",
        "pron": "dı Tİİçır rayts ıBAUT STAdi in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (study) kullanılamaz, '-ing' (studying) almalıdır."
      },
      {
        "en": "The teacher writes about to study in class.",
        "pron": "dı Tİİçır rayts ıBAUT tuu STAdi in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to study) getirilemez."
      },
      {
        "en": "The teacher writes for study in class.",
        "pron": "dı Tİİçır rayts for STAdi in kles",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında yazarken 'write about' kullanılır ve fiil '-ing' alır."
      },
      {
        "en": "The teacher writes on study in class.",
        "pron": "dı Tİİçır rayts on STAdi in kles",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra fiil mutlaka '-ing' (studying) formunda olmalıdır."
      }
    ],
    "expTR": "'Write about + V-ing' (bir şey hakkında yazmak) yapısında 'about' edatından sonra fiil '-ing' alır (studying).",
    "expEN": "In 'write about + V-ing', the verb after 'about' must take the -ing form (studying).",
    "expUA": "У виразі 'write about + V-ing' після прийменника 'about' дієслово має закінчення -ing (studying)."
  },
  /* ==========================================================================
     A1 — PAKET 3 (SORULAR: 11 - 15 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Sabah ve Okul (without + V-ing)",
    "tr": "Kahvaltı yapmadan okula giderim.",
    "ua": "Я йду до шко́ли, не посні́давши.",
    "uaPron": "ya ydu do ŞKOlı, ne posNİdavşı",
    "correctIndex": 2,
    "options": [
      {
        "en": "I go to school without eat breakfast.",
        "pron": "ay gou tuu skuul viDAUT iit BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (eat) değil '-ing' (eating) gelir."
      },
      {
        "en": "I go to school without to eat breakfast.",
        "pron": "ay gou tuu skuul viDAUT tuu iit BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to eat) kullanılmaz."
      },
      {
        "en": "I go to school without eating breakfast.",
        "pron": "ay gou tuu skuul viDAUT İİting BREKfıst",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "I go to school for eat breakfast.",
        "pron": "ay gou tuu skuul for iit BREKfıst",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('yapmadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "I go to school by eat breakfast.",
        "pron": "ay gou tuu skuul bay iit BREKfıst",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without eating).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without eating).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди приймає закінчення -ing (without eating)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Yürüyüş Sonrası (after + V-ing)",
    "tr": "Babam yürüdükten sonra su içer.",
    "ua": "Мій та́то п'є во́ду пі́сля прогу́лянки.",
    "uaPron": "miy TAto pye VOdu PİSlya proHUlyankı",
    "correctIndex": 4,
    "options": [
      {
        "en": "My father drinks water after walk.",
        "pron": "may FAdır drinks VOtır AAFtır vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' bir edattır; arkasından yalın fiil (walk) değil '-ing' (walking) gelmelidir."
      },
      {
        "en": "My father drinks water after to walk.",
        "pron": "may FAdır drinks VOtır AAFtır tuu vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to walk) kullanılamaz."
      },
      {
        "en": "My father drinks water before walk.",
        "pron": "may FAdır drinks VOtır biFOOR vook",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'yürüdükten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "My father drinks water without walk.",
        "pron": "may FAdır drinks VOtır viDAUT vook",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = yürümeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My father drinks water after walking.",
        "pron": "may FAdır drinks VOtır AAFtır VOOking",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra fiil geliyorsa mutlaka '-ing' takısı alır (after walking).",
    "expEN": "When a verb immediately follows the preposition 'after', it must take the -ing form (after walking).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно обов'язково приймає закінчення -ing (after walking)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Konuşma Konusu (speak about + V-ing)",
    "tr": "Onlar bir araba satın almak hakkında konuşurlar.",
    "ua": "Вони́ говоря́ть про купі́влю маши́ни.",
    "uaPron": "voNI hoVOryat pro kuPİVlyu maŞInı",
    "correctIndex": 2,
    "options": [
      {
        "en": "They speak about buy a car.",
        "pron": "dey spiik ıBAUT bay ı kaar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (buy) kullanılamaz, '-ing' (buying) almalıdır."
      },
      {
        "en": "They speak about to buy a car.",
        "pron": "dey spiik ıBAUT tuu bay ı kaar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + fiil' (to buy) getirilemez."
      },
      {
        "en": "They speak about buying a car.",
        "pron": "dey spiik ıBAUT BAYing ı kaar",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "They speak for buy a car.",
        "pron": "dey spiik for bay ı kaar",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'speak about' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "They speak on buy a car.",
        "pron": "dey spiik on bay ı kaar",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra gelen fiil mutlaka '-ing' (buying) formunda olmalıdır."
      }
    ],
    "expTR": "'Speak about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (buying).",
    "expEN": "In 'speak about + V-ing', the verb after 'about' must take the -ing form (buying).",
    "expUA": "У виразі 'speak about + V-ing' після прийменника 'about' дієслово має закінчення -ing (buying)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Çalışma Düzeni (without + V-ing)",
    "tr": "O, odada oturmadan çalışır.",
    "ua": "Вона́ працю́є в кімна́ті, не сіда́ючи.",
    "uaPron": "voNA praTSYUye v kimNAti, ne siDAyuçı",
    "correctIndex": 0,
    "options": [
      {
        "en": "She works in the room without sitting.",
        "pron": "şii vörks in dı ruum viDAUT Sİting",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "She works in the room without sit.",
        "pron": "şii vörks in dı ruum viDAUT sit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (sit) değil '-ing' (sitting) gelir."
      },
      {
        "en": "She works in the room without to sit.",
        "pron": "şii vörks in dı ruum viDAUT tuu sit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to sit) kullanılmaz."
      },
      {
        "en": "She works in the room before sit.",
        "pron": "şii vörks in dı ruum biFOOR sit",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('oturmadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "She works in the room for sit.",
        "pron": "şii vörks in dı ruum for sit",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) yapısında 'without' edatından sonra fiil mutlaka '-ing' alır (without sitting).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without sitting).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without sitting)."
  },
  /* ==========================================================================
     A1 — PAKET 4 (SORULAR: 16 - 20 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Ev Ortamı (before + V-ing)",
    "tr": "Erkek kardeşim pencereyi açmadan önce bekler.",
    "ua": "Мій брат чека́є пе́ред тим, як відчини́ти вікно́.",
    "uaPron": "miy brat çeKAye PEred tım, yak vidçıNItı vikNO",
    "correctIndex": 3,
    "options": [
      {
        "en": "My brother waits before open the window.",
        "pron": "may BRAadır veyts biFOOR OUpın dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (open) bırakılamaz, '-ing' (opening) olmalıdır."
      },
      {
        "en": "My brother waits before to open the window.",
        "pron": "may BRAadır veyts biFOOR tuu OUpın dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + fiil' (to open) getirilemez."
      },
      {
        "en": "My brother waits after open the window.",
        "pron": "may BRAadır veyts AAFtır OUpın dı VİNdou",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My brother waits before opening the window.",
        "pron": "may BRAadır veyts biFOOR OUpıning dı VİNdou",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My brother waits without open the window.",
        "pron": "may BRAadır veyts viDAUT OUpın dı VİNdou",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = açmadan) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before opening).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before opening).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before opening)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Ödeme ve Araç Bakımı (pay for + V-ing)",
    "tr": "Bugün arabayı yıkamak için para ödüyorsun.",
    "ua": "Сього́дні ти пла́тиш за миття́ маши́ни.",
    "uaPron": "syoHODni tı PLAtış za mıtTYA maŞInı",
    "correctIndex": 1,
    "options": [
      {
        "en": "You pay for wash the car today.",
        "pron": "yuu pey for vaş dı kaar tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra fiil yalın (wash) bırakılamaz, '-ing' (washing) olmalıdır."
      },
      {
        "en": "You pay for washing the car today.",
        "pron": "yuu pey for VAşing dı kaar tuDEY",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "You pay for to wash the car today.",
        "pron": "yuu pey for tuu vaş dı kaar tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra 'to + V1' (to wash) getirilemez."
      },
      {
        "en": "You pay about washing the car today.",
        "pron": "yuu pey ıBAUT VAşing dı kaar tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir hizmet karşılığında ödeme yaparken 'pay about' değil 'pay for' kullanılır."
      },
      {
        "en": "You pay without wash the car today.",
        "pron": "yuu pey viDAUT vaş dı kaar tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without') anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Pay for + V-ing' (bir şey yapmak için ödeme yapmak) kalıbında 'for' edatından sonra fiil '-ing' alır (washing).",
    "expEN": "In 'pay for + V-ing', the verb following the preposition 'for' takes the -ing form (washing).",
    "expUA": "У конструкції 'pay for + V-ing' після прийменника 'for' дієслово вживається із закінченням -ing (washing)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Ders ve Oyun (after + V-ing)",
    "tr": "Onlar ders çalıştıktan sonra parkta oynarlar.",
    "ua": "Вони́ гра́ються в па́рку пі́сля навча́ння.",
    "uaPron": "voNI HRAyutsya v PARku PİSlya navÇANnya",
    "correctIndex": 1,
    "options": [
      {
        "en": "They play in the park after study.",
        "pron": "dey pley in dı paark AAFtır STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' bir edattır; arkasından yalın fiil (study) değil '-ing' (studying) gelmelidir."
      },
      {
        "en": "They play in the park after studying.",
        "pron": "dey pley in dı paark AAFtır STAdi-ing",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "They play in the park after to study.",
        "pron": "dey pley in dı paark AAFtır tuu STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to study) kullanılamaz."
      },
      {
        "en": "They play in the park before study.",
        "pron": "dey pley in dı paark biFOOR STAdi",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'ders çalıştıktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "They play in the park without study.",
        "pron": "dey pley in dı paark viDAUT STAdi",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = çalışmadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra fiil geliyorsa mutlaka '-ing' takısı alır (after studying).",
    "expEN": "When a verb immediately follows the preposition 'after', it must take the -ing form (after studying).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно обов'язково приймає закінчення -ing (after studying)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Sağlık ve Hareket (speak about + V-ing)",
    "tr": "Doktor her gün yürümek hakkında konuşur.",
    "ua": "Лі́кар говори́ть про щоде́нну ходьбу́.",
    "uaPron": "Lİkar hoVOrit pro şçoDENnu hodBU",
    "correctIndex": 4,
    "options": [
      {
        "en": "The doctor speaks about walk every day.",
        "pron": "dı DAKtır spiiks ıBAUT vook EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (walk) kullanılamaz, '-ing' (walking) almalıdır."
      },
      {
        "en": "The doctor speaks about to walk every day.",
        "pron": "dı DAKtır spiiks ıBAUT tuu vook EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + fiil' (to walk) getirilemez."
      },
      {
        "en": "The doctor speaks for walk every day.",
        "pron": "dı DAKtır spiiks for vook EVri dey",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'speak about' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "The doctor speaks on walk every day.",
        "pron": "dı DAKtır spiiks on vook EVri dey",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra gelen fiil mutlaka '-ing' (walking) formunda olmalıdır."
      },
      {
        "en": "The doctor speaks about walking every day.",
        "pron": "dı DAKtır spiiks ıBAUT VOOking EVri dey",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Speak about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (walking).",
    "expEN": "In 'speak about + V-ing', the verb after 'about' must take the -ing form (walking).",
    "expUA": "У виразі 'speak about + V-ing' після прийменника 'about' дієслово має закінчення -ing (walking)."
  },
  /* ==========================================================================
     A1 — PAKET 5 (SORULAR: 21 - 25 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Alışveriş ve Eve Dönüş (before + V-ing)",
    "tr": "Eve gitmeden önce ekmek satın alırım.",
    "ua": "Я купу́ю хліб пе́ред поверне́нням додо́му.",
    "uaPron": "ya kuPUyu hlib PEred poVERnennyam doDOmu",
    "correctIndex": 0,
    "options": [
      {
        "en": "I buy bread before going home.",
        "pron": "ay bay bred biFOOR GOUing houm",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "I buy bread before go home.",
        "pron": "ay bay bred biFOOR gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra yalın fiil (go) değil '-ing' (going) gelmelidir."
      },
      {
        "en": "I buy bread before to go home.",
        "pron": "ay bay bred biFOOR tuu gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to go) kullanılamaz."
      },
      {
        "en": "I buy bread after go home.",
        "pron": "ay bay bred AAFtır gou houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'gitmeden önce' (before) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "I buy bread without go home.",
        "pron": "ay bay bred viDAUT gou houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = gitmeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before going home).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before going home).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before going home)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Sınıf İçi Dinleme (without + V-ing)",
    "tr": "Arkadaşım sınıfta konuşmadan dinler.",
    "ua": "Мій друг слу́хає в кла́сі, не говорячи́.",
    "uaPron": "miy druh SLUhaye v KLAsi, ne hovoRYAçı",
    "correctIndex": 2,
    "options": [
      {
        "en": "My friend listens in class without speak.",
        "pron": "may frend Lİsınz in kles viDAUT spiik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (speak) değil '-ing' (speaking) gelir."
      },
      {
        "en": "My friend listens in class without to speak.",
        "pron": "may frend Lİsınz in kles viDAUT tuu spiik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to speak) kullanılmaz."
      },
      {
        "en": "My friend listens in class without speaking.",
        "pron": "may frend Lİsınz in kles viDAUT SPİİking",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My friend listens in class before speak.",
        "pron": "may frend Lİsınz in kles biFOOR spiik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('konuşmadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "My friend listens in class for speak.",
        "pron": "may frend Lİsınz in kles for spiik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) yapısında 'without' edatından sonra fiil mutlaka '-ing' alır (without speaking).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without speaking).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without speaking)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Yemek Hizmeti Ödemesi (pay for + V-ing)",
    "tr": "Babam akşam yemeği pişirmek için para öder.",
    "ua": "Мій та́то пла́тить за приготува́ння вече́рі.",
    "uaPron": "miy TAto PLAtıt za prıhotuVANnya veÇEri",
    "correctIndex": 3,
    "options": [
      {
        "en": "My father pays for cook dinner.",
        "pron": "may FAdır peyz for kuk Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra fiil yalın (cook) bırakılamaz, '-ing' (cooking) olmalıdır."
      },
      {
        "en": "My father pays for to cook dinner.",
        "pron": "may FAdır peyz for tuu kuk Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra 'to + V1' (to cook) getirilemez."
      },
      {
        "en": "My father pays about cooking dinner.",
        "pron": "may FAdır peyz ıBAUT KUking Dİnır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir hizmet karşılığında ödeme yaparken 'pay about' değil 'pay for' kullanılır."
      },
      {
        "en": "My father pays for cooking dinner.",
        "pron": "may FAdır peyz for KUking Dİnır",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My father pays without cook dinner.",
        "pron": "may FAdır peyz viDAUT kuk Dİnır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without') anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Pay for + V-ing' (bir şey yapmak için ödeme yapmak) kalıbında 'for' edatından sonra fiil '-ing' alır (cooking).",
    "expEN": "In 'pay for + V-ing', the verb following the preposition 'for' takes the -ing form (cooking).",
    "expUA": "У конструкції 'pay for + V-ing' після прийменника 'for' дієслово вживається із закінченням -ing (cooking)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Sokak Güvenliği (before + V-ing)",
    "tr": "Yürümeden önce sokağa bakarız.",
    "ua": "Ми ди́вимося на ву́лицю пе́ред тим, як іти́.",
    "uaPron": "mı DIvımosya na VUlıtsyu PEred tım, yak iTI",
    "correctIndex": 2,
    "options": [
      {
        "en": "We look at the street before walk.",
        "pron": "vii luk et dı striit biFOOR vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' bir edattır; arkasından gelen fiil yalın (walk) bırakılamaz, '-ing' (walking) almalıdır."
      },
      {
        "en": "We look at the street before to walk.",
        "pron": "vii luk et dı striit biFOOR tuu vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to walk) kullanılmaz; mutlaka '-ing' (walking) gelir."
      },
      {
        "en": "We look at the street before walking.",
        "pron": "vii luk et dı striit biFOOR VOOking",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We look at the street after walk.",
        "pron": "vii luk et dı striit AAFtır vook",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "We look at the street without walk.",
        "pron": "vii luk et dı striit viDAUT vook",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = yürümeden) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra fiil geliyorsa mutlaka '-ing' takısı alır (before walking).",
    "expEN": "When a verb immediately follows the preposition 'before', it must take the -ing form (before walking).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'before', воно обов'язково приймає закінчення -ing (before walking)."
  },
  /* ==========================================================================
     A1 — PAKET 6 (SORULAR: 26 - 30 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Şehir Yaşamı (speak about + V-ing)",
    "tr": "Onlar şehirde yaşamak hakkında konuşurlar.",
    "ua": "Вони́ гово́рять про життя́ в мі́сті.",
    "uaPron": "voNI hoVOrımo pro jıtTYA v MİSti",
    "correctIndex": 0,
    "options": [
      {
        "en": "They speak about living in the city.",
        "pron": "dey spiik ıBAUT Lİving in dı Sİti",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "They speak about live in the city.",
        "pron": "dey spiik ıBAUT liv in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (live) kullanılamaz, '-ing' (living) almalıdır."
      },
      {
        "en": "They speak about to live in the city.",
        "pron": "dey spiik ıBAUT tuu liv in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to live) getirilemez."
      },
      {
        "en": "They speak for live in the city.",
        "pron": "dey spiik for liv in dı Sİti",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'speak about' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "They speak on live in the city.",
        "pron": "dey spiik on liv in dı Sİti",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra gelen fiil mutlaka '-ing' (living) formunda olmalıdır."
      }
    ],
    "expTR": "'Speak about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (living).",
    "expEN": "In 'speak about + V-ing', the verb after 'about' must take the -ing form (living).",
    "expUA": "У виразі 'speak about + V-ing' після прийменника 'about' дієслово має закінчення -ing (living)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Hareket Sonrası (after + V-ing)",
    "tr": "Köpek koştuktan sonra su içer.",
    "ua": "Соба́ка п'є во́ду пі́сля бі́гу.",
    "uaPron": "soBAka pye VOdu PİSlya Bİhu",
    "correctIndex": 4,
    "options": [
      {
        "en": "The dog drinks water after run.",
        "pron": "dı doog drinks VOtır AAFtır ran",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra yalın fiil (run) değil '-ing' (running) gelmelidir."
      },
      {
        "en": "The dog drinks water after to run.",
        "pron": "dı doog drinks VOtır AAFtır tuu ran",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + fiil' (to run) kullanılamaz."
      },
      {
        "en": "The dog drinks water before run.",
        "pron": "dı doog drinks VOtır biFOOR ran",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'koştuktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "The dog drinks water without run.",
        "pron": "dı doog drinks VOtır viDAUT ran",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = koşmadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The dog drinks water after running.",
        "pron": "dı doog drinks VOtır AAFtır RAning",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'After' (sonra) zaman edatından sonra fiil gelirse '-ing' takısı alır (after running).",
    "expEN": "After the preposition 'after', a verb must take the -ing form (after running).",
    "expUA": "Після прийменника 'after' дієслово завжди приймає закінчення -ing (after running)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Eve Dönüş (without + V-ing)",
    "tr": "Kız kardeşim beklemeden eve gider.",
    "ua": "Моя́ сестра́ йде додо́му, не чека́ючи.",
    "uaPron": "moYA sesTRA yde doDOmu, ne çeKAyuçı",
    "correctIndex": 1,
    "options": [
      {
        "en": "My sister goes home without wait.",
        "pron": "may SİStır gouz houm viDAUT veyt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (wait) değil '-ing' (waiting) gelir."
      },
      {
        "en": "My sister goes home without waiting.",
        "pron": "may SİStır gouz houm viDAUT VEYting",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My sister goes home without to wait.",
        "pron": "may SİStır gouz houm viDAUT tuu veyt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to wait) kullanılmaz."
      },
      {
        "en": "My sister goes home before wait.",
        "pron": "may SİStır gouz houm biFOOR veyt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('beklemeden') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "My sister goes home for wait.",
        "pron": "may SİStır gouz houm for veyt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) yapısında 'without' edatından sonra fiil mutlaka '-ing' alır (without waiting).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without waiting).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without waiting)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Sofra Hazırlığı (before + V-ing)",
    "tr": "Yemek yemeden önce masayı temizlersin.",
    "ua": "Ти прибира́єш стіл пе́ред ї́жею.",
    "uaPron": "tı prıbıRAyeş stil PEred Yİjeyu",
    "correctIndex": 3,
    "options": [
      {
        "en": "You clean the table before eat.",
        "pron": "yuu kliin dı TEYbıl biFOOR iit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (eat) bırakılamaz, '-ing' (eating) olmalıdır."
      },
      {
        "en": "You clean the table before to eat.",
        "pron": "yuu kliin dı TEYbıl biFOOR tuu iit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + fiil' (to eat) getirilemez."
      },
      {
        "en": "You clean the table after eat.",
        "pron": "yuu kliin dı TEYbıl AAFtır iit",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "You clean the table before eating.",
        "pron": "yuu kliin dı TEYbıl biFOOR İİting",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "You clean the table without eat.",
        "pron": "yuu kliin dı TEYbıl viDAUT iit",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = yemeden) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before eating).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before eating).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before eating)."
  },
  /* ==========================================================================
     A1 — PAKET 7 (SORULAR: 31 - 35 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Sabah Rutini (after + V-ing)",
    "tr": "Uyandıktan sonra kahve içeriz.",
    "ua": "Ми п'ємо́ ка́ву пі́сля пробу́дження.",
    "uaPron": "mı PYEmo KAvu PİSlya proBUDjennya",
    "correctIndex": 4,
    "options": [
      {
        "en": "We drink coffee after wake up.",
        "pron": "vii drink KOfi AAFtır veyk ap",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' bir edattır; arkasından gelen fiil yalın (wake up) bırakılamaz, '-ing' (waking up) almalıdır."
      },
      {
        "en": "We drink coffee after to wake up.",
        "pron": "vii drink KOfi AAFtır tuu veyk ap",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to wake up) kullanılmaz; mutlaka '-ing' (waking up) gelir."
      },
      {
        "en": "We drink coffee before wake up.",
        "pron": "vii drink KOfi biFOOR veyk ap",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'uyandıktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "We drink coffee without wake up.",
        "pron": "vii drink KOfi viDAUT veyk ap",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = uyanmadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "We drink coffee after waking up.",
        "pron": "vii drink KOfi AAFtır VEYking ap",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra fiil geliyorsa mutlaka '-ing' takısı alır (after waking up).",
    "expEN": "When a verb immediately follows the preposition 'after', it must take the -ing form (after waking up).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно обов'язково приймає закінчення -ing (after waking up)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Yardımlaşma Konusu (speak about + V-ing)",
    "tr": "Öğretmen doktora yardım etmek hakkında konuşur.",
    "ua": "Вчи́тель говори́ть про допомо́гу лі́кареві.",
    "uaPron": "VÇItel hoVOrit pro dopoMOhu Lİkarevi",
    "correctIndex": 1,
    "options": [
      {
        "en": "The teacher speaks about help the doctor.",
        "pron": "dı Tİİçır spiiks ıBAUT help dı DAKtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (help) kullanılamaz, '-ing' (helping) almalıdır."
      },
      {
        "en": "The teacher speaks about helping the doctor.",
        "pron": "dı Tİİçır spiiks ıBAUT HELping dı DAKtır",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The teacher speaks about to help the doctor.",
        "pron": "dı Tİİçır spiiks ıBAUT tuu help dı DAKtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to help) getirilemez."
      },
      {
        "en": "The teacher speaks for help the doctor.",
        "pron": "dı Tİİçır spiiks for help dı DAKtır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'speak about' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "The teacher speaks on help the doctor.",
        "pron": "dı Tİİçır spiiks on help dı DAKtır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra gelen fiil mutlaka '-ing' (helping) formunda olmalıdır."
      }
    ],
    "expTR": "'Speak about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (helping).",
    "expEN": "In 'speak about + V-ing', the verb after 'about' must take the -ing form (helping).",
    "expUA": "У виразі 'speak about + V-ing' після прийменника 'about' дієслово має закінчення -ing (helping)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Park Yürüyüşü (without + V-ing)",
    "tr": "O, parkta bakmadan yürür.",
    "ua": "Він іде́ в па́рку, не ди́влячись.",
    "uaPron": "vin iDE v PARku, ne DIVlyaçıс",
    "correctIndex": 3,
    "options": [
      {
        "en": "He walks in the park without look.",
        "pron": "hii vooks in dı paark viDAUT luk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (look) değil '-ing' (looking) gelir."
      },
      {
        "en": "He walks in the park without to look.",
        "pron": "hii vooks in dı paark viDAUT tuu luk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to look) kullanılmaz."
      },
      {
        "en": "He walks in the park before look.",
        "pron": "hii vooks in dı paark biFOOR luk",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('bakmadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "He walks in the park without looking.",
        "pron": "hii vooks in dı paark viDAUT LUking",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "He walks in the park for look.",
        "pron": "hii vooks in dı paark for luk",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) yapısında 'without' edatından sonra fiil mutlaka '-ing' alır (without looking).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without looking).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without looking)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Okul Öncelikleri (before + V-ing)",
    "tr": "Erkek kardeşim sınıfta oynamadan önce ders çalışır.",
    "ua": "Мій брат вчи́ться пе́ред гро́ю в кла́сі.",
    "uaPron": "miy brat VÇITsya PEred HROyu v KLAsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "My brother studies before playing in class.",
        "pron": "may BRAadır STAdiz biFOOR PLEYing in kles",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My brother studies before play in class.",
        "pron": "may BRAadır STAdiz biFOOR pley in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (play) bırakılamaz, '-ing' (playing) olmalıdır."
      },
      {
        "en": "My brother studies before to play in class.",
        "pron": "may BRAadır STAdiz biFOOR tuu pley in class",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + fiil' (to play) getirilemez."
      },
      {
        "en": "My brother studies after play in class.",
        "pron": "may BRAadır STAdiz AAFtır pley in kles",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My brother studies without play in class.",
        "pron": "may BRAadır STAdiz viDAUT pley in kles",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = oynamadan) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before playing).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before playing).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before playing)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Kırtasiye ve Yazı (after + V-ing)",
    "tr": "Bir kalem satın aldıktan sonra yazarım.",
    "ua": "Я пи́шу пі́сля купі́влі ру́чки.",
    "uaPron": "ya PIşu PİSlya kuPİVli RUÇkı",
    "correctIndex": 2,
    "options": [
      {
        "en": "I write after buy a pen.",
        "pron": "ay rayt AAFtır bay ı pen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra yalın fiil (buy) değil '-ing' (buying) gelmelidir."
      },
      {
        "en": "I write after to buy a pen.",
        "pron": "ay rayt AAFtır tuu bay ı pen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to buy) kullanılamaz."
      },
      {
        "en": "I write after buying a pen.",
        "pron": "ay rayt AAFtır BAYing ı pen",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "I write before buy a pen.",
        "pron": "ay rayt biFOOR bay ı pen",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'satın aldıktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "I write without buy a pen.",
        "pron": "ay rayt viDAUT bay ı pen",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = satın almadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından sonra gelen fiil '-ing' takısı alır (after buying).",
    "expEN": "A verb following the preposition 'after' takes the -ing form (after buying).",
    "expUA": "Дієслово після прийменника 'after' приймає закінчення -ing (after buying)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Hastane Temizliği Ödemesi (pay for + V-ing)",
    "tr": "Doktor hastaneyi temizlemek için para öder.",
    "ua": "Лі́кар пла́тить за прибира́ння ліка́рні.",
    "uaPron": "Lİkar PLAtıt za prıbıRANnya liKARni",
    "correctIndex": 1,
    "options": [
      {
        "en": "The doctor pays for clean the hospital.",
        "pron": "dı DAKtır peyz for kliin dı HASpıtıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra fiil yalın (clean) bırakılamaz, '-ing' (cleaning) olmalıdır."
      },
      {
        "en": "The doctor pays for cleaning the hospital.",
        "pron": "dı DAKtır peyz for KLİİning dı HASpıtıl",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The doctor pays for to clean the hospital.",
        "pron": "dı DAKtır peyz for tuu kliin dı HASpıtıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra 'to + V1' (to clean) getirilemez."
      },
      {
        "en": "The doctor pays about cleaning the hospital.",
        "pron": "dı DAKtır peyz ıBAUT KLİİning dı HASpıtıl",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir hizmet karşılığında ödeme yaparken 'pay about' değil 'pay for' kullanılır."
      },
      {
        "en": "The doctor pays without clean the hospital.",
        "pron": "dı DAKtır peyz viDAUT kliin dı HASpıtıl",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without') anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Pay for + V-ing' (bir şey yapmak için ödeme yapmak) kalıbında 'for' edatından sonra fiil '-ing' alır (cleaning).",
    "expEN": "In 'pay for + V-ing', the verb following the preposition 'for' takes the -ing form (cleaning).",
    "expUA": "У конструкції 'pay for + V-ing' після прийменника 'for' дієслово вживається із закінченням -ing (cleaning)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Evcil Hayvan ve Uyku (before + V-ing)",
    "tr": "Arkadaşım uyumadan önce kediyi izler.",
    "ua": "Мій друг спостеріга́є за кото́м пе́ред сном.",
    "uaPron": "miy druh sposteriHAye za koTOM PEred snom",
    "correctIndex": 3,
    "options": [
      {
        "en": "My friend watches the cat before sleep.",
        "pron": "may frend VAçız dı ket biFOOR sliip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' bir edattır; arkasından yalın fiil (sleep) değil '-ing' (sleeping) gelmelidir."
      },
      {
        "en": "My friend watches the cat before to sleep.",
        "pron": "may frend VAçız dı ket biFOOR tuu sliip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to sleep) kullanılamaz."
      },
      {
        "en": "My friend watches the cat after sleep.",
        "pron": "may frend VAçız dı ket AAFtır sliip",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My friend watches the cat before sleeping.",
        "pron": "may frend VAçız dı ket biFOOR SLİİping",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My friend watches the cat without sleep.",
        "pron": "may frend VAçız dı ket viDAUT sliip",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = uyumadan) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before sleeping).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before sleeping).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before sleeping)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - İş Çıkışı Alışveriş (after + V-ing)",
    "tr": "Onlar bugün çalıştıktan sonra yiyecek satın alırlar.",
    "ua": "Вони́ купу́ють ї́жу пі́сля робо́ти сього́дні.",
    "uaPron": "voNI kuPUyut Yİju PİSlya roBOtı syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "They buy food after working today.",
        "pron": "dey bay fuud AAFtır VÖRking tuDEY",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "They buy food after work today.",
        "pron": "dey bay fuud AAFtır vörk tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Eylemi fiil olarak kullanırken 'after' edatından sonra '-ing' (working) getirilmelidir."
      },
      {
        "en": "They buy food after to work today.",
        "pron": "dey bay fuud AAFtır tuu vörk tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to work) kullanılamaz."
      },
      {
        "en": "They buy food before work today.",
        "pron": "dey bay fuud biFOOR vörk tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'çalıştıktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "They buy food without work today.",
        "pron": "dey bay fuud viDAUT vörk tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = çalışmadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından sonra gelen fiil '-ing' takısı alır (after working).",
    "expEN": "A verb following the preposition 'after' takes the -ing form (after working).",
    "expUA": "Дієслово після прийменника 'after' приймає закінчення -ing (after working)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Telefon İletişimi (without + V-ing)",
    "tr": "O, beklemeden annemi arar.",
    "ua": "Вона́ телефо́нує мої́й ма́мі, не чека́ючи.",
    "uaPron": "voNA telefoNUye moYİY MAmi, ne çeKAyuçı",
    "correctIndex": 4,
    "options": [
      {
        "en": "She calls my mother without wait.",
        "pron": "şii koolz may MAadır viDAUT veyt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (wait) değil '-ing' (waiting) gelir."
      },
      {
        "en": "She calls my mother without to wait.",
        "pron": "şii koolz may MAadır viDAUT tuu veyt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to wait) kullanılmaz."
      },
      {
        "en": "She calls my mother before wait.",
        "pron": "şii koolz may MAadır biFOOR veyt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('beklemeden') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "She calls my mother for wait.",
        "pron": "şii koolz may MAadır for veyt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "She calls my mother without waiting.",
        "pron": "şii koolz may MAadır viDAUT VEYting",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) yapısında 'without' edatından sonra fiil mutlaka '-ing' alır (without waiting).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without waiting).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without waiting)."
  },
  /* ==========================================================================
     A1 — PAKET 9 (SORULAR: 41 - 45 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Mağaza Planı (speak about + V-ing)",
    "tr": "Biz bir mağaza açmak hakkında konuşuruz.",
    "ua": "Ми гово́римо про відкриття́ магази́ну.",
    "uaPron": "mı hoVOrımo pro vidkrıtTYA mahaZInu",
    "correctIndex": 2,
    "options": [
      {
        "en": "We speak about open a store.",
        "pron": "vii spiik ıBAUT OUpın ı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (open) kullanılamaz, '-ing' (opening) almalıdır."
      },
      {
        "en": "We speak about to open a store.",
        "pron": "vii spiik ıBAUT tuu OUpın ı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to open) getirilemez."
      },
      {
        "en": "We speak about opening a store.",
        "pron": "vii spiik ıBAUT OUpıning ı stoor",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "We speak for open a store.",
        "pron": "vii spiik for OUpın ı stoor",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'speak about' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "We speak on open a store.",
        "pron": "vii spiik on OUpın ı stoor",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra gelen fiil mutlaka '-ing' (opening) formunda olmalıdır."
      }
    ],
    "expTR": "'Speak about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (opening).",
    "expEN": "In 'speak about + V-ing', the verb after 'about' must take the -ing form (opening).",
    "expUA": "У виразі 'speak about + V-ing' після прийменника 'about' дієслово має закінчення -ing (opening)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Öğle Yemeği Hazırlığı (before + V-ing)",
    "tr": "Çocuk öğle yemeği yemeden önce elmaları yıkar.",
    "ua": "Дити́на ми́є я́блука пе́ред обі́дом.",
    "uaPron": "dıTIna MIye YAbluka PEred oBİdom",
    "correctIndex": 3,
    "options": [
      {
        "en": "The child washes apples before eat lunch.",
        "pron": "dı çayld VAşız Epılz biFOOR iit lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' bir edattır; arkasından yalın fiil (eat) değil '-ing' (eating) gelmelidir."
      },
      {
        "en": "The child washes apples before to eat lunch.",
        "pron": "dı çayld VAşız Epılz biFOOR tuu iit lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to eat) kullanılamaz."
      },
      {
        "en": "The child washes apples after eat lunch.",
        "pron": "dı çayld VAşız Epılz AAFtır iit lanç",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The child washes apples before eating lunch.",
        "pron": "dı çayld VAşız Epılz biFOOR İİting lanç",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The child washes apples without eat lunch.",
        "pron": "dı çayld VAşız Epılz viDAUT iit lanç",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = yemeden) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before eating lunch).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before eating lunch).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before eating lunch)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Ev ve Okuma Sohbeti (speak about + V-ing)",
    "tr": "Babam evde kitap okumak hakkında konuşur.",
    "ua": "Мій та́то говори́ть про чита́ння вдо́ма.",
    "uaPron": "miy TAto hoVOrit pro çıTANnya VDOma",
    "correctIndex": 0,
    "options": [
      {
        "en": "My father speaks about reading at home.",
        "pron": "may FAdır spiiks ıBAUT Rİİding et houm",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My father speaks about read at home.",
        "pron": "may FAdır spiiks ıBAUT riid et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (read) kullanılamaz, '-ing' (reading) almalıdır."
      },
      {
        "en": "My father speaks about to read at home.",
        "pron": "may FAdır spiiks ıBAUT tuu riid et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to read) getirilemez."
      },
      {
        "en": "My father speaks for read at home.",
        "pron": "may FAdır spiiks for riid et houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'speak about' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "My father speaks on read at home.",
        "pron": "may FAdır spiiks on riid et houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra gelen fiil mutlaka '-ing' (reading) formunda olmalıdır."
      }
    ],
    "expTR": "'Speak about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (reading).",
    "expEN": "In 'speak about + V-ing', the verb after 'about' must take the -ing form (reading).",
    "expUA": "У виразі 'speak about + V-ing' після прийменника 'about' дієслово має закінчення -ing (reading)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Öğle Dinlenmesi (after + V-ing)",
    "tr": "Onlar bugün öğle yemeği yedikten sonra uyurlar.",
    "ua": "Вони́ сплять пі́сля обі́ду сього́дні.",
    "uaPron": "voNI splyat PİSlya oBİdu syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "They sleep after eat lunch today.",
        "pron": "dey sliip AAFtır iit lanç tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' bir edattır; arkasından yalın fiil (eat) değil '-ing' (eating) gelmelidir."
      },
      {
        "en": "They sleep after to eat lunch today.",
        "pron": "dey sliip AAFtır tuu iit lanç tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to eat) kullanılamaz."
      },
      {
        "en": "They sleep after eating lunch today.",
        "pron": "dey sliip AAFtır İİting lanç tuDEY",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "They sleep before eat lunch today.",
        "pron": "dey sliip biFOOR iit lanç tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'öğle yemeği yedikten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "They sleep without eat lunch today.",
        "pron": "dey sliip viDAUT iit lanç tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = yemeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından sonra gelen fiil '-ing' takısı alır (after eating lunch).",
    "expEN": "A verb following the preposition 'after' takes the -ing form (after eating lunch).",
    "expUA": "Дієслово після прийменника 'after' приймає закінчення -ing (after eating lunch)."
  },
  /* ==========================================================================
     A1 — PAKET 10 (SORULAR: 46 - 50 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Günlük Yürüyüş (without + V-ing)",
    "tr": "Her gün beklemeden eve yürürüm.",
    "ua": "Я йду додо́му щодня́, не чека́ючи.",
    "uaPron": "ya ydu doDOmu şçoDNYA, ne çeKAyuçı",
    "correctIndex": 4,
    "options": [
      {
        "en": "I walk home without wait every day.",
        "pron": "ay vook houm viDAUT veyt EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (wait) değil '-ing' (waiting) gelir."
      },
      {
        "en": "I walk home without to wait every day.",
        "pron": "ay vook houm viDAUT tuu veyt EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to wait) kullanılmaz."
      },
      {
        "en": "I walk home before wait every day.",
        "pron": "ay vook houm biFOOR veyt EVri dey",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('beklemeden') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "I walk home for wait every day.",
        "pron": "ay vook houm for veyt EVri dey",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "I walk home without waiting every day.",
        "pron": "ay vook houm viDAUT VEYting EVri dey",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) yapısında 'without' edatından sonra fiil mutlaka '-ing' alır (without waiting).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without waiting).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without waiting)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Araç Temizliği Ödemesi (pay for + V-ing)",
    "tr": "O, otobüsü yıkamak için para öder.",
    "ua": "Він пла́тить за миття́ авто́буса.",
    "uaPron": "vin PLAtıt za mıtTYA avTObusa",
    "correctIndex": 1,
    "options": [
      {
        "en": "He pays for wash the bus.",
        "pron": "hii peyz for vaş dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra fiil yalın (wash) bırakılamaz, '-ing' (washing) olmalıdır."
      },
      {
        "en": "He pays for washing the bus.",
        "pron": "hii peyz for VAşing dı bas",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "He pays for to wash the bus.",
        "pron": "hii peyz for tuu vaş dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra 'to + V1' (to wash) getirilemez."
      },
      {
        "en": "He pays about washing the bus.",
        "pron": "hii peyz ıBAUT VAşing dı bas",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir hizmet karşılığında ödeme yaparken 'pay about' değil 'pay for' kullanılır."
      },
      {
        "en": "He pays without wash the bus.",
        "pron": "hii peyz viDAUT vaş dı bas",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without') anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Pay for + V-ing' (bir şey yapmak için ödeme yapmak) kalıbında 'for' edatından sonra fiil '-ing' alır (washing).",
    "expEN": "In 'pay for + V-ing', the verb following the preposition 'for' takes the -ing form (washing).",
    "expUA": "У конструкції 'pay for + V-ing' після прийменника 'for' дієслово вживається із закінченням -ing (washing)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Akşam Rutini (before + V-ing)",
    "tr": "Her akşam uyumadan önce kitap okuruz.",
    "ua": "Ми чита́ємо кни́ги щове́чора пе́ред сном.",
    "uaPron": "mı çıTAyemo KNIhı şçoVEçora PEred snom",
    "correctIndex": 0,
    "options": [
      {
        "en": "We read books before sleeping every evening.",
        "pron": "vii riid buks biFOOR SLİİping EVri İİVning",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We read books before sleep every evening.",
        "pron": "vii riid buks biFOOR sliip EVri İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' bir edattır; arkasından gelen fiil yalın (sleep) bırakılamaz, '-ing' (sleeping) almalıdır."
      },
      {
        "en": "We read books before to sleep every evening.",
        "pron": "vii riid buks biFOOR tuu sliip EVri İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to sleep) kullanılmaz; mutlaka '-ing' (sleeping) gelir."
      },
      {
        "en": "We read books after sleep every evening.",
        "pron": "vii riid buks AAFtır sliip EVri İİVning",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "We read books without sleep every evening.",
        "pron": "vii riid buks viDAUT sliip EVri İİVning",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = uyumadan) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra fiil geliyorsa mutlaka '-ing' takısı alır (before sleeping).",
    "expEN": "When a verb immediately follows the preposition 'before', it must take the -ing form (before sleeping).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'before', воно обов'язково приймає закінчення -ing (before sleeping)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Alışveriş Konusu (speak about + V-ing)",
    "tr": "Annem bir çanta satın almak hakkında konuşur.",
    "ua": "Моя́ ма́ма говори́ть про купі́влю су́мки.",
    "uaPron": "moYA MAma hoVOrit pro kuPİVlyu SUMkı",
    "correctIndex": 3,
    "options": [
      {
        "en": "My mother speaks about buy a bag.",
        "pron": "may MAadır spiiks ıBAUT bay ı beg",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (buy) kullanılamaz, '-ing' (buying) almalıdır."
      },
      {
        "en": "My mother speaks about to buy a bag.",
        "pron": "may MAadır spiiks ıBAUT tuu bay ı beg",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to buy) getirilemez."
      },
      {
        "en": "My mother speaks for buy a bag.",
        "pron": "may MAadır spiiks for bay ı beg",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'speak about' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "My mother speaks about buying a bag.",
        "pron": "may MAadır spiiks ıBAUT BAYing ı beg",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My mother speaks on buy a bag.",
        "pron": "may MAadır spiiks on bay ı beg",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra gelen fiil mutlaka '-ing' (buying) formunda olmalıdır."
      }
    ],
    "expTR": "'Speak about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (buying).",
    "expEN": "In 'speak about + V-ing', the verb after 'about' must take the -ing form (buying).",
    "expUA": "У виразі 'speak about + V-ing' після прийменника 'about' дієслово має закінчення -ing (buying)."
  },
  /* ==========================================================================
     A2 — PAKET 1 (SORULAR: 1 - 5 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Okuma ve Yazma (after + V-ing)",
    "tr": "Öğrenci kitabı okuduktan sonra yazar.",
    "ua": "Студе́нт пи́ше пі́сля чита́ння кни́ги.",
    "uaPron": "stuDENT PIşe PİSlya çıTANnya KNIhı",
    "correctIndex": 1,
    "options": [
      {
        "en": "The student writes after read the book.",
        "pron": "dı STYUUdınt rayts AAFtır riid dı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra yalın fiil (read) değil '-ing' (reading) gelmelidir."
      },
      {
        "en": "The student writes after reading the book.",
        "pron": "dı STYUUdınt rayts AAFtır Rİİding dı buk",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The student writes after to read the book.",
        "pron": "dı STYUUdınt rayts AAFtır tuu riid dı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to read) kullanılamaz."
      },
      {
        "en": "The student writes before read the book.",
        "pron": "dı STYUUdınt rayts biFOOR riid dı buk",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'okuduktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "The student writes without read the book.",
        "pron": "dı STYUUdınt rayts viDAUT riid dı buk",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = okumadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından sonra gelen fiil '-ing' takısı alır (after reading).",
    "expEN": "A verb following the preposition 'after' takes the -ing form (after reading).",
    "expUA": "Дієслово після прийменника 'after' приймає закінчення -ing (after reading)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Kapı Kontrolü (without + V-ing)",
    "tr": "Onlar bugün bakmadan kapıyı açarlar.",
    "ua": "Вони́ відчиня́ють две́рі сього́дні, не ди́влячись.",
    "uaPron": "voNI vidçıNYAyut DVEri syoHODni, ne DIVlyaçıs",
    "correctIndex": 4,
    "options": [
      {
        "en": "They open the door without look today.",
        "pron": "dey OUpın dı door viDAUT luk tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (look) değil '-ing' (looking) gelir."
      },
      {
        "en": "They open the door without to look today.",
        "pron": "dey OUpın dı door viDAUT tuu luk tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to look) kullanılmaz."
      },
      {
        "en": "They open the door before look today.",
        "pron": "dey OUpın dı door biFOOR luk tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('bakmadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "They open the door for look today.",
        "pron": "dey OUpın dı door for luk tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "They open the door without looking today.",
        "pron": "dey OUpın dı door viDAUT LUking tuDEY",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) yapısında 'without' edatından sonra fiil mutlaka '-ing' alır (without looking).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without looking).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without looking)."
  },
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Oda Temizliği Ödemesi (pay for + V-ing)",
    "tr": "Bugün odayı temizlemek için para ödüyorsun.",
    "ua": "Сього́дні ти пла́тиш за прибира́ння кімна́ти.",
    "uaPron": "syoHODni tı PLAtış za prıbıRANnya kimNAtı",
    "correctIndex": 2,
    "options": [
      {
        "en": "You pay for clean the room today.",
        "pron": "yuu pey for kliin dı ruum tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra fiil yalın (clean) bırakılamaz, '-ing' (cleaning) olmalıdır."
      },
      {
        "en": "You pay for to clean the room today.",
        "pron": "yuu pey for tuu kliin dı ruum tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra 'to + V1' (to clean) getirilemez."
      },
      {
        "en": "You pay for cleaning the room today.",
        "pron": "yuu pey for KLİİning dı ruum tuDEY",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "You pay about cleaning the room today.",
        "pron": "yuu pey ıBAUT KLİİning dı ruum tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir hizmet karşılığında ödeme yaparken 'pay about' değil 'pay for' kullanılır."
      },
      {
        "en": "You pay without clean the room today.",
        "pron": "yuu pey viDAUT kliin dı ruum tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without') anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Pay for + V-ing' (bir şey yapmak için ödeme yapmak) kalıbında 'for' edatından sonra fiil '-ing' alır (cleaning).",
    "expEN": "In 'pay for + V-ing', the verb following the preposition 'for' takes the -ing form (cleaning).",
    "expUA": "У конструкції 'pay for + V-ing' після прийменника 'for' дієслово вживається із закінченням -ing (cleaning)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Koşu Sonrası (after + V-ing)",
    "tr": "Kız kardeşim bugün koştuktan sonra su içer.",
    "ua": "Моя́ сестра́ п'є во́ду пі́сля бі́гу сього́дні.",
    "uaPron": "moYA sesTRA pye VOdu PİSlya Bİhu syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "My sister drinks water after run today.",
        "pron": "may SİStır drinks VOtır AAFtır ran tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' bir edattır; arkasından gelen fiil yalın (run) bırakılamaz, '-ing' (running) almalıdır."
      },
      {
        "en": "My sister drinks water after to run today.",
        "pron": "may SİStır drinks VOtır AAFtır tuu ran tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to run) kullanılmaz; mutlaka '-ing' (running) gelir."
      },
      {
        "en": "My sister drinks water after running today.",
        "pron": "may SİStır drinks VOtır AAFtır RAning tuDEY",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My sister drinks water before run today.",
        "pron": "may SİStır drinks VOtır biFOOR ran tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'koştuktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "My sister drinks water without run today.",
        "pron": "may SİStır drinks VOtır viDAUT ran tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = koşmadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra fiil geliyorsa mutlaka '-ing' takısı alır (after running).",
    "expEN": "When a verb immediately follows the preposition 'after', it must take the -ing form (after running).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно обов'язково приймає закінчення -ing (after running)."
  },
  /* ==========================================================================
     A2 — PAKET 2 (SORULAR: 6 - 10 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Mutfak Temizliği Ödemesi (pay for + V-ing)",
    "tr": "Onlar bugün mutfağı temizlemek için para öderler.",
    "ua": "Вони́ пла́тять за прибира́ння ку́хні сього́дні.",
    "uaPron": "voNI PLAtyat za prıbıRANnya KUHni syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "They pay for clean the kitchen today.",
        "pron": "dey pey for kliin dı Kİçın tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra fiil yalın (clean) bırakılamaz, '-ing' (cleaning) olmalıdır."
      },
      {
        "en": "They pay for to clean the kitchen today.",
        "pron": "dey pey for tuu kliin dı Kİçın tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra 'to + V1' (to clean) getirilemez."
      },
      {
        "en": "They pay about cleaning the kitchen today.",
        "pron": "dey pey ıBAUT KLİİning dı Kİçın tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir hizmet karşılığında ödeme yaparken 'pay about' değil 'pay for' kullanılır."
      },
      {
        "en": "They pay without clean the kitchen today.",
        "pron": "dey pey viDAUT kliin dı Kİçın tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without') anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "They pay for cleaning the kitchen today.",
        "pron": "dey pey for KLİİning dı Kİçın tuDEY",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Pay for + V-ing' (bir şey yapmak için ödeme yapmak) kalıbında 'for' edatından sonra fiil '-ing' alır (cleaning).",
    "expEN": "In 'pay for + V-ing', the verb following the preposition 'for' takes the -ing form (cleaning).",
    "expUA": "У конструкції 'pay for + V-ing' після прийменника 'for' дієслово вживається із закінченням -ing (cleaning)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Su İçme ve Uyku (after + V-ing)",
    "tr": "Çocuk bugün su içtikten sonra uyur.",
    "ua": "Дити́на спить пі́сля того, як ви́п'є во́ди сього́дні.",
    "uaPron": "dıTIna spit PİSlya TOho, yak VIpye VOdı syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The child sleeps after drinking water today.",
        "pron": "dı çayld sliips AAFtır DRİNking VOtır tuDEY",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The child sleeps after drink water today.",
        "pron": "dı çayld sliips AAFtır drink VOtır tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra yalın fiil (drink) değil '-ing' (drinking) gelmelidir."
      },
      {
        "en": "The child sleeps after to drink water today.",
        "pron": "dı çayld sliips AAFtır tuu drink VOtır tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to drink) kullanılamaz."
      },
      {
        "en": "The child sleeps before drink water today.",
        "pron": "dı çayld sliips biFOOR drink VOtır tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'su içtikten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "The child sleeps without drink water today.",
        "pron": "dı çayld sliips viDAUT drink VOtır tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = içmeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından sonra gelen fiil '-ing' takısı alır (after drinking water).",
    "expEN": "A verb following the preposition 'after' takes the -ing form (after drinking water).",
    "expUA": "Дієслово після прийменника 'after' приймає закінчення -ing (after drinking water)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Sessiz Duruş (without + V-ing)",
    "tr": "O, odada konuşmadan ayakta durur.",
    "ua": "Він стої́ть у кімна́ті, не говорячи́.",
    "uaPron": "vin stoYİT u kimNAti, ne hovoRYAçı",
    "correctIndex": 3,
    "options": [
      {
        "en": "He stands in the room without speak.",
        "pron": "hii stendz in dı ruum viDAUT spiik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (speak) değil '-ing' (speaking) gelir."
      },
      {
        "en": "He stands in the room without to speak.",
        "pron": "hii stendz in dı ruum viDAUT tuu spiik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to speak) kullanılmaz."
      },
      {
        "en": "He stands in the room before speak.",
        "pron": "hii stendz in dı ruum biFOOR spiik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('konuşmadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "He stands in the room without speaking.",
        "pron": "hii stendz in dı ruum viDAUT SPİİking",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "He stands in the room for speak.",
        "pron": "hii stendz in dı ruum for spiik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) yapısında 'without' edatından sonra fiil mutlaka '-ing' alır (without speaking).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without speaking).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without speaking)."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Yemek Öncesi Hazırlık (before + V-ing)",
    "tr": "Akşam yemeği pişirmeden önce masayı yıkarız.",
    "ua": "Ми ми́ємо стіл пе́ред приготува́нням вече́рі.",
    "uaPron": "mı MIyemo stil PEred prıhotuVANnyam veÇEri",
    "correctIndex": 1,
    "options": [
      {
        "en": "We wash the table before cook dinner.",
        "pron": "vii vaş dı TEYbıl biFOOR kuk Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (cook) bırakılamaz, '-ing' (cooking) olmalıdır."
      },
      {
        "en": "We wash the table before cooking dinner.",
        "pron": "vii vaş dı TEYbıl biFOOR KUking Dİnır",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We wash the table before to cook dinner.",
        "pron": "vii vaş dı TEYbıl biFOOR tuu kuk Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to cook) getirilemez."
      },
      {
        "en": "We wash the table after cook dinner.",
        "pron": "vii vaş dı TEYbıl AAFtır kuk Dİnır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "We wash the table without cook dinner.",
        "pron": "vii vaş dı TEYbıl viDAUT kuk Dİnır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = pişirmeden) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before cooking dinner).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before cooking dinner).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before cooking dinner)."
  },
  /* ==========================================================================
     A2 — PAKET 3 (SORULAR: 11 - 15 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Yüzme ve Sabah Rutini (good at + V-ing)",
    "tr": "Kuzenim sabahları yüzmekte çok iyidir.",
    "ua": "Мій двою́рідний брат до́бре пла́ває вра́нці.",
    "uaPron": "miy dvoYUrıdnıy brat DOBre PLAvaye VRANtsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "My cousin is good at swim in the morning.",
        "pron": "may KAzın iz gud et svim in dı MORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'at' bir edattır; arkasından gelen fiil yalın (swim) bırakılamaz, '-ing' (swimming) almalıdır."
      },
      {
        "en": "My cousin is good at to swim in the morning.",
        "pron": "may KAzın iz gud et tuu svim in dı MORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to swim) kullanılmaz; mutlaka '-ing' (swimming) gelir."
      },
      {
        "en": "My cousin is good at swimming in the morning.",
        "pron": "may KAzın iz gud et SVİming in dı MORning",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My cousin is good in swimming in the morning.",
        "pron": "may KAzın iz gud in SVİming in dı MORning",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir aktivitede iyi olmayı ifade ederken 'good in' değil 'good at' kalıbı kullanılır."
      },
      {
        "en": "My cousin is good for swim in the morning.",
        "pron": "may KAzın iz gud for svim in dı MORning",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('good at' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Good at' (bir şeyde iyi olmak) sıfat + edat kalıbında 'at' edatından sonra fiil mutlaka '-ing' alır (swimming).",
    "expEN": "In the adjective + preposition structure 'good at', the verb following 'at' must take the -ing form (swimming).",
    "expUA": "У конструкції 'good at' (добре вміти щось) дієслово після прийменника 'at' завжди приймає закінчення -ing (swimming)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Seyahat ve Otel (before + V-ing)",
    "tr": "Turist otelden ayrılmadan önce pasaportunu çantasına koyar.",
    "ua": "Тури́ст паку́є свій па́спорт пе́ред ви́їздом з готе́лю.",
    "uaPron": "tuRIST paKUye sviy PASport PEred VIyizdom z hoTElyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "The tourist packs his passport before leaving the hotel.",
        "pron": "dı TUrist peks hiz PAASport biFOOR Lİİving dı houTEL",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The tourist packs his passport before leave the hotel.",
        "pron": "dı TUrist peks hiz PAASport biFOOR liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra yalın fiil (leave) kullanılamaz, '-ing' (leaving) olmalıdır."
      },
      {
        "en": "The tourist packs his passport before to leave the hotel.",
        "pron": "dı TUrist peks hiz PAASport biFOOR tuu liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to leave) getirilemez."
      },
      {
        "en": "The tourist packs his passport after leave the hotel.",
        "pron": "dı TUrist peks hiz PAASport AAFtır liiv dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'ayrılmadan önce' (before) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "The tourist packs his passport without leave the hotel.",
        "pron": "dı TUrist peks hiz PAASport viDAUT liiv dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = ayrılmadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before leaving).",
    "expEN": "When a verb immediately follows the preposition 'before', it takes the -ing form (before leaving).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before leaving)."
  },
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Tatil Planı (talk about + V-ing)",
    "tr": "Annem ve babam tatilde şehri ziyaret etmek hakkında konuşuyorlar.",
    "ua": "Мої́ батьки́ говоря́ть про відві́дування мі́ста під час відпу́стки.",
    "uaPron": "moYİ batKI hoVOryat pro vidVİduvannya MİSta pid ças vidPUSTkı",
    "correctIndex": 4,
    "options": [
      {
        "en": "My parents talk about visit the city on vacation.",
        "pron": "may PErınts took ıBAUT Vİzit dı Sİti on veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (visit) bırakılamaz, '-ing' (visiting) almalıdır."
      },
      {
        "en": "My parents talk about to visit the city on vacation.",
        "pron": "may PErınts took ıBAUT tuu Vİzit dı Sİti on veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to visit) kullanılamaz."
      },
      {
        "en": "My parents talk for visit the city on vacation.",
        "pron": "may PErınts took for Vİzit dı Sİti on veyKEYşın",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'talk about' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "My parents talk on visit the city on vacation.",
        "pron": "may PErınts took on Vİzit dı Sİti on veyKEYşın",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra gelen fiil mutlaka '-ing' (visiting) formunda olmalıdır."
      },
      {
        "en": "My parents talk about visiting the city on vacation.",
        "pron": "may PErınts took ıBAUT Vİziting dı Sİti on veyKEYşın",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Talk about + V-ing' (bir şey yapmak hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (visiting).",
    "expEN": "In 'talk about + V-ing', the verb following 'about' must take the -ing form (visiting).",
    "expUA": "У виразі 'talk about + V-ing' після прийменника 'about' дієслово має закінчення -ing (visiting)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Restoran Sahnesi (without + V-ing)",
    "tr": "Misafir garsona ödeme yapmadan restorandan ayrıldı.",
    "ua": "Гість ви́йшов з рестора́ну, не заплати́вши офіціа́нтові.",
    "uaPron": "hist VIyşov z restoRAnu, ne zaplaTIVşı ofitsiANtovi",
    "correctIndex": 1,
    "options": [
      {
        "en": "The guest left the restaurant without pay the waiter.",
        "pron": "dı gest left dı REStırant viDAUT pey dı VEYtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (pay) değil '-ing' (paying) gelir."
      },
      {
        "en": "The guest left the restaurant without paying the waiter.",
        "pron": "dı gest left dı REStırant viDAUT PEYing dı VEYtır",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The guest left the restaurant without to pay the waiter.",
        "pron": "dı gest left dı REStırant viDAUT tuu pey dı VEYtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to pay) kullanılmaz."
      },
      {
        "en": "The guest left the restaurant before pay the waiter.",
        "pron": "dı gest left dı REStırant biFOOR pey dı VEYtır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('ödeme yapmadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "The guest left the restaurant for pay the waiter.",
        "pron": "dı gest left dı REStırant for pey dı VEYtır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without paying).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without paying).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without paying)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Yöntem Edatı - Müzik ve Öğrenme (by + V-ing)",
    "tr": "Ev arkadaşım evde müzik dinleyerek şarkılar öğrenir.",
    "ua": "Мій сусі́д по кімна́ті вивча́є пісні́, слу́хаючи му́зику вдо́ма.",
    "uaPron": "miy suSİD po kimNAti vivÇAye pisNİ, SLUhayuçı MUzıku VDOma",
    "correctIndex": 3,
    "options": [
      {
        "en": "My roommate learns songs by listen to music at home.",
        "pron": "may RUUMmeyt lörnz songz bay Lİsın tuu MYUUzik et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra fiil yalın (listen) bırakılamaz, '-ing' (listening) olmalıdır."
      },
      {
        "en": "My roommate learns songs by to listen to music at home.",
        "pron": "may RUUMmeyt lörnz songz bay tuu Lİsın tuu MYUUzik et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra 'to + V1' (to listen) getirilemez."
      },
      {
        "en": "My roommate learns songs with listen to music at home.",
        "pron": "may RUUMmeyt lörnz songz vit Lİsın tuu MYUUzik et houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir işin nasıl yapıldığını ('-erek / -arak') anlatırken 'by + V-ing' kullanılır."
      },
      {
        "en": "My roommate learns songs by listening to music at home.",
        "pron": "may RUUMmeyt lörnz songz bay Lİsınıng tuu MYUUzik et houm",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My roommate learns songs for listen to music at home.",
        "pron": "may RUUMmeyt lörnz songz for Lİsın tuu MYUUzik et houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('for' amaç bildirir, yöntem için 'by' gerekir) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'By + V-ing' (-erek / -arak anlamında yöntem bildirir) yapısında 'by' edatından sonra fiil '-ing' alır (by listening).",
    "expEN": "Use 'by + V-ing' to express the method of doing something: 'by listening to music'.",
    "expUA": "Конструкція 'by + V-ing' вказує на спосіб дії (як саме це робиться): 'by listening to music'."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Hastane ve Dinlenme (after + V-ing)",
    "tr": "Hemşire hastanede çalıştıktan sonra evde dinlenir.",
    "ua": "Медсестра́ відпочива́є вдо́ма пі́сля робо́ти в ліка́рні.",
    "uaPron": "medsesTRA vidpoçıVAye VDOma PİSlya roBOtı v liKARni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The nurse rests at home after work at the hospital.",
        "pron": "dı nörs rests et houm AAFtır vörk et dı HASpıtıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Eylemi fiil olarak kullanırken 'after' edatından sonra '-ing' (working) getirilmelidir."
      },
      {
        "en": "The nurse rests at home after to work at the hospital.",
        "pron": "dı nörs rests et houm AAFtır tuu vörk et dı HASpıtıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to work) kullanılamaz; mutlaka '-ing' (working) gelir."
      },
      {
        "en": "The nurse rests at home before work at the hospital.",
        "pron": "dı nörs rests et houm biFOOR vörk et dı HASpıtıl",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'çalıştıktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "The nurse rests at home without work at the hospital.",
        "pron": "dı nörs rests et houm viDAUT vörk et dı HASpıtıl",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = çalışmadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The nurse rests at home after working at the hospital.",
        "pron": "dı nörs rests et houm AAFtır VÖRking et dı HASpıtıl",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra fiil geliyorsa mutlaka '-ing' takısı alır (after working).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after working).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after working)."
  },
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Parti Hazırlığı (ask about + V-ing)",
    "tr": "Teyzem doğum günü partisi için bir hediye satın almak hakkında soru sorar.",
    "ua": "Моя́ ті́тка пита́є про купі́влю подару́нка на вечі́рку до дня наро́дження.",
    "uaPron": "moYA TİTka pıTAye pro kuPİVlyu podaRUNka na veÇİRku do dnya naRODjennya",
    "correctIndex": 1,
    "options": [
      {
        "en": "My aunt asks about buy a gift for the birthday party.",
        "pron": "may ent esks ıBAUT bay ı gift for dı BÖRTdey PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (buy) bırakılamaz, '-ing' (buying) almalıdır."
      },
      {
        "en": "My aunt asks about buying a gift for the birthday party.",
        "pron": "may ent esks ıBAUT BAYing ı gift for dı BÖRTdey PAARti",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My aunt asks about to buy a gift for the birthday party.",
        "pron": "may ent esks ıBAUT tuu bay ı gift for dı BÖRTdey PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to buy) getirilemez."
      },
      {
        "en": "My aunt asks for buy a gift for the birthday party.",
        "pron": "may ent esks for bay ı gift for dı BÖRTdey PAARti",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında soru sorarken 'ask about' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "My aunt asks on buy a gift for the birthday party.",
        "pron": "may ent esks on bay ı gift for dı BÖRTdey PAARti",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra gelen fiil mutlaka '-ing' (buying) formunda olmalıdır."
      }
    ],
    "expTR": "'Ask about + V-ing' (bir şey hakkında soru sormak) yapısında 'about' edatından sonra fiil '-ing' alır (buying).",
    "expEN": "In 'ask about + V-ing', the verb following 'about' must take the -ing form (buying).",
    "expUA": "У виразі 'ask about + V-ing' після прийменника 'about' дієслово має закінчення -ing (buying)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Yolculuk Hazırlığı (before + V-ing)",
    "tr": "Şoför araba sürmeden önce çantasını arabaya koyar.",
    "ua": "Воді́й кладе́ свою́ су́мку в маши́ну пе́ред пої́здкою.",
    "uaPron": "voDİY klaDE svoYU SUMku v maŞInu PEred poYİZDkoyu",
    "correctIndex": 3,
    "options": [
      {
        "en": "The driver puts his bag in the car before drive.",
        "pron": "dı DRAYvır puts hiz beg in dı kaar biFOOR drayv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (drive) bırakılamaz, '-ing' (driving) olmalıdır."
      },
      {
        "en": "The driver puts his bag in the car before to drive.",
        "pron": "dı DRAYvır puts hiz beg in dı kaar biFOOR tuu drayv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to drive) kullanılamaz."
      },
      {
        "en": "The driver puts his bag in the car after drive.",
        "pron": "dı DRAYvır puts hiz beg in dı kaar AAFtır drayv",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The driver puts his bag in the car before driving.",
        "pron": "dı DRAYvır puts hiz beg in dı kaar biFOOR DRAYving",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The driver puts his bag in the car without drive.",
        "pron": "dı DRAYvır puts hiz beg in dı kaar viDAUT drayv",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = sürmeden) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before driving).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before driving).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before driving)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Tren İstasyonu (without + V-ing)",
    "tr": "Herkes bilet satın almadan tren istasyonunda bekler.",
    "ua": "Усі́ чека́ють на залізни́чному вокза́лі, не купу́ючи квитка́.",
    "uaPron": "uSİ çeKAyut na zalizNIÇnomu vokZAli, ne kuPUyuçı kvıtKA",
    "correctIndex": 0,
    "options": [
      {
        "en": "Everybody waits at the train station without buying a ticket.",
        "pron": "EVribadi veyts et dı treyn STEYşın viDAUT BAYing ı Tİkıt",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "Everybody waits at the train station without buy a ticket.",
        "pron": "EVribadi veyts et dı treyn STEYşın viDAUT bay ı Tİkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (buy) değil '-ing' (buying) gelir."
      },
      {
        "en": "Everybody waits at the train station without to buy a ticket.",
        "pron": "EVribadi veyts et dı treyn STEYşın viDAUT tuu bay ı Tİkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to buy) kullanılmaz."
      },
      {
        "en": "Everybody waits at the train station before buy a ticket.",
        "pron": "EVribadi veyts et dı treyn STEYşın biFOOR bay ı Tİkıt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('satın almadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "Everybody waits at the train station for buy a ticket.",
        "pron": "EVribadi veyts et dı treyn STEYşın for bay ı Tİkıt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without buying).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without buying).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without buying)."
  },
  /* ==========================================================================
     A2 — PAKET 5 (SORULAR: 21 - 25 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Yöntem Edatı - Çalışma ve Tasarruf (by + V-ing)",
    "tr": "Kuzenim hafta sonu alışveriş merkezinde çalışarak para biriktirir.",
    "ua": "Мій двою́рідний брат заоща́джує гро́ші, працю́ючи в торго́вому це́нтрі на вихідни́х.",
    "uaPron": "miy dvoYUrıdnıy brat zaoŞÇADjuye HROşi, praTSYUyuçı v torHOvomu TSENtri na vıhidNIH",
    "correctIndex": 2,
    "options": [
      {
        "en": "My cousin saves money by work at the shopping mall on the weekend.",
        "pron": "may KAzın seyvz MAni bay vörk et dı ŞAping mool on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra fiil yalın (work) bırakılamaz, '-ing' (working) olmalıdır."
      },
      {
        "en": "My cousin saves money by to work at the shopping mall on the weekend.",
        "pron": "may KAzın seyvz MAni bay tuu vörk et dı ŞAping mool on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra 'to + V1' (to work) getirilemez."
      },
      {
        "en": "My cousin saves money by working at the shopping mall on the weekend.",
        "pron": "may KAzın seyvz MAni bay VÖRking et dı ŞAping mool on dı VİİKend",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My cousin saves money with work at the shopping mall on the weekend.",
        "pron": "may KAzın seyvz MAni vit vörk et dı ŞAping mool on dı VİİKend",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir işin nasıl yapıldığını ('-erek / -arak') anlatırken 'by + V-ing' kullanılır."
      },
      {
        "en": "My cousin saves money for work at the shopping mall on the weekend.",
        "pron": "may KAzın seyvz MAni for vörk et dı ŞAping mool on dı VİİKend",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('for' amaç bildirir, yöntem için 'by' gerekir) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'By + V-ing' (-erek / -arak anlamında yöntem bildirir) yapısında 'by' edatından sonra fiil '-ing' alır (by working).",
    "expEN": "Use 'by + V-ing' to express how something is done (method): 'by working'.",
    "expUA": "Конструкція 'by + V-ing' вказує на спосіб дії (як саме це робиться): 'by working'."
  },
  {
    "level": "A2",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Mutfak ve Hobi (interested in + V-ing)",
    "tr": "Amcam mutfakta akşam yemeği pişirmeye ilgi duyuyor.",
    "ua": "Мій дя́дько ціка́виться приготува́нням вече́рі на ку́хні.",
    "uaPron": "miy DYADko tsiKAvıtsya prıhotuVANnyam veÇEri na KUHni",
    "correctIndex": 1,
    "options": [
      {
        "en": "My uncle is interested in cook dinner in the kitchen.",
        "pron": "may ANkıl iz İNtrıstıd in kuk Dİnır in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' bir edattır; arkasından gelen fiil yalın (cook) bırakılamaz, '-ing' (cooking) almalıdır."
      },
      {
        "en": "My uncle is interested in cooking dinner in the kitchen.",
        "pron": "may ANkıl iz İNtrıstıd in KUking Dİnır in dı Kİçın",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My uncle is interested in to cook dinner in the kitchen.",
        "pron": "may ANkıl iz İNtrıstıd in tuu kuk Dİnır in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to cook) kullanılmaz; mutlaka '-ing' (cooking) gelir."
      },
      {
        "en": "My uncle is interested on cooking dinner in the kitchen.",
        "pron": "may ANkıl iz İNtrıstıd on KUking Dİnır in dı Kİçın",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'interested' sıfatı 'on' ile değil 'in' edatı ile birlikte kullanılır (interested in)."
      },
      {
        "en": "My uncle is interested at cook dinner in the kitchen.",
        "pron": "may ANkıl iz İNtrıstıd et kuk Dİnır in dı Kİçın",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('interested in' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Interested in' (bir şeye ilgi duymak) sıfat + edat kalıbında 'in' edatından sonra fiil mutlaka '-ing' alır (cooking).",
    "expEN": "In the adjective + preposition structure 'interested in', the verb following 'in' must take the -ing form (cooking).",
    "expUA": "У конструкції 'interested in' (цікавитися чимось) дієслово після прийменника 'in' завжди приймає закінчення -ing (cooking)."
  },
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - İş Hayatı (write about + V-ing)",
    "tr": "Kasiyer süpermarkette çalışmak hakkında yazıyor.",
    "ua": "Каси́р пи́ше про робо́ту в суперма́ркеті.",
    "uaPron": "kaSIR PIşe pro roBOtu v superMARketi",
    "correctIndex": 3,
    "options": [
      {
        "en": "The cashier writes about work at the supermarket.",
        "pron": "dı keŞİR rayts ıBAUT vörk et dı SUUpırmaarkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (work) bırakılamaz, '-ing' (working) olmalıdır."
      },
      {
        "en": "The cashier writes about to work at the supermarket.",
        "pron": "dı keŞİR rayts ıBAUT tuu vörk et dı SUUpırmaarkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to work) getirilemez."
      },
      {
        "en": "The cashier writes for working at the supermarket.",
        "pron": "dı keŞİR rayts for VÖRking et dı SUUpırmaarkıt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında yazarken 'write for' değil 'write about' kalıbı kullanılır."
      },
      {
        "en": "The cashier writes about working at the supermarket.",
        "pron": "dı keŞİR rayts ıBAUT VÖRking et dı SUUpırmaarkıt",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The cashier writes on work at the supermarket.",
        "pron": "dı keŞİR rayts on vörk et dı SUUpırmaarkıt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('write about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Write about + V-ing' (bir şey hakkında yazmak) yapısında 'about' edatından sonra fiil '-ing' alır (working).",
    "expEN": "In 'write about + V-ing', the verb following 'about' must take the -ing form (working).",
    "expUA": "У виразі 'write about + V-ing' після прийменника 'about' дієслово має закінчення -ing (working)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Spor ve Sağlık (after + V-ing)",
    "tr": "Komşum parkta egzersiz yaptıktan sonra su içer.",
    "ua": "Мій сусі́д п'є во́ду пі́сля тренува́ння в па́рку.",
    "uaPron": "miy suSİD pye VOdu PİSlya trenuVANnya v PARku",
    "correctIndex": 0,
    "options": [
      {
        "en": "My neighbor drinks water after exercising in the park.",
        "pron": "may NEYbır drinks VOtır AAFtır EKsırsayzing in dı paark",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor drinks water after exercise in the park.",
        "pron": "may NEYbır drinks VOtır AAFtır EKsırsayz in dı paark",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (exercise) bırakılamaz, '-ing' (exercising) olmalıdır."
      },
      {
        "en": "My neighbor drinks water after to exercise in the park.",
        "pron": "may NEYbır drinks VOtır AAFtır tuu EKsırsayz in dı paark",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to exercise) kullanılamaz."
      },
      {
        "en": "My neighbor drinks water before exercise in the park.",
        "pron": "may NEYbır drinks VOtır biFOOR EKsırsayz in dı paark",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'egzersiz yaptıktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "My neighbor drinks water without exercise in the park.",
        "pron": "may NEYbır drinks VOtır viDAUT EKsırsayz in dı paark",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = yapmadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after exercising).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after exercising).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after exercising)."
  },
  /* ==========================================================================
     A2 — PAKET 6 (SORULAR: 26 - 30 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Dijital İletişim (before + V-ing)",
    "tr": "Birisi e-postayı göndermeden önce mesajı okur.",
    "ua": "Хтось чита́є повідо́млення пе́ред відпра́вленням електро́нного листа́.",
    "uaPron": "htos çıTAye poviDOMlennya PEred vidPRAVlennyam elekTRONnoho lısTA",
    "correctIndex": 4,
    "options": [
      {
        "en": "Someone reads the message before send the email.",
        "pron": "SAMvan riidz dı MEsıc biFOOR send di İİmeyl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (send) bırakılamaz, '-ing' (sending) olmalıdır."
      },
      {
        "en": "Someone reads the message before to send the email.",
        "pron": "SAMvan riidz dı MEsıc biFOOR tuu send di İİmeyl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to send) getirilemez."
      },
      {
        "en": "Someone reads the message after send the email.",
        "pron": "SAMvan riidz dı MEsıc AAFtır send di İİmeyl",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "Someone reads the message without send the email.",
        "pron": "SAMvan riidz dı MEsıc viDAUT send di İİmeyl",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = göndermeden) yanlıştır hem de fiil yalın bırakılmıştır."
      },
      {
        "en": "Someone reads the message before sending the email.",
        "pron": "SAMvan riidz dı MEsıc biFOOR SENding di İİmeyl",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before sending).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before sending).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before sending)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Şehir İçi Ulaşım (without + V-ing)",
    "tr": "Çantalarımızı kaybetmeden metrodan ayrıldık.",
    "ua": "Ми ви́йшли з метро́, не загуби́вши на́ших су́мок.",
    "uaPron": "mı VIyşlı z metRO, ne zahuBIVşı NAşıh SUmok",
    "correctIndex": 2,
    "options": [
      {
        "en": "We left the subway without lose our bags.",
        "pron": "vii left dı SABvey viDAUT luuz aur begz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (lose) değil '-ing' (losing) gelir."
      },
      {
        "en": "We left the subway without to lose our bags.",
        "pron": "vii left dı SABvey viDAUT tuu luuz aur begz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to lose) kullanılmaz."
      },
      {
        "en": "We left the subway without losing our bags.",
        "pron": "vii left dı SABvey viDAUT LUUzing aur begz",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We left the subway before lose our bags.",
        "pron": "vii left dı SABvey biFOOR luuz aur begz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('kaybetmeden') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "We left the subway for lose our bags.",
        "pron": "vii left dı SABvey for luuz aur begz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without losing).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without losing).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without losing)."
  },
  {
    "level": "A2",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Sabah ve Mutfak (good at + V-ing)",
    "tr": "Ev arkadaşım sabahları kahvaltı hazırlamakta çok iyidir.",
    "ua": "Мій сусі́д по кімна́ті до́бре готу́є сніда́нок вра́нці.",
    "uaPron": "miy suSİD po kimNAti DOBre hoTUye sniDAnok VRANtsi",
    "correctIndex": 3,
    "options": [
      {
        "en": "My roommate is good at make breakfast in the morning.",
        "pron": "may RUUMmeyt iz gud et meyk BREKfıst in dı MORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'at' bir edattır; arkasından gelen fiil yalın (make) bırakılamaz, '-ing' (making) almalıdır."
      },
      {
        "en": "My roommate is good at to make breakfast in the morning.",
        "pron": "may RUUMmeyt iz gud et tuu meyk BREKfıst in dı MORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to make) kullanılmaz; mutlaka '-ing' (making) gelir."
      },
      {
        "en": "My roommate is good in making breakfast in the morning.",
        "pron": "may RUUMmeyt iz gud in MEYking BREKfıst in dı MORning",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir beceride iyi olmayı anlatırken 'good in' değil 'good at' kalıbı kullanılır."
      },
      {
        "en": "My roommate is good at making breakfast in the morning.",
        "pron": "may RUUMmeyt iz gud et MEYking BREKfıst in dı MORning",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My roommate is good for make breakfast in the morning.",
        "pron": "may RUUMmeyt iz gud for meyk BREKfıst in dı MORning",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('good at' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Good at' (bir şeyde iyi olmak) sıfat + edat kalıbında 'at' edatından sonra fiil mutlaka '-ing' alır (making).",
    "expEN": "In the adjective + preposition structure 'good at', the verb following 'at' must take the -ing form (making).",
    "expUA": "У конструкції 'good at' (добре вміти щось) дієслово після прийменника 'at' завжди приймає закінчення -ing (making)."
  },
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Hafta Sonu Planı (talk about + V-ing)",
    "tr": "Turistler hafta sonu sinemaya gitmek hakkında konuşuyorlar.",
    "ua": "Тури́сти говоря́ть про відві́дування кінотеа́тру на вихідни́х.",
    "uaPron": "tuRIStı hoVOryat pro vidVİduvannya kinoteATru na vıhidNIH",
    "correctIndex": 0,
    "options": [
      {
        "en": "The tourists talk about visiting the movie theater on the weekend.",
        "pron": "dı TUUrısts took ıBAUT Vİziting dı MUUvi Tİİtır on dı VİİKend",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The tourists talk about visit the movie theater on the weekend.",
        "pron": "dı TUUrısts took ıBAUT Vİzit dı MUUvi Tİİtır on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (visit) bırakılamaz, '-ing' (visiting) olmalıdır."
      },
      {
        "en": "The tourists talk about to visit the movie theater on the weekend.",
        "pron": "dı TUUrısts took ıBAUT tuu Vİzit dı MUUvi Tİİtır on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to visit) getirilemez."
      },
      {
        "en": "The tourists talk for visiting the movie theater on the weekend.",
        "pron": "dı TUUrısts took for Vİziting dı MUUvi Tİİtır on dı VİİKend",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'talk for' değil 'talk about' kullanılır."
      },
      {
        "en": "The tourists talk on visit the movie theater on the weekend.",
        "pron": "dı TUUrısts took on Vİzit dı MUUvi Tİİtır on dı VİİKend",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('talk about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Talk about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (visiting).",
    "expEN": "In 'talk about + V-ing', the verb following 'about' must take the -ing form (visiting).",
    "expUA": "У виразі 'talk about + V-ing' після прийменника 'about' дієслово має закінчення -ing (visiting)."
  },
  /* ==========================================================================
     A2 — PAKET 7 (SORULAR: 31 - 35 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Ev İşleri ve Dinlenme (after + V-ing)",
    "tr": "Annem ve babam daireyi temizledikten sonra bahçede dinlenirler.",
    "ua": "Мої́ батьки́ відпочива́ють у саду́ пі́сля прибира́ння кварти́ри.",
    "uaPron": "moYİ batKI vidpoçıVAyut u saDU PİSlya prıbıRANnya kvarTIrı",
    "correctIndex": 2,
    "options": [
      {
        "en": "My parents rest in the garden after clean the apartment.",
        "pron": "may PErınts rest in dı GAARdın AAFtır kliin di ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (clean) bırakılamaz, '-ing' (cleaning) olmalıdır."
      },
      {
        "en": "My parents rest in the garden after to clean the apartment.",
        "pron": "may PErınts rest in dı GAARdın AAFtır tuu kliin di ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to clean) kullanılamaz."
      },
      {
        "en": "My parents rest in the garden after cleaning the apartment.",
        "pron": "may PErınts rest in dı GAARdın AAFtır KLİİning di ıPAARTmınt",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My parents rest in the garden before clean the apartment.",
        "pron": "may PErınts rest in dı GAARdın biFOOR kliin di ıPAARTmınt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'temizledikten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "My parents rest in the garden without clean the apartment.",
        "pron": "may PErınts rest in dı GAARdın viDAUT kliin di ıPAARTmınt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = temizlemeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after cleaning).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after cleaning).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after cleaning)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Restoran Servisi (before + V-ing)",
    "tr": "Garson yemeği getirmeden önce masayı hazırlar.",
    "ua": "Офіціа́нт готу́є стіл пе́ред тим, як принести́ ї́жу.",
    "uaPron": "ofitsiANT hoTUye stil PEred tım, yak prınesTI Yİju",
    "correctIndex": 4,
    "options": [
      {
        "en": "The waiter prepares the table before bring the food.",
        "pron": "dı VEYtır priPERZ dı TEYbıl biFOOR bring dı fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (bring) bırakılamaz, '-ing' (bringing) olmalıdır."
      },
      {
        "en": "The waiter prepares the table before to bring the food.",
        "pron": "dı VEYtır priPERZ dı TEYbıl biFOOR tuu bring dı fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to bring) getirilemez."
      },
      {
        "en": "The waiter prepares the table after bring the food.",
        "pron": "dı VEYtır priPERZ dı TEYbıl AAFtır bring dı fuud",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The waiter prepares the table without bring the food.",
        "pron": "dı VEYtır priPERZ dı TEYbıl viDAUT bring dı fuud",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = getirmeden) yanlıştır hem de fiil yalın bırakılmıştır."
      },
      {
        "en": "The waiter prepares the table before bringing the food.",
        "pron": "dı VEYtır priPERZ dı TEYbıl biFOOR BRİNging dı fuud",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before bringing).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before bringing).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before bringing)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Sorun Çözme (without + V-ing)",
    "tr": "Kuzenim yardım istemeden sorunu çözdü.",
    "ua": "Мій двою́рідний брат вирішив пробле́му, не про́сячи про допомо́гу.",
    "uaPron": "miy dvoYUrıdnıy brat VIrışıv probLEmu, ne PROsyaçı pro dopoMOhu",
    "correctIndex": 1,
    "options": [
      {
        "en": "My cousin fixed the problem without ask for help.",
        "pron": "may KAzın fikst dı PRABlım viDAUT esk for help",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (ask) değil '-ing' (asking) gelir."
      },
      {
        "en": "My cousin fixed the problem without asking for help.",
        "pron": "may KAzın fikst dı PRABlım viDAUT ESking for help",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My cousin fixed the problem without to ask for help.",
        "pron": "may KAzın fikst dı PRABlım viDAUT tuu esk for help",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to ask) kullanılmaz."
      },
      {
        "en": "My cousin fixed the problem before ask for help.",
        "pron": "may KAzın fikst dı PRABlım biFOOR esk for help",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('istemeden') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "My cousin fixed the problem for ask for help.",
        "pron": "may KAzın fikst dı PRABlım for esk for help",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without asking).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without asking).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without asking)."
  },
  {
    "level": "A2",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Tatil ve İlgi Alanı (interested in + V-ing)",
    "tr": "Teyzem tatilde seyahat etmeye ilgi duyuyor.",
    "ua": "Моя́ ті́тка ціка́виться подорожа́ми під час відпу́стки.",
    "uaPron": "moYA TİTka tsiKAvıtsya podoroJAmi pid ças vidPUSTkı",
    "correctIndex": 2,
    "options": [
      {
        "en": "My aunt is interested in travel on vacation.",
        "pron": "may ent iz İNtrıstıd in TREvıl on veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' bir edattır; arkasından gelen fiil yalın (travel) bırakılamaz, '-ing' (traveling) almalıdır."
      },
      {
        "en": "My aunt is interested in to travel on vacation.",
        "pron": "may ent iz İNtrıstıd in tuu TREvıl on veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to travel) kullanılmaz; mutlaka '-ing' (traveling) gelir."
      },
      {
        "en": "My aunt is interested in traveling on vacation.",
        "pron": "may ent iz İNtrıstıd in TREvıling on veyKEYşın",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My aunt is interested on traveling on vacation.",
        "pron": "may ent iz İNtrıstıd on TREvıling on veyKEYşın",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'interested' sıfatı 'on' ile değil 'in' edatı ile birlikte kullanılır (interested in)."
      },
      {
        "en": "My aunt is interested at travel on vacation.",
        "pron": "may ent iz İNtrıstıd et TREvıl on veyKEYşın",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('interested in' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Interested in' (bir şeye ilgi duymak) sıfat + edat kalıbında 'in' edatından sonra fiil mutlaka '-ing' alır (traveling).",
    "expEN": "In the adjective + preposition structure 'interested in', the verb following 'in' must take the -ing form (traveling).",
    "expUA": "У конструкції 'interested in' (цікавитися чимось) дієслово після прийменника 'in' завжди приймає закінчення -ing (traveling)."
  },
  /* ==========================================================================
     A2 — PAKET 8 (SORULAR: 36 - 40 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Kafe Sohbeti (chat about + V-ing)",
    "tr": "Onlar kafede oyun oynamak hakkında sohbet ediyorlar.",
    "ua": "Вони́ бала́кають у кафе́ про і́гри.",
    "uaPron": "voNI baLAkayut u kaFE pro İhrı",
    "correctIndex": 4,
    "options": [
      {
        "en": "They chat about play games at the cafe.",
        "pron": "dey çet ıBAUT pley geymz et dı keFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (play) bırakılamaz, '-ing' (playing) olmalıdır."
      },
      {
        "en": "They chat about to play games at the cafe.",
        "pron": "dey çet ıBAUT tuu pley geymz et dı keFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to play) getirilemez."
      },
      {
        "en": "They chat for playing games at the cafe.",
        "pron": "dey çet for PLEYing geymz et dı keFEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında sohbet ederken 'chat for' değil 'chat about' kullanılır."
      },
      {
        "en": "They chat on play games at the cafe.",
        "pron": "dey çet on pley geymz et dı keFEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('chat about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "They chat about playing games at the cafe.",
        "pron": "dey çet ıBAUT PLEYing geymz et dı keFEY",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Chat about + V-ing' (bir şey hakkında sohbet etmek) yapısında 'about' edatından sonra fiil '-ing' alır (playing).",
    "expEN": "In 'chat about + V-ing', the verb following 'about' must take the -ing form (playing).",
    "expUA": "У виразі 'chat about + V-ing' після прийменника 'about' дієслово має закінчення -ing (playing)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Sınav Sonrası Dinlenme (after + V-ing)",
    "tr": "Öğrenci sınavını bitirdikten sonra evde dinlenir.",
    "ua": "Студе́нт відпочива́є вдо́ма пі́сля заверше́ння і́спиту.",
    "uaPron": "stuDENT vidpoçıVAye VDOma PİSlya zaVERşennya İSpıtu",
    "correctIndex": 0,
    "options": [
      {
        "en": "The student rests at home after finishing the exam.",
        "pron": "dı STYUUdınt rests et houm AAFtır Fİnişing di igZEM",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The student rests at home after finish the exam.",
        "pron": "dı STYUUdınt rests et houm AAFtır Fİniş di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (finish) bırakılamaz, '-ing' (finishing) olmalıdır."
      },
      {
        "en": "The student rests at home after to finish the exam.",
        "pron": "dı STYUUdınt rests et houm AAFtır tuu Fİniş di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to finish) kullanılamaz."
      },
      {
        "en": "The student rests at home before finish the exam.",
        "pron": "dı STYUUdınt rests et houm biFOOR Fİniş di igZEM",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'bitirdikten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "The student rests at home without finish the exam.",
        "pron": "dı STYUUdınt rests et houm viDAUT Fİniş di igZEM",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = bitirmeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after finishing).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after finishing).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after finishing)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Ofis Kapanışı (before + V-ing)",
    "tr": "Kimse pencereleri kapatmadan önce ofisten ayrılmaz.",
    "ua": "Ніхто́ не вихо́дить з о́фісу, не зачини́вши ві́кна.",
    "uaPron": "nihTO ne vıHOdıt z Ofisu, ne zaçıNIVşı VİKna",
    "correctIndex": 3,
    "options": [
      {
        "en": "Nobody leaves the office before close the windows.",
        "pron": "NOUbadi liivz di Ofıs biFOOR klouz dı VİNdovz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (close) bırakılamaz, '-ing' (closing) olmalıdır."
      },
      {
        "en": "Nobody leaves the office before to close the windows.",
        "pron": "NOUbadi liivz di Ofıs biFOOR tuu klouz dı VİNdovz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to close) getirilemez."
      },
      {
        "en": "Nobody leaves the office after close the windows.",
        "pron": "NOUbadi liivz di Ofıs AAFtır klouz dı VİNdovz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "Nobody leaves the office before closing the windows.",
        "pron": "NOUbadi liivz di Ofıs biFOOR KLOUzing dı VİNdovz",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "Nobody leaves the office for close the windows.",
        "pron": "NOUbadi liivz di Ofıs for klouz dı VİNdovz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before closing).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before closing).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before closing)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Havaalanı Yolculuğu (without + V-ing)",
    "tr": "Turist ceketini paketlemeden havaalanına vardı.",
    "ua": "Тури́ст прибу́в до аеропо́рту, не спакува́вши ку́ртку.",
    "uaPron": "tuRIST prıBUV do aeroPORtu, ne spakuVAVşı KURTku",
    "correctIndex": 1,
    "options": [
      {
        "en": "The tourist arrived at the airport without pack a jacket.",
        "pron": "dı TUUrıst ıRAYVD et di EERport viDAUT pek ı CEkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (pack) değil '-ing' (packing) gelir."
      },
      {
        "en": "The tourist arrived at the airport without packing a jacket.",
        "pron": "dı TUUrıst ıRAYVD et di EERport viDAUT PEking ı CEkıt",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The tourist arrived at the airport without to pack a jacket.",
        "pron": "dı TUUrıst ıRAYVD et di EERport viDAUT tuu pek ı CEkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to pack) kullanılmaz."
      },
      {
        "en": "The tourist arrived at the airport before pack a jacket.",
        "pron": "dı TUUrıst ıRAYVD et di EERport biFOOR pek ı CEkıt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('paketlemeden') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "The tourist arrived at the airport for pack a jacket.",
        "pron": "dı TUUrıst ıRAYVD et di EERport for pek ı CEkıt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without packing).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without packing).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without packing)."
  },
  /* ==========================================================================
     A2 — PAKET 9 (SORULAR: 41 - 45 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Tamir ve Beceri (good at + V-ing)",
    "tr": "Amcam evde arabaları tamir etmekte iyidir.",
    "ua": "Мій дя́дько до́бре ремонту́є маши́ни вдо́ма.",
    "uaPron": "miy DYADko DOBre remonTUye maŞInı VDOma",
    "correctIndex": 4,
    "options": [
      {
        "en": "My uncle is good at fix cars at home.",
        "pron": "may ANkıl iz gud et fiks kaarz et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'at' bir edattır; arkasından gelen fiil yalın (fix) bırakılamaz, '-ing' (fixing) almalıdır."
      },
      {
        "en": "My uncle is good at to fix cars at home.",
        "pron": "may ANkıl iz gud et tuu fiks kaarz et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to fix) kullanılmaz; mutlaka '-ing' (fixing) gelir."
      },
      {
        "en": "My uncle is good in fixing cars at home.",
        "pron": "may ANkıl iz gud in FİKsing kaarz et houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir beceride iyi olmayı ifade ederken 'good in' değil 'good at' kalıbı kullanılır."
      },
      {
        "en": "My uncle is good for fix cars at home.",
        "pron": "may ANkıl iz gud for fiks kaarz et houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('good at' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My uncle is good at fixing cars at home.",
        "pron": "may ANkıl iz gud et FİKsing kaarz et houm",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Good at' (bir şeyde iyi olmak) sıfat + edat kalıbında 'at' edatından sonra fiil mutlaka '-ing' alır (fixing).",
    "expEN": "In the adjective + preposition structure 'good at', the verb following 'at' must take the -ing form (fixing).",
    "expUA": "У конструкції 'good at' (добре вміти щось) дієслово після прийменника 'at' завжди приймає закінчення -ing (fixing)."
  },
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Sağlık ve İlaç Kullanımı (ask about + V-ing)",
    "tr": "Hemşire akşam yemeğinden önce ilaç almak hakkında soru sorar.",
    "ua": "Медсестра́ пита́є про прийо́м лі́ків пе́ред вече́рею.",
    "uaPron": "medsesTRA pıTAye pro prıYOM Lİkiv PEred veÇEreyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The nurse asks about take medicine before dinner.",
        "pron": "dı nörs esks ıBAUT teyk MEdısın biFOOR Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (take) bırakılamaz, '-ing' (taking) almalıdır."
      },
      {
        "en": "The nurse asks about taking medicine before dinner.",
        "pron": "dı nörs esks ıBAUT TEYking MEdısın biFOOR Dİnır",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The nurse asks about to take medicine before dinner.",
        "pron": "dı nörs esks ıBAUT tuu teyk MEdısın biFOOR Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to take) getirilemez."
      },
      {
        "en": "The nurse asks for taking medicine before dinner.",
        "pron": "dı nörs esks for TEYking MEdısın biFOOR Dİnır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında bilgi sorarken 'ask for' değil 'ask about' kullanılır."
      },
      {
        "en": "The nurse asks on take medicine before dinner.",
        "pron": "dı nörs esks on teyk MEdısın biFOOR Dİnır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('ask about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Ask about + V-ing' (bir şey hakkında soru sormak) yapısında 'about' edatından sonra fiil '-ing' alır (taking).",
    "expEN": "In 'ask about + V-ing', the verb following 'about' must take the -ing form (taking).",
    "expUA": "У виразі 'ask about + V-ing' після прийменника 'about' дієслово має закінчення -ing (taking)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Kış Yürüyüşü (after + V-ing)",
    "tr": "Annem ve babam karda yürüdükten sonra çay içerler.",
    "ua": "Мої́ батьки́ п'ють чай пі́сля прогу́лянки по сні́гу.",
    "uaPron": "moYİ batKI pyut çay PİSlya proHUlyankı po SNİhu",
    "correctIndex": 3,
    "options": [
      {
        "en": "My parents drink tea after walk in the snow.",
        "pron": "may PErınts drink tii AAFtır vook in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (walk) bırakılamaz, '-ing' (walking) olmalıdır."
      },
      {
        "en": "My parents drink tea after to walk in the snow.",
        "pron": "may PErınts drink tii AAFtır tuu vook in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to walk) kullanılamaz."
      },
      {
        "en": "My parents drink tea before walk in the snow.",
        "pron": "may PErınts drink tii biFOOR vook in dı snou",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'yürüdükten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "My parents drink tea after walking in the snow.",
        "pron": "may PErınts drink tii AAFtır VOOking in dı snou",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My parents drink tea without walk in the snow.",
        "pron": "may PErınts drink tii viDAUT vook in dı snou",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = yürümeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after walking).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after walking).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after walking)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Ziyaret Hazırlığı (before + V-ing)",
    "tr": "Kuzenimi ziyaret etmeden önce kıyafetlerimizi seçeriz.",
    "ua": "Ми обира́ємо свій о́дяг пе́ред тим, як відві́дати мого́ двою́рідного бра́та.",
    "uaPron": "mı obıRAyemo sviy Odyah PEred tım, yak vidVİdatı moHO dvoYUrıdnoho BRAta",
    "correctIndex": 0,
    "options": [
      {
        "en": "We choose our clothes before visiting my cousin.",
        "pron": "vii çuuz aur kloudz biFOOR Vİziting may KAzın",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We choose our clothes before visit my cousin.",
        "pron": "vii çuuz aur kloudz biFOOR Vİzit may KAzın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (visit) bırakılamaz, '-ing' (visiting) olmalıdır."
      },
      {
        "en": "We choose our clothes before to visit my cousin.",
        "pron": "vii çuuz aur kloudz biFOOR tuu Vİzit may KAzın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to visit) getirilemez."
      },
      {
        "en": "We choose our clothes after visit my cousin.",
        "pron": "vii çuuz aur kloudz AAFtır Vİzit may KAzın",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "We choose our clothes without visit my cousin.",
        "pron": "vii çuuz aur kloudz viDAUT Vİzit may KAzın",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = ziyaret etmeden) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before visiting).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before visiting).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before visiting)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Yöntem Edatı - Mesajlaşma ve Pratik (by + V-ing)",
    "tr": "Her gün arkadaşlarıma mesaj yazarak İngilizce pratik yaparım.",
    "ua": "Я практикую́ англі́йську, надсила́ючи повідо́млення дру́зям щодня́.",
    "uaPron": "ya praktıKUyu anhLİYsku, nadsıLAyuçı poviDOMlennya DRUzyam şçoDNYA",
    "correctIndex": 2,
    "options": [
      {
        "en": "I practice English by text my friends every day.",
        "pron": "ay PREKtis İNGliş bay tekst may frendz EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra yalın fiil (text) bırakılamaz, '-ing' (texting) olmalıdır."
      },
      {
        "en": "I practice English by to text my friends every day.",
        "pron": "ay PREKtis İNGliş bay tuu tekst may frendz EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra 'to + V1' (to text) getirilemez."
      },
      {
        "en": "I practice English by texting my friends every day.",
        "pron": "ay PREKtis İNGliş bay TEKsting may frendz EVri dey",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "I practice English with text my friends every day.",
        "pron": "ay PREKtis İNGliş vit tekst may frendz EVri dey",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir işin nasıl yapıldığını ('-erek / -arak') anlatırken 'by + V-ing' kullanılır."
      },
      {
        "en": "I practice English for text my friends every day.",
        "pron": "ay PREKtis İNGliş for tekst may frendz EVri dey",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('for' amaç bildirir, yöntem için 'by' gerekir) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'By + V-ing' (-erek / -arak anlamında yöntem bildirir) yapısında 'by' edatından sonra fiil '-ing' alır (by texting).",
    "expEN": "Use 'by + V-ing' to express how something is done (method): 'by texting'.",
    "expUA": "Конструкція 'by + V-ing' вказує на спосіб дії (як саме це робиться): 'by texting'."
  },
  {
    "level": "A2",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Otel ve Gezi İlgisi (interested in + V-ing)",
    "tr": "Teyzem oteldeki bahçeyi ziyaret etmeye ilgi duyuyor.",
    "ua": "Моя́ ті́тка ціка́виться відві́дуванням са́ду при готе́лі.",
    "uaPron": "moYA TİTka tsiKAvıtsya vidVİduvannyam SAdu prı hoTEli",
    "correctIndex": 1,
    "options": [
      {
        "en": "My aunt is interested in visit the garden at the hotel.",
        "pron": "may ent iz İNtrıstıd in Vİzit dı GAARdın et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' bir edattır; arkasından gelen fiil yalın (visit) bırakılamaz, '-ing' (visiting) almalıdır."
      },
      {
        "en": "My aunt is interested in visiting the garden at the hotel.",
        "pron": "may ent iz İNtrıstıd in Vİziting dı GAARdın et dı houTEL",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My aunt is interested in to visit the garden at the hotel.",
        "pron": "may ent iz İNtrıstıd in tuu Vİzit dı GAARdın et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to visit) kullanılmaz; mutlaka '-ing' (visiting) gelir."
      },
      {
        "en": "My aunt is interested on visiting the garden at the hotel.",
        "pron": "may ent iz İNtrıstıd on Vİziting dı GAARdın et dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'interested' sıfatı 'on' ile değil 'in' edatı ile birlikte kullanılır (interested in)."
      },
      {
        "en": "My aunt is interested at visit the garden at the hotel.",
        "pron": "may ent iz İNtrıstıd et Vİzit dı GAARdın et dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('interested in' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Interested in' (bir şeye ilgi duymak) sıfat + edat kalıbında 'in' edatından sonra fiil mutlaka '-ing' alır (visiting).",
    "expEN": "In the adjective + preposition structure 'interested in', the verb following 'in' must take the -ing form (visiting).",
    "expUA": "У конструкції 'interested in' (цікавитися чимось) дієслово після прийменника 'in' завжди приймає закінчення -ing (visiting)."
  },
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Hava Durumu ve Ulaşım (talk about + V-ing)",
    "tr": "Şoför dün yağmurda araba sürmek hakkında konuşuyor.",
    "ua": "Воді́й говори́ть про вчора́шню пої́здку під доще́м.",
    "uaPron": "voDİY hoVOrit pro vçoRAşnyu poYİZDku pid doŞÇEM",
    "correctIndex": 3,
    "options": [
      {
        "en": "The driver talks about drive in the rain yesterday.",
        "pron": "dı DRAYvır tooks ıBAUT drayv in dı reyn YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (drive) bırakılamaz, '-ing' (driving) olmalıdır."
      },
      {
        "en": "The driver talks about to drive in the rain yesterday.",
        "pron": "dı DRAYvır tooks ıBAUT tuu drayv in dı reyn YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to drive) getirilemez."
      },
      {
        "en": "The driver talks for driving in the rain yesterday.",
        "pron": "dı DRAYvır tooks for DRAYving in dı reyn YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'talk for' değil 'talk about' kullanılır."
      },
      {
        "en": "The driver talks about driving in the rain yesterday.",
        "pron": "dı DRAYvır tooks ıBAUT DRAYving in dı reyn YEStırdey",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The driver talks on drive in the rain yesterday.",
        "pron": "dı DRAYvır tooks on drayv in dı reyn YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('talk about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Talk about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (driving).",
    "expEN": "In 'talk about + V-ing', the verb following 'about' must take the -ing form (driving).",
    "expUA": "У виразі 'talk about + V-ing' після прийменника 'about' дієслово має закінчення -ing (driving)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Otel Varışı ve Akşam Yemeği (after + V-ing)",
    "tr": "Misafirler otele vardıktan sonra restoranda akşam yemeği yerler.",
    "ua": "Го́сті вече́ряють у рестора́ні пі́сля прибуття́ до готе́лю.",
    "uaPron": "HOSti veÇEryayut u restoRAni PİSlya prıbutTYA do hoTElyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "The guests eat dinner at the restaurant after arriving at the hotel.",
        "pron": "dı gests iit Dİnır et dı REStırant AAFtır ıRAYving et dı houTEL",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The guests eat dinner at the restaurant after arrive at the hotel.",
        "pron": "dı gests iit Dİnır et dı REStırant AAFtır ıRAYV et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (arrive) bırakılamaz, '-ing' (arriving) olmalıdır."
      },
      {
        "en": "The guests eat dinner at the restaurant after to arrive at the hotel.",
        "pron": "dı gests iit Dİnır et dı REStırant AAFtır tuu ıRAYV et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to arrive) kullanılamaz."
      },
      {
        "en": "The guests eat dinner at the restaurant before arrive at the hotel.",
        "pron": "dı gests iit Dİnır et dı REStırant biFOOR ıRAYV et dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'vardıktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "The guests eat dinner at the restaurant without arrive at the hotel.",
        "pron": "dı gests iit Dİnır et dı REStırant viDAUT ıRAYV et dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = varmadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after arriving).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after arriving).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after arriving)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Mutfak Hijyeni (before + V-ing)",
    "tr": "Ev arkadaşım elmaları masanın üzerine koymadan önce yıkar.",
    "ua": "Мій сусі́д по кімна́ті ми́є я́блука пе́ред тим, як покла́сти їх на стіл.",
    "uaPron": "miy suSİD po kimNAti MIye YAbluka PEred tım, yak pokLAstı yih na stil",
    "correctIndex": 4,
    "options": [
      {
        "en": "My roommate washes the apples before put them on the table.",
        "pron": "may RUUMmeyt VAşız di Epılz biFOOR put dem on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (put) bırakılamaz, '-ing' (putting) olmalıdır."
      },
      {
        "en": "My roommate washes the apples before to put them on the table.",
        "pron": "may RUUMmeyt VAşız di Epılz biFOOR tuu put dem on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to put) getirilemez."
      },
      {
        "en": "My roommate washes the apples after put them on the table.",
        "pron": "may RUUMmeyt VAşız di Epılz AAFtır put dem on dı TEYbıl",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My roommate washes the apples without put them on the table.",
        "pron": "may RUUMmeyt VAşız di Epılz viDAUT put dem on dı TEYbıl",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = koymadan) yanlıştır hem de fiil yalın bırakılmıştır."
      },
      {
        "en": "My roommate washes the apples before putting them on the table.",
        "pron": "may RUUMmeyt VAşız di Epılz biFOOR PUting dem on dı TEYbıl",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before putting).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before putting).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before putting)."
  },
  /* ==========================================================================
     B1 — PAKET 1 (SORULAR: 1 - 5 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Kafe ve Eşyalar (without + V-ing)",
    "tr": "Birisi ceket almadan kafeden ayrıldı.",
    "ua": "Хтось ви́йшов з кафе́, не взя́вши ку́ртку.",
    "uaPron": "htos VIyşov z kaFE, ne VZYAVşı KURTku",
    "correctIndex": 2,
    "options": [
      {
        "en": "Someone left the cafe without take a jacket.",
        "pron": "SAMvan left dı keFEY viDAUT teyk ı CEkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (take) değil '-ing' (taking) gelir."
      },
      {
        "en": "Someone left the cafe without to take a jacket.",
        "pron": "SAMvan left dı keFEY viDAUT tuu teyk ı CEkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to take) kullanılmaz."
      },
      {
        "en": "Someone left the cafe without taking a jacket.",
        "pron": "SAMvan left dı keFEY viDAUT TEYking ı CEkıt",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "Someone left the cafe before take a jacket.",
        "pron": "SAMvan left dı keFEY biFOOR teyk ı CEkıt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('almadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "Someone left the cafe for take a jacket.",
        "pron": "SAMvan left dı keFEY for teyk ı CEkıt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without taking).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without taking).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without taking)."
  },
  {
    "level": "A2",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Kafe ve İçecek Hazırlığı (good at + V-ing)",
    "tr": "Garson kafede kahve hazırlamakta çok iyidir.",
    "ua": "Офіціа́нт ду́же до́бре готу́є ка́ву в кафе́.",
    "uaPron": "ofitsiANT DUje DOBre hoTUye KAvu v kaFE",
    "correctIndex": 3,
    "options": [
      {
        "en": "The waiter is very good at prepare coffee at the cafe.",
        "pron": "dı VEYtır iz VEri gud et priPER KOfi et dı keFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'at' bir edattır; arkasından gelen fiil yalın (prepare) bırakılamaz, '-ing' (preparing) almalıdır."
      },
      {
        "en": "The waiter is very good at to prepare coffee at the cafe.",
        "pron": "dı VEYtır iz VEri gud et tuu priPER KOfi et dı keFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to prepare) kullanılmaz; mutlaka '-ing' (preparing) gelir."
      },
      {
        "en": "The waiter is very good in preparing coffee at the cafe.",
        "pron": "dı VEYtır iz VEri gud in priPEring KOfi et dı keFEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir beceride iyi olmayı ifade ederken 'good in' değil 'good at' kalıbı kullanılır."
      },
      {
        "en": "The waiter is very good at preparing coffee at the cafe.",
        "pron": "dı VEYtır iz VEri gud et priPEring KOfi et dı keFEY",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "The waiter is very good for prepare coffee at the cafe.",
        "pron": "dı VEYtır iz VEri gud for priPER KOfi et dı keFEY",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('good at' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Good at' (bir şeyde iyi olmak) sıfat + edat kalıbında 'at' edatından sonra fiil mutlaka '-ing' alır (preparing).",
    "expEN": "In the adjective + preposition structure 'good at', the verb following 'at' must take the -ing form (preparing).",
    "expUA": "У конструкції 'good at' (добре вміти щось) дієслово після прийменника 'at' завжди приймає закінчення -ing (preparing)."
  },
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Doğum Günü Daveti (chat about + V-ing)",
    "tr": "Annem ve babam herkesi doğum günü partisine davet etmek hakkında sohbet ediyorlar.",
    "ua": "Мої́ батьки́ бала́кають про запро́шення всіх на вечі́рку до дня наро́дження.",
    "uaPron": "moYİ batKI baLAkayut pro zapROşennya vsih na veÇİRku do dnya naRODjennya",
    "correctIndex": 0,
    "options": [
      {
        "en": "My parents chat about inviting everybody to the birthday party.",
        "pron": "may PErınts çet ıBAUT inVAYting EVribadi tuu dı BÖRTdey PAARti",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My parents chat about invite everybody to the birthday party.",
        "pron": "may PErınts çet ıBAUT inVAYT EVribadi tuu dı BÖRTdey PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (invite) bırakılamaz, '-ing' (inviting) olmalıdır."
      },
      {
        "en": "My parents chat about to invite everybody to the birthday party.",
        "pron": "may PErınts çet ıBAUT tuu inVAYT EVribadi tuu dı BÖRTdey PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to invite) getirilemez."
      },
      {
        "en": "My parents chat for inviting everybody to the birthday party.",
        "pron": "may PErınts çet for inVAYting EVribadi tuu dı BÖRTdey PAARti",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında sohbet ederken 'chat for' değil 'chat about' kullanılır."
      },
      {
        "en": "My parents chat on invite everybody to the birthday party.",
        "pron": "may PErınts çet on inVAYT EVribadi tuu dı BÖRTdey PAARti",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('chat about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Chat about + V-ing' (bir şey hakkında sohbet etmek) yapısında 'about' edatından sonra fiil '-ing' alır (inviting).",
    "expEN": "In 'chat about + V-ing', the verb following 'about' must take the -ing form (inviting).",
    "expUA": "У виразі 'chat about + V-ing' після прийменника 'about' дієслово має закінчення -ing (inviting)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Market Alışverişi (after + V-ing)",
    "tr": "Komşum marketten yiyecek satın aldıktan sonra eve gider.",
    "ua": "Мій сусі́д іде́ додо́му пі́сля купі́влі ї́жі в продукто́вому магази́ні.",
    "uaPron": "miy suSİD iDE doDOmu PİSlya kuPİVli Yİji v produkTOvomu mahaZIni",
    "correctIndex": 2,
    "options": [
      {
        "en": "My neighbor goes home after buy food at the grocery store.",
        "pron": "may NEYbır gouz houm AAFtır bay fuud et dı GROUsıri stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (buy) bırakılamaz, '-ing' (buying) olmalıdır."
      },
      {
        "en": "My neighbor goes home after to buy food at the grocery store.",
        "pron": "may NEYbır gouz houm AAFtır tuu bay fuud et dı GROUsıri stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to buy) kullanılamaz."
      },
      {
        "en": "My neighbor goes home after buying food at the grocery store.",
        "pron": "may NEYbır gouz houm AAFtır BAYing fuud et dı GROUsıri stoor",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor goes home before buy food at the grocery store.",
        "pron": "may NEYbır gouz houm biFOOR bay fuud et dı GROUsıri stoor",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'satın aldıktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "My neighbor goes home without buy food at the grocery store.",
        "pron": "may NEYbır gouz houm viDAUT bay fuud et dı GROUsıri stoor",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = satın almadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after buying).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after buying).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after buying)."
  },
  /* ==========================================================================
     B1 — PAKET 2 (SORULAR: 6 - 10 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Evden Ayrılış Hazırlığı (before + V-ing)",
    "tr": "Amcam daireden ayrılmadan önce ayakkabılarını paketler.",
    "ua": "Мій дя́дько паку́є своє́ взуття́ пе́ред ви́ходом з кварти́ри.",
    "uaPron": "miy DYADko paKUye svoYE vzutTYA PEred VIhodom z kvarTIrı",
    "correctIndex": 4,
    "options": [
      {
        "en": "My uncle packs his shoes before leave the apartment.",
        "pron": "may ANkıl peks hiz şuuz biFOOR liiv di ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (leave) bırakılamaz, '-ing' (leaving) olmalıdır."
      },
      {
        "en": "My uncle packs his shoes before to leave the apartment.",
        "pron": "may ANkıl peks hiz şuuz biFOOR tuu liiv di ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to leave) getirilemez."
      },
      {
        "en": "My uncle packs his shoes after leave the apartment.",
        "pron": "may ANkıl peks hiz şuuz AAFtır liiv di ıPAARTmınt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My uncle packs his shoes without leave the apartment.",
        "pron": "may ANkıl peks hiz şuuz viDAUT liiv di ıPAARTmınt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = ayrılmadan) yanlıştır hem de fiil yalın bırakılmıştır."
      },
      {
        "en": "My uncle packs his shoes before leaving the apartment.",
        "pron": "may ANkıl peks hiz şuuz biFOOR Lİİving di ıPAARTmınt",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before leaving).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before leaving).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before leaving)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Kasa İşlemi (without + V-ing)",
    "tr": "Kasiyer parayı almadan bileti verdi.",
    "ua": "Каси́р дав квито́к, не взя́вши гро́шей.",
    "uaPron": "kaSIR dav kvıTOK, ne VZYAVşı HROşey",
    "correctIndex": 1,
    "options": [
      {
        "en": "The cashier gave the ticket without take the money.",
        "pron": "dı keŞİR geyv dı Tİkıt viDAUT teyk dı MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (take) değil '-ing' (taking) gelir."
      },
      {
        "en": "The cashier gave the ticket without taking the money.",
        "pron": "dı keŞİR geyv dı Tİkıt viDAUT TEYking dı MAni",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The cashier gave the ticket without to take the money.",
        "pron": "dı keŞİR geyv dı Tİkıt viDAUT tuu teyk dı MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to take) kullanılmaz."
      },
      {
        "en": "The cashier gave the ticket before take the money.",
        "pron": "dı keŞİR geyv dı Tİkıt biFOOR teyk dı MAni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('almadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "The cashier gave the ticket for take the money.",
        "pron": "dı keŞİR geyv dı Tİkıt for teyk dı MAni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without taking).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without taking).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without taking)."
  },
  {
    "level": "A2",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Müzik ve İlgi Alanı (interested in + V-ing)",
    "tr": "Kuzenim evde yeni şarkılar öğrenmeye ilgi duyuyor.",
    "ua": "Мій двою́рідний брат ціка́виться ви́вченням нови́х пісе́нь вдо́ма.",
    "uaPron": "miy dvoYUrıdnıy brat tsiKAvıtsya VIVçennyam noVIH piSEN VDOma",
    "correctIndex": 2,
    "options": [
      {
        "en": "My cousin is interested in learn new songs at home.",
        "pron": "may KAzın iz İNtrıstıd in lörn nyuu songz et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' bir edattır; arkasından gelen fiil yalın (learn) bırakılamaz, '-ing' (learning) almalıdır."
      },
      {
        "en": "My cousin is interested in to learn new songs at home.",
        "pron": "may KAzın iz İNtrıstıd in tuu lörn nyuu songz et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to learn) kullanılmaz; mutlaka '-ing' (learning) gelir."
      },
      {
        "en": "My cousin is interested in learning new songs at home.",
        "pron": "may KAzın iz İNtrıstıd in LÖRning nyuu songz et houm",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My cousin is interested on learning new songs at home.",
        "pron": "may KAzın iz İNtrıstıd on LÖRning nyuu songz et houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'interested' sıfatı 'on' ile değil 'in' edatı ile birlikte kullanılır (interested in)."
      },
      {
        "en": "My cousin is interested at learn new songs at home.",
        "pron": "may KAzın iz İNtrıstıd et lörn nyuu songz et houm",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('interested in' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Interested in' (bir şeye ilgi duymak) sıfat + edat kalıbında 'in' edatından sonra fiil mutlaka '-ing' alır (learning).",
    "expEN": "In the adjective + preposition structure 'interested in', the verb following 'in' must take the -ing form (learning).",
    "expUA": "У конструкції 'interested in' (цікавитися чимось) дієслово після прийменника 'in' завжди приймає закінчення -ing (learning)."
  },
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Hafta Sonu Ziyareti (talk about + V-ing)",
    "tr": "Hemşire hafta sonu hastaneyi ziyaret etmek hakkında konuşuyor.",
    "ua": "Медсестра́ говори́ть про відві́дування ліка́рні на вихідни́х.",
    "uaPron": "medsesTRA hoVOrit pro vidVİduvannya liKARni na vıhidNIH",
    "correctIndex": 4,
    "options": [
      {
        "en": "The nurse talks about visit the hospital on the weekend.",
        "pron": "dı nörs tooks ıBAUT Vİzit dı HASpıtıl on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (visit) bırakılamaz, '-ing' (visiting) olmalıdır."
      },
      {
        "en": "The nurse talks about to visit the hospital on the weekend.",
        "pron": "dı nörs tooks ıBAUT tuu Vİzit dı HASpıtıl on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to visit) getirilemez."
      },
      {
        "en": "The nurse talks for visiting the hospital on the weekend.",
        "pron": "dı nörs tooks for Vİziting dı HASpıtıl on dı VİİKend",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'talk for' değil 'talk about' kullanılır."
      },
      {
        "en": "The nurse talks on visit the hospital on the weekend.",
        "pron": "dı nörs tooks on Vİzit dı HASpıtıl on dı VİİKend",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('talk about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The nurse talks about visiting the hospital on the weekend.",
        "pron": "dı nörs tooks ıBAUT Vİziting dı HASpıtıl on dı VİİKend",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Talk about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (visiting).",
    "expEN": "In 'talk about + V-ing', the verb following 'about' must take the -ing form (visiting).",
    "expUA": "У виразі 'talk about + V-ing' після прийменника 'about' дієслово має закінчення -ing (visiting)."
  },
  /* ==========================================================================
     B1 — PAKET 3 (SORULAR: 11 - 15 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Alışveriş ve Seyahat (after + V-ing)",
    "tr": "Turistler otelden ayrıldıktan sonra alışveriş merkezinde ayakkabı seçerler.",
    "ua": "Тури́сти обира́ють взуття́ в торго́вому це́нтрі пі́сля ви́їзду з готе́лю.",
    "uaPron": "tuRIStı obıRAyut vzutTYA v torHOvomu TSENtri PİSlya VIyizdu z hoTElyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "The tourists choose shoes at the shopping mall after leaving the hotel.",
        "pron": "dı TUUrısts çuuz şuuz et dı ŞAping mool AAFtır Lİİving dı houTEL",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The tourists choose shoes at the shopping mall after leave the hotel.",
        "pron": "dı TUUrısts çuuz şuuz et dı ŞAping mool AAFtır liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (leave) bırakılamaz, '-ing' (leaving) olmalıdır."
      },
      {
        "en": "The tourists choose shoes at the shopping mall after to leave the hotel.",
        "pron": "dı TUUrısts çuuz şuuz et dı ŞAping mool AAFtır tuu liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to leave) kullanılamaz."
      },
      {
        "en": "The tourists choose shoes at the shopping mall before leave the hotel.",
        "pron": "dı TUUrısts çuuz şuuz et dı ŞAping mool biFOOR liiv dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'ayrıldıktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "The tourists choose shoes at the shopping mall without leave the hotel.",
        "pron": "dı TUUrısts çuuz şuuz et dı ŞAping mool viDAUT liiv dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = ayrılmadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after leaving).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after leaving).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after leaving)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Ev ve Ödev Düzeni (before + V-ing)",
    "tr": "Ev arkadaşım oturma odasında film izlemeden önce ödevini bitirir.",
    "ua": "Мій сусі́д по кімна́ті закінчує дома́шнє завда́ння пе́ред пере́глядом фі́льму у віта́льні.",
    "uaPron": "miy suSİD po kimNAti zaKİNçuye doMAŞnye zavDANnya PEred peREHlyadom FİLmu u viTALni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My roommate finishes homework before watch a movie in the living room.",
        "pron": "may RUUMmeyt Fİnişız HOUMvörk biFOOR vaç ı MUUvi in dı Lİving ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (watch) bırakılamaz, '-ing' (watching) olmalıdır."
      },
      {
        "en": "My roommate finishes homework before to watch a movie in the living room.",
        "pron": "may RUUMmeyt Fİnişız HOUMvörk biFOOR tuu vaç ı MUUvi in dı Lİving ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to watch) getirilemez."
      },
      {
        "en": "My roommate finishes homework after watch a movie in the living room.",
        "pron": "may RUUMmeyt Fİnişız HOUMvörk AAFtır vaç ı MUUvi in dı Lİving ruum",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My roommate finishes homework before watching a movie in the living room.",
        "pron": "may RUUMmeyt Fİnişız HOUMvörk biFOOR VAçing ı MUUvi in dı Lİving ruum",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My roommate finishes homework without watch a movie in the living room.",
        "pron": "may RUUMmeyt Fİnişız HOUMvörk viDAUT vaç ı MUUvi in dı Lİving ruum",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = izlemeden) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before watching).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before watching).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before watching)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - İletişim ve Anlama (without + V-ing)",
    "tr": "Herkes sorunu anlamadan e-postayı yanıtladı.",
    "ua": "Усі́ відповіли́ на електро́нний лист, не зрозумівши пробле́ми.",
    "uaPron": "uSİ vidpoviLI na elekTRONnıy lıst, ne zrozuMİVşı probLEmı",
    "correctIndex": 1,
    "options": [
      {
        "en": "Everybody answered the email without understand the problem.",
        "pron": "EVribadi ENsırd di İİmeyl viDAUT andırSTEND dı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (understand) değil '-ing' (understanding) gelir."
      },
      {
        "en": "Everybody answered the email without understanding the problem.",
        "pron": "EVribadi ENsırd di İİmeyl viDAUT andırSTENding dı PRABlım",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "Everybody answered the email without to understand the problem.",
        "pron": "EVribadi ENsırd di İİmeyl viDAUT tuu andırSTEND dı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to understand) kullanılmaz."
      },
      {
        "en": "Everybody answered the email before understand the problem.",
        "pron": "EVribadi ENsırd di İİmeyl biFOOR andırSTEND dı PRABlım",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('anlamadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "Everybody answered the email for understand the problem.",
        "pron": "EVribadi ENsırd di İİmeyl for andırSTEND dı PRABlım",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without understanding).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without understanding).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without understanding)."
  },
  {
    "level": "A2",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Kış Koşulları ve Sürüş (good at + V-ing)",
    "tr": "Şoför karda araba sürmekte çok iyidir.",
    "ua": "Воді́й ду́же до́бре керу́є маши́ною по сні́гу.",
    "uaPron": "voDİY DUje DOBre keRUye maŞInoyu po SNİhu",
    "correctIndex": 4,
    "options": [
      {
        "en": "The driver is very good at drive in the snow.",
        "pron": "dı DRAYvır iz VEri gud et drayv in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'at' bir edattır; arkasından gelen fiil yalın (drive) bırakılamaz, '-ing' (driving) almalıdır."
      },
      {
        "en": "The driver is very good at to drive in the snow.",
        "pron": "dı DRAYvır iz VEri gud et tuu drayv in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to drive) kullanılmaz; mutlaka '-ing' (driving) gelir."
      },
      {
        "en": "The driver is very good in driving in the snow.",
        "pron": "dı DRAYvır iz VEri gud in DRAYving in dı snou",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir beceride iyi olmayı ifade ederken 'good in' değil 'good at' kalıbı kullanılır."
      },
      {
        "en": "The driver is very good for drive in the snow.",
        "pron": "dı DRAYvır iz VEri gud for drayv in dı snou",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('good at' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The driver is very good at driving in the snow.",
        "pron": "dı DRAYvır iz VEri gud et DRAYving in dı snou",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Good at' (bir şeyde iyi olmak) sıfat + edat kalıbında 'at' edatından sonra fiil mutlaka '-ing' alır (driving).",
    "expEN": "In the adjective + preposition structure 'good at', the verb following 'at' must take the -ing form (driving).",
    "expUA": "У конструкції 'good at' (добре вміти щось) дієслово після прийменника 'at' завжди приймає закінчення -ing (driving)."
  },
  /* ==========================================================================
     B1 — PAKET 4 (SORULAR: 16 - 20 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Taşınma Planı (talk about + V-ing)",
    "tr": "Annem ve babam yeni bir daireye taşınmak hakkında konuşuyorlar.",
    "ua": "Мої́ батьки́ говоря́ть про переї́зд до ново́ї кварти́ри.",
    "uaPron": "moYİ batKI hoVOryat pro pereYİZD do noVOyi kvarTIrı",
    "correctIndex": 1,
    "options": [
      {
        "en": "My parents talk about move to a new apartment.",
        "pron": "may PErınts took ıBAUT muuv tuu ı nyuu ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (move) bırakılamaz, '-ing' (moving) olmalıdır."
      },
      {
        "en": "My parents talk about moving to a new apartment.",
        "pron": "may PErınts took ıBAUT MUUving tuu ı nyuu ıPAARTmınt",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My parents talk about to move to a new apartment.",
        "pron": "may PErınts took ıBAUT tuu muuv tuu ı nyuu ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to move) getirilemez."
      },
      {
        "en": "My parents talk for moving to a new apartment.",
        "pron": "may PErınts took for MUUving tuu ı nyuu ıPAARTmınt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'talk for' değil 'talk about' kullanılır."
      },
      {
        "en": "My parents talk on move to a new apartment.",
        "pron": "may PErınts took on muuv tuu ı nyuu ıPAARTmınt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('talk about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Talk about + V-ing' (bir şey hakkında konuşmak) yapısında 'about' edatından sonra fiil '-ing' alır (moving).",
    "expEN": "In 'talk about + V-ing', the verb following 'about' must take the -ing form (moving).",
    "expUA": "У виразі 'talk about + V-ing' після прийменника 'about' дієслово має закінчення -ing (moving)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Sinema ve Akşam Yemeği (after + V-ing)",
    "tr": "Sinema salonunda film izledikten sonra akşam yemeği yeriz.",
    "ua": "Ми вече́ряємо пі́сля пере́гляду фі́льму в кінотеа́трі.",
    "uaPron": "mı veÇEryayemo PİSlya peREHlyadu FİLmu v kinoteATri",
    "correctIndex": 3,
    "options": [
      {
        "en": "We eat dinner after watch a movie at the movie theater.",
        "pron": "vii iit Dİnır AAFtır vaç ı MUUvi et dı MUUvi Tİİtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (watch) bırakılamaz, '-ing' (watching) olmalıdır."
      },
      {
        "en": "We eat dinner after to watch a movie at the movie theater.",
        "pron": "vii iit Dİnır AAFtır tuu vaç ı MUUvi et dı MUUvi Tİİtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to watch) kullanılamaz."
      },
      {
        "en": "We eat dinner before watch a movie at the movie theater.",
        "pron": "vii iit Dİnır biFOOR vaç ı MUUvi et dı MUUvi Tİİtır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'izledikten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "We eat dinner after watching a movie at the movie theater.",
        "pron": "vii iit Dİnır AAFtır VAçing ı MUUvi et dı MUUvi Tİİtır",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We eat dinner without watch a movie at the movie theater.",
        "pron": "vii iit Dİnır viDAUT vaç ı MUUvi et dı MUUvi Tİİtır",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = izlemeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after watching).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after watching).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after watching)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Bavul Hazırlığı (before + V-ing)",
    "tr": "Misafir otelden ayrılmadan önce bavulunu hazırlar.",
    "ua": "Гість паку́є свою́ валі́зу пе́ред ви́їздом з готе́лю.",
    "uaPron": "hist paKUye svoYU vaLİzu PEred VIyizdom z hoTElyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "The guest packs his suitcase before leaving the hotel.",
        "pron": "dı gest peks hiz SUUTkeys biFOOR Lİİving dı houTEL",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The guest packs his suitcase before leave the hotel.",
        "pron": "dı gest peks hiz SUUTkeys biFOOR liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (leave) bırakılamaz, '-ing' (leaving) olmalıdır."
      },
      {
        "en": "The guest packs his suitcase before to leave the hotel.",
        "pron": "dı gest peks hiz SUUTkeys biFOOR tuu liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to leave) getirilemez."
      },
      {
        "en": "The guest packs his suitcase after leave the hotel.",
        "pron": "dı gest peks hiz SUUTkeys AAFtır liiv dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The guest packs his suitcase without leave the hotel.",
        "pron": "dı gest peks hiz SUUTkeys viDAUT liiv dı houTEL",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = ayrılmadan) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before leaving).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before leaving).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before leaving)."
  },
  {
    "level": "A2",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Alışveriş ve Ödeme (without + V-ing)",
    "tr": "Kıyafetler için ödeme yapmadan mağazadan ayrıldı.",
    "ua": "Вона́ ви́йшла з магази́ну, не заплати́вши за о́дяг.",
    "uaPron": "voNA VIyşla z mahaZInu, ne zaplaTIVşı za Odyah",
    "correctIndex": 2,
    "options": [
      {
        "en": "She left the store without pay for the clothes.",
        "pron": "şii left dı stoor viDAUT pey for dı kloudz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (pay) değil '-ing' (paying) gelir."
      },
      {
        "en": "She left the store without to pay for the clothes.",
        "pron": "şii left dı stoor viDAUT tuu pey for dı kloudz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to pay) kullanılmaz."
      },
      {
        "en": "She left the store without paying for the clothes.",
        "pron": "şii left dı stoor viDAUT PEYing for dı kloudz",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "She left the store before pay for the clothes.",
        "pron": "şii left dı stoor biFOOR pey for dı kloudz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('ödeme yapmadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "She left the store for pay for the clothes.",
        "pron": "şii left dı stoor for pey for dı kloudz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without paying).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without paying).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without paying)."
  },
  /* ==========================================================================
     B1 — PAKET 5 (SORULAR: 21 - 25 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - İş Hayatı ve Toplantı (apologize for + V-ing)",
    "tr": "İş arkadaşım şirketteki toplantıyı ertelediği için özür diledi.",
    "ua": "Мій коле́га ви́бачився за перене́сення зу́стрічі в компа́нії.",
    "uaPron": "miy koLEha VIbaçıvsya za pereNEsennya ZUStriçi v komPAniyi",
    "correctIndex": 1,
    "options": [
      {
        "en": "My colleague apologized for delay the meeting at the company.",
        "pron": "may KAliig ıPAlıcayzd for diLEY dı Mİİting et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' bir edattır; arkasından gelen fiil yalın (delay) bırakılamaz, '-ing' (delaying) almalıdır."
      },
      {
        "en": "My colleague apologized for delaying the meeting at the company.",
        "pron": "may KAliig ıPAlıcayzd for diLEYing dı Mİİting et dı KAMpıni",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My colleague apologized for to delay the meeting at the company.",
        "pron": "may KAliig ıPAlıcayzd for tuu diLEY dı Mİİting et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to delay) kullanılmaz; mutlaka '-ing' (delaying) gelir."
      },
      {
        "en": "My colleague apologized about delaying the meeting at the company.",
        "pron": "may KAliig ıPAlıcayzd ıBAUT diLEYing dı Mİİting et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir eylem için özür dilerken 'apologize about' değil 'apologize for' kalıbı kullanılır."
      },
      {
        "en": "My colleague apologized to delay the meeting at the company.",
        "pron": "may KAliig ıPAlıcayzd tuu diLEY dı Mİİting et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Sebep bildirirken 'apologize for + V-ing' yapısı kullanılmalıdır."
      }
    ],
    "expTR": "'Apologize for + V-ing' (bir şey yaptığı için özür dilemek) yapısında 'for' edatından sonra fiil mutlaka '-ing' alır (delaying).",
    "expEN": "In 'apologize for + V-ing', the verb following the preposition 'for' must take the -ing form (delaying).",
    "expUA": "У конструкції 'apologize for + V-ing' дієслово після прийменника 'for' завжди приймає закінчення -ing (delaying)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Ulaşım ve Eşya Kontrolü (without + V-ing)",
    "tr": "Yolcu sırt çantasını kontrol etmeden otobüsten ayrıldı.",
    "ua": "Пасажи́р ви́йшов з авто́буса, не переві́ривши свій рюкза́к.",
    "uaPron": "pasaJIR VIyşov z avTObusa, ne pereVİrıvşı sviy ryukZAK",
    "correctIndex": 3,
    "options": [
      {
        "en": "The passenger left the bus without check his backpack.",
        "pron": "dı PEsıncır left dı bas viDAUT çek hiz BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (check) değil '-ing' (checking) gelir."
      },
      {
        "en": "The passenger left the bus without to check his backpack.",
        "pron": "dı PEsıncır left dı bas viDAUT tuu çek hiz BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to check) getirilemez."
      },
      {
        "en": "The passenger left the bus before check his backpack.",
        "pron": "dı PEsıncır left dı bas biFOOR çek hiz BEKpek",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = kontrol etmeden) yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The passenger left the bus without checking his backpack.",
        "pron": "dı PEsıncır left dı bas viDAUT ÇEking hiz BEKpek",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The passenger left the bus for checking his backpack.",
        "pron": "dı PEsıncır left dı bas for ÇEking hiz BEKpek",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('kontrol etmeden') bildirmek için 'for' değil 'without' kullanılır."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without checking).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without checking).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without checking)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Çevre ve Mahalle (complain about + V-ing)",
    "tr": "Yerel sakinler fabrikada enerji israf edilmesinden şikayet ediyorlar.",
    "ua": "Місце́ві жи́телі ска́ржаться на ма́рну витра́ту ене́ргії на фа́бриці.",
    "uaPron": "misTSEvi JIteli SKARjatsya na MARnu VITratu eNERhiyi na FABrıtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Local residents complain about wasting energy at the factory.",
        "pron": "LOUkıl REzıdınts kımPLEYN ıBAUT VEYSting ENırci et dı FEKtıri",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "Local residents complain about waste energy at the factory.",
        "pron": "LOUkıl REzıdınts kımPLEYN ıBAUT veyst ENırci et dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (waste) bırakılamaz, '-ing' (wasting) olmalıdır."
      },
      {
        "en": "Local residents complain about to waste energy at the factory.",
        "pron": "LOUkıl REzıdınts kımPLEYN ıBAUT tuu veyst ENırci et dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to waste) kullanılamaz."
      },
      {
        "en": "Local residents complain for wasting energy at the factory.",
        "pron": "LOUkıl REzıdınts kımPLEYN for VEYSting ENırci et dı FEKtıri",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir durumdan şikayet ederken 'complain for' değil 'complain about' kullanılır."
      },
      {
        "en": "Local residents complain on waste energy at the factory.",
        "pron": "LOUkıl REzıdınts kımPLEYN on veyst ENırci et dı FEKtıri",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('complain about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Complain about + V-ing' (bir şeyden şikayet etmek) yapısında 'about' edatından sonra fiil '-ing' alır (wasting).",
    "expEN": "In 'complain about + V-ing', the verb following 'about' must take the -ing form (wasting).",
    "expUA": "У виразі 'complain about + V-ing' після прийменника 'about' дієслово має закінчення -ing (wasting)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Alternatif Edatı - Spor ve Zaman Yönetimi (instead of + V-ing)",
    "tr": "Takım arkadaşım internette zaman harcamak yerine spor salonunda antrenman yapıyor.",
    "ua": "Мій товари́ш по кома́нді трену́ється в спортза́лі за́мість того́, щоб витрача́ти час в інтерне́ті.",
    "uaPron": "miy toVAriş po koMANdi trenuYETsya v sportZAli ZAmist toHO, şçob vitraÇAtı ças v interNEti",
    "correctIndex": 4,
    "options": [
      {
        "en": "My teammate trains at the gym instead of waste time on the internet.",
        "pron": "may TİİMmeyt treynz et dı cim inSTED ov veyst taym on di İNtırnet",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' (-mek yerine) edatından sonra fiil yalın (waste) bırakılamaz, '-ing' (wasting) olmalıdır."
      },
      {
        "en": "My teammate trains at the gym instead of to waste time on the internet.",
        "pron": "may TİİMmeyt treynz et dı cim inSTED ov tuu veyst taym on di İNtırnet",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra 'to + V1' (to waste) getirilemez."
      },
      {
        "en": "My teammate trains at the gym instead wasting time on the internet.",
        "pron": "may TİİMmeyt treynz et dı cim inSTED VEYSting taym on di İNtırnet",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' kalıbında 'of' edatı eksik bırakılamaz."
      },
      {
        "en": "My teammate trains at the gym without waste time on the internet.",
        "pron": "may TİİMmeyt treynz et dı cim viDAUT veyst taym on di İNtırnet",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('instead of' = yerine) yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My teammate trains at the gym instead of wasting time on the internet.",
        "pron": "may TİİMmeyt treynz et dı cim inSTED ov VEYSting taym on di İNtırnet",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Instead of + V-ing' (-mek yerine) birleşik edatından sonra gelen fiil her zaman '-ing' alır (instead of wasting).",
    "expEN": "After the compound preposition 'instead of', the verb must always take the -ing form (instead of wasting).",
    "expUA": "Після прийменника 'instead of' (замість того щоб) дієслово завжди приймає закінчення -ing (instead of wasting)."
  },
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Tamir ve Teknik Beceri (good at + V-ing)",
    "tr": "Tamirci bisikletleri ve arabaları tamir etmekte iyidir.",
    "ua": "Меха́нік до́бре ремонту́є велосипе́ди та маши́ни.",
    "uaPron": "meHAnik DOBre remonTUye velosıPEdı ta maŞInı",
    "correctIndex": 2,
    "options": [
      {
        "en": "The mechanic is good at repair bicycles and cars.",
        "pron": "dı mıKEnik iz gud et riPER BAYsıkılz end kaarz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'at' edatından sonra fiil yalın (repair) bırakılamaz, '-ing' (repairing) olmalıdır."
      },
      {
        "en": "The mechanic is good at to repair bicycles and cars.",
        "pron": "dı mıKEnik iz gud et tuu riPER BAYsıkılz end kaarz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'at' edatından sonra 'to + V1' (to repair) kullanılamaz."
      },
      {
        "en": "The mechanic is good at repairing bicycles and cars.",
        "pron": "dı mıKEnik iz gud et riPEring BAYsıkılz end kaarz",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic is good in repairing bicycles and cars.",
        "pron": "dı mıKEnik iz gud in riPEring BAYsıkılz end kaarz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir beceride iyi olmayı ifade ederken 'good in' değil 'good at' kalıbı kullanılır."
      },
      {
        "en": "The mechanic is good for repair bicycles and cars.",
        "pron": "dı mıKEnik iz gud for riPER BAYsıkılz end kaarz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('good at' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Good at' (bir şeyde iyi olmak) sıfat + edat kalıbında 'at' edatından sonra fiil mutlaka '-ing' alır (repairing).",
    "expEN": "In 'good at', the verb following the preposition 'at' must take the -ing form (repairing).",
    "expUA": "У конструкції 'good at' дієслово після прийменника 'at' завжди приймає закінчення -ing (repairing)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Ulaşım ve Endişe (worry about + V-ing)",
    "tr": "Eşim şehir merkezinde otobüsü kaçırmaktan endişe ediyor.",
    "ua": "Мій партне́р хвилю́ється, що спізни́ться на авто́бус у це́нтрі мі́ста.",
    "uaPron": "miy partNER hvıLYUyetsya, şço spizNITsya na avTObus u TSENtri MİSta",
    "correctIndex": 3,
    "options": [
      {
        "en": "My partner worries about miss the bus downtown.",
        "pron": "may PAARTnır VÖriiz ıBAUT mis dı bas daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' bir edattır; arkasından gelen fiil yalın (miss) bırakılamaz, '-ing' (missing) almalıdır."
      },
      {
        "en": "My partner worries about to miss the bus downtown.",
        "pron": "may PAARTnır VÖriiz ıBAUT tuu mis dı bas daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to miss) kullanılmaz; mutlaka '-ing' (missing) gelir."
      },
      {
        "en": "My partner worries for missing the bus downtown.",
        "pron": "may PAARTnır VÖriiz for Mİsing dı bas daunTAUN",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir şeyden endişe duymayı anlatırken 'worry for' değil 'worry about' kalıbı kullanılır."
      },
      {
        "en": "My partner worries about missing the bus downtown.",
        "pron": "may PAARTnır VÖriiz ıBAUT Mİsing dı bas daunTAUN",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My partner worries on miss the bus downtown.",
        "pron": "may PAARTnır VÖriiz on mis dı bas daunTAUN",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('worry about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Worry about + V-ing' (bir şey yapmaktan endişe etmek) yapısında 'about' edatından sonra fiil mutlaka '-ing' alır (missing).",
    "expEN": "In 'worry about + V-ing', the verb following the preposition 'about' must take the -ing form (missing).",
    "expUA": "У конструкції 'worry about + V-ing' дієслово після прийменника 'about' завжди приймає закінчення -ing (missing)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Yöntem Edatı - Üniversite ve Gelişim (by + V-ing)",
    "tr": "Gençler üniversitede tavsiye ve deneyim paylaşarak alışkanlıklar geliştirirler.",
    "ua": "Мо́лодь розвива́є зви́чки, ді́лячись пора́дами та до́свідом в університе́ті.",
    "uaPron": "MOlod rozvıVAye ZVIçkı, Dİlyaçıс poRAdamı ta DOSvidom v universıTEti",
    "correctIndex": 0,
    "options": [
      {
        "en": "Young people develop habits by sharing advice and experience at the university.",
        "pron": "yang Pİİpıl diVElıp HEbıts bay ŞEring ıdVAYS end ikSPİri-ıns et dı yuunıVÖRsıti",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "Young people develop habits by share advice and experience at the university.",
        "pron": "yang Pİİpıl diVElıp HEbıts bay şer ıdVAYS end ikSPİri-ıns et dı yuunıVÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra fiil yalın (share) bırakılamaz, '-ing' (sharing) olmalıdır."
      },
      {
        "en": "Young people develop habits by to share advice and experience at the university.",
        "pron": "yang Pİİpıl diVElıp HEbıts bay tuu şer ıdVAYS end ikSPİri-ıns et dı yuunıVÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra 'to + V1' (to share) getirilemez."
      },
      {
        "en": "Young people develop habits with sharing advice and experience at the university.",
        "pron": "yang Pİİpıl diVElıp HEbıts vit ŞEring ıdVAYS end ikSPİri-ıns et dı yuunıVÖRsıti",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir işin nasıl yapıldığını ('-erek / -arak') belirtmek için 'with' değil 'by + V-ing' kullanılır."
      },
      {
        "en": "Young people develop habits for share advice and experience at the university.",
        "pron": "yang Pİİpıl diVElıp HEbıts for şer ıdVAYS end ikSPİri-ıns et dı yuunıVÖRsıti",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('by' = yöntem) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'By + V-ing' (-erek / -arak anlamında yöntem bildirir) kalıbında 'by' edatından sonra fiil mutlaka '-ing' alır (by sharing).",
    "expEN": "Use 'by + V-ing' to express the method or means of an action: 'by sharing'.",
    "expUA": "Конструкція 'by + V-ing' вказує на спосіб дії (як саме це робиться): 'by sharing'."
  },
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - İş Yeri ve Proje Yönetimi (interested in + V-ing)",
    "tr": "İş arkadaşım şirkette projeyi organize etmeye ilgi duyuyor.",
    "ua": "Мій коле́га ціка́виться організа́цією проє́кту в компа́нії.",
    "uaPron": "miy koLEha tsiKAvıtsya orhanıZAtsiyeyu proYEKtu v komPAniyi",
    "correctIndex": 4,
    "options": [
      {
        "en": "My coworker is interested in organize the project at the company.",
        "pron": "may KOUvörkır iz İNtrıstıd in ORgınayz dı PRACekt et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' edatından sonra fiil yalın (organize) bırakılamaz, '-ing' (organizing) olmalıdır."
      },
      {
        "en": "My coworker is interested in to organize the project at the company.",
        "pron": "may KOUvörkır iz İNtrıstıd in tuu ORgınayz dı PRACekt et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' edatından sonra 'to + V1' (to organize) kullanılamaz."
      },
      {
        "en": "My coworker is interested on organizing the project at the company.",
        "pron": "may KOUvörkır iz İNtrıstıd on ORgınayzing dı PRACekt et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'interested' sıfatı 'on' ile değil 'in' edatı ile birlikte kullanılır (interested in)."
      },
      {
        "en": "My coworker is interested at organize the project at the company.",
        "pron": "may KOUvörkır iz İNtrıstıd et ORgınayz dı PRACekt et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('interested in' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My coworker is interested in organizing the project at the company.",
        "pron": "may KOUvörkır iz İNtrıstıd in ORgınayzing dı PRACekt et dı KAMpıni",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Interested in' (bir şeye ilgi duymak) sıfat + edat kalıbında 'in' edatından sonra fiil mutlaka '-ing' alır (organizing).",
    "expEN": "In the adjective + preposition structure 'interested in', the verb following 'in' must take the -ing form (organizing).",
    "expUA": "У конструкції 'interested in' (цікавитися чимось) дієслово після прийменника 'in' завжди приймає закінчення -ing (organizing)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Ödeme Seçenekleri (ask about + V-ing)",
    "tr": "Müşteri faturayı kredi kartıyla ödemek hakkında soru sordu.",
    "ua": "Кліє́нт запита́в про опла́ту раху́нку креди́тною ка́рткою.",
    "uaPron": "kliYENT zapıTAV pro opLAtu raHUNku kreDITnoyu KARTkoyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The customer asked about pay the bill with a credit card.",
        "pron": "dı KAStımır eskt ıBAUT pey dı bil vit ı KREdıt kaard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (pay) bırakılamaz, '-ing' (paying) olmalıdır."
      },
      {
        "en": "The customer asked about paying the bill with a credit card.",
        "pron": "dı KAStımır eskt ıBAUT PEYing dı bil vit ı KREdıt kaard",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The customer asked about to pay the bill with a credit card.",
        "pron": "dı KAStımır eskt ıBAUT tuu pey dı bil vit ı KREdıt kaard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to pay) getirilemez."
      },
      {
        "en": "The customer asked for paying the bill with a credit card.",
        "pron": "dı KAStımır eskt for PEYing dı bil vit ı KREdıt kaard",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konuda bilgi sorarken 'ask for' değil 'ask about' kullanılır."
      },
      {
        "en": "The customer asked on pay the bill with a credit card.",
        "pron": "dı KAStımır eskt on pey dı bil vit ı KREdıt kaard",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('ask about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Ask about + V-ing' (bir şey hakkında soru sormak) yapısında 'about' edatından sonra fiil '-ing' alır (paying).",
    "expEN": "In 'ask about + V-ing', the verb following 'about' must take the -ing form (paying).",
    "expUA": "У виразі 'ask about + V-ing' після прийменника 'about' дієслово має закінчення -ing (paying)."
  },
  /* ==========================================================================
     B1 — PAKET 7 (SORULAR: 31 - 35 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Stadyum ve Antrenman Programı (before + V-ing)",
    "tr": "Antrenör stadyumda takım arkadaşlarıma antrenman yaptırmadan önce programı kontrol eder.",
    "ua": "Тре́нер перевіря́є ро́зклад пе́ред тренува́нням мої́х товариші́в по кома́нді на стадіо́ні.",
    "uaPron": "TREner pereviRYAye ROZklad PEred trenuVANnyam moYİH tovarıŞİV po koMANdi na stadiOni",
    "correctIndex": 2,
    "options": [
      {
        "en": "The coach checks the schedule before train my teammates at the stadium.",
        "pron": "dı kouç çeks dı SKEcuul biFOOR treyn may TİİMmeyts et dı STEYdi-ım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (train) bırakılamaz, '-ing' (training) olmalıdır."
      },
      {
        "en": "The coach checks the schedule before to train my teammates at the stadium.",
        "pron": "dı kouç çeks dı SKEcuul biFOOR tuu treyn may TİİMmeyts et dı STEYdi-ım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to train) getirilemez."
      },
      {
        "en": "The coach checks the schedule before training my teammates at the stadium.",
        "pron": "dı kouç çeks dı SKEcuul biFOOR TREYning may TİİMmeyts et dı STEYdi-ım",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The coach checks the schedule after train my teammates at the stadium.",
        "pron": "dı kouç çeks dı SKEcuul AAFtır treyn may TİİMmeyts et dı STEYdi-ım",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The coach checks the schedule without train my teammates at the stadium.",
        "pron": "dı kouç çeks dı SKEcuul viDAUT treyn may TİİMmeyts et dı STEYdi-ım",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = yaptırmadan) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before training).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before training).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before training)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Ekipman ve Sorumluluk (apologize for + V-ing)",
    "tr": "Gönüllü el fenerini ve pilleri unuttuğu için özür diledi.",
    "ua": "Волонте́р ви́бачився за те, що забу́в ліхта́рик і батаре́йки.",
    "uaPron": "volonTER VIbaçıvsya za te, şço zaBUV lihTArık i bataREYkı",
    "correctIndex": 4,
    "options": [
      {
        "en": "The volunteer apologized for forget the flashlight and batteries.",
        "pron": "dı valınTİR ıPAlıcayzd for forGET dı FLEŞlayt end BEtıriiz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' bir edattır; arkasından gelen fiil yalın (forget) bırakılamaz, '-ing' (forgetting) almalıdır."
      },
      {
        "en": "The volunteer apologized for to forget the flashlight and batteries.",
        "pron": "dı valınTİR ıPAlıcayzd for tuu forGET dı FLEŞlayt end BEtıriiz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to forget) kullanılmaz; mutlaka '-ing' (forgetting) gelir."
      },
      {
        "en": "The volunteer apologized about forgetting the flashlight and batteries.",
        "pron": "dı valınTİR ıPAlıcayzd ıBAUT forGEting dı FLEŞlayt end BEtıriiz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir hata veya eylem için özür dilerken 'apologize about' değil 'apologize for' kalıbı kullanılır."
      },
      {
        "en": "The volunteer apologized to forget the flashlight and batteries.",
        "pron": "dı valınTİR ıPAlıcayzd tuu forGET dı FLEŞlayt end BEtıriiz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Sebep bildirirken 'apologize for + V-ing' yapısı kullanılmalıdır."
      },
      {
        "en": "The volunteer apologized for forgetting the flashlight and batteries.",
        "pron": "dı valınTİR ıPAlıcayzd for forGEting dı FLEŞlayt end BEtıriiz",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Apologize for + V-ing' (bir şey yaptığı için özür dilemek) yapısında 'for' edatından sonra fiil mutlaka '-ing' alır (forgetting).",
    "expEN": "In 'apologize for + V-ing', the verb following the preposition 'for' must take the -ing form (forgetting).",
    "expUA": "У конструкції 'apologize for + V-ing' дієслово після прийменника 'for' завжди приймає закінчення -ing (forgetting)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Ofis ve Sözleşme Süreci (before + V-ing)",
    "tr": "Patronum ofiste sözleşmeyi göndermeden önce raporu kontrol eder.",
    "ua": "Мій бос перевіря́є звіт пе́ред відпра́вленням контра́кту в о́фісі.",
    "uaPron": "miy bos pereviRYAye zvit PEred vidPRAVlennyam konTRAKtu v Ofisi",
    "correctIndex": 2,
    "options": [
      {
        "en": "My boss checks the report before send the contract at the office.",
        "pron": "may boos çeks dı riPORT biFOOR send dı KANtrekt et di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (send) bırakılamaz, '-ing' (sending) olmalıdır."
      },
      {
        "en": "My boss checks the report before to send the contract at the office.",
        "pron": "may boos çeks dı riPORT biFOOR tuu send dı KANtrekt et di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to send) getirilemez."
      },
      {
        "en": "My boss checks the report before sending the contract at the office.",
        "pron": "may boos çeks dı riPORT biFOOR SENding dı KANtrekt et di Ofıs",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My boss checks the report after send the contract at the office.",
        "pron": "may boos çeks dı riPORT AAFtır send dı KANtrekt et di Ofıs",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My boss checks the report without send the contract at the office.",
        "pron": "may boos çeks dı riPORT viDAUT send dı KANtrekt et di Ofıs",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = göndermeden) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before sending).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before sending).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before sending)."
  },
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Zorlu Hava ve Sürüş (afraid of + V-ing)",
    "tr": "İtfaiyeci yağmurda otoyolda araba sürmekten korkmaz.",
    "ua": "Поже́жник не бої́ться керува́ти маши́ною на шосе́ під доще́м.",
    "uaPron": "poJEJnık ne boYİTsya keruVAtı maŞInoyu na şoSE pid doŞÇEM",
    "correctIndex": 0,
    "options": [
      {
        "en": "The firefighter is not afraid of driving on the highway in the rain.",
        "pron": "dı FAYırfaytır iz nat ıFREYD ov DRAYving on dı HAYvey in dı reyn",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "The firefighter is not afraid from driving on the highway in the rain.",
        "pron": "dı FAYırfaytır iz nat ıFREYD from DRAYving on dı HAYvey in dı reyn",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Türkçedeki '-den korkmak' mantığıyla 'afraid from' denmez; doğru edat 'of'tur (afraid of)."
      },
      {
        "en": "The firefighter is not afraid of to drive on the highway in the rain.",
        "pron": "dı FAYırfaytır iz nat ıFREYD ov tuu drayv on dı HAYvey in dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra 'to + V1' (to drive) kullanılamaz, '-ing' (driving) gelmelidir."
      },
      {
        "en": "The firefighter is not afraid of drive on the highway in the rain.",
        "pron": "dı FAYırfaytır iz nat ıFREYD ov drayv on dı HAYvey in dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra fiil yalın (drive) bırakılamaz, '-ing' almalıdır."
      },
      {
        "en": "The firefighter does not afraid of driving on the highway in the rain.",
        "pron": "dı FAYırfaytır daz nat ıFREYD ov DRAYving on dı HAYvey in dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'afraid' bir sıfat olduğu için olumsuz cümle 'does not' ile değil 'is not' ile kurulur."
      }
    ],
    "expTR": "'Afraid of + V-ing' (bir şey yapmaktan korkmak) kalıbında 'of' edatından sonra fiil mutlaka '-ing' alır (driving).",
    "expEN": "In 'afraid of + V-ing', use the preposition 'of' followed by a gerund (-ing): 'afraid of driving'.",
    "expUA": "У конструкції 'afraid of + V-ing' вживається прийменник 'of' і дієслово із закінченням -ing (afraid of driving)."
  },
  /* ==========================================================================
     B1 — PAKET 8 (SORULAR: 36 - 40 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Şehir Merkezi ve Trafik (without + V-ing)",
    "tr": "Akrabam şehir merkezinde trafiği fark etmeden sokağı geçti.",
    "ua": "Мій ро́дич перейшо́в ву́лицю в це́нтрі мі́ста, не помі́тивши ру́ху тра́нспорту.",
    "uaPron": "miy ROdıç pereyŞOV VUlıtsyu v TSENtri MİSta, ne poMİtıvşı RUhu TRANsportu",
    "correctIndex": 3,
    "options": [
      {
        "en": "My relative crossed the street without notice the traffic downtown.",
        "pron": "may RElıtıv krost dı striit viDAUT NOUtıs dı TREfik daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (notice) değil '-ing' (noticing) gelir."
      },
      {
        "en": "My relative crossed the street without to notice the traffic downtown.",
        "pron": "may RElıtıv krost dı striit viDAUT tuu NOUtıs dı TREfik daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to notice) kullanılamaz."
      },
      {
        "en": "My relative crossed the street before notice the traffic downtown.",
        "pron": "may RElıtıv krost dı striit biFOOR NOUtıs dı TREfik daunTAUN",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('fark etmeden') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "My relative crossed the street without noticing the traffic downtown.",
        "pron": "may RElıtıv krost dı striit viDAUT NOUtısing dı TREfik daunTAUN",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My relative crossed the street for noticing the traffic downtown.",
        "pron": "may RElıtıv krost dı striit for NOUtısing dı TREfik daunTAUN",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de olumsuz durum bildirmek için 'without' gereklidir."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without noticing).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without noticing).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without noticing)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Alternatif Edatı - Sessizlik ve Kütüphane (instead of + V-ing)",
    "tr": "Şehir merkezinde kalabalıkta kalmak yerine kütüphaneye gittik.",
    "ua": "Ми пішли́ до бібліоте́ки за́мість того́, щоб залиша́тися в на́товпі в це́нтрі мі́ста.",
    "uaPron": "mı piŞLI do biblioTEkı ZAmist toHO, şçob zalıŞAtısya v NAtovpi v TSENtri MİSta",
    "correctIndex": 1,
    "options": [
      {
        "en": "We went to the library instead of stay in the crowd downtown.",
        "pron": "vii vent tuu dı LAYbreri inSTED ov stey in dı kraud daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' (-mek yerine) edatından sonra fiil yalın (stay) bırakılamaz, '-ing' (staying) olmalıdır."
      },
      {
        "en": "We went to the library instead of staying in the crowd downtown.",
        "pron": "vii vent tuu dı LAYbreri inSTED ov STEYing in dı kraud daunTAUN",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We went to the library instead of to stay in the crowd downtown.",
        "pron": "vii vent tuu dı LAYbreri inSTED ov tuu stey in dı kraud daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra 'to + V1' (to stay) getirilemez."
      },
      {
        "en": "We went to the library instead staying in the crowd downtown.",
        "pron": "vii vent tuu dı LAYbreri inSTED STEYing in dı kraud daunTAUN",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' kalıbında 'of' edatı eksik bırakılamaz."
      },
      {
        "en": "We went to the library without stay in the crowd downtown.",
        "pron": "vii vent tuu dı LAYbreri viDAUT stey in dı kraud daunTAUN",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('instead of' = yerine) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Instead of + V-ing' (-mek yerine) birleşik edatından sonra gelen fiil her zaman '-ing' alır (instead of staying).",
    "expEN": "After the compound preposition 'instead of', the verb must always take the -ing form (instead of staying).",
    "expUA": "Після прийменника 'instead of' (замість того щоб) дієслово завжди приймає закінчення -ing (instead of staying)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Şirket ve Teknoloji (talk about + V-ing)",
    "tr": "Müdür şirketteki internet bağlantısını geliştirmek hakkında konuştu.",
    "ua": "Ме́неджер говори́в про покра́щення інтерне́т-з'єдна́ння в компа́нії.",
    "uaPron": "MEnejer hoVOriiv pro pokRAşçennya interNET-zyedNANnya v komPAniyi",
    "correctIndex": 2,
    "options": [
      {
        "en": "The manager talked about improve the internet connection at the company.",
        "pron": "dı MEnıcır tookt ıBAUT imPRUUV di İNtırnet kıNEKşın et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' bir edattır; arkasından gelen fiil yalın (improve) bırakılamaz, '-ing' (improving) almalıdır."
      },
      {
        "en": "The manager talked about to improve the internet connection at the company.",
        "pron": "dı MEnıcır tookt ıBAUT tuu imPRUUV di İNtırnet kıNEKşın et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to improve) kullanılmaz; mutlaka '-ing' (improving) gelir."
      },
      {
        "en": "The manager talked about improving the internet connection at the company.",
        "pron": "dı MEnıcır tookt ıBAUT imPRUUving di İNtırnet kıNEKşın et dı KAMpıni",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The manager talked for improving the internet connection at the company.",
        "pron": "dı MEnıcır tookt for imPRUUving di İNtırnet kıNEKşın et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konu hakkında konuşurken 'talk for' değil 'talk about' kalıbı kullanılır."
      },
      {
        "en": "The manager talked on improve the internet connection at the company.",
        "pron": "dı MEnıcır tookt on imPRUUV di İNtırnet kıNEKşın et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('talk about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Talk about + V-ing' (bir şey yapmak hakkında konuşmak) yapısında 'about' edatından sonra fiil mutlaka '-ing' alır (improving).",
    "expEN": "In 'talk about + V-ing', the verb following the preposition 'about' must take the -ing form (improving).",
    "expUA": "У конструкції 'talk about + V-ing' дієслово після прийменника 'about' завжди приймає закінчення -ing (improving)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Trafik ve Güvenlik (after + V-ing)",
    "tr": "Polis memuru trafiği kontrol ettikten sonra kalabalığın köprüden geçmesine yardım etti.",
    "ua": "Поліце́йський допомі́г на́товпу перейти́ міст пі́сля переві́рки ру́ху тра́нспорту.",
    "uaPron": "poliTSEYskıy dopoMİH NAtovpu pereyTI mist PİSlya pereVİRkı RUhu TRANsportu",
    "correctIndex": 4,
    "options": [
      {
        "en": "The police officer helped the crowd cross the bridge after check the traffic.",
        "pron": "dı pıLİİS Ofısır helpt dı kraud kroos dı bric AAFtır çek dı TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (check) bırakılamaz, '-ing' (checking) olmalıdır."
      },
      {
        "en": "The police officer helped the crowd cross the bridge after to check the traffic.",
        "pron": "dı pıLİİS Ofısır helpt dı kraud kroos dı bric AAFtır tuu çek dı TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to check) getirilemez."
      },
      {
        "en": "The police officer helped the crowd cross the bridge before check the traffic.",
        "pron": "dı pıLİİS Ofısır helpt dı kraud kroos dı bric biFOOR çek dı TREfik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'kontrol ettikten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "The police officer helped the crowd cross the bridge without check the traffic.",
        "pron": "dı pıLİİS Ofısır helpt dı kraud kroos dı bric viDAUT çek dı TREfik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = kontrol etmeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The police officer helped the crowd cross the bridge after checking the traffic.",
        "pron": "dı pıLİİS Ofısır helpt dı kraud kroos dı bric AAFtır ÇEking dı TREfik",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after checking).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after checking).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after checking)."
  },
  /* ==========================================================================
     B1 — PAKET 9 (SORULAR: 41 - 45 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Yüzme Havuzu ve Yarışma (interested in + V-ing)",
    "tr": "Takım arkadaşım bu hafta sonu yüzme havuzunda yarışmaya ilgi duyuyor.",
    "ua": "Мій това́риш по кома́нді ціка́виться у́частю у змага́ннях у басе́йні ци́ми вихідни́ми.",
    "uaPron": "miy toVAriş po koMANdi tsiKAvıtsya Uçastyu u zmaHANnyah u baSEYni TSImı vıhidNImı",
    "correctIndex": 1,
    "options": [
      {
        "en": "My teammate is interested in compete at the swimming pool this weekend.",
        "pron": "may TİİMmeyt iz İNtrıstıd in kımPİİT et dı SVİming puul dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' edatından sonra fiil yalın (compete) bırakılamaz, '-ing' (competing) olmalıdır."
      },
      {
        "en": "My teammate is interested in competing at the swimming pool this weekend.",
        "pron": "may TİİMmeyt iz İNtrıstıd in kımPİİting et dı SVİming puul dis VİİKend",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My teammate is interested in to compete at the swimming pool this weekend.",
        "pron": "may TİİMmeyt iz İNtrıstıd in tuu kımPİİT et dı SVİming puul dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' edatından sonra 'to + V1' (to compete) kullanılamaz."
      },
      {
        "en": "My teammate is interested on competing at the swimming pool this weekend.",
        "pron": "may TİİMmeyt iz İNtrıstıd on kımPİİting et dı SVİming puul dis VİİKend",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'interested' sıfatı 'on' ile değil 'in' edatı ile birlikte kullanılır (interested in)."
      },
      {
        "en": "My teammate is interested at compete at the swimming pool this weekend.",
        "pron": "may TİİMmeyt iz İNtrıstıd et kımPİİT et dı SVİming puul dis VİİKend",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('interested in' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Interested in' (bir şeye ilgi duymak) sıfat + edat kalıbında 'in' edatından sonra fiil mutlaka '-ing' alır (competing).",
    "expEN": "In the adjective + preposition structure 'interested in', the verb following 'in' must take the -ing form (competing).",
    "expUA": "У конструкції 'interested in' (цікавитися чимось) дієслово після прийменника 'in' завжди приймає закінчення -ing (competing)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Alternatif Edatı - Ulaşım Tercihi (instead of + V-ing)",
    "tr": "Trafikte araba sürmek yerine mahallede bisiklete binmeyi tercih ediyoruz.",
    "ua": "Ми волі́ємо ї́здити на велосипе́ді в райо́ні за́мість того́, щоб стоя́ти в за́торах за кермо́м.",
    "uaPron": "mı voLİyemo YİZdıtı na velosıPEdi v raYOni ZAmist toHO, şçob stoYAtı v ZAtorah za kerMOM",
    "correctIndex": 3,
    "options": [
      {
        "en": "We prefer riding a bicycle in the neighborhood instead of drive in the traffic.",
        "pron": "vii priFÖR RAYding ı BAYsıkıl in dı NEYbırhud inSTED ov drayv in dı TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' (-mek yerine) edatından sonra fiil yalın (drive) bırakılamaz, '-ing' (driving) olmalıdır."
      },
      {
        "en": "We prefer riding a bicycle in the neighborhood instead of to drive in the traffic.",
        "pron": "vii priFÖR RAYding ı BAYsıkıl in dı NEYbırhud inSTED ov tuu drayv in dı TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra 'to + V1' (to drive) getirilemez."
      },
      {
        "en": "We prefer riding a bicycle in the neighborhood instead driving in the traffic.",
        "pron": "vii priFÖR RAYding ı BAYsıkıl in dı NEYbırhud inSTED DRAYving in dı TREfik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' kalıbında 'of' edatı eksik bırakılamaz."
      },
      {
        "en": "We prefer riding a bicycle in the neighborhood instead of driving in the traffic.",
        "pron": "vii priFÖR RAYding ı BAYsıkıl in dı NEYbırhud inSTED ov DRAYving in dı TREfik",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We prefer riding a bicycle in the neighborhood without drive in the traffic.",
        "pron": "vii priFÖR RAYding ı BAYsıkıl in dı NEYbırhud viDAUT drayv in dı TREfik",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('instead of' = yerine) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Instead of + V-ing' (-mek yerine) birleşik edatından sonra gelen fiil her zaman '-ing' alır (instead of driving).",
    "expEN": "After the compound preposition 'instead of', the verb must always take the -ing form (instead of driving).",
    "expUA": "Після прийменника 'instead of' (замість того щоб) дієслово завжди приймає закінчення -ing (instead of driving)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Wh- Sorusu ve Müşteri Şikayeti (complain about + V-ing)",
    "tr": "Müşteri fiş için sırada beklemekten neden şikayet etti?",
    "ua": "Чому́ кліє́нт поска́ржився на очі́кування в че́рзі за че́ком?",
    "uaPron": "çoMU kliYENT posKARjıvsya na oÇİkuvannya v ÇERzi za ÇEkom",
    "correctIndex": 0,
    "options": [
      {
        "en": "Why did the customer complain about waiting in line for the receipt?",
        "pron": "vay did dı KAStımır kımPLEYN ıBAUT VEYting in layn for dı riSİİT",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "Why did the customer complain about wait in line for the receipt?",
        "pron": "vay did dı KAStımır kımPLEYN ıBAUT veyt in layn for dı riSİİT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (wait) bırakılamaz, '-ing' (waiting) olmalıdır."
      },
      {
        "en": "Why did the customer complain about to wait in line for the receipt?",
        "pron": "vay did dı KAStımır kımPLEYN ıBAUT tuu veyt in layn for dı riSİİT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to wait) kullanılamaz."
      },
      {
        "en": "Why did the customer complain for waiting in line for the receipt?",
        "pron": "vay did dı KAStımır kımPLEYN for VEYting in layn for dı riSİİT",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir durumdan şikayet ederken 'complain for' değil 'complain about' kullanılır."
      },
      {
        "en": "Why the customer complained about waiting in line for the receipt?",
        "pron": "vay dı KAStımır kımPLEYND ıBAUT VEYting in layn for dı riSİİT",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman Wh- sorularında özneden önce 'did' yardımcı fiili yer almalıdır."
      }
    ],
    "expTR": "Wh- sorularında da 'complain about + V-ing' (bir şeyden şikayet etmek) yapısında 'about' edatından sonra fiil '-ing' alır (waiting).",
    "expEN": "Even in Wh- questions, in 'complain about + V-ing', the verb after 'about' takes the -ing form (waiting).",
    "expUA": "Навіть у спеціальних питаннях у конструкції 'complain about + V-ing' дієслово після 'about' приймає закінчення -ing (waiting)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - B1 Kritik Tuzak: 'to' Edatı (look forward to + V-ing)",
    "tr": "Gönüllüler mahallede bir köprü inşa etmeyi dört gözle bekliyorlar.",
    "ua": "Волонте́ри з нетерпі́нням чека́ють на будівни́цтво мо́сту в райо́ні.",
    "uaPron": "volonTErı z neterPİNnyam çeKAyut na budivNITStvo MOstu v raYOni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The volunteers look forward to build a bridge in the neighborhood.",
        "pron": "dı valınTİRZ luk FORvırd tuu bild ı bric in dı NEYbırhud",
        "tag": "B1 Kritik Tuzak",
        "tagClass": "kt-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' mastar eki değil bir EDATTIR; bu yüzden fiil yalın (build) değil '-ing' (building) almalıdır!"
      },
      {
        "en": "The volunteers look forward building a bridge in the neighborhood.",
        "pron": "dı valınTİRZ luk FORvırd BİLding ı bric in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'look forward to' kalıbında 'to' edatı eksik bırakılamaz."
      },
      {
        "en": "The volunteers look forward for building a bridge in the neighborhood.",
        "pron": "dı valınTİRZ luk FORvırd for BİLding ı bric in dı NEYbırhud",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bu deyimsel yapıda 'for' değil 'to' edatı kullanılır (look forward to + V-ing)."
      },
      {
        "en": "The volunteers look forward to built a bridge in the neighborhood.",
        "pron": "dı valınTİRZ luk FORvırd tuu bilt ı bric in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'to' edatından sonra fiilin 2./3. hâli (built) değil '-ing' (building) gelir."
      },
      {
        "en": "The volunteers look forward to building a bridge in the neighborhood.",
        "pron": "dı valınTİRZ luk FORvırd tuu BİLding ı bric in dı NEYbırhud",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look forward to' (dört gözle beklemek) yapısındaki 'to' kelimesi edattır; bu nedenle arkasından gelen fiil mutlaka '-ing' alır (to building).",
    "expEN": "In 'look forward to', the word 'to' is a preposition, so the verb that follows must be a gerund (-ing): 'to building'.",
    "expUA": "У виразі 'look forward to' слово 'to' є прийменником, тому дієслово після нього має закінчення -ing (to building)."
  },
  /* ==========================================================================
     B1 — PAKET 10 (SORULAR: 46 - 50 / 50) — prepositions-gerund-questions.js
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - İş Yeri ve Sorumluluk (afraid of + V-ing)",
    "tr": "İş arkadaşım raporda hata yapmaktan korkuyor.",
    "ua": "Мій коле́га бої́ться зроби́ти по́милку у зві́ті.",
    "uaPron": "miy koLEha boYİTsya zroBItı POmılku u ZVİti",
    "correctIndex": 1,
    "options": [
      {
        "en": "My colleague is afraid from making a mistake in the report.",
        "pron": "may KAliig iz ıFREYD from MEYking ı mıSTEYK in dı riPORT",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Türkçedeki '-den korkmak' mantığıyla 'afraid from' denmez; doğru edat 'of'tur (afraid of)."
      },
      {
        "en": "My colleague is afraid of making a mistake in the report.",
        "pron": "may KAliig iz ıFREYD ov MEYking ı mıSTEYK in dı riPORT",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My colleague is afraid of to make a mistake in the report.",
        "pron": "may KAliig iz ıFREYD ov tuu meyk ı mıSTEYK in dı riPORT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra 'to + V1' (to make) kullanılamaz, '-ing' (making) gelmelidir."
      },
      {
        "en": "My colleague is afraid of make a mistake in the report.",
        "pron": "may KAliig iz ıFREYD ov meyk ı mıSTEYK in dı riPORT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra fiil yalın (make) bırakılamaz, '-ing' almalıdır."
      },
      {
        "en": "My colleague fears about make a mistake in the report.",
        "pron": "may KAliig firz ıBAUT meyk ı mıSTEYK in dı riPORT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra fiil mutlaka '-ing' almalıdır; ayrıca standart kalıp 'afraid of + V-ing' şeklindedir."
      }
    ],
    "expTR": "'Afraid of + V-ing' (bir şey yapmaktan korkmak) kalıbında 'of' edatından sonra fiil mutlaka '-ing' alır (making).",
    "expEN": "In 'afraid of + V-ing', use the preposition 'of' followed by a gerund (-ing): 'afraid of making'.",
    "expUA": "У конструкції 'afraid of + V-ing' вживається прийменник 'of' і дієслово із закінченням -ing (afraid of making)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Yaya Güvenliği ve Otoyol (without + V-ing)",
    "tr": "Yolcu köprüyü aramadan otoyoldan karşıya geçti.",
    "ua": "Пасажи́р перейшо́в шосе́, не шука́ючи міст.",
    "uaPron": "pasaJIR pereyŞOV şoSE, ne şuKAyuçı mist",
    "correctIndex": 3,
    "options": [
      {
        "en": "The passenger crossed the highway without look for the bridge.",
        "pron": "dı PEsıncır krost dı HAYvey viDAUT luk for dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (look) değil '-ing' (looking) gelir."
      },
      {
        "en": "The passenger crossed the highway without to look for the bridge.",
        "pron": "dı PEsıncır krost dı HAYvey viDAUT tuu luk for dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to look) kullanılamaz."
      },
      {
        "en": "The passenger crossed the highway before look for the bridge.",
        "pron": "dı PEsıncır krost dı HAYvey biFOOR luk for dı bric",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('aramadan') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "The passenger crossed the highway without looking for the bridge.",
        "pron": "dı PEsıncır krost dı HAYvey viDAUT LUking for dı bric",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The passenger crossed the highway for looking for the bridge.",
        "pron": "dı PEsıncır krost dı HAYvey for LUking for dı bric",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de olumsuz durum bildirmek için 'without' gereklidir."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without looking for).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without looking for).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without looking for)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Ofis Ekipmanı ve Özür (apologize for + V-ing)",
    "tr": "Eşim ofiste dizüstü bilgisayar ekranını kırdığı için özür diledi.",
    "ua": "Мій партне́р ви́бачився за те, що розби́в екра́н ноутбу́ка в о́фісі.",
    "uaPron": "miy partNER VIbaçıvsya za te, şço rozBIV ekRAN noutBUka v Ofisi",
    "correctIndex": 0,
    "options": [
      {
        "en": "My partner apologized for breaking the laptop screen at the office.",
        "pron": "may PAARTnır ıPAlıcayzd for BREYking dı LEPtöp skriin et di Ofıs",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My partner apologized for break the laptop screen at the office.",
        "pron": "may PAARTnır ıPAlıcayzd for breyk dı LEPtöp skriin et di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra fiil yalın (break) bırakılamaz, '-ing' (breaking) olmalıdır."
      },
      {
        "en": "My partner apologized for to break the laptop screen at the office.",
        "pron": "may PAARTnır ıPAlıcayzd for tuu breyk dı LEPtöp skriin et di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' edatından sonra 'to + V1' (to break) getirilemez."
      },
      {
        "en": "My partner apologized about breaking the laptop screen at the office.",
        "pron": "may PAARTnır ıPAlıcayzd ıBAUT BREYking dı LEPtöp skriin et di Ofıs",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir hata veya eylem için özür dilerken 'apologize about' değil 'apologize for' kullanılır."
      },
      {
        "en": "My partner apologized to break the laptop screen at the office.",
        "pron": "may PAARTnır ıPAlıcayzd tuu breyk dı LEPtöp skriin et di Ofıs",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Sebep bildirirken 'apologize for + V-ing' yapısı kullanılmalıdır."
      }
    ],
    "expTR": "'Apologize for + V-ing' (bir şey yaptığı için özür dilemek) yapısında 'for' edatından sonra fiil mutlaka '-ing' alır (breaking).",
    "expEN": "In 'apologize for + V-ing', the verb following the preposition 'for' must take the -ing form (breaking).",
    "expUA": "У конструкції 'apologize for + V-ing' дієслово після прийменника 'for' завжди приймає закінчення -ing (breaking)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Wh- Sorusu ve Sözleşme Süreci (before + V-ing)",
    "tr": "Patronun sözleşmeyi göndermeden önce neyi açıkladı?",
    "ua": "Що поясни́в твій бос пе́ред відпра́вленням контра́кту?",
    "uaPron": "şço poyasNIV tviy bos PEred vidPRAVlennyam konTRAKtu",
    "correctIndex": 2,
    "options": [
      {
        "en": "What did your boss explain before send the contract?",
        "pron": "vat did yor boos ikSPLEYN biFOOR send dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (send) bırakılamaz, '-ing' (sending) olmalıdır."
      },
      {
        "en": "What did your boss explain before to send the contract?",
        "pron": "vat did yor boos ikSPLEYN biFOOR tuu send dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to send) getirilemez."
      },
      {
        "en": "What did your boss explain before sending the contract?",
        "pron": "vat did yor boos ikSPLEYN biFOOR SENding dı KANtrekt",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "What your boss explained before sending the contract?",
        "pron": "vat yor boos ikSPLEYND biFOOR SENding dı KANtrekt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman Wh- sorularında özneden önce 'did' yardımcı fiili yer almalıdır."
      },
      {
        "en": "What did your boss explain without send the contract?",
        "pron": "vat did yor boos ikSPLEYN viDAUT send dı KANtrekt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('before' = önce) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "Wh- sorularında da 'before' edatından hemen sonra gelen fiil '-ing' takısı alır (before sending).",
    "expEN": "Even in Wh- questions, a verb immediately following 'before' takes the -ing form (before sending).",
    "expUA": "Навіть у спеціальних питаннях дієслово після прийменника 'before' приймає закінчення -ing (before sending)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Kütüphane ve Teknoloji (think about + V-ing)",
    "tr": "İş arkadaşım kütüphaneden bir dizüstü bilgisayar ödünç almayı düşünüyor.",
    "ua": "Мій коле́га ду́має про те, щоб пози́чити ноутбу́к у бібліоте́ці.",
    "uaPron": "miy koLEha DUmаye pro te, şçob poZIçıtı noutBUK u biblioTEtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "My coworker is thinking about borrow a laptop from the library.",
        "pron": "may KOUvörkır iz TİNking ıBAUT BArou ı LEPtöp fram dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' bir edattır; arkasından gelen fiil yalın (borrow) bırakılamaz, '-ing' (borrowing) almalıdır."
      },
      {
        "en": "My coworker is thinking about borrowing a laptop from the library.",
        "pron": "may KOUvörkır iz TİNking ıBAUT BArou-ing ı LEPtöp fram dı LAYbreri",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My coworker is thinking about to borrow a laptop from the library.",
        "pron": "may KOUvörkır iz TİNking ıBAUT tuu BArou ı LEPtöp fram dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to borrow) kullanılmaz; mutlaka '-ing' (borrowing) gelir."
      },
      {
        "en": "My coworker is thinking for borrowing a laptop from the library.",
        "pron": "may KOUvörkır iz TİNking for BArou-ing ı LEPtöp fram dı LAYbreri",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir eylemi yapmayı düşünmeyi anlatırken 'think for' değil 'think about' kalıbı kullanılır."
      },
      {
        "en": "My coworker is thinking on borrow a laptop from the library.",
        "pron": "may KOUvörkır iz TİNking on BArou ı LEPtöp fram dı LAYbreri",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('think about' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Think about + V-ing' (bir şey yapmayı düşünmek) yapısında 'about' edatından sonra fiil mutlaka '-ing' alır (borrowing).",
    "expEN": "In 'think about + V-ing', the verb following the preposition 'about' must take the -ing form (borrowing).",
    "expUA": "У конструкції 'think about + V-ing' дієслово після прийменника 'about' завжди приймає закінчення -ing (borrowing)."
  },
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Fabrika ve İş Planı (interested in + V-ing)",
    "tr": "Müdürüm fabrikadaki programı geliştirmeye ilgi duyuyor.",
    "ua": "Мій ме́неджер ціка́виться покра́щенням ро́зкладу на фа́бриці.",
    "uaPron": "miy MEnejer tsiKAvıtsya pokRAşçennyam ROZkladu na FABrıtsi",
    "correctIndex": 3,
    "options": [
      {
        "en": "My manager is interested in improve the schedule at the factory.",
        "pron": "may MEnıcır iz İNtrıstıd in imPRUUV dı SKEcuul et dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' bir edattır; arkasından gelen fiil yalın (improve) bırakılamaz, '-ing' (improving) almalıdır."
      },
      {
        "en": "My manager is interested in to improve the schedule at the factory.",
        "pron": "may MEnıcır iz İNtrıstıd in tuu imPRUUV dı SKEcuul et dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' edatından sonra 'to + V1' (to improve) kullanılamaz."
      },
      {
        "en": "My manager is interested on improving the schedule at the factory.",
        "pron": "may MEnıcır iz İNtrıstıd on imPRUUving dı SKEcuul et dı FEKtıri",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'interested' sıfatı 'on' ile değil 'in' edatı ile birlikte kullanılır (interested in)."
      },
      {
        "en": "My manager is interested in improving the schedule at the factory.",
        "pron": "may MEnıcır iz İNtrıstıd in imPRUUving dı SKEcuul et dı FEKtıri",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "My manager is interested at improve the schedule at the factory.",
        "pron": "may MEnıcır iz İNtrıstıd et imPRUUV dı SKEcuul et dı FEKtıri",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('interested in' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Interested in' (bir şeye ilgi duymak) sıfat + edat kalıbında 'in' edatından sonra fiil mutlaka '-ing' alır (improving).",
    "expEN": "In the adjective + preposition structure 'interested in', the verb following 'in' must take the -ing form (improving).",
    "expUA": "У конструкції 'interested in' (цікавитися чимось) дієслово після прийменника 'in' завжди приймає закінчення -ing (improving)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Mahalle ve Dayanışma (after + V-ing)",
    "tr": "Yerel sakinler köprüyü boyadıktan sonra evde dinlendiler.",
    "ua": "Місце́ві жи́телі відпочи́ли вдо́ма пі́сля фарбува́ння мо́сту.",
    "uaPron": "misTSEvi JIteli vidpoÇIlı VDOma PİSlya farbuVANnya MOstu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Local residents rested at home after painting the bridge.",
        "pron": "LOUkıl REzıdınts REStıd et houm AAFtır PEYNting dı bric",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "Local residents rested at home after paint the bridge.",
        "pron": "LOUkıl REzıdınts REStıd et houm AAFtır peynt dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (paint) bırakılamaz, '-ing' (painting) olmalıdır."
      },
      {
        "en": "Local residents rested at home after to paint the bridge.",
        "pron": "LOUkıl REzıdınts REStıd et houm AAFtır tuu peynt dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to paint) getirilemez."
      },
      {
        "en": "Local residents rested at home before paint the bridge.",
        "pron": "LOUkıl REzıdınts REStıd et houm biFOOR peynt dı bric",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'boyadıktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "Local residents rested at home without paint the bridge.",
        "pron": "LOUkıl REzıdınts REStıd et houm viDAUT peynt dı bric",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = boyamadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after painting).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after painting).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after painting)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Yöntem Edatı - İş Hayatı ve Kazanç (by + V-ing)",
    "tr": "İş arkadaşım şirkette projeler organize ederek maaş kazandı.",
    "ua": "Мій коле́га зароби́в зарпла́ту, організо́вуючи проє́кти в компа́нії.",
    "uaPron": "miy koLEha zaroBIV zarPLAtu, orhaniZOvuyuçı proYEKtı v komPAniyi",
    "correctIndex": 4,
    "options": [
      {
        "en": "My colleague earned a salary by organize projects at the company.",
        "pron": "may KAliig örnd ı SElıri bay ORgınayz PRACekts et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra fiil yalın (organize) bırakılamaz, '-ing' (organizing) olmalıdır."
      },
      {
        "en": "My colleague earned a salary by to organize projects at the company.",
        "pron": "may KAliig örnd ı SElıri bay tuu ORgınayz PRACekts et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra 'to + V1' (to organize) getirilemez."
      },
      {
        "en": "My colleague earned a salary with organizing projects at the company.",
        "pron": "may KAliig örnd ı SElıri vit ORgınayzing PRACekts et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir işin nasıl yapıldığını ('-erek / -arak') belirtmek için 'with' değil 'by + V-ing' kullanılır."
      },
      {
        "en": "My colleague earned a salary for organize projects at the company.",
        "pron": "may KAliig örnd ı SElıri for ORgınayz PRACekts et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('by' = yöntem) yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My colleague earned a salary by organizing projects at the company.",
        "pron": "may KAliig örnd ı SElıri bay ORgınayzing PRACekts et dı KAMpıni",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      }
    ],
    "expTR": "'By + V-ing' (-erek / -arak anlamında yöntem bildirir) kalıbında 'by' edatından sonra fiil mutlaka '-ing' alır (by organizing).",
    "expEN": "Use 'by + V-ing' to express how something is achieved (method): 'by organizing'.",
    "expUA": "Конструкція 'by + V-ing' вказує на спосіб досягнення результату: 'by organizing'."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - B1 Kritik Tuzak: 'to' Edatı (look forward to + V-ing)",
    "tr": "Yolcular zamanında havaalanına ulaşmayı dört gözle bekliyorlar.",
    "ua": "Пасажи́ри з нетерпі́нням чека́ють на прибуття́ до аеропо́рту вча́сно.",
    "uaPron": "pasaJIrı z neterPİNnyam çeKAyut na prıbutTYA do aeroPORtu VÇASno",
    "correctIndex": 2,
    "options": [
      {
        "en": "The passengers look forward to reach the airport on time.",
        "pron": "dı PEsıncırz luk FORvırd tuu riiç di EERport on taym",
        "tag": "B1 Kritik Tuzak",
        "tagClass": "kt-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' mastar eki değil bir EDATTIR; bu yüzden fiil yalın (reach) değil '-ing' (reaching) almalıdır!"
      },
      {
        "en": "The passengers look forward reaching the airport on time.",
        "pron": "dı PEsıncırz luk FORvırd Rİİçing di EERport on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'look forward to' kalıbında 'to' edatı eksik bırakılamaz."
      },
      {
        "en": "The passengers look forward to reaching the airport on time.",
        "pron": "dı PEsıncırz luk FORvırd tuu Rİİçing di EERport on taym",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The passengers look forward for reaching the airport on time.",
        "pron": "dı PEsıncırz luk FORvırd for Rİİçing di EERport on taym",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bu deyimsel yapıda 'for' değil 'to' edatı kullanılır (look forward to + V-ing)."
      },
      {
        "en": "The passengers look forward to reached the airport on time.",
        "pron": "dı PEsıncırz luk FORvırd tuu riiçt di EERport on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'to' edatından sonra geçmiş zaman fiili (reached) değil '-ing' (reaching) gelir."
      }
    ],
    "expTR": "'Look forward to' (dört gözle beklemek) yapısındaki 'to' kelimesi edattır; bu nedenle arkasından gelen fiil mutlaka '-ing' alır (to reaching).",
    "expEN": "In 'look forward to', the word 'to' is a preposition, so the verb that follows must be a gerund (-ing): 'to reaching'.",
    "expUA": "У виразі 'look forward to' слово 'to' є прийменником, тому дієслово після нього має закінчення -ing (to reaching)."
  },
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - B1 Kritik Tuzak: 'to' Edatı (be used to + V-ing)",
    "tr": "Takım arkadaşlarım her sabah koşu pistinde antrenman yapmaya alışkındır.",
    "ua": "Мої́ товариші́ по кома́нді зви́кли тренува́тися на бігові́й дорі́жці щора́нку.",
    "uaPron": "moYİ tovarıŞİ po koMANdi ZVIklı trenuVAtısya na bihoVİY doRİJtsi şçoRANku",
    "correctIndex": 4,
    "options": [
      {
        "en": "My teammates are used to train on the running track every morning.",
        "pron": "may TİİMmeyts aar yuust tuu treyn on dı RAning trek EVri MORning",
        "tag": "B1 Kritik Tuzak",
        "tagClass": "kt-trap",
        "whyNotTR": "'be used to' (alışkın olmak) kalıbındaki 'to' mastar eki değil bir EDATTIR; bu yüzden fiil yalın (train) değil '-ing' (training) almalıdır!"
      },
      {
        "en": "My teammates used to training on the running track every morning.",
        "pron": "may TİİMmeyts yuust tuu TREYning on dı RAning trek EVri MORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'alışkın olmak' anlamı için 'to be' yardımcı fiili ('are') mutlaka bulunmalıdır (are used to training)."
      },
      {
        "en": "My teammates are used for training on the running track every morning.",
        "pron": "may TİİMmeyts aar yuust for TREYning on dı RAning trek EVri MORning",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir duruma alışkın olmayı anlatırken 'used for' değil 'be used to + V-ing' kullanılır."
      },
      {
        "en": "My teammates are used training on the running track every morning.",
        "pron": "may TİİMmeyts aar yuust TREYning on dı RAning trek EVri MORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be used to' kalıbında 'to' edatı eksik bırakılamaz."
      },
      {
        "en": "My teammates are used to training on the running track every morning.",
        "pron": "may TİİMmeyts aar yuust tuu TREYning on dı RAning trek EVri MORning",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Be used to + V-ing' (bir şeye alışkın olmak) yapısındaki 'to' kelimesi edattır; bu nedenle arkasından gelen fiil mutlaka '-ing' alır (are used to training).",
    "expEN": "In 'be used to + V-ing' (accustomed to), 'to' is a preposition, so the verb after it must take the -ing form (training).",
    "expUA": "У конструкції 'be used to + V-ing' (звикнути до чогось) слово 'to' є прийменником, тому дієслово після нього має закінчення -ing (training)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Başarı ve Yarışma (succeed in + V-ing)",
    "tr": "Antrenör takımın stadyumdaki maçı kazanmasına yardım etmeyi başardı.",
    "ua": "Тре́неру вдало́ся допомогти́ кома́нді ви́грати гру на стадіо́ні.",
    "uaPron": "TREneru vdaLOsya dopomohTI koMANdi VIhratı hru na stadiOni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The coach succeeded in helping the team win the game at the stadium.",
        "pron": "dı kouç sıkSİİdıd in HELping dı tiim vin dı geym et dı STEYdi-ım",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The coach succeeded to help the team win the game at the stadium.",
        "pron": "dı kouç sıkSİİdıd tuu help dı tiim vin dı geym et dı STEYdi-ım",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'succeed' fiili 'to + V1' ile değil 'in + V-ing' kalıbıyla kullanılır (succeeded in helping)."
      },
      {
        "en": "The coach succeeded in help the team win the game at the stadium.",
        "pron": "dı kouç sıkSİİdıd in help dı tiim vin dı geym et dı STEYdi-ım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'in' edatından sonra fiil yalın (help) bırakılamaz, '-ing' (helping) olmalıdır."
      },
      {
        "en": "The coach succeeded on helping the team win the game at the stadium.",
        "pron": "dı kouç sıkSİİdıd on HELping dı tiim vin dı geym et dı STEYdi-ım",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'succeed' fiili 'on' ile değil 'in' edatı ile birlikte kullanılır."
      },
      {
        "en": "The coach succeeded for helping the team win the game at the stadium.",
        "pron": "dı kouç sıkSİİdıd for HELping dı tiim vin dı geym et dı STEYdi-ım",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir şeyi başarmayı anlatırken 'succeed in + V-ing' yapısı kullanılır."
      }
    ],
    "expTR": "'Succeed in + V-ing' (bir şeyi yapmayı başarmak) yapısında 'in' edatından sonra fiil mutlaka '-ing' alır (succeeded in helping).",
    "expEN": "In 'succeed in + V-ing', use the preposition 'in' followed by the -ing form (succeeded in helping).",
    "expUA": "У конструкції 'succeed in + V-ing' (досягти успіху в чомусь) після прийменника 'in' вживається форма -ing (succeeded in helping)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Banka ve Güvenlik (without + V-ing)",
    "tr": "Müşteri banka hesabını kontrol etmeden faturayı ödedi.",
    "ua": "Кліє́нт оплати́в раху́нок, не переві́ривши свій ба́нківський раху́нок.",
    "uaPron": "kliYENT oplaTIV raHUnok, ne pereVİrıvşı sviy BANkivskıy raHUnok",
    "correctIndex": 2,
    "options": [
      {
        "en": "The customer paid the bill without check his bank account.",
        "pron": "dı KAStımır peyd dı bil viDAUT çek hiz benk ıKAUNT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (check) değil '-ing' (checking) gelir."
      },
      {
        "en": "The customer paid the bill without to check his bank account.",
        "pron": "dı KAStımır peyd dı bil viDAUT tuu çek hiz benk ıKAUNT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to check) getirilemez."
      },
      {
        "en": "The customer paid the bill without checking his bank account.",
        "pron": "dı KAStımır peyd dı bil viDAUT ÇEking hiz benk ıKAUNT",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The customer paid the bill before check his bank account.",
        "pron": "dı KAStımır peyd dı bil biFOOR çek hiz benk ıKAUNT",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('kontrol etmeden') için 'without' kullanılır ve fiil '-ing' almalıdır."
      },
      {
        "en": "The customer paid the bill for checking his bank account.",
        "pron": "dı KAStımır peyd dı bil for ÇEking hiz benk ıKAUNT",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat seçimi yanlıştır hem de olumsuz durum bildirmek için 'without' gereklidir."
      }
    ],
    "expTR": "'Without + V-ing' (-meden / -madan) kalıbında 'without' edatından sonra fiil mutlaka '-ing' alır (without checking).",
    "expEN": "In 'without + V-ing', the verb after 'without' always takes the -ing form (without checking).",
    "expUA": "У конструкції 'without + V-ing' дієслово після 'without' завжди має закінчення -ing (without checking)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Wh- Sorusu ve Karar Süreci (before + V-ing)",
    "tr": "Eşin sözleşmeyi kabul etmeden önce neyi tartıştı?",
    "ua": "Що обговори́в твій партне́р пе́ред тим, як пого́дитися на контра́кт?",
    "uaPron": "şço obhovoRIV tviy partNER PEred tım, yak poHOdıtısya na konTRAKT",
    "correctIndex": 1,
    "options": [
      {
        "en": "What did your partner discuss before agree to the contract?",
        "pron": "vat did yor PAARTnır dıSKAS biFOOR ıGRİİ tuu dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (agree) bırakılamaz, '-ing' (agreeing) olmalıdır."
      },
      {
        "en": "What did your partner discuss before agreeing to the contract?",
        "pron": "vat did yor PAARTnır dıSKAS biFOOR ıGRİİ-ing tuu dı KANtrekt",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "What did your partner discuss before to agree to the contract?",
        "pron": "vat did yor PAARTnır dıSKAS biFOOR tuu ıGRİİ tuu dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to agree) getirilemez."
      },
      {
        "en": "What your partner discussed before agreeing to the contract?",
        "pron": "vat yor PAARTnır dıSKAST biFOOR ıGRİİ-ing tuu dı KANtrekt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman Wh- sorularında özneden önce 'did' yardımcı fiili yer almalıdır."
      },
      {
        "en": "What did your partner discuss without agree to the contract?",
        "pron": "vat did yor PAARTnır dıSKAS viDAUT ıGRİİ tuu dı KANtrekt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('before' = önce) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "Wh- sorularında da 'before' edatından hemen sonra gelen fiil '-ing' takısı alır (before agreeing).",
    "expEN": "Even in Wh- questions, a verb immediately following 'before' takes the -ing form (before agreeing).",
    "expUA": "Навіть у спеціальних питаннях дієслово після прийменника 'before' приймає закінчення -ing (before agreeing)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Alternatif Edatı - Harcama ve Tercih (instead of + V-ing)",
    "tr": "Akrabam tatilde para harcamak yerine yeni bir dizüstü bilgisayar satın almayı seçti.",
    "ua": "Мій ро́дич вирішив купи́ти нови́й ноутбу́к за́мість того́, щоб витрача́ти гро́ші у відпу́стці.",
    "uaPron": "miy ROdıç VIrışıv kuPItı noVIY noutBUK ZAmist toHO, şçob vitraÇAtı HROşi u vidPUSTtsi",
    "correctIndex": 3,
    "options": [
      {
        "en": "My relative chose to buy a new laptop instead of spend money on vacation.",
        "pron": "may RElıtıv çouz tuu bay ı nyuu LEPtöp inSTED ov spend MAni on veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' (-mek yerine) edatından sonra fiil yalın (spend) bırakılamaz, '-ing' (spending) olmalıdır."
      },
      {
        "en": "My relative chose to buy a new laptop instead of to spend money on vacation.",
        "pron": "may RElıtıv çouz tuu bay ı nyuu LEPtöp inSTED ov tuu spend MAni on veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra 'to + V1' (to spend) getirilemez."
      },
      {
        "en": "My relative chose to buy a new laptop instead spending money on vacation.",
        "pron": "may RElıtıv çouz tuu bay ı nyuu LEPtöp inSTED SPENding MAni on veyKEYşın",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' kalıbında 'of' edatı eksik bırakılamaz."
      },
      {
        "en": "My relative chose to buy a new laptop instead of spending money on vacation.",
        "pron": "may RElıtıv çouz tuu bay ı nyuu LEPtöp inSTED ov SPENding MAni on veyKEYşın",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "My relative chose to buy a new laptop without spend money on vacation.",
        "pron": "may RElıtıv çouz tuu bay ı nyuu LEPtöp viDAUT spend MAni on veyKEYşın",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('instead of' = yerine) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Instead of + V-ing' (-mek yerine) birleşik edatından sonra gelen fiil her zaman '-ing' alır (instead of spending).",
    "expEN": "After the compound preposition 'instead of', the verb must always take the -ing form (instead of spending).",
    "expUA": "Після прийменника 'instead of' (замість того щоб) дієслово завжди приймає закінчення -ing (instead of spending)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - İş Yeri ve Sorumluluk (apologize for + V-ing)",
    "tr": "Tamirci anahtarları şirkette unuttuğu için özür diledi.",
    "ua": "Меха́нік ви́бачився за те, що забу́в ключі́ в компа́нії.",
    "uaPron": "meHAnik VIbaçıvsya za te, şço zaBUV klyuÇİ v komPAniyi",
    "correctIndex": 2,
    "options": [
      {
        "en": "The mechanic apologized for forget the keys at the company.",
        "pron": "dı mıKEnik ıPAlıcayzd for forGET dı kiiz et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'for' bir edattır; arkasından gelen fiil yalın (forget) bırakılamaz, '-ing' (forgetting) almalıdır."
      },
      {
        "en": "The mechanic apologized for to forget the keys at the company.",
        "pron": "dı mıKEnik ıPAlıcayzd for tuu forGET dı kiiz et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to forget) kullanılmaz; mutlaka '-ing' (forgetting) gelir."
      },
      {
        "en": "The mechanic apologized for forgetting the keys at the company.",
        "pron": "dı mıKEnik ıPAlıcayzd for forGEting dı kiiz et dı KAMpıni",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic apologized about forgetting the keys at the company.",
        "pron": "dı mıKEnik ıPAlıcayzd ıBAUT forGEting dı kiiz et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir hata veya eylem için özür dilerken 'apologize about' değil 'apologize for' kalıbı kullanılır."
      },
      {
        "en": "The mechanic apologized to forget the keys at the company.",
        "pron": "dı mıKEnik ıPAlıcayzd tuu forGET dı kiiz et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Sebep bildirirken 'apologize for + V-ing' yapısı kullanılmalıdır."
      }
    ],
    "expTR": "'Apologize for + V-ing' (bir şey yaptığı için özür dilemek) yapısında 'for' edatından sonra fiil mutlaka '-ing' alır (forgetting).",
    "expEN": "In 'apologize for + V-ing', the verb following the preposition 'for' must take the -ing form (forgetting).",
    "expUA": "У конструкції 'apologize for + V-ing' дієслово після прийменника 'for' завжди приймає закінчення -ing (forgetting)."
  },
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Mahalle ve Dayanışma (good at + V-ing)",
    "tr": "İtfaiyeci mahalledeki yerel sakinlere destek olmakta çok iyidir.",
    "ua": "Поже́жник ду́же до́бре підтри́мує місце́вих жи́телів у райо́ні.",
    "uaPron": "poJEJnık DUje DOBre pidTRImuye misTSEvıh JIteliv u raYOni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The firefighter is very good at support local residents in the neighborhood.",
        "pron": "dı FAYırfaytır iz VEri gud et sıPORT LOUkıl REzıdınts in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'at' bir edattır; arkasından gelen fiil yalın (support) bırakılamaz, '-ing' (supporting) almalıdır."
      },
      {
        "en": "The firefighter is very good at to support local residents in the neighborhood.",
        "pron": "dı FAYırfaytır iz VEri gud et tuu sıPORT LOUkıl REzıdınts in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to support) kullanılmaz; mutlaka '-ing' (supporting) gelir."
      },
      {
        "en": "The firefighter is very good in supporting local residents in the neighborhood.",
        "pron": "dı FAYırfaytır iz VEri gud in sıPORting LOUkıl REzıdınts in dı NEYbırhud",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konuda iyi olmayı ifade ederken 'good in' değil 'good at' kalıbı kullanılır."
      },
      {
        "en": "The firefighter is very good for support local residents in the neighborhood.",
        "pron": "dı FAYırfaytır iz VEri gud for sıPORT LOUkıl REzıdınts in dı NEYbırhud",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('good at' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The firefighter is very good at supporting local residents in the neighborhood.",
        "pron": "dı FAYırfaytır iz VEri gud et sıPORting LOUkıl REzıdınts in dı NEYbırhud",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Good at' (bir şeyde iyi olmak) sıfat + edat kalıbında 'at' edatından sonra fiil mutlaka '-ing' alır (supporting).",
    "expEN": "In 'good at', the verb following the preposition 'at' must take the -ing form (supporting).",
    "expUA": "У конструкції 'good at' дієслово після прийменника 'at' завжди приймає закінчення -ing (supporting)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Kütüphane ve Paylaşım (after + V-ing)",
    "tr": "Gençler raporu okuduktan sonra kütüphanede deneyimlerini paylaştılar.",
    "ua": "Мо́лодь поділи́лася свої́м до́свідом у бібліоте́ці пі́сля прочита́ння зві́ту.",
    "uaPron": "MOlod podiLILasya svoYİM DOSvidom u biblioTEtsi PİSlya proçıTANnya ZVİtu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Young people shared their experience at the library after reading the report.",
        "pron": "yang Pİİpıl şerd der ikSPİri-ıns et dı LAYbreri AAFtır Rİİding dı riPORT",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "Young people shared their experience at the library after read the report.",
        "pron": "yang Pİİpıl şerd der ikSPİri-ıns et dı LAYbreri AAFtır riid dı riPORT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (read) bırakılamaz, '-ing' (reading) olmalıdır."
      },
      {
        "en": "Young people shared their experience at the library after to read the report.",
        "pron": "yang Pİİpıl şerd der ikSPİri-ıns et dı LAYbreri AAFtır tuu riid dı riPORT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to read) getirilemez."
      },
      {
        "en": "Young people shared their experience at the library before read the report.",
        "pron": "yang Pİİpıl şerd der ikSPİri-ıns et dı LAYbreri biFOOR riid dı riPORT",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'okuduktan sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "Young people shared their experience at the library without read the report.",
        "pron": "yang Pİİpıl şerd der ikSPİri-ıns et dı LAYbreri viDAUT riid dı riPORT",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = okumadan) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after reading).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after reading).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after reading)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - B1 Kritik Tuzak: 'to' Edatı (look forward to + V-ing)",
    "tr": "Patronum şirketin geleceğini tartışmayı dört gözle bekliyor.",
    "ua": "Мій бос з нетерпі́нням чека́є на обговоре́ння майбу́тнього компа́нії.",
    "uaPron": "miy bos z neterPİNnyam çeKAye na obhoVOrennya mayBUTnoho komPAniyi",
    "correctIndex": 3,
    "options": [
      {
        "en": "My boss looks forward to discuss the future of the company.",
        "pron": "may boos luks FORvırd tuu dıSKAS dı FYUUçır ov dı KAMpıni",
        "tag": "B1 Kritik Tuzak",
        "tagClass": "kt-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' mastar eki değil bir EDATTIR; bu yüzden fiil yalın (discuss) değil '-ing' (discussing) almalıdır!"
      },
      {
        "en": "My boss looks forward discussing the future of the company.",
        "pron": "may boos luks FORvırd dıSKAsing dı FYUUçır ov dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'look forward to' kalıbında 'to' edatı eksik bırakılamaz."
      },
      {
        "en": "My boss looks forward for discussing the future of the company.",
        "pron": "may boos luks FORvırd for dıSKAsing dı FYUUçır ov dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bu deyimsel yapıda 'for' değil 'to' edatı kullanılır (look forward to + V-ing)."
      },
      {
        "en": "My boss looks forward to discussing the future of the company.",
        "pron": "may boos luks FORvırd tuu dıSKAsing dı FYUUçır ov dı KAMpıni",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "My boss looks forward to discussed the future of the company.",
        "pron": "may boos luks FORvırd tuu dıSKAST dı FYUUçır ov dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'to' edatından sonra geçmiş zaman fiili (discussed) değil '-ing' (discussing) gelir."
      }
    ],
    "expTR": "'Look forward to' (dört gözle beklemek) yapısındaki 'to' kelimesi edattır; bu nedenle arkasından gelen fiil mutlaka '-ing' alır (to discussing).",
    "expEN": "In 'look forward to', the word 'to' is a preposition, so the verb that follows must be a gerund (-ing): 'to discussing'.",
    "expUA": "У виразі 'look forward to' слово 'to' є прийменником, тому дієслово після нього має закінчення -ing (to discussing)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Durum Edatı - Wh- Sorusu ve Yolculuk (without + V-ing)",
    "tr": "Yolcu şemsiyesini taşımadan neden ayrıldı?",
    "ua": "Чому́ пасажи́р пішо́в, не несучи́ свою́ парасо́льку?",
    "uaPron": "çoMU pasaJIR piŞOV, ne neSUçı svoYU paraSOLku",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why did the passenger leave without carry his umbrella?",
        "pron": "vay did dı PEsıncır liiv viDAUT KEri hiz amBRElı",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' (-meden / -madan) bir edattır; arkasından yalın fiil (carry) değil '-ing' (carrying) gelir."
      },
      {
        "en": "Why did the passenger leave without carrying his umbrella?",
        "pron": "vay did dı PEsıncır liiv viDAUT KEri-ing hiz amBRElı",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "Why did the passenger leave without to carry his umbrella?",
        "pron": "vay did dı PEsıncır liiv viDAUT tuu KEri hiz amBRElı",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'without' edatından sonra 'to + V1' (to carry) kullanılamaz."
      },
      {
        "en": "Why the passenger left without carrying his umbrella?",
        "pron": "vay dı PEsıncır left viDAUT KEri-ing hiz amBRElı",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman Wh- sorularında özneden önce 'did' yardımcı fiili yer almalıdır."
      },
      {
        "en": "Why did the passenger leave for carrying his umbrella?",
        "pron": "vay did dı PEsıncır liiv for KEri-ing hiz amBRElı",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz durum ('taşımadan') bildirmek için 'for' değil 'without' kullanılır."
      }
    ],
    "expTR": "Wh- sorularında da 'without + V-ing' (-meden / -madan) yapısında 'without' edatından sonra fiil '-ing' alır (without carrying).",
    "expEN": "Even in Wh- questions, in 'without + V-ing', the verb after 'without' takes the -ing form (without carrying).",
    "expUA": "Навіть у спеціальних питаннях у конструкції 'without + V-ing' дієслово після 'without' приймає закінчення -ing (without carrying)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Ortak Karar ve Paylaşım (agree on + V-ing)",
    "tr": "Takım arkadaşım ve ben bisikleti paylaşma konusunda anlaştık.",
    "ua": "Мій това́риш по кома́нді та я домо́вилися діли́тися велосипе́дом.",
    "uaPron": "miy toVAriş po koMANdi ta ya doMOvılısya diLItısya velosıPEdom",
    "correctIndex": 4,
    "options": [
      {
        "en": "My teammate and I agreed on share the bicycle.",
        "pron": "may TİİMmeyt end ay ıGRİİD on şer dı BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'on' bir edattır; arkasından gelen fiil yalın (share) bırakılamaz, '-ing' (sharing) almalıdır."
      },
      {
        "en": "My teammate and I agreed on to share the bicycle.",
        "pron": "may TİİMmeyt end ay ıGRİİD on tuu şer dı BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to share) kullanılmaz; mutlaka '-ing' (sharing) gelir."
      },
      {
        "en": "My teammate and I agreed for sharing the bicycle.",
        "pron": "may TİİMmeyt end ay ıGRİİD for ŞEring dı BAYsıkıl",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konuda fikir birliğine varmayı anlatırken 'agree for' değil 'agree on' kalıbı kullanılır."
      },
      {
        "en": "My teammate and I agreed in share the bicycle.",
        "pron": "may TİİMmeyt end ay ıGRİİD in şer dı BAYsıkıl",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('agree on' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "My teammate and I agreed on sharing the bicycle.",
        "pron": "may TİİMmeyt end ay ıGRİİD on ŞEring dı BAYsıkıl",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Agree on + V-ing' (bir şey yapma konusunda anlaşmak) yapısında 'on' edatından sonra fiil mutlaka '-ing' alır (sharing).",
    "expEN": "In 'agree on + V-ing', the verb following the preposition 'on' must take the -ing form (sharing).",
    "expUA": "У конструкції 'agree on + V-ing' (домовитися про щось) дієслово після прийменника 'on' завжди приймає закінчення -ing (sharing)."
  },
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - B1 Kritik Tuzak: 'to' Edatı (be used to + V-ing)",
    "tr": "Gönüllü şehir merkezindeki kalabalıkta çalışmaya alışkındır.",
    "ua": "Волонте́р звик працюва́ти в на́товпі в це́нтрі мі́ста.",
    "uaPron": "volonTER zvık pratsyuVAtı v NAtovpi v TSENtri MİSta",
    "correctIndex": 0,
    "options": [
      {
        "en": "The volunteer is used to working in the crowd downtown.",
        "pron": "dı valınTİR iz yuust tuu VÖRking in dı kraud daunTAUN",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "The volunteer is used to work in the crowd downtown.",
        "pron": "dı valınTİR iz yuust tuu vörk in dı kraud daunTAUN",
        "tag": "B1 Kritik Tuzak",
        "tagClass": "kt-trap",
        "whyNotTR": "'be used to' (alışkın olmak) kalıbındaki 'to' mastar eki değil bir EDATTIR; bu yüzden fiil yalın (work) değil '-ing' (working) almalıdır!"
      },
      {
        "en": "The volunteer used to working in the crowd downtown.",
        "pron": "dı valınTİR yuust tuu VÖRking in dı kraud daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'alışkın olmak' anlamı için 'to be' yardımcı fiili ('is') mutlaka bulunmalıdır (is used to working)."
      },
      {
        "en": "The volunteer is used for working in the crowd downtown.",
        "pron": "dı valınTİR iz yuust for VÖRking in dı kraud daunTAUN",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir duruma alışkın olmayı anlatırken 'used for' değil 'be used to + V-ing' kullanılır."
      },
      {
        "en": "The volunteer is used working in the crowd downtown.",
        "pron": "dı valınTİR iz yuust VÖRking in dı kraud daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be used to' kalıbında 'to' edatı eksik bırakılamaz."
      }
    ],
    "expTR": "'Be used to + V-ing' (bir şeye alışkın olmak) yapısındaki 'to' kelimesi edattır; bu nedenle arkasından gelen fiil mutlaka '-ing' alır (is used to working).",
    "expEN": "In 'be used to + V-ing' (accustomed to), 'to' is a preposition, so the verb after it must take the -ing form (working).",
    "expUA": "У конструкції 'be used to + V-ing' (звикнути до чогось) слово 'to' є прийменником, тому дієслово після нього має закінчення -ing (working)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Teknik Kontrol ve Onarım (before + V-ing)",
    "tr": "Tamirci arabayı tamir etmeden önce aküyü kontrol etti.",
    "ua": "Меха́нік переві́рив батаре́ю пе́ред ремо́нтом маши́ни.",
    "uaPron": "meHAnik pereVİrıv bataREyu PEred reMONtom maŞInı",
    "correctIndex": 2,
    "options": [
      {
        "en": "The mechanic checked the battery before repair the car.",
        "pron": "dı mıKEnik çekt dı BEtıri biFOOR riPER dı kaar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra fiil yalın (repair) bırakılamaz, '-ing' (repairing) olmalıdır."
      },
      {
        "en": "The mechanic checked the battery before to repair the car.",
        "pron": "dı mıKEnik çekt dı BEtıri biFOOR tuu riPER dı kaar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'before' edatından sonra 'to + V1' (to repair) getirilemez."
      },
      {
        "en": "The mechanic checked the battery before repairing the car.",
        "pron": "dı mıKEnik çekt dı BEtıri biFOOR riPEring dı kaar",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic checked the battery after repair the car.",
        "pron": "dı mıKEnik çekt dı BEtıri AAFtır riPER dı kaar",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('after' = sonra) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      },
      {
        "en": "The mechanic checked the battery without repair the car.",
        "pron": "dı mıKEnik çekt dı BEtıri viDAUT riPER dı kaar",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = tamir etmeden) yanlıştır hem de fiil yalın bırakılmıştır."
      }
    ],
    "expTR": "'Before' (önce) edatından hemen sonra gelen fiil '-ing' takısı alır (before repairing).",
    "expEN": "When a verb immediately follows 'before', it must take the -ing form (before repairing).",
    "expUA": "Дієслово одразу після прийменника 'before' обов'язково приймає закінчення -ing (before repairing)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - Wh- Sorusu ve Endişe (worry about + V-ing)",
    "tr": "İş arkadaşın anahtarları kaybetmekten neden endişe ediyor?",
    "ua": "Чому́ твій коле́га хвилю́ється, що загу́бить ключі́?",
    "uaPron": "çoMU tviy koLEha hvıLYUyetsya, şço zaHUbıt klyuÇİ",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why does your coworker worry about lose the keys?",
        "pron": "vay daz yor KOUvörkır VÖri ıBAUT luuz dı kiiz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra fiil yalın (lose) bırakılamaz, '-ing' (losing) olmalıdır."
      },
      {
        "en": "Why does your coworker worry about losing the keys?",
        "pron": "vay daz yor KOUvörkır VÖri ıBAUT LUUzing dı kiiz",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "Why does your coworker worry about to lose the keys?",
        "pron": "vay daz yor KOUvörkır VÖri ıBAUT tuu luuz dı kiiz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'about' edatından sonra 'to + V1' (to lose) kullanılamaz."
      },
      {
        "en": "Why does your coworker worry for losing the keys?",
        "pron": "vay daz yor KOUvörkır VÖri for LUUzing dı kiiz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir şeyden endişe duymayı anlatırken 'worry for' değil 'worry about' kullanılır."
      },
      {
        "en": "Why your coworker worries about losing the keys?",
        "pron": "vay yor KOUvörkır VÖriiz ıBAUT LUUzing dı kiiz",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş zaman Wh- sorularında özneden önce 'does' yardımcı fiili yer almalıdır."
      }
    ],
    "expTR": "Wh- sorularında da 'worry about + V-ing' (bir şeyden endişe etmek) yapısında 'about' edatından sonra fiil '-ing' alır (losing).",
    "expEN": "Even in Wh- questions, in 'worry about + V-ing', the verb after 'about' takes the -ing form (losing).",
    "expUA": "Навіть у спеціальних питаннях у конструкції 'worry about + V-ing' дієслово після 'about' приймає закінчення -ing (losing)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Yöntem Edatı - Takım Motivasyonu (by + V-ing)",
    "tr": "Antrenör hedefi açıklayarak takım arkadaşlarımı cesaretlendirdi.",
    "ua": "Тре́нер підбадьо́рив мої́х товариші́в по кома́нді, поясни́вши мету́.",
    "uaPron": "TREner pidbaDYOrıv moYİH tovarıŞİV po koMANdi, poyasNIVşı meTU",
    "correctIndex": 3,
    "options": [
      {
        "en": "The coach encouraged my teammates by explain the goal.",
        "pron": "dı kouç inKÖricd may TİİMmeyts bay ikSPLEYN dı goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra fiil yalın (explain) bırakılamaz, '-ing' (explaining) olmalıdır."
      },
      {
        "en": "The coach encouraged my teammates by to explain the goal.",
        "pron": "dı kouç inKÖricd may TİİMmeyts bay tuu ikSPLEYN dı goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'by' edatından sonra 'to + V1' (to explain) getirilemez."
      },
      {
        "en": "The coach encouraged my teammates with explaining the goal.",
        "pron": "dı kouç inKÖricd may TİİMmeyts vit ikSPLEYning dı goul",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir işin nasıl yapıldığını ('-erek / -arak') belirtmek için 'with' değil 'by + V-ing' kullanılır."
      },
      {
        "en": "The coach encouraged my teammates by explaining the goal.",
        "pron": "dı kouç inKÖricd may TİİMmeyts bay ikSPLEYning dı goul",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "The coach encouraged my teammates for explain the goal.",
        "pron": "dı kouç inKÖricd may TİİMmeyts for ikSPLEYN dı goul",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('by' = yöntem) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'By + V-ing' (-erek / -arak anlamında yöntem bildirir) kalıbında 'by' edatından sonra fiil mutlaka '-ing' alır (by explaining).",
    "expEN": "Use 'by + V-ing' to express how something is done (method): 'by explaining'.",
    "expUA": "Конструкція 'by + V-ing' вказує на спосіб дії (як саме це робиться): 'by explaining'."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - İş Süreci ve Kararlılık (insist on + V-ing)",
    "tr": "Müdür toplantıdan önce sözleşmeyi kontrol etmede ısrar etti.",
    "ua": "Ме́неджер наполяга́в на переві́рці контра́кту пе́ред зу́стріччю.",
    "uaPron": "MEnejer napolyaHAV na pereVİRtsi konTRAKtu PEred ZUStriçyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The manager insisted on check the contract before the meeting.",
        "pron": "dı MEnıcır inSİStıd on çek dı KANtrekt biFOOR dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'on' bir edattır; arkasından gelen fiil yalın (check) bırakılamaz, '-ing' (checking) almalıdır."
      },
      {
        "en": "The manager insisted on checking the contract before the meeting.",
        "pron": "dı MEnıcır inSİStıd on ÇEking dı KANtrekt biFOOR dı Mİİting",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      },
      {
        "en": "The manager insisted on to check the contract before the meeting.",
        "pron": "dı MEnıcır inSİStıd on tuu çek dı KANtrekt biFOOR dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Edattan sonra 'to + V1' (to check) kullanılmaz; mutlaka '-ing' (checking) gelir."
      },
      {
        "en": "The manager insisted for checking the contract before the meeting.",
        "pron": "dı MEnıcır inSİStıd for ÇEking dı KANtrekt biFOOR dı Mİİting",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir konuda ısrar etmeyi anlatırken 'insist for' değil 'insist on' kalıbı kullanılır."
      },
      {
        "en": "The manager insisted about check the contract before the meeting.",
        "pron": "dı MEnıcır inSİStıd ıBAUT çek dı KANtrekt biFOOR dı Mİİting",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('insist on' olmalı) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Insist on + V-ing' (bir şey yapmakta ısrar etmek) yapısında 'on' edatından sonra fiil mutlaka '-ing' alır (checking).",
    "expEN": "In 'insist on + V-ing', the verb following the preposition 'on' must take the -ing form (checking).",
    "expUA": "У конструкції 'insist on + V-ing' (наполягати на чомусь) дієслово після прийменника 'on' завжди приймає закінчення -ing (checking)."
  },
  {
    "level": "B1",
    "sentenceType": "ADJ_PREP",
    "category": "Sıfat + Edat - Bekleme ve Sabır (tired of + V-ing)",
    "tr": "Yolcular faturayı ödemek için uzun kuyrukta beklemekten yoruldular.",
    "ua": "Пасажи́ри втоми́лися чека́ти в до́вгій че́рзі, щоб оплати́ти раху́нок.",
    "uaPron": "pasaJIrı vtoMIlısya çeKAtı v DOVhiy ÇERzi, şçob oplaTItı raHUnok",
    "correctIndex": 3,
    "options": [
      {
        "en": "The passengers were tired from waiting in the long queue to pay the bill.",
        "pron": "dı PEsıncırz vör TAYırd from VEYting in dı long kyuu tuu pey dı bil",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bir durumdan bıkmayı/yorulmayı ifade ederken 'tired from' değil 'tired of + V-ing' kalıbı kullanılır."
      },
      {
        "en": "The passengers were tired of wait in the long queue to pay the bill.",
        "pron": "dı PEsıncırz vör TAYırd ov veyt in dı long kyuu tuu pey dı bil",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra fiil yalın (wait) bırakılamaz, '-ing' (waiting) olmalıdır."
      },
      {
        "en": "The passengers were tired of to wait in the long queue to pay the bill.",
        "pron": "dı PEsıncırz vör TAYırd ov tuu veyt in dı long kyuu tuu pey dı bil",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra 'to + V1' (to wait) getirilemez."
      },
      {
        "en": "The passengers were tired of waiting in the long queue to pay the bill.",
        "pron": "dı PEsıncırz vör TAYırd ov VEYting in dı long kyuu tuu pey dı bil",
        "tag": "Adjective + Prep",
        "tagClass": "kt-adj",
        "whyNotTR": ""
      },
      {
        "en": "The passengers were tired about waiting in the long queue to pay the bill.",
        "pron": "dı PEsıncırz vör TAYırd ıBAUT VEYting in dı long kyuu tuu pey dı bil",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'tired' sıfatı bu anlamda 'about' ile değil 'of' edatı ile birlikte kullanılır (tired of)."
      }
    ],
    "expTR": "'Tired of + V-ing' (bir şey yapmaktan bıkmak / yorulmak) kalıbında 'of' edatından sonra fiil mutlaka '-ing' alır (waiting).",
    "expEN": "In 'tired of + V-ing', use the preposition 'of' followed by the -ing form (waiting).",
    "expUA": "У конструкції 'tired of + V-ing' (втомитися від чогось) після прийменника 'of' вживається форма -ing (waiting)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Zaman Edatı - Trafik ve Güvenlik Bildirimi (after + V-ing)",
    "tr": "Yerel sakinler kazayı bildirdikten sonra otoyoldan uzaklaştılar.",
    "ua": "Місце́ві жи́телі відійшли́ від шосе́ пі́сля повідо́млення про ава́рію.",
    "uaPron": "misTSEvi JIteli vidiyŞLI vid şoSE PİSlya poviDOMlennya pro aVAriyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Local residents moved away from the highway after reporting the accident.",
        "pron": "LOUkıl REzıdınts muuvd ıVEY fram dı HAYvey AAFtır riPORting di EKsidınt",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "Local residents moved away from the highway after report the accident.",
        "pron": "LOUkıl REzıdınts muuvd ıVEY fram dı HAYvey AAFtır riPORT di EKsidınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra fiil yalın (report) bırakılamaz, '-ing' (reporting) olmalıdır."
      },
      {
        "en": "Local residents moved away from the highway after to report the accident.",
        "pron": "LOUkıl REzıdınts muuvd ıVEY fram dı HAYvey AAFtır tuu riPORT di EKsidınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'after' edatından sonra 'to + V1' (to report) kullanılamaz."
      },
      {
        "en": "Local residents moved away from the highway before report the accident.",
        "pron": "LOUkıl REzıdınts muuvd ıVEY fram dı HAYvey biFOOR riPORT di EKsidınt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'bildirdikten sonra' (after) denmektedir ve fiil '-ing' almalıdır."
      },
      {
        "en": "Local residents moved away from the highway without report the accident.",
        "pron": "LOUkıl REzıdınts muuvd ıVEY fram dı HAYvey viDAUT riPORT di EKsidınt",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('without' = bildirmeden) anlamca yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'After' (sonra) zaman edatından hemen sonra gelen fiil '-ing' takısı alır (after reporting).",
    "expEN": "When a verb immediately follows the preposition 'after', it takes the -ing form (after reporting).",
    "expUA": "Якщо дієслово стоїть одразу після прийменника 'after', воно приймає закінчення -ing (after reporting)."
  },
  {
    "level": "B1",
    "sentenceType": "VERB_PREP",
    "category": "Fiil + Edat - B1 Kritik Tuzak: 'to' Edatı (look forward to + V-ing)",
    "tr": "Üniversitedeki gençler güçlü arkadaşlıklar kurmayı ve tavsiye paylaşmayı dört gözle bekliyorlar.",
    "ua": "Мо́лодь в університе́ті з нетерпі́нням чека́є на міцну́ дру́жбу та о́бмін пора́дами.",
    "uaPron": "MOlod v universıTEti z neterPİNnyam çeKAye na mitsNU DRUJbu ta OBmin poRAdamı",
    "correctIndex": 4,
    "options": [
      {
        "en": "Young people at the university look forward to build strong friendships and share advice.",
        "pron": "yang Pİİpıl et dı yuunıVÖRsıti luk FORvırd tuu bild strong FRENDşips end şer ıdVAYS",
        "tag": "B1 Kritik Tuzak",
        "tagClass": "kt-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' mastar eki değil bir EDATTIR; bu yüzden fiiller yalın değil '-ing' (building ... sharing) almalıdır!"
      },
      {
        "en": "Young people at the university look forward building strong friendships and sharing advice.",
        "pron": "yang Pİİpıl et dı yuunıVÖRsıti luk FORvırd BİLding strong FRENDşips end ŞEring ıdVAYS",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'look forward to' kalıbında 'to' edatı eksik bırakılamaz."
      },
      {
        "en": "Young people at the university look forward for building strong friendships and sharing advice.",
        "pron": "yang Pİİpıl et dı yuunıVÖRsıti luk FORvırd for BİLding strong FRENDşips end ŞEring ıdVAYS",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Bu deyimsel yapıda 'for' değil 'to' edatı kullanılır (look forward to + V-ing)."
      },
      {
        "en": "Young people at the university look forward to built strong friendships and shared advice.",
        "pron": "yang Pİİpıl et dı yuunıVÖRsıti luk FORvırd tuu bilt strong FRENDşips end şerd ıdVAYS",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'to' edatından sonra fiillerin geçmiş zaman hâli değil '-ing' biçimi gelir."
      },
      {
        "en": "Young people at the university look forward to building strong friendships and sharing advice.",
        "pron": "yang Pİİpıl et dı yuunıVÖRsıti luk FORvırd tuu BİLding strong FRENDşips end ŞEring ıdVAYS",
        "tag": "Verb + Prep",
        "tagClass": "kt-verb",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look forward to' (dört gözle beklemek) yapısındaki 'to' edat olduğu için arkasından gelen paralel fiiller '-ing' alır (to building ... and sharing).",
    "expEN": "In 'look forward to', 'to' is a preposition, so parallel verbs following it take the -ing form (building ... sharing).",
    "expUA": "У виразі 'look forward to' слово 'to' є прийменником, тому дієслова після нього мають закінчення -ing (building ... sharing)."
  },
  {
    "level": "B1",
    "sentenceType": "TIME_PREP",
    "category": "Alternatif Edatı - Odaklanma ve Çalışma Ortamı (instead of + V-ing)",
    "tr": "Gürültüden şikayet etmek yerine sessizlikte projeyi bitirmeye odaklandık.",
    "ua": "Ми зосере́дилися на заверше́нні проє́кту в ти́ші за́мість того́, щоб ска́ржитися на шум.",
    "uaPron": "mı zoseREdılısya na zaVERşenni proYEKtu v TIşi ZAmist toHO, şçob SKARjıtısya na şum",
    "correctIndex": 2,
    "options": [
      {
        "en": "We focused on finishing the project in silence instead of complain about the noise.",
        "pron": "vii FOUkıst on Fİnişing dı PRACekt in SAYlıns inSTED ov kımPLEYN ıBAUT dı noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' (-mek yerine) edatından sonra fiil yalın (complain) bırakılamaz, '-ing' (complaining) olmalıdır."
      },
      {
        "en": "We focused on finishing the project in silence instead of to complain about the noise.",
        "pron": "vii FOUkıst on Fİnişing dı PRACekt in SAYlıns inSTED ov tuu kımPLEYN ıBAUT dı noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'of' edatından sonra 'to + V1' (to complain) getirilemez."
      },
      {
        "en": "We focused on finishing the project in silence instead of complaining about the noise.",
        "pron": "vii FOUkıst on Fİnişing dı PRACekt in SAYlıns inSTED ov kımPLEYning ıBAUT dı noyz",
        "tag": "Time & Purpose",
        "tagClass": "kt-time",
        "whyNotTR": ""
      },
      {
        "en": "We focused on finishing the project in silence instead complaining about the noise.",
        "pron": "vii FOUkıst on Fİnişing dı PRACekt in SAYlıns inSTED kımPLEYning ıBAUT dı noyz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "'instead of' kalıbında 'of' edatı eksik bırakılamaz."
      },
      {
        "en": "We focused on finishing the project in silence without complain about the noise.",
        "pron": "vii FOUkıst on Fİnişing dı PRACekt in SAYlıns viDAUT kımPLEYN ıBAUT dı noyz",
        "tag": "Yanlış Edat",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem edat ('instead of' = yerine) yanlıştır hem de fiil '-ing' almamıştır."
      }
    ],
    "expTR": "'Instead of + V-ing' (-mek yerine) birleşik edatından sonra gelen fiil her zaman '-ing' alır (instead of complaining).",
    "expEN": "After the compound preposition 'instead of', the verb must always take the -ing form (instead of complaining).",
    "expUA": "Після прийменника 'instead of' (замість того щоб) дієслово завжди приймає закінчення -ing (instead of complaining)."
  }
];