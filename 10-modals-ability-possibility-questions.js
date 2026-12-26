const MAP_QUESTION_BANK = [
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Şimdiki Genel Yetenek (Present Ability)",
    "tr": "Yolcular bu metro kartını şehirdeki tüm otobüslerde kullanabiliyorlar.",
    "ua": "Пасажи́ри мо́жуть використовува́ти цю картку́ метро́ в усіх авто́бусах мі́ста.",
    "uaPron": "pasaJIri MOjut vıkorısTOvuvatı tsyu KARTku metRO v uSİH avTObusah MİSta",
    "correctIndex": 0,
    "options": [
      {
        "en": "Passengers can use this metro card on all buses in the city.",
        "pron": "PEsıncırz ken yuuz dis METrou kard on ool BAsız in dı Sİti",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "Passengers can to use this metro card on all buses in the city.",
        "pron": "PEsıncırz ken tu yuuz dis METrou kard on ool BAsız in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can' modal yardımcı fiilinden sonra gelen fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Passengers cans use this metro card on all buses in the city.",
        "pron": "PEsıncırz kenz yuuz dis METrou kard on ool BAsız in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal yardımcı fiiller ('can') hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "Passengers can using this metro card on all buses in the city.",
        "pron": "PEsıncırz ken YUUzing dis METrou kard on ool BAsız in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can' yardımcı fiilinden sonra ana fiil '-ing' almaz, yalın halde ('use') kalır."
      },
      {
        "en": "Do passengers can use this metro card on all buses in the city?",
        "pron": "duu PEsıncırz ken yuuz dis METrou kard on ool BAsız in dı Sİti",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle bir soru değildir; ayrıca 'can' ile 'do' yardımcı fiilleri birlikte kullanılmaz."
      }
    ],
    "expTR": "Şimdiki zamanda genel bir imkân veya yetenek bildirirken 'can + V1 (yalın fiil)' yapısı kullanılır.",
    "expEN": "Use 'can + base verb' to express general ability or capability in the present.",
    "expUA": "Для вираження загальної можливості чи вміння в теперішньому часі вживається 'can + початкове дієслово'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (Ability Wh- Question)",
    "tr": "Tren garının bilet gişesini bu uygulamada nasıl bulabiliriz?",
    "ua": "Як ми мо́жемо знайти́ квитко́ву ка́су залізни́чного вокза́лу в цьо́му дода́тку?",
    "uaPron": "yak mı MOjemo znayTI kvıtKOvu KAsu zalizNIÇnoho vokZAlu v TSYOmu doDATku",
    "correctIndex": 2,
    "options": [
      {
        "en": "How do we can find the train station ticket office in this app?",
        "pron": "hau duu vii ken faynd dı treyn STEYşın Tİkıt Ofis in dis ep",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can' kendi başına soru yapabilen bir modaldır; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "How we can find the train station ticket office in this app?",
        "pron": "hau vii ken faynd dı treyn STEYşın Tİkıt Ofis in dis ep",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'can' yardımcı fiili 'we' öznesinden önce gelmelidir."
      },
      {
        "en": "How can we find the train station ticket office in this app?",
        "pron": "hau ken vii faynd dı treyn STEYşın Tİkıt Ofis in dis ep",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "How can we to find the train station ticket office in this app?",
        "pron": "hau ken vii tu faynd dı treyn STEYşın Tİkıt Ofis in dis ep",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can' yapısında ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "How can we finding the train station ticket office in this app?",
        "pron": "hau ken vii FAYNding dı treyn STEYşın Tİkıt Ofis in dis ep",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can' sonrası fiil '-ing' almaz, yalın halde ('find') kullanılır."
      }
    ],
    "expTR": "'can' ile Wh- soruları 'Soru Kelimesi + can + Özne + V1' sırasıyla kurulur.",
    "expEN": "Form Wh- questions with 'can' using the word order: 'Question Word + can + Subject + V1'.",
    "expUA": "Спеціальні питання з 'can' будуються за порядком: 'Питальне слово + can + Підмет + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "could - Geçmiş Genel Yetenek (Past General Ability)",
    "tr": "Kuzenim çocukken havuzda çok hızlı yüzebiliyordu.",
    "ua": "Мій двою́рідний брат умів ду́же шви́дко пла́вати в басе́йні в дити́нстві.",
    "uaPron": "miy dvoYUrıdnıy brat umiv DUje ŞVIDko PLAvatı v baSEYni v dıTINstvi",
    "correctIndex": 1,
    "options": [
      {
        "en": "My cousin can swim very fast in the pool when he was a child.",
        "pron": "may KAzın ken svim VEri fast in dı puul ven hii vaz ı çayld",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'when he was a child' (çocukken) geçmiş zaman bildirdiği için şimdiki zaman 'can' yerine 'could' kullanılır."
      },
      {
        "en": "My cousin could swim very fast in the pool when he was a child.",
        "pron": "may KAzın kud svim VEri fast in dı puul ven hii vaz ı çayld",
        "tag": "General Ability (could)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My cousin could to swim very fast in the pool when he was a child.",
        "pron": "may KAzın kud tu svim VEri fast in dı puul ven hii vaz ı çayld",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' yardımcı fiilinden sonra 'to' kullanılmaz."
      },
      {
        "en": "My cousin could swam very fast in the pool when he was a child.",
        "pron": "may KAzın kud svem VEri fast in dı puul ven hii vaz ı çayld",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' zaten geçmiş anlamı taşır; ardından fiilin 2. hâli ('swam') değil yalın hâli ('swim') gelir."
      },
      {
        "en": "My cousin did could swim very fast in the pool when he was a child.",
        "pron": "may KAzın did kud svim VEri fast in dı puul ven hii vaz ı çayld",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' ile 'did' yardımcı fiili hiçbir zaman yan yana kullanılmaz."
      }
    ],
    "expTR": "Geçmişte sahip olunan genel beceri ve yetenekleri anlatmak için 'could + V1' kullanılır.",
    "expEN": "Use 'could + V1' to describe general skills and abilities possessed in the past.",
    "expUA": "Для опису загальних навичок і здібностей у минулому вживається 'could + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Yarın müzeyi arkadaşlarımızla birlikte ziyaret edebileceğiz.",
    "ua": "За́втра ми змо́жемо відві́дати музе́й ра́зом із на́шими дру́зями.",
    "uaPron": "ZAVtra mı ZMOjemo vidVİdatı muZEY RAzom iz NAşımı DRUzyamı",
    "correctIndex": 3,
    "options": [
      {
        "en": "We will can visit the museum together with our friends tomorrow.",
        "pron": "vii vil ken Vİzit dı myuuZİİım tıGEdır vit aur frendz tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizcede 'will' ve 'can' gibi iki modal yan yana gelmez; gelecekte '-ebilmek' için 'will be able to' kullanılır."
      },
      {
        "en": "We will able to visit the museum together with our friends tomorrow.",
        "pron": "vii vil EYbıl tu Vİzit dı myuuZİİım tıGEdır vit aur frendz tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "We will be able visit the museum together with our friends tomorrow.",
        "pron": "vii vil bii EYbıl Vİzit dı myuuZİİım tıGEdır vit aur frendz tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' yapısında 'to' edatı zorunludur."
      },
      {
        "en": "We will be able to visit the museum together with our friends tomorrow.",
        "pron": "vii vil bii EYbıl tu Vİzit dı myuuZİİım tıGEdır vit aur frendz tıMOrou",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "We could visit the museum together with our friends tomorrow.",
        "pron": "vii kud Vİzit dı myuuZİİım tıGEdır vit aur frendz tıMOrou",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Yarın gerçekleşecek kesin bir yapabilme durumunu ifade etmek için 'will be able to' kalıbı gereklidir."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість або вміння в майбутньому, завжди використовуйте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can't - Olumsuz Şimdiki Yetenek (Negative Ability)",
    "tr": "Turistler menüdeki yerel yemek isimlerini kolayca okuyamıyorlar.",
    "ua": "Тури́сти не мо́жуть ле́гко прочита́ти на́зви місце́вих страв у меню́.",
    "uaPron": "tuRIStı ne MOjut LEHko proçıTAtı NAZvı misTSEvıh strav u meNYU",
    "correctIndex": 4,
    "options": [
      {
        "en": "Tourists don't can read the local dish names on the menu easily.",
        "pron": "TUUrısts dount ken riid dı LOUkıl diş neymz on dı MENyuu İİzili",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can' olumsuz yapılırken 'don't' kullanılmaz; doğrudan 'can't / cannot' yapılır."
      },
      {
        "en": "Tourists can't to read the local dish names on the menu easily.",
        "pron": "TUUrısts kent tu riid dı LOUkıl diş neymz on dı MENyuu İİzili",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't' sonrası ana fiilin önüne 'to' getirilmez."
      },
      {
        "en": "Tourists can't reading the local dish names on the menu easily.",
        "pron": "TUUrısts kent Rİİding dı LOUkıl diş neymz on dı MENyuu İİzili",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't' yardımcı fiilinden sonra fiil '-ing' almaz."
      },
      {
        "en": "Tourists couldn't read the local dish names on the menu easily.",
        "pron": "TUUrısts KUdınt riid dı LOUkıl diş neymz on dı MENyuu İİzili",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle şimdiki zamandaki ('okuyamıyorlar') bir durumu anlattığı için geçmiş zaman 'couldn't' yerine 'can't' kullanılır."
      },
      {
        "en": "Tourists can't read the local dish names on the menu easily.",
        "pron": "TUUrısts kent riid dı LOUkıl diş neymz on dı MENyuu İİzili",
        "tag": "General Ability (can't)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Şimdiki zamanda bir şeyi yapamamayı anlatmak için 'can't (cannot) + V1' kalıbı kullanılır.",
    "expEN": "Use 'can't (cannot) + V1' to express inability in the present.",
    "expUA": "Для вираження неможливості зробити щось у теперішньому часі вживається 'can't (cannot) + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Feribot çok doluydu ama son iki bileti almayı başardık.",
    "ua": "Поро́м був ду́же запо́внений, але́ нам вдало́ся купи́ти оста́нні два квитки́.",
    "uaPron": "poROM buv DUje zaPOVNenıy, aLE nam vdaLOsya kuPItı osTANni dva kvıtKI",
    "correctIndex": 0,
    "options": [
      {
        "en": "The ferry was very full, but we managed to buy the last two tickets.",
        "pron": "dı FEri vaz VEri ful, bat vii MEnicd tu bay dı last tuu Tİkıts",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "The ferry was very full, but we could buy the last two tickets.",
        "pron": "dı FEri vaz VEri ful, bat vii kud bay dı last tuu Tİkıts",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte zor bir durumda elde edilen tek seferlik olumlu başarıda 'could' yerine 'managed to' veya 'were able to' kullanılır."
      },
      {
        "en": "The ferry was very full, but we managed buy the last two tickets.",
        "pron": "dı FEri vaz VEri ful, bat vii MEnicd bay dı last tuu Tİkıts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The ferry was very full, but we managed to buying the last two tickets.",
        "pron": "dı FEri vaz VEri ful, bat vii MEnicd tu BAYing dı last tuu Tİkıts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'managed to' yapısından sonra fiil '-ing' almaz, yalın halde ('buy') gelir."
      },
      {
        "en": "The ferry was very full, but we can buy the last two tickets.",
        "pron": "dı FEri vaz VEri ful, bat vii ken bay dı last tuu Tİkıts",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Olay geçmişte ('was full') yaşandığı için şimdiki zaman 'can' kullanılamaz."
      }
    ],
    "expTR": "Geçmişte zorlukla veya çabayla gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' tercih edilir.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished with effort in the past.",
    "expUA": "Для одноразового позитивного досягнення в минулому, яке вимагало зусиль, вживається 'managed to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was/were able to - Wh- Başarı Sorusu (Wh- Achievement)",
    "tr": "Harita olmadan yeni otelimizi şehir merkezinde nasıl bulabildin?",
    "ua": "Як ти зміг знайти́ наш нови́й готе́ль у це́нтрі мі́ста без ка́рти?",
    "uaPron": "yak tı zmih znayTI naş noVIY hoTEL u TSENtri MİSta bez KARtı",
    "correctIndex": 2,
    "options": [
      {
        "en": "How did you able to find our new hotel in the city center without a map?",
        "pron": "hau did yuu EYbıl tu faynd aur nyuu houTEL in dı Sİti SENtır viDAUT ı mep",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'able to' bir sıfat öbeğidir; geçmiş zaman sorusu 'did' ile değil 'was / were' ile kurulur."
      },
      {
        "en": "How you were able to find our new hotel in the city center without a map?",
        "pron": "hau yuu vöör EYbıl tu faynd aur nyuu houTEL in dı Sİti SENtır viDAUT ı mep",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'were' yardımcı fiili 'you' öznesinden önce yer almalıdır."
      },
      {
        "en": "How were you able to find our new hotel in the city center without a map?",
        "pron": "hau vöör yuu EYbıl tu faynd aur nyuu houTEL in dı Sİti SENtır viDAUT ı mep",
        "tag": "Achievement (were able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "How was you able to find our new hotel in the city center without a map?",
        "pron": "hau vaz yuu EYbıl tu faynd aur nyuu houTEL in dı Sİti SENtır viDAUT ı mep",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'you' öznesi ile 'was' değil 'were' yardımcı fiili kullanılır."
      },
      {
        "en": "How were you able find our new hotel in the city center without a map?",
        "pron": "hau vöör yuu EYbıl faynd aur nyuu houTEL in dı Sİti SENtır viDAUT ı mep",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' kalıbında 'to' edatı unutulmamalıdır."
      }
    ],
    "expTR": "Geçmişteki belirli bir başarının nasıl gerçekleştiğini sorarken 'How + was/were + Özne + able to + V1' kalıbı kullanılır.",
    "expEN": "To ask how a specific past achievement happened, use 'How + was/were + Subject + able to + V1'.",
    "expUA": "Щоб запитати, як відбулося конкретне досягнення в минулому, використовуйте 'How + was/were + Підмет + able to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Başarı (Specific Past Success)",
    "tr": "Koşucumuz yağmura rağmen yarışı ilk üçte bitirmeyi başardı (bitirebildi).",
    "ua": "Наш бігу́н зміг фінішува́ти в пе́ршій трі́йці, по́при дощ.",
    "uaPron": "naş biHUN zmih finişuVAtı v PERşiy TRİYtsi, POprı doşç",
    "correctIndex": 1,
    "options": [
      {
        "en": "Our runner could finish the race in the top three despite the rain.",
        "pron": "aur RAnır kud Fİniş dı reys in dı tap trii disPAYT dı reyn",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek bir yarıştaki somut ve zorlu başarıdan bahsedildiği için olumlu cümlede 'could' yerine 'was able to' kullanılır."
      },
      {
        "en": "Our runner was able to finish the race in the top three despite the rain.",
        "pron": "aur RAnır vaz EYbıl tu Fİniş dı reys in dı tap trii disPAYT dı reyn",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "Our runner were able to finish the race in the top three despite the rain.",
        "pron": "aur RAnır vöör EYbıl tu Fİniş dı reys in dı tap trii disPAYT dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Our runner' tekil özne olduğu için 'were' yerine 'was' kullanılmalıdır."
      },
      {
        "en": "Our runner able to finish the race in the top three despite the rain.",
        "pron": "aur RAnır EYbıl tu Fİniş dı reys in dı tap trii disPAYT dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'was' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "Our runner was able to finished the race in the top three despite the rain.",
        "pron": "aur RAnır vaz EYbıl tu Fİnişt dı reys in dı tap trii disPAYT dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'was able to' kalıbından sonra ana fiil yalın halde ('finish') kullanılır, '-ed' almaz."
      }
    ],
    "expTR": "Tekil öznelerle geçmişteki belirli bir zorluğun üstesinden gelmeyi anlatmak için 'was able to + V1' kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' to describe overcoming a specific challenge in the past.",
    "expUA": "З підметами в однині для опису подолання конкретної труднощі в минулому вживається 'was able to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "couldn't - Olumsuz Tek Seferlik Durum (Negative Past Event)",
    "tr": "Yoğun trafik yüzünden takımımız havaalanına zamanında ulaşamadı.",
    "ua": "Че́рез си́льний тра́фік на́ша кома́нда не змогла́ діста́тися аеропо́рту вча́сно.",
    "uaPron": "ÇErez SILnıy TRAfik NAşa koMANda ne zmohLA disTAtısya aeroPORtu VÇASno",
    "correctIndex": 3,
    "options": [
      {
        "en": "Because of heavy traffic, our team didn't can reach the airport on time.",
        "pron": "biKAZ ov HEvi TREfik, aur tiim Dİdınt ken riiç dı ERport on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can / could' olumsuz yapılırken 'didn't' kullanılmaz; doğrudan 'couldn't' kullanılır."
      },
      {
        "en": "Because of heavy traffic, our team couldn't to reach the airport on time.",
        "pron": "biKAZ ov HEvi TREfik, aur tiim KUdınt tu riiç dı ERport on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'couldn't' yardımcı fiilinden sonra 'to' kullanılmaz."
      },
      {
        "en": "Because of heavy traffic, our team can't reach the airport on time.",
        "pron": "biKAZ ov HEvi TREfik, aur tiim kent riiç dı ERport on taym",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle geçmişte yaşanmış bir olayı ('ulaşamadı') anlattığı için şimdiki zaman 'can't' yerine 'couldn't' gerekir."
      },
      {
        "en": "Because of heavy traffic, our team couldn't reach the airport on time.",
        "pron": "biKAZ ov HEvi TREfik, aur tiim KUdınt riiç dı ERport on taym",
        "tag": "Achievement (couldn't)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "Because of heavy traffic, our team couldn't reached the airport on time.",
        "pron": "biKAZ ov HEvi TREfik, aur tiim KUdınt riiçt dı ERport on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'couldn't' sonrası ana fiil yalın halde ('reach') kalır, '-ed' almaz."
      }
    ],
    "expTR": "Olumlu tek seferlik başarılarda 'could' kullanılmasa da, geçmişteki tüm olumsuz başarısızlıklarda 'couldn't + V1' serbestçe kullanılır.",
    "expEN": "While 'could' is avoided for positive single achievements, 'couldn't + V1' is always correct for negative past events.",
    "expUA": "Хоча 'could' уникають для одноразових позитивних досягнень, 'couldn't + V1' завжди правильне для заперечних подій у минулому."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Hangi Ulaşım Aracı Wh- Sorusu (Which + managed to)",
    "tr": "Fırtına sırasında yolcular hangi son treni yakalamayı başardılar?",
    "ua": "На яки́й оста́нній по́їзд пасажи́ри всти́гли сі́сти під час шторму?",
    "uaPron": "na yaKIY osTANniy POyizd pasaJIri VSTIHlı SİStı pid ças ŞTORmu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Which last train could the passengers catch during the storm?",
        "pron": "viç last treyn kud dı PEsıncırz keç DYUUring dı stoorm",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fırtına sırasında tek seferlik zor bir yakalama başarısı sorulduğu için 'did ... manage to' tercih edilir."
      },
      {
        "en": "Which last train did the passengers managed to catch during the storm?",
        "pron": "viç last treyn did dı PEsıncırz MEnicd tu keç DYUUring dı stoorm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken 'manage' fiili yalın kalır, '-ed' almaz."
      },
      {
        "en": "Which last train the passengers did manage to catch during the storm?",
        "pron": "viç last treyn dı PEsıncırz did MEnic tu keç DYUUring dı stoorm",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili özneden ('the passengers') önce yer almalıdır."
      },
      {
        "en": "Which last train did the passengers manage catch during the storm?",
        "pron": "viç last treyn did dı PEsıncırz MEnic keç DYUUring dı stoorm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'manage to' kalıbında 'to' edatı eksik bırakılamaz."
      },
      {
        "en": "Which last train did the passengers manage to catch during the storm?",
        "pron": "viç last treyn did dı PEsıncırz MEnic tu keç DYUUring dı stoorm",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "'manage to' bir ana fiil gibi çekimlendiği için geçmiş zaman soruları 'did + Özne + manage to + V1' şeklinde kurulur.",
    "expEN": "Because 'manage to' behaves like a main verb, form past questions with 'did + Subject + manage to + V1'.",
    "expUA": "Оскільки 'manage to' відмінюється як основне дієслово, питання в минулому часі будуються через 'did + Підмет + manage to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Hava ve Gezi Olasılığı (Possibility)",
    "tr": "Yanına ince bir ceket al; akşam tekne turunda hava serinleyebilir.",
    "ua": "Візьми́ ле́гку ку́ртку; вве́чері під час прогу́лянки на чо́вні мо́же похолода́ти.",
    "uaPron": "vizMI LEHku KURTku; VVEçeri pid ças proHUlyankı na ÇOVni MOje poholoDAtı",
    "correctIndex": 1,
    "options": [
      {
        "en": "Take a light jacket; it might to get chilly on the boat tour in the evening.",
        "pron": "teyk ı layt CEkıt; it mayt tu get Çİli on dı bout tuur in dı İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' modal yardımcı fiilinden sonra gelen fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Take a light jacket; it might get chilly on the boat tour in the evening.",
        "pron": "teyk ı layt CEkıt; it mayt get Çİli on dı bout tuur in dı İİVning",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Take a light jacket; it might gets chilly on the boat tour in the evening.",
        "pron": "teyk ı layt CEkıt; it mayt gets Çİli on dı bout tuur in dı İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' yardımcı fiilinden sonra gelen fiile '-s' takısı eklenmez."
      },
      {
        "en": "Take a light jacket; it will get chilly on the boat tour in the evening.",
        "pron": "teyk ı layt CEkıt; it vil get Çİli on dı bout tuur in dı İİVning",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Kesin bir gelecek ('serinleyecek') değil, ihtimal ('serinleyebilir') anlatıldığı için 'might' kullanılmalıdır."
      },
      {
        "en": "Take a light jacket; it might getting chilly on the boat tour in the evening.",
        "pron": "teyk ı layt CEkıt; it mayt GEting Çİli on dı bout tuur in dı İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' yardımcı fiilinden sonra fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan düşük veya orta dereceli ihtimaller için 'might + V1' (yalın fiil) kullanılır.",
    "expEN": "Use 'might + V1' (base verb) to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + V1' (початкове дієслово)."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "may - Ulaşım Olasılığı Wh- Sorusu (Which + may)",
    "tr": "Sence hangi tren perona daha erken varabilir?",
    "ua": "Як ти ду́маєш, яки́й по́їзд мо́же прибу́ти на платфо́рму рані́ше?",
    "uaPron": "yak tı DUmayeş, yaKIY POyizd MOje prıBUtı na platFORmu raNİşe",
    "correctIndex": 0,
    "options": [
      {
        "en": "Which train do you think may arrive at the platform earlier?",
        "pron": "viç treyn duu yuu tink mey ıRAYV et dı PLETform ÖRliyır",
        "tag": "Possibility (may)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Which train do you think may to arrive at the platform earlier?",
        "pron": "viç treyn duu yuu tink mey tu ıRAYV et dı PLETform ÖRliyır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'may' modal yardımcı fiilinden sonra 'to' kullanılmaz."
      },
      {
        "en": "Which train do you think mays arrive at the platform earlier?",
        "pron": "viç treyn duu yuu tink meyz ıRAYV et dı PLETform ÖRliyır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal yardımcı fiiller ('may') hiçbir zaman '-s' takısı almaz."
      },
      {
        "en": "Which train do you think may arriving at the platform earlier?",
        "pron": "viç treyn duu yuu tink mey ıRAYving et dı PLETform ÖRliyır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'may' yardımcı fiilinden sonra fiil '-ing' almaz."
      },
      {
        "en": "Which train do you think will to arrive at the platform earlier?",
        "pron": "viç treyn duu yuu tink vil tu ıRAYV et dı PLETform ÖRliyır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem 'will' sonrası 'to' gelmez hem de cümle kesinlik değil olasılık ('varabilir') bildirmektedir."
      }
    ],
    "expTR": "Olasılık bildiren 'may' yardımcı fiilinden sonra ana fiil her zaman yalın halde ('arrive') gelir.",
    "expEN": "After the modal of possibility 'may', the main verb always stays in its base form ('arrive').",
    "expUA": "Після модального дієслова можливості 'may' основне дієслово завжди вживається у початковій формі ('arrive')."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Affedersiniz, havaalanı otobüs durağının nerede olduğunu bana söyleyebilir misiniz?",
    "ua": "Ви́бачте, чи не могли́ б ви сказа́ти мені́, де зупи́нка авто́буса до аеропо́рту?",
    "uaPron": "VIbaçte, çı ne mohLI b vı skaZAtı meNİ, de zuPINka avTObusa do aeroPORtu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Excuse me, could you to tell me where the airport bus stop is?",
        "pron": "iksKYUUZ mii, kud yuu tu tel mii veer dı ERport bas stap iz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Excuse me, do you could tell me where the airport bus stop is?",
        "pron": "iksKYUUZ mii, duu yuu kud tel mii veer dı ERport bas stap iz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' ile 'do' yardımcı fiilleri birlikte kullanılmaz."
      },
      {
        "en": "Excuse me, you could tell me where the airport bus stop is?",
        "pron": "iksKYUUZ mii, yuu kud tel mii veer dı ERport bas stap iz",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Excuse me, could you tell me where the airport bus stop is?",
        "pron": "iksKYUUZ mii, kud yuu tel mii veer dı ERport bas stap iz",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Excuse me, could you telling me where the airport bus stop is?",
        "pron": "iksKYUUZ mii, kud yuu TEling mii veer dı ERport bas stap iz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Could you' kalıbından sonra fiil '-ing' almaz, yalın halde ('tell') gelir."
      }
    ],
    "expTR": "Yabancılardan yol veya bilgi isterken 'Could you + V1...?' en kibar ve yaygın soru kalıbıdır.",
    "expEN": "'Could you + V1...?' is the most polite and common structure when asking strangers for directions or information.",
    "expUA": "'Could you + V1...?' — найввічливіша та найпоширеніша конструкція для прохань про допомогу чи інформацію."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "May - İzin İsteme (Asking Permission)",
    "tr": "Pencerenin yanındaki bu boş sandalyeyi alabilir miyim?",
    "ua": "Чи мо́жу я взя́ти цей ві́льний стіле́ць бі́ля вікна́?",
    "uaPron": "çı MOju ya VZYA-tı tsey VİLniy stiLETS Bİlya vikNA",
    "correctIndex": 2,
    "options": [
      {
        "en": "May I to take this empty chair next to the window?",
        "pron": "mey ay tu teyk dis EMPti çeer nekst tu dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'May I' izin kalıbından sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "May I taking this empty chair next to the window?",
        "pron": "mey ay TEYking dis EMPti çeer nekst tu dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'May I' sonrasında fiil '-ing' almaz, yalın halde ('take') kalır."
      },
      {
        "en": "May I take this empty chair next to the window?",
        "pron": "mey ay teyk dis EMPti çeer nekst tu dı VİNdou",
        "tag": "Polite Permission (May)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Do I may take this empty chair next to the window?",
        "pron": "duu ay mey teyk dis EMPti çeer nekst tu dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'May' yardımcı fiili ile 'Do' birlikte kullanılmaz."
      },
      {
        "en": "I may take this empty chair next to the window?",
        "pron": "ay mey teyk dis EMPti çeer nekst tu dı VİNdou",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "İzin sorusu kurarken 'May' yardımcı fiili 'I' öznesinin önüne gelmelidir."
      }
    ],
    "expTR": "Kafe, restoran veya sınıfta nazikçe izin isterken 'May I + V1...?' kalıbı kullanılır.",
    "expEN": "Use 'May I + V1...?' to ask for permission politely in a cafe, restaurant, or classroom.",
    "expUA": "Для ввічливого прохання про дозвіл у кафе, ресторані чи класі вживається 'May I + V1...?'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "might not - Olumsuz İhtimal (Negative Possibility)",
    "tr": "Kafe çok kalabalık; terasta boş bir masa bulamayabiliriz.",
    "ua": "У кафе́ ду́же лю́дно; ми мо́жемо не знайти́ ві́льний сто́лик на тера́сі.",
    "uaPron": "u kaFE DUje LYUDno; mı MOjemo ne znayTI VİLniy STOlık na teRAsi",
    "correctIndex": 4,
    "options": [
      {
        "en": "The cafe is very crowded; we don't might find a free table on the terrace.",
        "pron": "dı keFEY iz VEri KRAUdıd; vii dount mayt faynd ı frii TEYbıl on dı TErıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' olumsuz yapılırken 'don't' kullanılmaz; doğrudan 'might not' şeklinde yapılır."
      },
      {
        "en": "The cafe is very crowded; we might not to find a free table on the terrace.",
        "pron": "dı keFEY iz VEri KRAUdıd; vii mayt nat tu faynd ı frii TEYbıl on dı TErıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might not' sonrasında ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The cafe is very crowded; we might not finding a free table on the terrace.",
        "pron": "dı keFEY iz VEri KRAUdıd; vii mayt nat FAYNding ı frii TEYbıl on dı TErıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might not' sonrasında fiil '-ing' almaz, yalın halde ('find') kalır."
      },
      {
        "en": "The cafe is very crowded; we won't find a free table on the terrace.",
        "pron": "dı keFEY iz VEri KRAUdıd; vii vount faynd ı frii TEYbıl on dı TErıs",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Kesin bir olumsuzluk ('bulamayacağız') yerine ihtimal ('bulamayabiliriz') anlatıldığı için 'might not' kullanılır."
      },
      {
        "en": "The cafe is very crowded; we might not find a free table on the terrace.",
        "pron": "dı keFEY iz VEri KRAUdıd; vii mayt nat faynd ı frii TEYbıl on dı TErıs",
        "tag": "Possibility (might not)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Olumsuz ihtimalleri ifade etmek için 'might not + V1' veya 'may not + V1' yapısı kullanılır.",
    "expEN": "Use 'might not + V1' or 'may not + V1' to express a negative possibility.",
    "expUA": "Для вираження заперечної ймовірності вживається 'might not + V1' або 'may not + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Şimdiki Genel Yetenek (Present Ability)",
    "tr": "Kız kardeşim bugün akşam yemeği pişirebiliyor.",
    "ua": "Моя́ сестра́ мо́же приготува́ти вече́рю сього́дні.",
    "uaPron": "moYA sesTRA MOje prıhotuVAtı veÇEryu syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "My sister cans cook dinner today.",
        "pron": "may SİStır kenz kuk Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "My sister can to cook dinner today.",
        "pron": "may SİStır ken tu kuk Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra gelen fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My sister can cook dinner today.",
        "pron": "may SİStır ken kuk Dİnır tıDEY",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My sister can cooking dinner today.",
        "pron": "may SİStır ken KUking Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' yardımcı fiilinden sonra ana fiil '-ing' almaz, yalın kalır."
      },
      {
        "en": "Does my sister can cook dinner today?",
        "pron": "daz may SİStır ken kuk Dİnır tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: Cümle soru değildir; ayrıca 'can' ile 'does' yardımcı fiilleri birlikte kullanılmaz."
      }
    ],
    "expTR": "Şimdiki zamanda genel bir yapabilme durumunu anlatmak için 'can + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can + base verb (V1)' to express ability in the present.",
    "expUA": "Для вираження вміння чи можливості в теперішньому часі вживається 'can + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (Ability Wh- Question)",
    "tr": "Bugün nereden ekmek satın alabilirsin?",
    "ua": "Де ти мо́жеш купи́ти хліб сього́дні?",
    "uaPron": "de tı MOjeş kuPItı hlib syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Where can you buy bread today?",
        "pron": "veer ken yuu bay bred tıDEY",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "Where do you can buy bread today?",
        "pron": "veer duu yuu ken bay bred tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru yapabilir; önüne 'do' yardımcı fiili eklenmez."
      },
      {
        "en": "Where you can buy bread today?",
        "pron": "veer yuu ken bay bred tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'can' yardımcı fiili 'you' öznesinden önce gelmelidir."
      },
      {
        "en": "Where can you to buy bread today?",
        "pron": "veer ken yuu tu bay bred tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Where can you buying bread today?",
        "pron": "veer ken yuu BAYing bred tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('buy') kullanılır."
      }
    ],
    "expTR": "'can' ile Wh- soruları 'Soru Kelimesi + can + Özne + V1' sırasıyla kurulur.",
    "expEN": "Form Wh- questions with 'can' using 'Question Word + can + Subject + V1'.",
    "expUA": "Спеціальні питання з 'can' будуються за схемою 'Питальне слово + can + Підмет + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Dün kapıyı açmayı başardık.",
    "ua": "Вчо́ра нам вдало́ся відчи́нити две́рі.",
    "uaPron": "VÇOra nam vdaLOsya vidÇInıtı DVErı",
    "correctIndex": 4,
    "options": [
      {
        "en": "We could open the door yesterday.",
        "pron": "vii kud OUpın dı door YEStırdey",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'managed to' kullanılır."
      },
      {
        "en": "We managed open the door yesterday.",
        "pron": "vii MEnicd OUpın dı door YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "We was able to open the door.",
        "pron": "vii vaz EYbıl tu OUpın dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: Çoğul 'We' öznesi ile 'was' değil 'were' yardımcı fiili kullanılır."
      },
      {
        "en": "We managed to opened the door yesterday.",
        "pron": "vii MEnicd tu OUpınd dı door YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'managed to' yapısından sonra gelen fiil '-ed' almaz, yalın halde ('open') kalır."
      },
      {
        "en": "We managed to open the door yesterday.",
        "pron": "vii MEnicd tu OUpın dı door YEStırdey",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte belirli bir durumu çabayla başarmayı anlatmak için olumlu cümlede 'managed to + V1' kullanılır.",
    "expEN": "Use 'managed to + V1' in positive sentences to express a single specific past achievement.",
    "expUA": "У стверджувальних реченнях для опису конкретного досягнення в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Günlük İhtimal (Possibility)",
    "tr": "Çocuk evde uyuyabilir.",
    "ua": "Дити́на мо́же спа́ти вдо́ма.",
    "uaPron": "dıTIna MOje SPAtı VDOma",
    "correctIndex": 1,
    "options": [
      {
        "en": "The child might to sleep at home.",
        "pron": "dı çayld mayt tu sliip et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The child might sleep at home.",
        "pron": "dı çayld mayt sliip et houm",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "The child mights sleep at home.",
        "pron": "dı çayld mayts sliip et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "The child will sleep at home.",
        "pron": "dı çayld vil sliip et houm",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir durum ('uyuyacak') yerine ihtimal ('uyuyabilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "The child might sleeping at home.",
        "pron": "dı çayld mayt SLİİping et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali ifade etmek için 'might + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "May - Nazik İzin İsteme (Polite Permission)",
    "tr": "Pencereyi açabilir miyim?",
    "ua": "Чи мо́жу я відчи́нити вікно́?",
    "uaPron": "çı MOju ya vidÇInıtı vikNO",
    "correctIndex": 3,
    "options": [
      {
        "en": "May I to open the window?",
        "pron": "mey ay tu OUpın dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'May I' izin kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do I may open the window?",
        "pron": "duu ay mey OUpın dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'May' yardımcı fiili ile 'Do' birlikte kullanılmaz."
      },
      {
        "en": "I may open the window?",
        "pron": "ay mey OUpın dı VİNdou",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: İzin sorusu kurarken 'May' yardımcı fiili 'I' öznesinin başında yer almalıdır."
      },
      {
        "en": "May I open the window?",
        "pron": "mey ay OUpın dı VİNdou",
        "tag": "Polite Permission (May)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "May I opening the window?",
        "pron": "mey ay OUpıning dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'May I' sonrasında fiil '-ing' almaz, yalın halde ('open') kalır."
      }
    ],
    "expTR": "Nazikçe izin isterken 'May I + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'May I + base verb (V1)?' to ask for permission politely.",
    "expUA": "Для ввічливого прохання про дозвіл вживається 'May I + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "could - Geçmiş Genel Yetenek (Past General Ability)",
    "tr": "Babam dün işe yürüyebiliyordu.",
    "ua": "Мій ба́тько міг іти́ на робо́ту вчо́ра.",
    "uaPron": "miy BATko mih iTI na roBOtu VÇOra",
    "correctIndex": 3,
    "options": [
      {
        "en": "My father can walk to work yesterday.",
        "pron": "may FAdır ken vok tu vörk YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Hatası: 'yesterday' (dün) geçmiş zaman bildirdiği için şimdiki zaman 'can' yerine 'could' kullanılır."
      },
      {
        "en": "My father could to walk to work yesterday.",
        "pron": "may FAdır kud tu vok tu vörk YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My father could walked to work yesterday.",
        "pron": "may FAdır kud vokt tu vörk YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' zaten geçmiş zaman anlamı taşır; fiil '-ed' almaz, yalın ('walk') kalır."
      },
      {
        "en": "My father could walk to work yesterday.",
        "pron": "may FAdır kud vok tu vörk YEStırdey",
        "tag": "General Ability (could)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My father did could walk to work yesterday.",
        "pron": "may FAdır did kud vok tu vörk YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'did' hiçbir zaman yan yana kullanılmaz."
      }
    ],
    "expTR": "Geçmişte bir eylemi yapabilme durumunu anlatmak için 'could + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express ability in the past.",
    "expUA": "Для вираження можливості чи вміння в минулому вживається 'could + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can't - Olumsuz Şimdiki Yetenek (Negative Ability)",
    "tr": "Öğrenci bugün kitabı okuyamıyor.",
    "ua": "У́чень не мо́же чита́ти кни́гу сього́дні.",
    "uaPron": "Uçen ne MOje çıTAtı KNIhu syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "The student doesn't can read the book today.",
        "pron": "dı STYUUdınt DAzınt ken riid dı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' olumsuz yapılırken 'doesn't' kullanılmaz; doğrudan 'can't' yapılır."
      },
      {
        "en": "The student can't read the book today.",
        "pron": "dı STYUUdınt kent riid dı buk tıDEY",
        "tag": "General Ability (can't)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "The student can't to read the book today.",
        "pron": "dı STYUUdınt kent tu riid dı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' sonrasında ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "The student can't reads the book today.",
        "pron": "dı STYUUdınt kent riidz dı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' yardımcı fiilinden sonra gelen fiil '-s' takısı almaz."
      },
      {
        "en": "The student couldn't read the book today.",
        "pron": "dı STYUUdınt KUdınt riid dı buk tıDEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Hatası: 'today' (bugün) şimdiki zaman bildirdiği için geçmiş zaman 'couldn't' yerine 'can't' gerekir."
      }
    ],
    "expTR": "Şimdiki zamanda bir işi yapamamayı anlatmak için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' to express inability in the present.",
    "expUA": "Для вираження неможливості зробити щось у теперішньому часі вживається 'can't + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Arkadaşım arabayı yıkamayı başardı.",
    "ua": "Мій друг зміг поми́ти маши́ну.",
    "uaPron": "miy druh zmih poMItı maŞInu",
    "correctIndex": 4,
    "options": [
      {
        "en": "My friend could wash the car.",
        "pron": "may frend kud voş dı kar",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Tek seferlik somut bir başarıda olumlu cümlede 'could' yerine 'managed to' tercih edilir."
      },
      {
        "en": "My friend managed wash the car.",
        "pron": "may frend MEnicd voş dı kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My friend were able to wash the car.",
        "pron": "may frend vöör EYbıl tu voş dı kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'My friend' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "My friend managed to washed the car.",
        "pron": "may frend MEnicd tu voşt dı kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'managed to' yapısından sonra gelen ana fiil '-ed' almaz, yalın halde ('wash') kalır."
      },
      {
        "en": "My friend managed to wash the car.",
        "pron": "may frend MEnicd tu voş dı kar",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte belirli bir işi çabayla başarmayı anlatmak için olumlu cümlede 'managed to + V1' kullanılır.",
    "expEN": "Use 'managed to + V1' in positive sentences to express a single specific achievement.",
    "expUA": "У стверджувальних реченнях для опису конкретного досягнення в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "may - Günlük İhtimal (Possibility)",
    "tr": "Onlar parkta yürüyebilirler.",
    "ua": "Вони́ мо́жуть гуля́ти в па́рку.",
    "uaPron": "voNI MOjut huLYAtı v PARku",
    "correctIndex": 0,
    "options": [
      {
        "en": "They may walk in the park.",
        "pron": "dey mey vok in dı park",
        "tag": "Possibility (may)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "They may to walk in the park.",
        "pron": "dey mey tu vok in dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "They mays walk in the park.",
        "pron": "dey meyz vok in dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "They will walk in the park.",
        "pron": "dey vil vok in dı park",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('yürüyecekler') yerine ihtimal ('yürüyebilirler') anlatıldığı için 'may' kullanılır."
      },
      {
        "en": "They may walking in the park.",
        "pron": "dey mey VOking in dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Gelecek veya şimdiki zamandaki olasılıkları ifade etmek için 'may + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express possibility.",
    "expUA": "Для вираження можливості чи ймовірності вживається 'may + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Masayı temizleyebilir misin?",
    "ua": "Чи не міг би ти прибра́ти стіл?",
    "uaPron": "çı ne mih bı tı prıBRAtı stil",
    "correctIndex": 2,
    "options": [
      {
        "en": "Could you to clean the table?",
        "pron": "kud yuu tu kliin dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could clean the table?",
        "pron": "duu yuu kud kliin dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' birlikte kullanılmaz."
      },
      {
        "en": "Could you clean the table?",
        "pron": "kud yuu kliin dı TEYbıl",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "You could clean the table?",
        "pron": "yuu kud kliin dı TEYbıl",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you cleaning the table?",
        "pron": "kud yuu KLİİning dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('clean') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Şimdiki Genel Yetenek (Present Ability)",
    "tr": "Öğretmen bu kalemle yazabiliyor.",
    "ua": "Учи́тель мо́же писа́ти ціє́ю ру́чкою.",
    "uaPron": "uÇItel MOje pıSAtı tsiYEyu RUÇkoyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The teacher cans write with this pen.",
        "pron": "dı Tİİçır kenz rayt vit dis pen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "The teacher can write with this pen.",
        "pron": "dı Tİİçır ken rayt vit dis pen",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "The teacher can to write with this pen.",
        "pron": "dı Tİİçır ken tu rayt vit dis pen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The teacher can writing with this pen.",
        "pron": "dı Tİİçır ken RAYting vit dis pen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('write') kalır."
      },
      {
        "en": "Does the teacher can write with this pen?",
        "pron": "daz dı Tİİçır ken rayt vit dis pen",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: Cümle soru değildir; ayrıca 'can' ile 'does' yardımcı fiilleri birlikte kullanılmaz."
      }
    ],
    "expTR": "Şimdiki zamanda bir eylemi yapabilme durumunu anlatmak için 'can + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can + base verb (V1)' to express ability in the present.",
    "expUA": "Для вираження можливості чи вміння в теперішньому часі вживається 'can + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (Ability Wh- Question)",
    "tr": "Bugün ne zaman uyanabilirsin?",
    "ua": "Коли́ ти мо́жеш проки́нутися сього́дні?",
    "uaPron": "koLI tı MOjeş proKInutısya syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "When do you can wake up today?",
        "pron": "ven duu yuu ken veyk ap tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru kurabilir; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "When you can wake up today?",
        "pron": "ven yuu ken veyk ap tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'can' yardımcı fiili 'you' öznesinden önce gelmelidir."
      },
      {
        "en": "When can you to wake up today?",
        "pron": "ven ken yuu tu veyk ap tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "When can you waking up today?",
        "pron": "ven ken yuu VEYking ap tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('wake up') kullanılır."
      },
      {
        "en": "When can you wake up today?",
        "pron": "ven ken yuu veyk ap tıDEY",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "'can' ile zaman sorusu kurarken 'When + can + Özne + V1' sırası kullanılır.",
    "expEN": "Form time questions with 'can' using 'When + can + Subject + V1'.",
    "expUA": "Питання про час із 'can' будуються за схемою 'When + can + Підмет + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Annem parayı ödemeyi başardı.",
    "ua": "Мої́й ма́мі вдало́ся заплати́ти гро́ші.",
    "uaPron": "moYİY MAmi vdaLOsya zaplaTItı HROşi",
    "correctIndex": 0,
    "options": [
      {
        "en": "My mother managed to pay the money.",
        "pron": "may MAdır MEnicd tu pey dı MAni",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "My mother could pay the money.",
        "pron": "may MAdır kud pey dı MAni",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Tek seferlik somut bir ödeme başarısında olumlu cümlede 'could' yerine 'managed to' kullanılır."
      },
      {
        "en": "My mother managed pay the money.",
        "pron": "may MAdır MEnicd pey dı MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My mother were able to pay it.",
        "pron": "may MAdır vöör EYbıl tu pey it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'My mother' tekil özne olduğu için 'were' değil 'was' yardımcı fiili kullanılır."
      },
      {
        "en": "My mother managed to paid the money.",
        "pron": "may MAdır MEnicd tu peyd dı MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'managed to' yapısından sonra gelen ana fiil geçmiş zaman ('paid') değil yalın ('pay') olmalıdır."
      }
    ],
    "expTR": "Geçmişte belirli bir işi çabayla başarmayı anlatmak için olumlu cümlede 'managed to + V1' kullanılır.",
    "expEN": "Use 'managed to + V1' in positive sentences to express a single specific achievement.",
    "expUA": "У стверджувальних реченнях для опису конкретного досягнення в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Günlük İhtimal (Possibility)",
    "tr": "Doktor hastanede çalışabilir.",
    "ua": "Лі́кар мо́же працюва́ти в ліка́рні.",
    "uaPron": "Lİkar MOje pratsyuVAtı v liKARni",
    "correctIndex": 3,
    "options": [
      {
        "en": "The doctor might to work at the hospital.",
        "pron": "dı DAKtır mayt tu vörk et dı HASpıtıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The doctor mights work at the hospital.",
        "pron": "dı DAKtır mayts vörk et dı HASpıtıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "The doctor will work at the hospital.",
        "pron": "dı DAKtır vil vörk et dı HASpıtıl",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('çalışacak') yerine ihtimal ('çalışabilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "The doctor might work at the hospital.",
        "pron": "dı DAKtır mayt vörk et dı HASpıtıl",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "The doctor might working at the hospital.",
        "pron": "dı DAKtır mayt VÖRking et dı HASpıtıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir olasılığı ifade etmek için 'might + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "May - Nazik İzin İsteme (Polite Permission)",
    "tr": "Odaya oturabilir miyim?",
    "ua": "Чи мо́жу я сі́сти в кімна́ті?",
    "uaPron": "çı MOju ya SİStı v kimNAti",
    "correctIndex": 2,
    "options": [
      {
        "en": "May I to sit in the room?",
        "pron": "mey ay tu sit in dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'May I' izin kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do I may sit in the room?",
        "pron": "duu ay mey sit in dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'May' yardımcı fiili ile 'Do' birlikte kullanılmaz."
      },
      {
        "en": "May I sit in the room?",
        "pron": "mey ay sit in dı ruum",
        "tag": "Polite Permission (May)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "I may sit in the room?",
        "pron": "ay mey sit in dı ruum",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: İzin sorusu kurarken 'May' yardımcı fiili 'I' öznesinin başında yer almalıdır."
      },
      {
        "en": "May I sitting in the room?",
        "pron": "mey ay Sİting in dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'May I' sonrasında ana fiil '-ing' almaz, yalın halde ('sit') kalır."
      }
    ],
    "expTR": "Nazikçe izin isterken 'May I + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'May I + base verb (V1)?' to ask for permission politely.",
    "expUA": "Для ввічливого прохання про дозвіл вживається 'May I + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (Who + can)",
    "tr": "Okulda erkek kardeşime kim yardım edebilir?",
    "ua": "Хто мо́же допомогти́ моє́му бра́тові в шко́лі?",
    "uaPron": "hto MOje dopomohTI moYEmu BRAto-vi v ŞKOli",
    "correctIndex": 2,
    "options": [
      {
        "en": "Who does can help my brother at school?",
        "pron": "huu daz ken help may BRAdır et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru kurabilir; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Who can to help my brother at school?",
        "pron": "huu ken tu help may BRAdır et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who can help my brother at school?",
        "pron": "huu ken help may BRAdır et skuul",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "Who cans help my brother at school?",
        "pron": "huu kenz help may BRAdır et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' yardımcı fiili hiçbir zaman '-s' takısı almaz."
      },
      {
        "en": "Who can helping my brother at school?",
        "pron": "huu ken HELping may BRAdır et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('help') kullanılır."
      }
    ],
    "expTR": "Özne sorusu ('Who') ile yapabilme anlamı sorulurken 'Who + can + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "When asking a subject question about ability with 'Who', use 'Who + can + base verb (V1)?'.",
    "expUA": "Коли ставиться питання до підмета про можливість за допомогою 'Who', вживається 'Who + can + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Onlar bugün gelebilecekler.",
    "ua": "Вони́ змо́жуть прийти́ сього́дні.",
    "uaPron": "voNI ZMOjut prıyTI syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "They will can come today.",
        "pron": "dey vil ken kam tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "They will able to come today.",
        "pron": "dey vil EYbıl tu kam tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "They will be able come today.",
        "pron": "dey vil bii EYbıl kam tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur."
      },
      {
        "en": "They will be able to coming today.",
        "pron": "dey vil bii EYbıl tu KAming tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'will be able to' kalıbından sonra fiil '-ing' almaz, yalın halde ('come') kalır."
      },
      {
        "en": "They will be able to come today.",
        "pron": "dey vil bii EYbıl tu kam tıDEY",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Gelecekte bir eylemi yapabilme imkânını anlatmak için 'will can' yerine 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "Use 'will be able to + V1' (never 'will can') to express future ability or possibility.",
    "expUA": "Для вираження можливості в майбутньому вживається 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Erkek kardeşim eve koşmayı başardı (koşabildi).",
    "ua": "Мій брат зміг добі́гти додо́му.",
    "uaPron": "miy brat zmih doBİHtı doDOmu",
    "correctIndex": 0,
    "options": [
      {
        "en": "My brother was able to run home.",
        "pron": "may BRAdır vaz EYbıl tu ran houm",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "My brother could run home.",
        "pron": "may BRAdır kud ran houm",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Tek seferlik somut bir başarıda olumlu cümlede 'could' yerine 'was able to' tercih edilir."
      },
      {
        "en": "My brother were able to run home.",
        "pron": "may BRAdır vöör EYbıl tu ran houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'My brother' tekil özne olduğu için 'were' değil 'was' kullanılır."
      },
      {
        "en": "My brother was able run home.",
        "pron": "may BRAdır vaz EYbıl ran houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'was able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My brother was able to ran home.",
        "pron": "may BRAdır vaz EYbıl tu ren houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'was able to' kalıbından sonra fiilin 2. hâli ('ran') değil yalın hâli ('run') kullanılır."
      }
    ],
    "expTR": "Tekil öznelerle geçmişte tek seferlik bir durumu başarmayı anlatmak için 'was able to + V1' kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' to describe a specific past achievement.",
    "expUA": "З підметами в однині для опису конкретного досягнення в минулому вживається 'was able to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "might not - Olumsuz İhtimal (Negative Possibility)",
    "tr": "Bugün kahve içmeyebiliriz.",
    "ua": "Ми мо́жемо не пи́ти ка́ву сього́дні.",
    "uaPron": "mı MOjemo ne PItı KAvu syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "We don't might drink coffee today.",
        "pron": "vii dount mayt drink KAfi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' olumsuz yapılırken 'don't' kullanılmaz; doğrudan 'might not' yapılır."
      },
      {
        "en": "We might not to drink coffee today.",
        "pron": "vii mayt nat tu drink KAfi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might not' sonrasında ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "We won't drink coffee today.",
        "pron": "vii vount drink KAfi tıDEY",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir karar ('içmeyeceğiz') yerine ihtimal ('içmeyebiliriz') anlatıldığı için 'might not' kullanılır."
      },
      {
        "en": "We might not drink coffee today.",
        "pron": "vii mayt nat drink KAfi tıDEY",
        "tag": "Possibility (might not)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "We might not drinking coffee today.",
        "pron": "vii mayt nat DRİNking KAfi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might not' sonrasında fiil '-ing' almaz, yalın halde ('drink') kalır."
      }
    ],
    "expTR": "Olumsuz bir ihtimali ifade etmek için 'might not + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'might not + base verb (V1)' to express a negative possibility.",
    "expUA": "Для вираження заперечної ймовірності вживається 'might not + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Mutfak kapısını kapatabilir misin?",
    "ua": "Чи не міг би ти зачини́ти две́рі ку́хні?",
    "uaPron": "çı ne mih bı tı zaçıNItı DVErı KUHni",
    "correctIndex": 1,
    "options": [
      {
        "en": "Could you to close the kitchen door?",
        "pron": "kud yuu tu klouz dı Kİçın door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Could you close the kitchen door?",
        "pron": "kud yuu klouz dı Kİçın door",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Do you could close the kitchen door?",
        "pron": "duu yuu kud klouz dı Kİçın door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' birlikte kullanılmaz."
      },
      {
        "en": "You could close the kitchen door?",
        "pron": "yuu kud klouz dı Kİçın door",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you closing the kitchen door?",
        "pron": "kud yuu KLOUzing dı Kİçın door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('close') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Şimdiki Genel Yetenek (Present Ability)",
    "tr": "Arkadaşım bugün sınıfta konuşabiliyor.",
    "ua": "Мій друг мо́же говори́ти в кла́сі сього́дні.",
    "uaPron": "miy druh MOje hovoRItı v KLAsi syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "My friend cans speak in class today.",
        "pron": "may frend kenz spiik in kles tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "My friend can to speak in class today.",
        "pron": "may frend ken tu spiik in kles tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My friend can speaking in class today.",
        "pron": "may frend ken SPİİking in kles tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('speak') kalır."
      },
      {
        "en": "Does my friend can speak in class today?",
        "pron": "daz may frend ken spiik in kles tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: Cümle soru değildir; ayrıca 'can' ile 'does' yardımcı fiilleri birlikte kullanılmaz."
      },
      {
        "en": "My friend can speak in class today.",
        "pron": "may frend ken spiik in kles tıDEY",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Şimdiki zamanda bir eylemi yapabilme durumunu anlatmak için 'can + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'can + base verb (V1)' to express ability in the present.",
    "expUA": "Для вираження можливості чи вміння в теперішньому часі вживається 'can + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (What + can)",
    "tr": "Kedi bugün ne yiyebilir?",
    "ua": "Що кіт мо́же ї́сти сього́дні?",
    "uaPron": "şço kit MOje YİStı syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "What does the cat can eat today?",
        "pron": "vat daz dı ket ken iit tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru kurabilir; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "What can the cat eat today?",
        "pron": "vat ken dı ket iit tıDEY",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "What the cat can eat today?",
        "pron": "vat dı ket ken iit tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'can' yardımcı fiili 'the cat' öznesinden önce yer almalıdır."
      },
      {
        "en": "What can the cat to eat today?",
        "pron": "vat ken dı ket tu iit tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "What can the cat eats today?",
        "pron": "vat ken dı ket iits tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında ana fiil '-s' takısı almaz, yalın ('eat') kalır."
      }
    ],
    "expTR": "'can' ile nesne sorusu kurarken 'What + can + Özne + yalın fiil (V1)?' sırası kullanılır.",
    "expEN": "Form object questions with 'can' using 'What + can + Subject + base verb (V1)?'.",
    "expUA": "Питання до додатка з 'can' будуються за схемою 'What + can + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Doktor dün aramayı başardı (arayabildi).",
    "ua": "Лі́кар зміг зателефонува́ти вчо́ра.",
    "uaPron": "Lİkar zmih zatelefonuVAtı VÇOra",
    "correctIndex": 3,
    "options": [
      {
        "en": "The doctor could call yesterday.",
        "pron": "dı DAKtır kud kool YEStırdey",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Tek seferlik somut bir başarıda olumlu cümlede 'could' yerine 'was able to' tercih edilir."
      },
      {
        "en": "The doctor were able to call yesterday.",
        "pron": "dı DAKtır vöör EYbıl tu kool YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'The doctor' tekil özne olduğu için 'were' değil 'was' kullanılır."
      },
      {
        "en": "The doctor was able call yesterday.",
        "pron": "dı DAKtır vaz EYbıl kool YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'was able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The doctor was able to call yesterday.",
        "pron": "dı DAKtır vaz EYbıl tu kool YEStırdey",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "The doctor was able to called yesterday.",
        "pron": "dı DAKtır vaz EYbıl tu koold YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'was able to' kalıbından sonra ana fiil '-ed' almaz, yalın halde ('call') kalır."
      }
    ],
    "expTR": "Tekil öznelerle geçmişte tek seferlik bir durumu başarmayı anlatmak için 'was able to + V1' kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' to describe a specific past achievement.",
    "expUA": "З підметами в однині для опису конкретного досягнення в минулому вживається 'was able to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "may - Günlük İhtimal (Possibility)",
    "tr": "Bugün mağazada bekleyebiliriz.",
    "ua": "Ми мо́жемо почека́ти в магази́ні сього́дні.",
    "uaPron": "mı MOjemo poçeKAtı v mahaZİni syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "We may wait at the store today.",
        "pron": "vii mey veyt et dı stoor tıDEY",
        "tag": "Possibility (may)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "We may to wait at the store today.",
        "pron": "vii mey tu veyt et dı stoor tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "We mays wait at the store today.",
        "pron": "vii meyz veyt et dı stoor tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "We will wait at the store today.",
        "pron": "vii vil veyt et dı stoor tıDEY",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('bekleyeceğiz') yerine ihtimal ('bekleyebiliriz') anlatıldığı için 'may' kullanılır."
      },
      {
        "en": "We may waiting at the store today.",
        "pron": "vii mey VEYting et dı stoor tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Gelecek veya şimdiki zamandaki olasılıkları ifade etmek için 'may + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express possibility.",
    "expUA": "Для вираження можливості чи ймовірності вживається 'may + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Bugün köpeğe göz kulak olabilir misin?",
    "ua": "Чи не міг би ти подиви́тися за соба́кою сього́дні?",
    "uaPron": "çı ne mih bı tı podıVItısya za soBAkoyu syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Could you to watch the dog today?",
        "pron": "kud yuu tu voç dı dog tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could watch the dog today?",
        "pron": "duu yuu kud voç dı dog tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' birlikte kullanılmaz."
      },
      {
        "en": "Could you watch the dog today?",
        "pron": "kud yuu voç dı dog tıDEY",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "You could watch the dog today?",
        "pron": "yuu kud voç dı dog tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you watching the dog today?",
        "pron": "kud yuu VOçing dı dog tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('watch') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "could - Geçmiş Genel Yetenek (Past General Ability)",
    "tr": "O dün otobüsü görebiliyordu.",
    "ua": "Він міг ба́чити авто́бус учо́ра.",
    "uaPron": "vin mih BAçıtı avTObus uÇOra",
    "correctIndex": 3,
    "options": [
      {
        "en": "He can see the bus yesterday.",
        "pron": "hii ken sii dı bas YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Hatası: 'yesterday' (dün) geçmiş zaman bildirdiği için şimdiki zaman 'can' yerine 'could' kullanılır."
      },
      {
        "en": "He could to see the bus yesterday.",
        "pron": "hii kud tu sii dı bas YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "He could saw the bus yesterday.",
        "pron": "hii kud soo dı bas YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' zaten geçmiş zaman anlamı taşır; fiilin 2. hâli ('saw') değil yalın hâli ('see') kullanılır."
      },
      {
        "en": "He could see the bus yesterday.",
        "pron": "hii kud sii dı bas YEStırdey",
        "tag": "General Ability (could)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "He did could see the bus yesterday.",
        "pron": "hii did kud sii dı bas YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'did' hiçbir zaman yan yana kullanılmaz."
      }
    ],
    "expTR": "Geçmişte bir şeyi yapabilme veya görebilme durumunu anlatmak için 'could + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express ability in the past.",
    "expUA": "Для вираження можливості чи здатності в минулому вживається 'could + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (Where + can)",
    "tr": "Onlar bugün nerede ders çalışabilirler?",
    "ua": "Де вони́ мо́жуть вчи́тися сього́дні?",
    "uaPron": "de voNI MOjut VÇItısya syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Where can they study today?",
        "pron": "veer ken dey STAdi tıDEY",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "Where do they can study today?",
        "pron": "veer duu dey ken STAdi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru kurabilir; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "Where they can study today?",
        "pron": "veer dey ken STAdi tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'can' yardımcı fiili 'they' öznesinden önce yer almalıdır."
      },
      {
        "en": "Where can they to study today?",
        "pron": "veer ken dey tu STAdi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Where can they studying today?",
        "pron": "veer ken dey STAdi-ing tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('study') kullanılır."
      }
    ],
    "expTR": "'can' ile yer sorusu kurarken 'Where + can + Özne + yalın fiil (V1)?' sırası kullanılır.",
    "expEN": "Form place questions with 'can' using 'Where + can + Subject + base verb (V1)?'.",
    "expUA": "Питання про місце з 'can' будуються за схемою 'Where + can + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Kız kardeşim odayı temizlemeyi başardı.",
    "ua": "Мої́й сестрі́ вдало́ся прибра́ти кімна́ту.",
    "uaPron": "moYİY sesTRİ vdaLOsya prıBRAtı kimNAtu",
    "correctIndex": 2,
    "options": [
      {
        "en": "My sister could clean the room.",
        "pron": "may SİStır kud kliin dı ruum",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Tek seferlik somut bir başarıda olumlu cümlede 'could' yerine 'managed to' tercih edilir."
      },
      {
        "en": "My sister managed clean the room.",
        "pron": "may SİStır MEnicd kliin dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My sister managed to clean the room.",
        "pron": "may SİStır MEnicd tu kliin dı ruum",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "My sister were able to clean it.",
        "pron": "may SİStır vöör EYbıl tu kliin it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'My sister' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "My sister managed to cleaned the room.",
        "pron": "may SİStır MEnicd tu kliind dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'managed to' yapısından sonra gelen ana fiil '-ed' almaz, yalın halde ('clean') kalır."
      }
    ],
    "expTR": "Geçmişte belirli bir işi çabayla başarmayı anlatmak için olumlu cümlede 'managed to + V1' kullanılır.",
    "expEN": "Use 'managed to + V1' in positive sentences to express a single specific achievement.",
    "expUA": "У стверджувальних реченнях для опису конкретного досягнення в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Günlük İhtimal (Possibility)",
    "tr": "Biz bu şehirde yaşayabiliriz.",
    "ua": "Ми мо́жемо жи́ти в цьо́му мі́сті.",
    "uaPron": "mı MOjemo JItı v TSYOmu MİSti",
    "correctIndex": 4,
    "options": [
      {
        "en": "We might to live in this city.",
        "pron": "vii mayt tu liv in dis Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "We mights live in this city.",
        "pron": "vii mayts liv in dis Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "We will live in this city.",
        "pron": "vii vil liv in dis Sİti",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('yaşayacağız') yerine ihtimal ('yaşayabiliriz') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "We might living in this city.",
        "pron": "vii mayt Lİving in dis Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      },
      {
        "en": "We might live in this city.",
        "pron": "vii mayt liv in dis Sİti",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali ifade etmek için 'might + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Öğretmeni dinleyebilir misin?",
    "ua": "Чи не міг би ти послу́хати вчи́теля?",
    "uaPron": "çı ne mih bı tı posLUhatı VÇItelya",
    "correctIndex": 1,
    "options": [
      {
        "en": "Could you to listen to the teacher?",
        "pron": "kud yuu tu Lİsın tu dı Tİİçır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Could you listen to the teacher?",
        "pron": "kud yuu Lİsın tu dı Tİİçır",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Do you could listen to the teacher?",
        "pron": "duu yuu kud Lİsın tu dı Tİİçır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' birlikte kullanılmaz."
      },
      {
        "en": "You could listen to the teacher?",
        "pron": "yuu kud Lİsın tu dı Tİİçır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you listening to the teacher?",
        "pron": "kud yuu Lİsıning tu dı Tİİçır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('listen') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Şimdiki Genel Yetenek (Present Ability)",
    "tr": "Çocuk parkta oynayabiliyor.",
    "ua": "Дити́на мо́же гра́тися в па́рку.",
    "uaPron": "dıTIna MOje HRAtısya v PARku",
    "correctIndex": 2,
    "options": [
      {
        "en": "The child cans play in the park.",
        "pron": "dı çayld kenz pley in dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "The child can to play in the park.",
        "pron": "dı çayld ken tu pley in dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The child can play in the park.",
        "pron": "dı çayld ken pley in dı park",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "The child can playing in the park.",
        "pron": "dı çayld ken PLEYing in dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('play') kalır."
      },
      {
        "en": "Does the child can play in the park?",
        "pron": "daz dı çayld ken pley in dı park",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: Cümle soru değildir; ayrıca 'can' ile 'does' yardımcı fiilleri birlikte kullanılmaz."
      }
    ],
    "expTR": "Şimdiki zamanda genel bir yapabilme durumunu anlatmak için 'can + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'can + base verb (V1)' to express ability in the present.",
    "expUA": "Для вираження можливості чи вміння в теперішньому часі вживається 'can + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "O eve gidebilecek.",
    "ua": "Вона́ змо́же піти́ додо́му.",
    "uaPron": "voNA ZMOje piTI doDOmu",
    "correctIndex": 4,
    "options": [
      {
        "en": "She will can go home.",
        "pron": "şii vil ken gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "She will able to go home.",
        "pron": "şii vil EYbıl tu gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "She will be able go home.",
        "pron": "şii vil bii EYbıl gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur."
      },
      {
        "en": "She will be able to going home.",
        "pron": "şii vil bii EYbıl tu GOUing houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'will be able to' kalıbından sonra fiil '-ing' almaz, yalın halde ('go') kalır."
      },
      {
        "en": "She will be able to go home.",
        "pron": "şii vil bii EYbıl tu gou houm",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Gelecekte bir eylemi yapabilme imkânını anlatmak için 'will can' yerine 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "Use 'will be able to + V1' (never 'will can') to express future ability or possibility.",
    "expUA": "Для вираження можливості в майбутньому вживається 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Arkadaşım bir telefon satın almayı başardı.",
    "ua": "Мій друг зміг купи́ти телефо́н.",
    "uaPron": "miy druh zmih kuPItı teleFON",
    "correctIndex": 1,
    "options": [
      {
        "en": "My friend could buy a phone.",
        "pron": "may frend kud bay ı foun",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Tek seferlik somut bir başarıda olumlu cümlede 'could' yerine 'managed to' tercih edilir."
      },
      {
        "en": "My friend managed to buy a phone.",
        "pron": "may frend MEnicd tu bay ı foun",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "My friend managed buy a phone.",
        "pron": "may frend MEnicd bay ı foun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My friend were able to buy it.",
        "pron": "may frend vöör EYbıl tu bay it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'My friend' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "My friend managed to bought a phone.",
        "pron": "may frend MEnicd tu boot ı foun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'managed to' yapısından sonra gelen ana fiil 2. hâlde ('bought') değil yalın ('buy') olmalıdır."
      }
    ],
    "expTR": "Geçmişte belirli bir işi çabayla başarmayı anlatmak için olumlu cümlede 'managed to + V1' kullanılır.",
    "expEN": "Use 'managed to + V1' in positive sentences to express a single specific achievement.",
    "expUA": "У стверджувальних реченнях для опису конкретного досягнення в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "may - Günlük İhtimal (Possibility)",
    "tr": "Annem bugün çay içebilir.",
    "ua": "Моя́ ма́ма мо́же пи́ти чай сього́дні.",
    "uaPron": "moYA MAma MOje PItı çay syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My mother may drink tea today.",
        "pron": "may MAdır mey drink tii tıDEY",
        "tag": "Possibility (may)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "My mother may to drink tea today.",
        "pron": "may MAdır mey tu drink tii tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My mother mays drink tea today.",
        "pron": "may MAdır meyz drink tii tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "My mother will drink tea today.",
        "pron": "may MAdır vil drink tii tıDEY",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('içecek') yerine ihtimal ('içebilir') anlatıldığı için 'may' kullanılır."
      },
      {
        "en": "My mother may drinking tea today.",
        "pron": "may MAdır mey DRİNking tii tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Gelecek veya şimdiki zamandaki olasılıkları ifade etmek için 'may + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express possibility.",
    "expUA": "Для вираження можливості чи ймовірності вживається 'may + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Arabada bekleyebilir misin?",
    "ua": "Чи не міг би ти почека́ти в маши́ні?",
    "uaPron": "çı ne mih bı tı poçeKAtı v maŞİni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Could you to wait in the car?",
        "pron": "kud yuu tu veyt in dı kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could wait in the car?",
        "pron": "duu yuu kud veyt in dı kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' birlikte kullanılmaz."
      },
      {
        "en": "You could wait in the car?",
        "pron": "yuu kud veyt in dı kar",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you wait in the car?",
        "pron": "kud yuu veyt in dı kar",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Could you waiting in the car?",
        "pron": "kud yuu VEYting in dı kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('wait') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "could - Geçmiş Genel Yetenek (Past General Ability)",
    "tr": "Onlar dün parkta hızlı koşabiliyorlardı.",
    "ua": "Вони́ могли́ шви́дко бі́гати в па́рку вчо́ра.",
    "uaPron": "voNI mohLI ŞVIDko Bİhatı v PARku VÇOra",
    "correctIndex": 0,
    "options": [
      {
        "en": "They could run fast in the park yesterday.",
        "pron": "dey kud ran fast in dı park YEStırdey",
        "tag": "General Ability (could)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "They can run fast in the park yesterday.",
        "pron": "dey ken ran fast in dı park YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Hatası: 'yesterday' (dün) geçmiş zaman bildirdiği için şimdiki zaman 'can' yerine 'could' kullanılır."
      },
      {
        "en": "They could to run fast in the park yesterday.",
        "pron": "dey kud tu ran fast in dı park YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "They could ran fast in the park yesterday.",
        "pron": "dey kud ren fast in dı park YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' zaten geçmiş zaman anlamı taşır; fiilin 2. hâli ('ran') değil yalın hâli ('run') kullanılır."
      },
      {
        "en": "They did could run fast in the park yesterday.",
        "pron": "dey did kud ran fast in dı park YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'did' hiçbir zaman yan yana kullanılmaz."
      }
    ],
    "expTR": "Geçmişte bir eylemi yapabilme durumunu anlatmak için 'could + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express ability in the past.",
    "expUA": "Для вираження можливості чи вміння в минулому вживається 'could + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Biz bugün akşam yemeğini pişirebileceğiz.",
    "ua": "Ми змо́жемо приготува́ти вече́рю сього́дні.",
    "uaPron": "mı ZMOjemo prıhotuVAtı veÇEryu syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "We will can cook dinner today.",
        "pron": "vii vil ken kuk Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "We will able to cook dinner today.",
        "pron": "vii vil EYbıl tu kuk Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "We will be able cook dinner today.",
        "pron": "vii vil bii EYbıl kuk Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur."
      },
      {
        "en": "We will be able to cook dinner today.",
        "pron": "vii vil bii EYbıl tu kuk Dİnır tıDEY",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "We will be able to cooking dinner today.",
        "pron": "vii vil bii EYbıl tu KUking Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'will be able to' kalıbından sonra fiil '-ing' almaz, yalın halde ('cook') kalır."
      }
    ],
    "expTR": "Gelecekte bir eylemi yapabilme imkânını anlatmak için 'will can' yerine 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "Use 'will be able to + V1' (never 'will can') to express future ability or possibility.",
    "expUA": "Для вираження можливості в майбутньому вживається 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Babam dün kapıyı açmayı başardı (açabildi).",
    "ua": "Мій ба́тько зміг відчини́ти две́рі вчо́ра.",
    "uaPron": "miy BATko zmih vidçıNItı DVErı VÇOra",
    "correctIndex": 4,
    "options": [
      {
        "en": "My father could open the door yesterday.",
        "pron": "may FAdır kud OUpın dı door YEStırdey",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Tek seferlik somut bir başarıda olumlu cümlede 'could' yerine 'was able to' tercih edilir."
      },
      {
        "en": "My father were able to open the door yesterday.",
        "pron": "may FAdır vöör EYbıl tu OUpın dı door YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'My father' tekil özne olduğu için 'were' değil 'was' kullanılır."
      },
      {
        "en": "My father was able open the door yesterday.",
        "pron": "may FAdır vaz EYbıl OUpın dı door YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'was able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My father was able to opened the door yesterday.",
        "pron": "may FAdır vaz EYbıl tu OUpınd dı door YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'was able to' kalıbından sonra ana fiil '-ed' almaz, yalın halde ('open') kalır."
      },
      {
        "en": "My father was able to open the door yesterday.",
        "pron": "may FAdır vaz EYbıl tu OUpın dı door YEStırdey",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "Tekil öznelerle geçmişte tek seferlik bir durumu başarmayı anlatmak için 'was able to + V1' kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' to describe a specific past achievement.",
    "expUA": "З підметами в однині для опису конкретного досягнення в минулому вживається 'was able to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Günlük İhtimal (Possibility)",
    "tr": "Öğrenci evde ders çalışabilir.",
    "ua": "У́чень мо́же вчи́тися вдо́ма.",
    "uaPron": "Uçen MOje VÇItısya VDOma",
    "correctIndex": 1,
    "options": [
      {
        "en": "The student might to study at home.",
        "pron": "dı STYUUdınt mayt tu STAdi et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The student might study at home.",
        "pron": "dı STYUUdınt mayt STAdi et houm",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "The student mights study at home.",
        "pron": "dı STYUUdınt mayts STAdi et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "The student will study at home.",
        "pron": "dı STYUUdınt vil STAdi et houm",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('çalışacak') yerine ihtimal ('çalışabilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "The student might studying at home.",
        "pron": "dı STYUUdınt mayt STAdi-ing et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir olasılığı ifade etmek için 'might + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "May - Nazik İzin İsteme (Polite Permission)",
    "tr": "Burada oturabilir miyim?",
    "ua": "Чи мо́жу я сі́сти тут?",
    "uaPron": "çı MOju ya SİStı tut",
    "correctIndex": 2,
    "options": [
      {
        "en": "May I to sit here?",
        "pron": "mey ay tu sit hiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'May I' izin kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do I may sit here?",
        "pron": "duu ay mey sit hiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'May' yardımcı fiili ile 'Do' birlikte kullanılmaz."
      },
      {
        "en": "May I sit here?",
        "pron": "mey ay sit hiır",
        "tag": "Polite Permission (May)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "I may sit here?",
        "pron": "ay mey sit hiır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: İzin sorusu kurarken 'May' yardımcı fiili 'I' öznesinin başında yer almalıdır."
      },
      {
        "en": "May I sitting here?",
        "pron": "mey ay Sİting hiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'May I' sonrasında ana fiil '-ing' almaz, yalın halde ('sit') kalır."
      }
    ],
    "expTR": "Nazikçe izin isterken 'May I + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'May I + base verb (V1)?' to ask for permission politely.",
    "expUA": "Для ввічливого прохання про дозвіл вживається 'May I + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can't - Olumsuz Şimdiki Yetenek (Negative Ability)",
    "tr": "Kız kardeşim bugün elmayı yiyemiyor.",
    "ua": "Моя́ сестра́ не мо́же з'ї́сти я́блуко сього́дні.",
    "uaPron": "moYA sesTRA ne MOje ZYİStı YABluko syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "My sister doesn't can eat the apple today.",
        "pron": "may SİStır DAzınt ken iit di Epıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' olumsuz yapılırken 'doesn't' kullanılmaz; doğrudan 'can't' yapılır."
      },
      {
        "en": "My sister can't eat the apple today.",
        "pron": "may SİStır kent iit di Epıl tıDEY",
        "tag": "General Ability (can't)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My sister can't to eat the apple today.",
        "pron": "may SİStır kent tu iit di Epıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' sonrasında ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My sister can't eats the apple today.",
        "pron": "may SİStır kent iits di Epıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' yardımcı fiilinden sonra gelen fiil '-s' takısı almaz."
      },
      {
        "en": "My sister couldn't eat the apple today.",
        "pron": "may SİStır KUdınt iit di Epıl tıDEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Hatası: 'today' (bugün) şimdiki zaman bildirdiği için geçmiş zaman 'couldn't' yerine 'can't' gerekir."
      }
    ],
    "expTR": "Şimdiki zamanda bir işi yapamamayı anlatmak için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' to express inability in the present.",
    "expUA": "Для вираження неможливості зробити щось у теперішньому часі вживається 'can't + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (Why + can)",
    "tr": "Onlar sokakta neden durabiliyorlar?",
    "ua": "Чому́ вони́ мо́жуть стоя́ти на ву́лиці?",
    "uaPron": "çoMU voNI MOjut stoYAtı na VUlitsi",
    "correctIndex": 4,
    "options": [
      {
        "en": "Why do they can stand in the street?",
        "pron": "vay duu dey ken stend in dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru kurabilir; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "Why they can stand in the street?",
        "pron": "vay dey ken stend in dı striit",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'can' yardımcı fiili 'they' öznesinden önce yer almalıdır."
      },
      {
        "en": "Why can they to stand in the street?",
        "pron": "vay ken dey tu stend in dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Why can they standing in the street?",
        "pron": "vay ken dey STENding in dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('stand') kullanılır."
      },
      {
        "en": "Why can they stand in the street?",
        "pron": "vay ken dey stend in dı striit",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "'can' ile neden sorusu kurarken 'Why + can + Özne + yalın fiil (V1)?' sırası kullanılır.",
    "expEN": "Form reason questions with 'can' using 'Why + can + Subject + base verb (V1)?'.",
    "expUA": "Питання про причину з 'can' будуються за схемою 'Why + can + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Çocuk suyu içmeyi başardı.",
    "ua": "Дити́ні вдало́ся ви́пити во́ду.",
    "uaPron": "dıTIni vdaLOsya VIpıtı VOdu",
    "correctIndex": 2,
    "options": [
      {
        "en": "The child could drink the water.",
        "pron": "dı çayld kud drink dı VOtır",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Tek seferlik somut bir başarıda olumlu cümlede 'could' yerine 'managed to' tercih edilir."
      },
      {
        "en": "The child managed drink the water.",
        "pron": "dı çayld MEnicd drink dı VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The child managed to drink the water.",
        "pron": "dı çayld MEnicd tu drink dı VOtır",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "The child were able to drink water.",
        "pron": "dı çayld vöör EYbıl tu drink VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'The child' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "The child managed to drank the water.",
        "pron": "dı çayld MEnicd tu drenk dı VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'managed to' yapısından sonra gelen ana fiil 2. hâlde ('drank') değil yalın ('drink') olmalıdır."
      }
    ],
    "expTR": "Geçmişte belirli bir işi çabayla başarmayı anlatmak için olumlu cümlede 'managed to + V1' kullanılır.",
    "expEN": "Use 'managed to + V1' in positive sentences to express a single specific achievement.",
    "expUA": "У стверджувальних реченнях для опису конкретного досягнення в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "may - Günlük İhtimal (Possibility)",
    "tr": "Öğretmen bugün okula gelebilir.",
    "ua": "Учи́тель мо́же прийти́ до шко́ли сього́дні.",
    "uaPron": "uÇItel MOje prıyTI do ŞKOlı syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The teacher may come to school today.",
        "pron": "dı Tİİçır mey kam tu skuul tıDEY",
        "tag": "Possibility (may)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "The teacher may to come to school today.",
        "pron": "dı Tİİçır mey tu kam tu skuul tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The teacher mays come to school today.",
        "pron": "dı Tİİçır meyz kam tu skuul tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "The teacher will come to school today.",
        "pron": "dı Tİİçır vil kam tu skuul tıDEY",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('gelecek') yerine ihtimal ('gelebilir') anlatıldığı için 'may' kullanılır."
      },
      {
        "en": "The teacher may coming to school today.",
        "pron": "dı Tİİçır mey KAming tu skuul tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Gelecek veya şimdiki zamandaki olasılıkları ifade etmek için 'may + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express possibility.",
    "expUA": "Для вираження можливості чи ймовірності вживається 'may + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Bugün kitaba bakabilir misin?",
    "ua": "Чи не міг би ти подиви́тися на кни́гу сього́дні?",
    "uaPron": "çı ne mih bı tı podıVItısya na KNIhu syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Could you to look at the book today?",
        "pron": "kud yuu tu luk et dı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could look at the book today?",
        "pron": "duu yuu kud luk et dı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' birlikte kullanılmaz."
      },
      {
        "en": "You could look at the book today?",
        "pron": "yuu kud luk et dı buk tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you look at the book today?",
        "pron": "kud yuu luk et dı buk tıDEY",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Could you looking at the book today?",
        "pron": "kud yuu LUking et dı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('look') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "O ekmek pişirebilecek.",
    "ua": "Вона́ змо́же спекти́ хліб.",
    "uaPron": "voNA ZMOje spekTI hlib",
    "correctIndex": 3,
    "options": [
      {
        "en": "She will can cook bread.",
        "pron": "şii vil ken kuk bred",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "She will able to cook bread.",
        "pron": "şii vil EYbıl tu kuk bred",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "She will be able cook bread.",
        "pron": "şii vil bii EYbıl kuk bred",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur."
      },
      {
        "en": "She will be able to cook bread.",
        "pron": "şii vil bii EYbıl tu kuk bred",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "She will be able to cooking bread.",
        "pron": "şii vil bii EYbıl tu KUking bred",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'will be able to' kalıbından sonra fiil '-ing' almaz, yalın halde ('cook') kalır."
      }
    ],
    "expTR": "Gelecekte bir eylemi yapabilme imkânını anlatmak için 'will can' yerine 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "Use 'will be able to + V1' (never 'will can') to express future ability or possibility.",
    "expUA": "Для вираження можливості в майбутньому вживається 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Ailem gelecek hafta sonu tatilde bizi ziyaret edebilecek.",
    "ua": "Мої́ батьки́ змо́жуть відві́дати нас на відпочи́нку насту́пних вихідни́х.",
    "uaPron": "moYİ batKI ZMOjut vidVİdatı nas na vidpoÇINku nasTUPnıh vıhidNIH",
    "correctIndex": 1,
    "options": [
      {
        "en": "My parents will can visit us on vacation next weekend.",
        "pron": "may PErınts vil ken Vİzit as on veyKEYşın nekst Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "My parents will be able to visit us on vacation next weekend.",
        "pron": "may PErınts vil bii EYbıl tu Vİzit as on veyKEYşın nekst Vİİkend",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My parents will able to visit us on vacation next weekend.",
        "pron": "may PErınts vil EYbıl tu Vİzit as on veyKEYşın nekst Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "My parents will be able visit us on vacation next weekend.",
        "pron": "may PErınts vil bii EYbıl Vİzit as on veyKEYşın nekst Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My parents could visit us on vacation next weekend.",
        "pron": "may PErınts kud Vİzit as on veyKEYşın nekst Vİİkend",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecekte gerçekleşecek kesin bir yapabilme imkânını anlatmak için 'will be able to' kalıbı gereklidir."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "could - Geçmiş Genel Yetenek (Past General Ability)",
    "tr": "Kuzenim geçen yaz havuzda kolayca yüzebiliyordu.",
    "ua": "Мій двою́рідний брат умів ле́гко пла́вати в басе́йні мину́лого лі́та.",
    "uaPron": "miy dvoYUrıdnıy brat umiv LEHko PLAvatı v baSEYni mıNUlogo Lİta",
    "correctIndex": 4,
    "options": [
      {
        "en": "My cousin can swim easily in the pool last summer.",
        "pron": "may KAzın ken svim İİzili in dı puul last SAmır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Hatası: 'last summer' (geçen yaz) geçmiş zaman bildirdiği için şimdiki zaman 'can' yerine 'could' kullanılır."
      },
      {
        "en": "My cousin could to swim easily in the pool last summer.",
        "pron": "may KAzın kud tu svim İİzili in dı puul last SAmır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My cousin could swam easily in the pool last summer.",
        "pron": "may KAzın kud svem İİzili in dı puul last SAmır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' zaten geçmiş zaman anlamı taşır; fiilin 2. hâli ('swam') değil yalın hâli ('swim') kullanılır."
      },
      {
        "en": "My cousin did could swim easily in the pool last summer.",
        "pron": "may KAzın did kud svim İİzili in dı puul last SAmır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'did' hiçbir zaman yan yana kullanılmaz."
      },
      {
        "en": "My cousin could swim easily in the pool last summer.",
        "pron": "may KAzın kud svim İİzili in dı puul last SAmır",
        "tag": "General Ability (could)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki genel bir yeteneği veya beceriyi anlatmak için 'could + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to describe a general ability or skill in the past.",
    "expUA": "Для опису загальної здібності чи навички в минулому вживається 'could + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Turist havaalanında pasaportunu bulmayı başardı.",
    "ua": "Тури́стові вдало́ся знайти́ свій па́спорт в аеропо́рті.",
    "uaPron": "tuRIStovi vdaLOsya znayTI sviy PASport v aeroPORti",
    "correctIndex": 0,
    "options": [
      {
        "en": "The tourist managed to find his passport at the airport.",
        "pron": "dı TUUrıst MEnicd tu faynd hiz PASport et di ERport",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "The tourist could find his passport at the airport.",
        "pron": "dı TUUrıst kud faynd hiz PASport et di ERport",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'managed to' tercih edilir."
      },
      {
        "en": "The tourist managed find his passport at the airport.",
        "pron": "dı TUUrıst MEnicd faynd hiz PASport et di ERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The tourist were able to find his passport at the airport.",
        "pron": "dı TUUrıst vöör EYbıl tu faynd hiz PASport et di ERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'The tourist' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "The tourist managed to found his passport at the airport.",
        "pron": "dı TUUrıst MEnicd tu faund hiz PASport et di ERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra fiilin 2. hâli ('found') değil yalın hâli ('find') gelir."
      }
    ],
    "expTR": "Geçmişte zor bir durumda elde edilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı kullanılır.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished with effort in the past.",
    "expUA": "Для одноразового позитивного досягнення в складній ситуації в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "might - Hava ve Yolculuk İhtimali (Possibility)",
    "tr": "Ceketini yanına al; öğleden sonra yağmur başlayabilir.",
    "ua": "Візьми́ ку́ртку з собо́ю; пі́сля обі́ду мо́же поча́тися дощ.",
    "uaPron": "vizMI KURTku z soBOyu; PİSlya oBİdu MOje poÇAtısya doşç",
    "correctIndex": 3,
    "options": [
      {
        "en": "Take your jacket with you; the rain might to start in the afternoon.",
        "pron": "teyk yor CEkıt vit yuu; dı reyn mayt tu start in di eftırNUUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Take your jacket with you; the rain mights start in the afternoon.",
        "pron": "teyk yor CEkıt vit yuu; dı reyn mayts start in di eftırNUUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "Take your jacket with you; the rain will start in the afternoon.",
        "pron": "teyk yor CEkıt vit yuu; dı reyn vil start in di eftırNUUN",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('başlayacak') yerine ihtimal ('başlayabilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "Take your jacket with you; the rain might start in the afternoon.",
        "pron": "teyk yor CEkıt vit yuu; dı reyn mayt start in di eftırNUUN",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Take your jacket with you; the rain might starting in the afternoon.",
        "pron": "teyk yor CEkıt vit yuu; dı reyn mayt STARting in di eftırNUUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan hava veya yolculuk ihtimallerini bildirirken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express uncertain weather or travel possibilities.",
    "expUA": "Для вираження невпевнених погодних чи дорожніх імовірностей вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Restoranda Nazik Rica (Polite Request)",
    "tr": "Garson, bize temiz bir menü getirebilir mi?",
    "ua": "Чи не міг би офіціа́нт принести́ нам чи́сте меню́?",
    "uaPron": "çı ne mih bı ofitsiANT prınesTI nam ÇIste meNYU",
    "correctIndex": 2,
    "options": [
      {
        "en": "Could the waiter to bring us a clean menu?",
        "pron": "kud dı VEYtır tu bring as ı kliin MENyuu",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Does the waiter could bring us a clean menu?",
        "pron": "daz dı VEYtır kud bring as ı kliin MENyuu",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' / Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'does' hiçbir zaman birlikte kullanılmaz."
      },
      {
        "en": "Could the waiter bring us a clean menu?",
        "pron": "kud dı VEYtır bring as ı kliin MENyuu",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "The waiter could bring us a clean menu?",
        "pron": "dı VEYtır kud bring as ı kliin MENyuu",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'the waiter' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could the waiter bringing us a clean menu?",
        "pron": "kud dı VEYtır BRİNging as ı kliin MENyuu",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could' sonrasında ana fiil '-ing' almaz, yalın halde ('bring') kalır."
      }
    ],
    "expTR": "Restoran veya kafede nazikçe bir ricada bulunurken 'Could + Özne + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "Use 'Could + Subject + base verb (V1)?' to make a polite request in a restaurant or cafe.",
    "expUA": "Для ввічливого прохання в ресторані чи кафе вживається конструкція 'Could + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (Where + can)",
    "tr": "Misafirler tatil boyunca nerede kalabilirler?",
    "ua": "Де го́сті мо́жуть зупини́тися під час свя́та?",
    "uaPron": "de HOSti MOjut zupıNItısya pid ças SVYAta",
    "correctIndex": 4,
    "options": [
      {
        "en": "Where do the guests can stay during the holiday?",
        "pron": "veer duu dı gests ken stey DYUUring dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru kurabilir; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "Where the guests can stay during the holiday?",
        "pron": "veer dı gests ken stey DYUUring dı HAlıdey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'can' yardımcı fiili 'the guests' öznesinden önce yer almalıdır."
      },
      {
        "en": "Where can the guests to stay during the holiday?",
        "pron": "veer ken dı gests tu stey DYUUring dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Where can the guests staying during the holiday?",
        "pron": "veer ken dı gests STEYing DYUUring dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('stay') kullanılır."
      },
      {
        "en": "Where can the guests stay during the holiday?",
        "pron": "veer ken dı gests stey DYUUring dı HAlıdey",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "'can' ile yer sorusu kurarken 'Where + can + Özne + yalın fiil (V1)?' sırası kullanılır.",
    "expEN": "Form place questions with 'can' using 'Where + can + Subject + base verb (V1)?'.",
    "expUA": "Питання про місце з 'can' будуються за схемою 'Where + can + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Ev arkadaşım bugün sorunu çözebilecek (tamir edebilecek).",
    "ua": "Мій сусі́д по кімна́ті змо́же ви́рішити цю пробле́му сього́дні.",
    "uaPron": "miy suSİD po kimNAti ZMOje VIrişıtı tsyu probLEmu syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My roommate will be able to fix the problem today.",
        "pron": "may RUUMmeyt vil bii EYbıl tu fiks dı PRAblım tıDEY",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My roommate will can fix the problem today.",
        "pron": "may RUUMmeyt vil ken fiks dı PRAblım tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "My roommate will able to fix the problem today.",
        "pron": "may RUUMmeyt vil EYbıl tu fiks dı PRAblım tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "My roommate will be able fix the problem today.",
        "pron": "may RUUMmeyt vil bii EYbıl fiks dı PRAblım tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My roommate will be able to fixing the problem today.",
        "pron": "may RUUMmeyt vil bii EYbıl tu FİKsing dı PRAblım tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'will be able to' kalıbından sonra fiil '-ing' almaz, yalın halde ('fix') kalır."
      }
    ],
    "expTR": "Gelecek zamanda bir işi yapabilme imkânını anlatmak için 'will can' yerine 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "Use 'will be able to + V1' (never 'will can') to express future ability or possibility.",
    "expUA": "Для вираження можливості в майбутньому вживається 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Teyzem partiden önce akşam yemeğini hazırlamayı başardı.",
    "ua": "Моя́ ті́тка змогла́ приготува́ти вече́рю пе́ред вечі́ркою.",
    "uaPron": "moYA TİTka zmohLA prıhotuVAtı veÇEryu PEred veÇİRkoyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "My aunt could prepare dinner before the party.",
        "pron": "may ent kud priPEER Dİnır biFOOR dı PARti",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'was able to' tercih edilir."
      },
      {
        "en": "My aunt were able to prepare dinner before the party.",
        "pron": "may ent vöör EYbıl tu priPEER Dİnır biFOOR dı PARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'My aunt' tekil özne olduğu için 'were' değil 'was' kullanılır."
      },
      {
        "en": "My aunt was able to prepare dinner before the party.",
        "pron": "may ent vaz EYbıl tu priPEER Dİnır biFOOR dı PARti",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "My aunt was able prepare dinner before the party.",
        "pron": "may ent vaz EYbıl priPEER Dİnır biFOOR dı PARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'was able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My aunt was able to prepared dinner before the party.",
        "pron": "may ent vaz EYbıl tu priPEERD Dİnır biFOOR dı PARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: 'was able to' kalıbından sonra ana fiil '-ed' almaz, yalın halde ('prepare') kalır."
      }
    ],
    "expTR": "Tekil öznelerle geçmişte belirli bir işi çabayla başarmayı anlatmak için 'was able to + V1' kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' to describe a specific past achievement.",
    "expUA": "З підметами в однині для опису конкретного досягнення в минулому вживається 'was able to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "may - Günlük İhtimal (Possibility)",
    "tr": "Sabah ofise birisi gelebilir (varabilir).",
    "ua": "Хтось мо́же прибу́ти в о́фіс уранці.",
    "uaPron": "htos MOje prıBUtı v Ofis uRANtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Someone may to arrive at the office in the morning.",
        "pron": "SAMvan mey tu ıRAYV et di Ofis in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Someone may arrive at the office in the morning.",
        "pron": "SAMvan mey ıRAYV et di Ofis in dı MOORning",
        "tag": "Possibility (may)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Someone mays arrive at the office in the morning.",
        "pron": "SAMvan meyz ıRAYV et di Ofis in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "Someone will arrive at the office in the morning.",
        "pron": "SAMvan vil ıRAYV et di Ofis in dı MOORning",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir durum ('varacak') yerine ihtimal ('varabilir') anlatıldığı için 'may' kullanılır."
      },
      {
        "en": "Someone may arriving at the office in the morning.",
        "pron": "SAMvan mey ıRAYving et di Ofis in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir olasılığı ifade etmek için 'may + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'may + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Testten önce bana e-postayı gönderebilir misin?",
    "ua": "Чи не міг би ти надісла́ти мені́ електро́нного листа́ пе́ред те́стом?",
    "uaPron": "çı ne mih bı tı nadisLAtı meNİ elekTRONnoho lısTA PEred TEStom",
    "correctIndex": 3,
    "options": [
      {
        "en": "Could you to send me the email before the test?",
        "pron": "kud yuu tu send mii di İİmeyl biFOOR dı test",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could send me the email before the test?",
        "pron": "duu yuu kud send mii di İİmeyl biFOOR dı test",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' hiçbir zaman birlikte kullanılmaz."
      },
      {
        "en": "You could send me the email before the test?",
        "pron": "yuu kud send mii di İİmeyl biFOOR dı test",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you send me the email before the test?",
        "pron": "kud yuu send mii di İİmeyl biFOOR dı test",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Could you sending me the email before the test?",
        "pron": "kud yuu SENding mii di İİmeyl biFOOR dı test",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('send') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "could - Geçmiş Genel Yetenek (Past General Ability)",
    "tr": "Amcam karda arabasını kolayca sürebiliyordu.",
    "ua": "Мій дя́дько міг ле́гко води́ти свою́ маши́ну по сні́гу.",
    "uaPron": "miy DYADko mih LEHko voDItı svoYU maŞInu po SNİhu",
    "correctIndex": 1,
    "options": [
      {
        "en": "My uncle can drive his car easily in the snow.",
        "pron": "may ANkıl ken drayv hiz kar İİzili in dı snou",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Hatası: Cümle geçmişteki bir beceriyi ('sürebiliyordu') anlattığı için şimdiki zaman 'can' yerine 'could' kullanılır."
      },
      {
        "en": "My uncle could drive his car easily in the snow.",
        "pron": "may ANkıl kud drayv hiz kar İİzili in dı snou",
        "tag": "General Ability (could)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My uncle could to drive his car easily in the snow.",
        "pron": "may ANkıl kud tu drayv hiz kar İİzili in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My uncle could drove his car easily in the snow.",
        "pron": "may ANkıl kud drouv hiz kar İİzili in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' zaten geçmiş zaman anlamı taşır; fiilin 2. hâli ('drove') değil yalın hâli ('drive') kullanılır."
      },
      {
        "en": "My uncle did could drive his car easily in the snow.",
        "pron": "may ANkıl did kud drayv hiz kar İİzili in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'did' hiçbir zaman yan yana kullanılmaz."
      }
    ],
    "expTR": "Geçmişte sahip olunan genel bir beceriyi anlatmak için 'could + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to describe a general skill or ability in the past.",
    "expUA": "Для опису загальної навички в минулому вживається 'could + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Bu hafta sonu alışveriş merkezine metroya binebileceğiz.",
    "ua": "Ми змо́жемо пої́хати на метро́ до торго́вого це́нтру ци́ми вихідни́ми.",
    "uaPron": "mı ZMOjemo poYİhatı na metRO do torHOvoho TSENtru TSImı vıhidNImı",
    "correctIndex": 3,
    "options": [
      {
        "en": "We will can take the subway to the shopping mall this weekend.",
        "pron": "vii vil ken teyk dı SABvey tu dı ŞAping mool dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "We will able to take the subway to the shopping mall this weekend.",
        "pron": "vii vil EYbıl tu teyk dı SABvey tu dı ŞAping mool dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "We will be able take the subway to the shopping mall this weekend.",
        "pron": "vii vil bii EYbıl teyk dı SABvey tu dı ŞAping mool dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "We will be able to take the subway to the shopping mall this weekend.",
        "pron": "vii vil bii EYbıl tu teyk dı SABvey tu dı ŞAping mool dis Vİİkend",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "We will be able to taking the subway to the shopping mall this weekend.",
        "pron": "vii vil bii EYbıl tu TEYking dı SABvey tu dı ŞAping mool dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('take') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Şoför dün yağmurda arabayı tamir etmeyi başardı.",
    "ua": "Воді́й зміг поремонтува́ти маши́ну під доще́м учо́ра.",
    "uaPron": "voDİY zmih poremontuVAtı maŞInu pid doşÇEM uÇOra",
    "correctIndex": 0,
    "options": [
      {
        "en": "The driver managed to fix the car in the rain yesterday.",
        "pron": "dı DRAYvır MEnicd tu fiks dı kar in dı reyn YEStırdey",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "The driver could fix the car in the rain yesterday.",
        "pron": "dı DRAYvır kud fiks dı kar in dı reyn YEStırdey",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte zor bir durumda elde edilen tek seferlik olumlu başarıda 'could' yerine 'managed to' tercih edilir."
      },
      {
        "en": "The driver managed fix the car in the rain yesterday.",
        "pron": "dı DRAYvır MEnicd fiks dı kar in dı reyn YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The driver were able to fix the car in the rain yesterday.",
        "pron": "dı DRAYvır vöör EYbıl tu fiks dı kar in dı reyn YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'The driver' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "The driver managed to fixed the car in the rain yesterday.",
        "pron": "dı DRAYvır MEnicd tu fikst dı kar in dı reyn YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra ana fiil '-ed' almaz, yalın halde ('fix') kalır."
      }
    ],
    "expTR": "Geçmişte zorlukla gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı kullanılır.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished with effort in the past.",
    "expUA": "Для одноразового позитивного досягнення в складній ситуації в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "might - Günlük İhtimal (Possibility)",
    "tr": "Hemşire akşam sana ilacı verebilir.",
    "ua": "Медсестра́ мо́же да́ти тобі́ лі́ки вве́чері.",
    "uaPron": "medsesTRA MOje DAtı toBİ Lİkı VVEçeri",
    "correctIndex": 4,
    "options": [
      {
        "en": "The nurse might to give you the medicine in the evening.",
        "pron": "dı nörs mayt tu giv yuu dı MEdısın in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The nurse mights give you the medicine in the evening.",
        "pron": "dı nörs mayts giv yuu dı MEdısın in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "The nurse will give you the medicine in the evening.",
        "pron": "dı nörs vil giv yuu dı MEdısın in di İİVning",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('verecek') yerine ihtimal ('verebilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "The nurse might giving you the medicine in the evening.",
        "pron": "dı nörs mayt Gİving yuu dı MEdısın in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      },
      {
        "en": "The nurse might give you the medicine in the evening.",
        "pron": "dı nörs mayt giv yuu dı MEdısın in di İİVning",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali bildirirken 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Kıyafetlerini bavula yerleştirebilir misin?",
    "ua": "Чи не міг би ти скла́сти свій о́дяг у валі́зу?",
    "uaPron": "çı ne mih bı tı SKLAstı sviy Odyah u vaLİzu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Could you to pack your clothes in the suitcase?",
        "pron": "kud yuu tu pek yor kloudz in dı SUUTkeys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could pack your clothes in the suitcase?",
        "pron": "duu yuu kud pek yor kloudz in dı SUUTkeys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' hiçbir zaman birlikte kullanılmaz."
      },
      {
        "en": "Could you pack your clothes in the suitcase?",
        "pron": "kud yuu pek yor kloudz in dı SUUTkeys",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "You could pack your clothes in the suitcase?",
        "pron": "yuu kud pek yor kloudz in dı SUUTkeys",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you packing your clothes in the suitcase?",
        "pron": "kud yuu PEking yor kloudz in dı SUUTkeys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('pack') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (When + can)",
    "tr": "Komşularım yeni daireye ne zaman taşınabilirler?",
    "ua": "Коли́ мої́ сусі́ди мо́жуть переї́хати в нову́ кварти́ру?",
    "uaPron": "koLI moYİ suSİdı MOjut pereYİhatı v noVU kvarTIru",
    "correctIndex": 3,
    "options": [
      {
        "en": "When do my neighbors can move to the new apartment?",
        "pron": "ven duu may NEYbırz ken muuv tu dı nyuu ıPARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru kurabilir; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "When my neighbors can move to the new apartment?",
        "pron": "ven may NEYbırz ken muuv tu dı nyuu ıPARTmınt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'can' yardımcı fiili 'my neighbors' öznesinden önce yer almalıdır."
      },
      {
        "en": "When can my neighbors to move to the new apartment?",
        "pron": "ven ken may NEYbırz tu muuv tu dı nyuu ıPARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "When can my neighbors move to the new apartment?",
        "pron": "ven ken may NEYbırz muuv tu dı nyuu ıPARTmınt",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "When can my neighbors moving to the new apartment?",
        "pron": "ven ken may NEYbırz MUUving tu dı nyuu ıPARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('move') kullanılır."
      }
    ],
    "expTR": "'can' ile zaman sorusu kurarken 'When + can + Özne + yalın fiil (V1)?' sırası kullanılır.",
    "expEN": "Form time questions with 'can' using 'When + can + Subject + base verb (V1)?'.",
    "expUA": "Питання про час із 'can' будуються за схемою 'When + can + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Müşteriler kasada kredi kartı veya nakitle ödeme yapabilecekler.",
    "ua": "Покупці́ змо́жуть заплати́ти на ка́сі.",
    "uaPron": "pokupTSİ ZMOjut zaplaTItı na KAsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Everybody will can pay the cashier at the grocery store.",
        "pron": "EVribadi vil ken pey dı keŞİİR et dı GROUsıri stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "Everybody will be able to pay the cashier at the grocery store.",
        "pron": "EVribadi vil bii EYbıl tu pey dı keŞİİR et dı GROUsıri stoor",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "Everybody will able to pay the cashier at the grocery store.",
        "pron": "EVribadi vil EYbıl tu pey dı keŞİİR et dı GROUsıri stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "Everybody will be able pay the cashier at the grocery store.",
        "pron": "EVribadi vil bii EYbıl pey dı keŞİİR et dı GROUsıri stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Everybody will be able to paying the cashier at the grocery store.",
        "pron": "EVribadi vil bii EYbıl tu PEYing dı keŞİİR et dı GROUsıri stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('pay') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Sınavı zamanında bitirmeyi başardık.",
    "ua": "Нам вдало́ся закінчи́ти і́спит вча́сно.",
    "uaPron": "nam vdaLOsya zakinÇItı İSpıt VÇASno",
    "correctIndex": 4,
    "options": [
      {
        "en": "We could finish the exam on time.",
        "pron": "vii kud Fİniş di igZEM on taym",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'managed to' tercih edilir."
      },
      {
        "en": "We managed finish the exam on time.",
        "pron": "vii MEnicd Fİniş di igZEM on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "We was able to finish the exam on time.",
        "pron": "vii vaz EYbıl tu Fİniş di igZEM on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: Çoğul 'We' öznesi ile 'was' değil 'were' yardımcı fiili kullanılır."
      },
      {
        "en": "We managed to finished the exam on time.",
        "pron": "vii MEnicd tu Fİnişt di igZEM on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra ana fiil '-ed' almaz, yalın halde ('finish') kalır."
      },
      {
        "en": "We managed to finish the exam on time.",
        "pron": "vii MEnicd tu Fİniş di igZEM on taym",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte zorlukla gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı kullanılır.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished with effort in the past.",
    "expUA": "Для одноразового позитивного досягнення в складній ситуації в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "might - Günlük İhtimal (Possibility)",
    "tr": "Hava soğuk; kimse bahçede oturmayabilir.",
    "ua": "Пого́да холо́дна; ніхто́ мо́же не сиді́ти в саду́.",
    "uaPron": "poHOda hoLODna; nihTO MOje ne sıDİtı v saDU",
    "correctIndex": 0,
    "options": [
      {
        "en": "The weather is cold; nobody might sit in the garden.",
        "pron": "dı VEdır iz kould; NOUbadi mayt sit in dı GARdın",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "The weather is cold; nobody might to sit in the garden.",
        "pron": "dı VEdır iz kould; NOUbadi mayt tu sit in dı GARdın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The weather is cold; nobody mights sit in the garden.",
        "pron": "dı VEdır iz kould; NOUbadi mayts sit in dı GARdın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "The weather is cold; nobody will sit in the garden.",
        "pron": "dı VEdır iz kould; NOUbadi vil sit in dı GARdın",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('oturmayacak') yerine ihtimal ('oturmayabilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "The weather is cold; nobody might sitting in the garden.",
        "pron": "dı VEdır iz kould; NOUbadi mayt Sİting in dı GARdın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali bildirirken 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Doğum günü hediyesini mağazadan seçebilir misin?",
    "ua": "Чи не міг би ти вибра́ти подару́нок на день наро́дження в магази́ні?",
    "uaPron": "çı ne mih bı tı vıbRAtı podaRUnok na den naRODjennya v mahaZİni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Could you to choose the birthday gift at the store?",
        "pron": "kud yuu tu çuuz dı BÖRTdey gift et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could choose the birthday gift at the store?",
        "pron": "duu yuu kud çuuz dı BÖRTdey gift et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' hiçbir zaman birlikte kullanılmaz."
      },
      {
        "en": "Could you choose the birthday gift at the store?",
        "pron": "kud yuu çuuz dı BÖRTdey gift et dı stoor",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "You could choose the birthday gift at the store?",
        "pron": "yuu kud çuuz dı BÖRTdey gift et dı stoor",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you choosing the birthday gift at the store?",
        "pron": "kud yuu ÇUUzing dı BÖRTdey gift et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('choose') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "could - Geçmiş Genel Yetenek (Past General Ability)",
    "tr": "Onlar dün sinema salonunda filmi anlayabiliyorlardı.",
    "ua": "Вони́ могли́ зрозумі́ти фільм у кінотеа́трі вчо́ра.",
    "uaPron": "voNI mohLI zrozuMİtı film u kinoteATri VÇOra",
    "correctIndex": 4,
    "options": [
      {
        "en": "They can understand the movie at the movie theater yesterday.",
        "pron": "dey ken andırSTEND dı MUUvi et dı MUUvi THİİıtır YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Hatası: 'yesterday' (dün) geçmiş zaman bildirdiği için şimdiki zaman 'can' yerine 'could' kullanılır."
      },
      {
        "en": "They could to understand the movie at the movie theater yesterday.",
        "pron": "dey kud tu andırSTEND dı MUUvi et dı MUUvi THİİıtır YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "They could understood the movie at the movie theater yesterday.",
        "pron": "dey kud andırSTUD dı MUUvi et dı MUUvi THİİıtır YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' zaten geçmiş zaman anlamı taşır; fiilin 2. hâli ('understood') değil yalın hâli ('understand') kullanılır."
      },
      {
        "en": "They did could understand the movie at the movie theater yesterday.",
        "pron": "dey did kud andırSTEND dı MUUvi et dı MUUvi THİİıtır YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'did' hiçbir zaman yan yana kullanılmaz."
      },
      {
        "en": "They could understand the movie at the movie theater yesterday.",
        "pron": "dey kud andırSTEND dı MUUvi et dı MUUvi THİİıtır YEStırdey",
        "tag": "General Ability (could)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte bir şeyi yapabilme veya anlayabilme durumunu anlatmak için 'could + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express ability or comprehension in the past.",
    "expUA": "Для вираження можливості чи розуміння в минулому вживається 'could + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Bu akşam kafede arkadaşlarımızla buluşabileceğiz.",
    "ua": "Ми змо́жемо зустрі́тися з на́шими дру́зями в кафе́ сього́дні вве́чері.",
    "uaPron": "mı ZMOjemo zusTRİtısya z NAşımı DRUzyamı v kaFE syoHODni VVEçeri",
    "correctIndex": 2,
    "options": [
      {
        "en": "We will can meet our friends at the cafe this evening.",
        "pron": "vii vil ken miit aur frendz et dı keFEY dis İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "We will able to meet our friends at the cafe this evening.",
        "pron": "vii vil EYbıl tu miit aur frendz et dı keFEY dis İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "We will be able to meet our friends at the cafe this evening.",
        "pron": "vii vil bii EYbıl tu miit aur frendz et dı keFEY dis İİVning",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "We will be able meet our friends at the cafe this evening.",
        "pron": "vii vil bii EYbıl miit aur frendz et dı keFEY dis İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "We will be able to meeting our friends at the cafe this evening.",
        "pron": "vii vil bii EYbıl tu Mİİting aur frendz et dı keFEY dis İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('meet') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Amcam dün tren istasyonunda bileti almayı başardı.",
    "ua": "Моє́му дя́дькові вдало́ся взя́ти квито́к на залізни́чному вокза́лі вчо́ра.",
    "uaPron": "moYEmu DYADkovi vdaLOsya VZYAtı kvıTOK na zalizNIÇnomu vokZAli VÇOra",
    "correctIndex": 1,
    "options": [
      {
        "en": "My uncle could get the ticket at the train station yesterday.",
        "pron": "may ANkıl kud get dı Tİkıt et dı treyn STEYşın YEStırdey",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'managed to' tercih edilir."
      },
      {
        "en": "My uncle managed to get the ticket at the train station yesterday.",
        "pron": "may ANkıl MEnicd tu get dı Tİkıt et dı treyn STEYşın YEStırdey",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "My uncle managed get the ticket at the train station yesterday.",
        "pron": "may ANkıl MEnicd get dı Tİkıt et dı treyn STEYşın YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My uncle were able to get the ticket at the train station yesterday.",
        "pron": "may ANkıl vöör EYbıl tu get dı Tİkıt et dı treyn STEYşın YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'My uncle' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "My uncle managed to got the ticket at the train station yesterday.",
        "pron": "may ANkıl MEnicd tu gat dı Tİkıt et dı treyn STEYşın YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra fiilin 2. hâli ('got') değil yalın hâli ('get') gelir."
      }
    ],
    "expTR": "Geçmişte zorlukla gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı kullanılır.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished with effort in the past.",
    "expUA": "Для одноразового позитивного досягнення в складній ситуації в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "might - Günlük İhtimal (Possibility)",
    "tr": "Teyzem bu hafta sonu bize mesaj atabilir.",
    "ua": "Моя́ ті́тка мо́же написа́ти нам повідо́млення ци́ми вихідни́ми.",
    "uaPron": "moYA TİTka MOje napıSAtı nam poviDOMlennya TSImı vıhidNImı",
    "correctIndex": 3,
    "options": [
      {
        "en": "My aunt might to text us this weekend.",
        "pron": "may ent mayt tu tekst as dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My aunt mights text us this weekend.",
        "pron": "may ent mayts tekst as dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "My aunt will text us this weekend.",
        "pron": "may ent vil tekst as dis Vİİkend",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('mesaj atacak') yerine ihtimal ('mesaj atabilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "My aunt might text us this weekend.",
        "pron": "may ent mayt tekst as dis Vİİkend",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "My aunt might texting us this weekend.",
        "pron": "may ent mayt TEKSting as dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali bildirirken 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Restoranda Nazik Rica (Polite Request)",
    "tr": "Restoranda yemeği sipariş edebilir misin?",
    "ua": "Чи не міг би ти замо́вити ї́жу в рестора́ні?",
    "uaPron": "çı ne mih bı tı zaMOvıtı Yİju v restoRAni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Could you order the food at the restaurant?",
        "pron": "kud yuu OORdır dı fuud et dı REstırant",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Could you to order the food at the restaurant?",
        "pron": "kud yuu tu OORdır dı fuud et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could order the food at the restaurant?",
        "pron": "duu yuu kud OORdır dı fuud et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' hiçbir zaman birlikte kullanılmaz."
      },
      {
        "en": "You could order the food at the restaurant?",
        "pron": "yuu kud OORdır dı fuud et dı REstırant",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you ordering the food at the restaurant?",
        "pron": "kud yuu OORdıring dı fuud et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('order') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (How + can)",
    "tr": "Havaalanından otele nasıl seyahat edebiliriz?",
    "ua": "Як ми мо́жемо діста́тися з аеропо́рту до готе́лю?",
    "uaPron": "yak mı MOjemo disTAtısya z aeroPORtu do hoTElyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "How do we can travel to the hotel from the airport?",
        "pron": "hau duu vii ken TREvıl tu dı houTEL fram di ERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru kurabilir; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "How we can travel to the hotel from the airport?",
        "pron": "hau vii ken TREvıl tu dı houTEL fram di ERport",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'can' yardımcı fiili 'we' öznesinden önce yer almalıdır."
      },
      {
        "en": "How can we travel to the hotel from the airport?",
        "pron": "hau ken vii TREvıl tu dı houTEL fram di ERport",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "How can we to travel to the hotel from the airport?",
        "pron": "hau ken vii tu TREvıl tu dı houTEL fram di ERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "How can we traveling to the hotel from the airport?",
        "pron": "hau ken vii TREvıling tu dı houTEL fram di ERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('travel') kullanılır."
      }
    ],
    "expTR": "'can' ile ulaşım veya yöntem sorusu kurarken 'How + can + Özne + yalın fiil (V1)?' sırası kullanılır.",
    "expEN": "Form method or transport questions with 'can' using 'How + can + Subject + base verb (V1)?'.",
    "expUA": "Питання про спосіб пересування з 'can' будуються за схемою 'How + can + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Kuzenim bugün şarkıyı öğrenebilecek.",
    "ua": "Мій двою́рідний брат змо́же ви́вчити пі́сню сього́дні.",
    "uaPron": "miy dvoYUrıdnıy brat ZMOje VIvçıtı Pİsnyu syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "My cousin will can learn the song today.",
        "pron": "may KAzın vil ken lörn dı song tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "My cousin will able to learn the song today.",
        "pron": "may KAzın vil EYbıl tu lörn dı song tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "My cousin will be able learn the song today.",
        "pron": "may KAzın vil bii EYbıl lörn dı song tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My cousin will be able to learning the song today.",
        "pron": "may KAzın vil bii EYbıl tu LÖRning dı song tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('learn') kalır."
      },
      {
        "en": "My cousin will be able to learn the song today.",
        "pron": "may KAzın vil bii EYbıl tu lörn dı song tıDEY",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Şoför havaalanından zamanında ayrılmayı başardı.",
    "ua": "Воді́й зміг ви́їхати з аеропо́рту вча́сно.",
    "uaPron": "voDİY zmih VIyihatı z aeroPORtu VÇASno",
    "correctIndex": 1,
    "options": [
      {
        "en": "The driver could leave the airport on time.",
        "pron": "dı DRAYvır kud liiv di ERport on taym",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'was able to' tercih edilir."
      },
      {
        "en": "The driver was able to leave the airport on time.",
        "pron": "dı DRAYvır vaz EYbıl tu liiv di ERport on taym",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "The driver were able to leave the airport on time.",
        "pron": "dı DRAYvır vöör EYbıl tu liiv di ERport on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'The driver' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "The driver was able leave the airport on time.",
        "pron": "dı DRAYvır vaz EYbıl liiv di ERport on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'was able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The driver was able to left the airport on time.",
        "pron": "dı DRAYvır vaz EYbıl tu left di ERport on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'was able to' yapısından sonra fiilin 2. hâli ('left') değil yalın hâli ('leave') gelir."
      }
    ],
    "expTR": "Tekil öznelerle geçmişte belirli bir işi çabayla başarmayı anlatmak için 'was able to + V1' kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' to describe a specific past achievement.",
    "expUA": "З підметами в однині для опису конкретного досягнення в минулому вживається 'was able to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "might not - Olumsuz İhtimal (Negative Possibility)",
    "tr": "Ailem karda seyahat etmeyebilir.",
    "ua": "Мої́ батьки́ мо́жуть не подорожува́ти в сніг.",
    "uaPron": "moYİ batKI MOjut ne podorojuVAtı v snih",
    "correctIndex": 3,
    "options": [
      {
        "en": "My parents don't might travel in the snow.",
        "pron": "may PErınts dount mayt TREvıl in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' olumsuz yapılırken 'don't' kullanılmaz; doğrudan 'might not' şeklinde yapılır."
      },
      {
        "en": "My parents might not to travel in the snow.",
        "pron": "may PErınts mayt nat tu TREvıl in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might not' sonrasında ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My parents won't travel in the snow.",
        "pron": "may PErınts vount TREvıl in dı snou",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir karar ('seyahat etmeyecekler') yerine ihtimal ('seyahat etmeyebilirler') anlatıldığı için 'might not' kullanılır."
      },
      {
        "en": "My parents might not travel in the snow.",
        "pron": "may PErınts mayt nat TREvıl in dı snou",
        "tag": "Possibility (might not)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "My parents might not traveling in the snow.",
        "pron": "may PErınts mayt nat TREvıling in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might not' sonrasında ana fiil '-ing' almaz, yalın halde ('travel') kalır."
      }
    ],
    "expTR": "Olumsuz bir olasılığı ifade etmek için 'might not + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'might not + base verb (V1)' to express a negative possibility.",
    "expUA": "Для вираження заперечної ймовірності вживається 'might not + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Arkadaşlarımızı doğum günü partisine davet edebilir misin?",
    "ua": "Чи не міг би ти запроси́ти на́ших дру́зів на вечі́рку до дня наро́дження?",
    "uaPron": "çı ne mih bı tı zaproSItı NAşıh DRUziv na veÇİRku do dnya naRODjennya",
    "correctIndex": 0,
    "options": [
      {
        "en": "Could you invite our friends to the birthday party?",
        "pron": "kud yuu inVAYT aur frendz tu dı BÖRTdey PARti",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Could you to invite our friends to the birthday party?",
        "pron": "kud yuu tu inVAYT aur frendz tu dı BÖRTdey PARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could invite our friends to the birthday party?",
        "pron": "duu yuu kud inVAYT aur frendz tu dı BÖRTdey PARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' hiçbir zaman birlikte kullanılmaz."
      },
      {
        "en": "You could invite our friends to the birthday party?",
        "pron": "yuu kud inVAYT aur frendz tu dı BÖRTdey PARti",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you inviting our friends to the birthday party?",
        "pron": "kud yuu inVAYting aur frendz tu dı BÖRTdey PARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('invite') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "can't - Olumsuz Şimdiki Yetenek (Negative Ability)",
    "tr": "Ev arkadaşım bugün mesajı hatırlayamıyor.",
    "ua": "Мій сусі́д по кімна́ті не мо́же згада́ти повідо́млення сього́дні.",
    "uaPron": "miy suSİD po kimNAti ne MOje zhaDAtı poviDOMlennya syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "My roommate doesn't can remember the message today.",
        "pron": "may RUUMmeyt DAzınt ken riMEMbır dı MEsıc tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' olumsuz yapılırken 'doesn't' kullanılmaz; doğrudan 'can't' yapılır."
      },
      {
        "en": "My roommate can't to remember the message today.",
        "pron": "may RUUMmeyt kent tu riMEMbır dı MEsıc tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My roommate can't remembers the message today.",
        "pron": "may RUUMmeyt kent riMEMbırz dı MEsıc tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' yardımcı fiilinden sonra gelen fiil '-s' takısı almaz."
      },
      {
        "en": "My roommate couldn't remember the message today.",
        "pron": "may RUUMmeyt KUdınt riMEMbır dı MEsıc tıDEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Hatası: 'today' (bugün) şimdiki zaman bildirdiği için geçmiş zaman 'couldn't' yerine 'can't' gerekir."
      },
      {
        "en": "My roommate can't remember the message today.",
        "pron": "may RUUMmeyt kent riMEMbır dı MEsıc tıDEY",
        "tag": "General Ability (can't)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Şimdiki zamanda bir şeyi hatırlayamamayı veya yapamamayı anlatmak için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' to express inability in the present.",
    "expUA": "Для вираження неможливості зробити щось у теперішньому часі вживається 'can't + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Kız kardeşim akşam oturma odasında müzik pratiği yapabilecek.",
    "ua": "Моя́ сестра́ змо́же попрактикува́тися у му́зиці у віта́льні вве́чері.",
    "uaPron": "moYA sesTRA ZMOje popraktıkuVAtısya u MUzıtsi u viTALni VVEçeri",
    "correctIndex": 1,
    "options": [
      {
        "en": "My sister will can practice music in the living room in the evening.",
        "pron": "may SİStır vil ken PREKtıs MYUUzik in dı Lİving ruum in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "My sister will be able to practice music in the living room in the evening.",
        "pron": "may SİStır vil bii EYbıl tu PREKtıs MYUUzik in dı Lİving ruum in di İİVning",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My sister will able to practice music in the living room in the evening.",
        "pron": "may SİStır vil EYbıl tu PREKtıs MYUUzik in dı Lİving ruum in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "My sister will be able practice music in the living room in the evening.",
        "pron": "may SİStır vil bii EYbıl PREKtıs MYUUzik in dı Lİving ruum in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My sister will be able to practicing music in the living room in the evening.",
        "pron": "may SİStır vil bii EYbıl tu PREKtısing MYUUzik in dı Lİving ruum in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('practice') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Kuzenim tatil için para biriktirmeyi başardı.",
    "ua": "Моє́му двою́рідному бра́тові вдало́ся заоща́дити гро́ші на відпу́стку.",
    "uaPron": "moYEmu dvoYUrıdnomu BRAto-vi vdaLOsya zaoşÇAdıtı HROşi na vidPUSTku",
    "correctIndex": 3,
    "options": [
      {
        "en": "My cousin could save money for the vacation.",
        "pron": "may KAzın kud seyv MAni for dı veyKEYşın",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'managed to' tercih edilir."
      },
      {
        "en": "My cousin managed save money for the vacation.",
        "pron": "may KAzın MEnicd seyv MAni for dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My cousin were able to save money for the vacation.",
        "pron": "may KAzın vöör EYbıl tu seyv MAni for dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'My cousin' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "My cousin managed to save money for the vacation.",
        "pron": "may KAzın MEnicd tu seyv MAni for dı veyKEYşın",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "My cousin managed to saved money for the vacation.",
        "pron": "may KAzın MEnicd tu seyvd MAni for dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra ana fiil '-ed' almaz, yalın halde ('save') kalır."
      }
    ],
    "expTR": "Geçmişte zorlukla gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı kullanılır.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished with effort in the past.",
    "expUA": "Для одноразового позитивного досягнення в складній ситуації в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "may - Günlük İhtimal (Possibility)",
    "tr": "Misafir öğle yemeğinden sonra yatak odasında dinlenebilir.",
    "ua": "Гість мо́же відпочи́ти у спа́льні пі́сля обі́ду.",
    "uaPron": "hist MOje vidpoÇItı u SPALni PİSlya oBİdu",
    "correctIndex": 0,
    "options": [
      {
        "en": "The guest may rest in the bedroom after lunch.",
        "pron": "dı gest mey rest in dı BEDruum AFtır lanç",
        "tag": "Possibility (may)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "The guest may to rest in the bedroom after lunch.",
        "pron": "dı gest mey tu rest in dı BEDruum AFtır lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The guest mays rest in the bedroom after lunch.",
        "pron": "dı gest meyz rest in dı BEDruum AFtır lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "The guest will rest in the bedroom after lunch.",
        "pron": "dı gest vil rest in dı BEDruum AFtır lanç",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('dinlenecek') yerine ihtimal ('dinlenebilir') anlatıldığı için 'may' kullanılır."
      },
      {
        "en": "The guest may resting in the bedroom after lunch.",
        "pron": "dı gest mey RESting in dı BEDruum AFtır lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali bildirirken 'may + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'may + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Sabah e-postamı yanıtlayabilir misin?",
    "ua": "Чи не міг би ти відповісти́ на мій електро́нний лист уранці?",
    "uaPron": "çı ne mih bı tı vidpovisTI na miy elekTRONnıy lıst uRANtsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "Could you to answer my email in the morning?",
        "pron": "kud yuu tu ENsır may İİmeyl in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could answer my email in the morning?",
        "pron": "duu yuu kud ENsır may İİmeyl in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' hiçbir zaman birlikte kullanılmaz."
      },
      {
        "en": "Could you answer my email in the morning?",
        "pron": "kud yuu ENsır may İİmeyl in dı MOORning",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "You could answer my email in the morning?",
        "pron": "yuu kud ENsır may İİmeyl in dı MOORning",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you answering my email in the morning?",
        "pron": "kud yuu ENsıring may İİmeyl in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('answer') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (Why + can)",
    "tr": "Müşteriler bu hafta sonu alışveriş merkezinde neden alışveriş yapabiliyorlar?",
    "ua": "Чому́ поку́пці мо́жуть роби́ти поку́пки в торго́вому це́нтрі ци́ми вихідни́ми?",
    "uaPron": "çoMU poKUPtsi MOjut roBItı poKUPkı v torHOvomu TSENtri TSImı vıhidNImı",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why do customers can shop at the shopping mall this weekend?",
        "pron": "vay duu KAStımırz ken şap et dı ŞAping mool dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru kurabilir; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "Why customers can shop at the shopping mall this weekend?",
        "pron": "vay KAStımırz ken şap et dı ŞAping mool dis Vİİkend",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'can' yardımcı fiili 'customers' öznesinden önce yer almalıdır."
      },
      {
        "en": "Why can customers to shop at the shopping mall this weekend?",
        "pron": "vay ken KAStımırz tu şap et dı ŞAping mool dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Why can customers shop at the shopping mall this weekend?",
        "pron": "vay ken KAStımırz şap et dı ŞAping mool dis Vİİkend",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "Why can customers shopping at the shopping mall this weekend?",
        "pron": "vay ken KAStımırz ŞAping et dı ŞAping mool dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('shop') kullanılır."
      }
    ],
    "expTR": "'can' ile neden sorusu kurarken 'Why + can + Özne + yalın fiil (V1)?' sırası kullanılır.",
    "expEN": "Form reason questions with 'can' using 'Why + can + Subject + base verb (V1)?'.",
    "expUA": "Питання про причину з 'can' будуються за схемою 'Why + can + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Amcam yarın yeni fikrini patronuyla konuşabilecek.",
    "ua": "Мій дя́дько змо́же обговори́ти свою́ нову́ іде́ю зі свої́м бо́сом за́втра.",
    "uaPron": "miy DYADko ZMOje obhovoRItı svoYU noVU iDEyu zi svoYİM BOsom ZAVtra",
    "correctIndex": 0,
    "options": [
      {
        "en": "My uncle will be able to talk about his new idea tomorrow.",
        "pron": "may ANkıl vil bii EYbıl tu took ıBAUT hiz nyuu ayDİİı tıMOrou",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My uncle will can talk about his new idea tomorrow.",
        "pron": "may ANkıl vil ken took ıBAUT hiz nyuu ayDİİı tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "My uncle will able to talk about his new idea tomorrow.",
        "pron": "may ANkıl vil EYbıl tu took ıBAUT hiz nyuu ayDİİı tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "My uncle will be able talk about his new idea tomorrow.",
        "pron": "may ANkıl vil bii EYbıl took ıBAUT hiz nyuu ayDİİı tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My uncle will be able to talking about his new idea tomorrow.",
        "pron": "may ANkıl vil bii EYbıl tu TOOking ıBAUT hiz nyuu ayDİİı tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('talk') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Hemşire hastanedeki hastaya hızla yardım etmeyi başardı.",
    "ua": "Медсестра́ змогла́ шви́дко допомогти́ паціє́нтові в ліка́рні.",
    "uaPron": "medsesTRA zmohLA ŞVIDko dopomohTI patsiENtovi v liKARni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The nurse could help the guest at the hospital quickly.",
        "pron": "dı nörs kud help dı gest et dı HASpıtıl KVİKli",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'was able to' tercih edilir."
      },
      {
        "en": "The nurse were able to help the guest at the hospital quickly.",
        "pron": "dı nörs vöör EYbıl tu help dı gest et dı HASpıtıl KVİKli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'The nurse' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "The nurse was able help the guest at the hospital quickly.",
        "pron": "dı nörs vaz EYbıl help dı gest et dı HASpıtıl KVİKli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'was able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The nurse was able to helped the guest at the hospital quickly.",
        "pron": "dı nörs vaz EYbıl tu helpt dı gest et dı HASpıtıl KVİKli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'was able to' kalıbından sonra ana fiil '-ed' almaz, yalın halde ('help') kalır."
      },
      {
        "en": "The nurse was able to help the guest at the hospital quickly.",
        "pron": "dı nörs vaz EYbıl tu help dı gest et dı HASpıtıl KVİKli",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "Tekil öznelerle geçmişte belirli bir işi çabayla başarmayı anlatmak için 'was able to + V1' kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' to describe a specific past achievement.",
    "expUA": "З підметами в однині для опису конкретного досягнення в минулому вживається 'was able to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "might - Günlük İhtimal (Possibility)",
    "tr": "Turistler hafta sonu müzeye gitmeye çalışabilirler.",
    "ua": "Тури́сти мо́жуть спро́бувати піти́ до музе́ю ци́ми вихідни́ми.",
    "uaPron": "tuRIStı MOjut SPRObuvatı piTI do muZEyu TSImı vıhidNImı",
    "correctIndex": 1,
    "options": [
      {
        "en": "The tourists might to try the local food at the restaurant.",
        "pron": "dı TUUrısts mayt tu tray dı LOUkıl fuud et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The tourists might try the local food at the restaurant.",
        "pron": "dı TUUrısts mayt tray dı LOUkıl fuud et dı REstırant",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "The tourists mights try the local food at the restaurant.",
        "pron": "dı TUUrısts mayts tray dı LOUkıl fuud et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "The tourists will try the local food at the restaurant.",
        "pron": "dı TUUrısts vil tray dı LOUkıl fuud et dı REstırant",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('deneyecekler') yerine ihtimal ('deneyebilirler') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "The tourists might trying the local food at the restaurant.",
        "pron": "dı TUUrısts mayt TRAYing dı LOUkıl fuud et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali bildirirken 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Mektubu yarın sabah bana getirebilir misin?",
    "ua": "Чи не міг би ти принести́ мені́ листа́ за́втра вра́нці?",
    "uaPron": "çı ne mih bı tı prınesTI meNİ lısTA ZAVtra VRANtsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "Could you to bring me the letter tomorrow morning?",
        "pron": "kud yuu tu bring mii dı LEtır tıMOrou MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could bring me the letter tomorrow morning?",
        "pron": "duu yuu kud bring mii dı LEtır tıMOrou MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' hiçbir zaman birlikte kullanılmaz."
      },
      {
        "en": "Could you bring me the letter tomorrow morning?",
        "pron": "kud yuu bring mii dı LEtır tıMOrou MOORning",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "You could bring me the letter tomorrow morning?",
        "pron": "yuu kud bring mii dı LEtır tıMOrou MOORning",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you bringing me the letter tomorrow morning?",
        "pron": "kud yuu BRİNging mii dı LEtır tıMOrou MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('bring') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "could - Geçmiş Genel Yetenek (Past General Ability)",
    "tr": "Komşum işe gitmeden önce parkta egzersiz yapabiliyordu.",
    "ua": "Мій сусі́д міг займа́тися спо́ртом у па́рку пе́ред робо́тою.",
    "uaPron": "miy suSİD mih zayMAtısya SPORtom u PARku PEred roBOtoyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "My neighbor can exercise in the park before work.",
        "pron": "may NEYbır ken EKşırsayz in dı park biFOOR vörk",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Zaman Hatası: Cümle geçmişteki bir alışkanlık ve yeteneği ('yapabiliyordu') anlattığı için şimdiki zaman 'can' yerine 'could' kullanılır."
      },
      {
        "en": "My neighbor could exercise in the park before work.",
        "pron": "may NEYbır kud EKşırsayz in dı park biFOOR vörk",
        "tag": "General Ability (could)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor could to exercise in the park before work.",
        "pron": "may NEYbır kud tu EKşırsayz in dı park biFOOR vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My neighbor could exercised in the park before work.",
        "pron": "may NEYbır kud EKşırsayzd in dı park biFOOR vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' zaten geçmiş zaman anlamı taşır; fiil '-ed' almaz, yalın ('exercise') kalır."
      },
      {
        "en": "My neighbor did could exercise in the park before work.",
        "pron": "may NEYbır did kud EKşırsayz in dı park biFOOR vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'did' hiçbir zaman yan yana kullanılmaz."
      }
    ],
    "expTR": "Geçmişte sahip olunan genel bir beceriyi veya yapabilme durumunu anlatmak için 'could + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to describe a general ability in the past.",
    "expUA": "Для опису загальної здібності чи можливості в минулому вживається 'could + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Onlar yarın ofiste mektubu teslim alabilecekler.",
    "ua": "Вони́ змо́жуть отри́мати листа́ в о́фісі за́втра.",
    "uaPron": "voNI ZMOjut otRImatı lısTA v Ofisi ZAVtra",
    "correctIndex": 4,
    "options": [
      {
        "en": "They will can receive the letter at the office tomorrow.",
        "pron": "dey vil ken riSİİV dı LEtır et di Ofis tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "They will able to receive the letter at the office tomorrow.",
        "pron": "dey vil EYbıl tu riSİİV dı LEtır et di Ofis tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "They will be able receive the letter at the office tomorrow.",
        "pron": "dey vil bii EYbıl riSİİV dı LEtır et di Ofis tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "They will be able to receiving the letter at the office tomorrow.",
        "pron": "dey vil bii EYbıl tu riSİİving dı LEtır et di Ofis tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('receive') kalır."
      },
      {
        "en": "They will be able to receive the letter at the office tomorrow.",
        "pron": "dey vil bii EYbıl tu riSİİV dı LEtır et di Ofis tıMOrou",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Kasiyer dün süpermarkette çantamı bulmayı başardı.",
    "ua": "Каси́рові вдало́ся знайти́ мою́ су́мку в суперма́ркеті вчо́ра.",
    "uaPron": "kaSIrovi vdaLOsya znayTI moYU SUMku v superMARketi VÇOra",
    "correctIndex": 0,
    "options": [
      {
        "en": "The cashier managed to find my bag at the supermarket yesterday.",
        "pron": "dı keŞİİR MEnicd tu faynd may beg et dı SUUpırmarkıt YEStırdey",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "The cashier could find my bag at the supermarket yesterday.",
        "pron": "dı keŞİİR kud faynd may beg et dı SUUpırmarkıt YEStırdey",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'managed to' tercih edilir."
      },
      {
        "en": "The cashier managed find my bag at the supermarket yesterday.",
        "pron": "dı keŞİİR MEnicd faynd may beg et dı SUUpırmarkıt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The cashier were able to find my bag at the supermarket yesterday.",
        "pron": "dı keŞİİR vöör EYbıl tu faynd may beg et dı SUUpırmarkıt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'The cashier' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "The cashier managed to found my bag at the supermarket yesterday.",
        "pron": "dı keŞİİR MEnicd tu faund may beg et dı SUUpırmarkıt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra fiilin 2. hâli ('found') değil yalın hâli ('find') gelir."
      }
    ],
    "expTR": "Geçmişte zorlukla gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı kullanılır.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished with effort in the past.",
    "expUA": "Для одноразового позитивного досягнення в складній ситуації в минулому вживається 'managed to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "may - Günlük İhtimal (Possibility)",
    "tr": "Ev arkadaşım akşam oturma odasında arkadaşıyla sohbet edebilir.",
    "ua": "Мій сусі́д по кімна́ті мо́же побала́кати зі свої́м дру́гом у віта́льні вве́чері.",
    "uaPron": "miy suSİD po kimNAti MOje pobaLAkatı zi svoYİM DRUhom u viTALni VVEçeri",
    "correctIndex": 3,
    "options": [
      {
        "en": "My roommate may to chat with his friend in the living room in the evening.",
        "pron": "may RUUMmeyt mey tu çet vit hiz frend in dı Lİving ruum in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My roommate mays chat with his friend in the living room in the evening.",
        "pron": "may RUUMmeyt meyz çet vit hiz frend in dı Lİving ruum in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "My roommate will chat with his friend in the living room in the evening.",
        "pron": "may RUUMmeyt vil çet vit hiz frend in dı Lİving ruum in di İİVning",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('sohbet edecek') yerine ihtimal ('sohbet edebilir') anlatıldığı için 'may' kullanılır."
      },
      {
        "en": "My roommate may chat with his friend in the living room in the evening.",
        "pron": "may RUUMmeyt mey çet vit hiz frend in dı Lİving ruum in di İİVning",
        "tag": "Possibility (may)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "My roommate may chatting with his friend in the living room in the evening.",
        "pron": "may RUUMmeyt mey ÇEting vit hiz frend in dı Lİving ruum in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali bildirirken 'may + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'may + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Bugün öğretmene ev ödevi hakkında soru sorabilir misin?",
    "ua": "Чи не міг би ти запита́ти вчи́теля про дома́шнє завда́ння сього́дні?",
    "uaPron": "çı ne mih bı tı zapıTAtı VÇItelya pro doMAŞnye zavDANnya syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Could you to ask the teacher about the homework today?",
        "pron": "kud yuu tu esk dı Tİİçır ıBAUT dı HOUMvörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could ask the teacher about the homework today?",
        "pron": "duu yuu kud esk dı Tİİçır ıBAUT dı HOUMvörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' hiçbir zaman birlikte kullanılmaz."
      },
      {
        "en": "Could you ask the teacher about the homework today?",
        "pron": "kud yuu esk dı Tİİçır ıBAUT dı HOUMvörk tıDEY",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "You could ask the teacher about the homework today?",
        "pron": "yuu kud esk dı Tİİçır ıBAUT dı HOUMvörk tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you asking the teacher about the homework today?",
        "pron": "kud yuu ESking dı Tİİçır ıBAUT dı HOUMvörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('ask') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "can - Wh- Yetenek Sorusu (Which + can)",
    "tr": "Turistler tatil sırasında hangi şehri ziyaret edebilirler?",
    "ua": "Яке́ мі́сто тури́сти мо́жуть відві́дати під час відпу́стки?",
    "uaPron": "yaKE MİSto tuRIStı MOjut vidVİdatı pid ças vidPUSTkı",
    "correctIndex": 3,
    "options": [
      {
        "en": "Which city do the tourists can visit during the vacation?",
        "pron": "viç Sİti duu dı TUUrısts ken Vİzit DYUUring dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına soru kurabilir; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "Which city the tourists can visit during the vacation?",
        "pron": "viç Sİti dı TUUrısts ken Vİzit DYUUring dı veyKEYşın",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'can' yardımcı fiili 'the tourists' öznesinden önce yer almalıdır."
      },
      {
        "en": "Which city can the tourists to visit during the vacation?",
        "pron": "viç Sİti ken dı TUUrısts tu Vİzit DYUUring dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Which city can the tourists visit during the vacation?",
        "pron": "viç Sİti ken dı TUUrısts Vİzit DYUUring dı veyKEYşın",
        "tag": "General Ability (can)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "Which city can the tourists visiting during the vacation?",
        "pron": "viç Sİti ken dı TUUrısts Vİziting DYUUring dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can' sonrasında fiil '-ing' almaz, yalın halde ('visit') kullanılır."
      }
    ],
    "expTR": "'can' ile seçim sorusu kurarken 'Which + İsim + can + Özne + yalın fiil (V1)?' sırası kullanılır.",
    "expEN": "Form choice questions with 'can' using 'Which + Noun + can + Subject + base verb (V1)?'.",
    "expUA": "Питання вибору з 'can' будуються за схемою 'Which + Іменник + can + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Ailem gelecek hafta sonu tatilde güzel vakit geçirebilecek.",
    "ua": "Мої́ батьки́ змо́жуть до́бре провести́ час на відпочи́нку насту́пних вихідни́х.",
    "uaPron": "moYİ batKI ZMOjut DOBre provesTI ças na vidpoÇINku nasTUPnıh vıhidNIH",
    "correctIndex": 0,
    "options": [
      {
        "en": "My parents will be able to spend good time on holiday next weekend.",
        "pron": "may PErınts vil bii EYbıl tu spend gud taym on HAlıdey nekst Vİİkend",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My parents will can spend good time on holiday next weekend.",
        "pron": "may PErınts vil ken spend gud taym on HAlıdey nekst Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "My parents will able to spend good time on holiday next weekend.",
        "pron": "may PErınts vil EYbıl tu spend gud taym on HAlıdey nekst Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "My parents will be able spend good time on holiday next weekend.",
        "pron": "may PErınts vil bii EYbıl spend gud taym on HAlıdey nekst Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My parents will be able to spending good time on holiday next weekend.",
        "pron": "may PErınts vil bii EYbıl tu SPENding gud taym on HAlıdey nekst Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('spend') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "A2",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Şoför dün gece tren istasyonuna zamanında varmayı başardı.",
    "ua": "Воді́й зміг вча́сно прибу́ти на залізни́чний вокза́л учо́ра вве́чері.",
    "uaPron": "voDİY zmih VÇASno prıBUtı na zalizNIÇnıy vokZAL uÇOra VVEçeri",
    "correctIndex": 4,
    "options": [
      {
        "en": "The driver could arrive at the train station on time yesterday evening.",
        "pron": "dı DRAYvır kud ıRAYV et dı treyn STEYşın on taym YEStırdey İİVning",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'was able to' tercih edilir."
      },
      {
        "en": "The driver were able to arrive at the train station on time yesterday evening.",
        "pron": "dı DRAYvır vöör EYbıl tu ıRAYV et dı treyn STEYşın on taym YEStırdey İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'The driver' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "The driver was able arrive at the train station on time yesterday evening.",
        "pron": "dı DRAYvır vaz EYbıl ıRAYV et dı treyn STEYşın on taym YEStırdey İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'was able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The driver was able to arrived at the train station on time yesterday evening.",
        "pron": "dı DRAYvır vaz EYbıl tu ıRAYVD et dı treyn STEYşın on taym YEStırdey İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'was able to' kalıbından sonra ana fiil '-ed' almaz, yalın halde ('arrive') kalır."
      },
      {
        "en": "The driver was able to arrive at the train station on time yesterday evening.",
        "pron": "dı DRAYvır vaz EYbıl tu ıRAYV et dı treyn STEYşın on taym YEStırdey İİVning",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "Tekil öznelerle geçmişte belirli bir işi çabayla başarmayı anlatmak için 'was able to + V1' kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' to describe a specific past achievement.",
    "expUA": "З підметами в однині для опису конкретного досягнення в минулому вживається 'was able to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "might - Günlük İhtimal (Possibility)",
    "tr": "Hava soğuk; teyzem bugün sıcak ceketini giyebilir.",
    "ua": "Пого́да холо́дна; моя́ ті́тка мо́же одягну́ти свою́ те́плу ку́ртку сього́дні.",
    "uaPron": "poHOda hoLODna; moYA TİTka MOje odyahNUtı svoYU TEPlu KURTku syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "The weather is cold; my aunt might to wear her warm jacket today.",
        "pron": "dı VEdır iz kould; may ent mayt tu veer hör voorm CEkıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The weather is cold; my aunt might wear her jacket today.",
        "pron": "dı VEdır iz kould; may ent mayt veer hör CEkıt tıDEY",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "The weather is cold; my aunt mights wear her jacket today.",
        "pron": "dı VEdır iz kould; may ent mayts veer hör CEkıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "The weather is cold; my aunt will wear her jacket today.",
        "pron": "dı VEdır iz kould; may ent vil veer hör CEkıt tıDEY",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('giyecek') yerine ihtimal ('giyebilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "The weather is cold; my aunt might wearing her jacket today.",
        "pron": "dı VEdır iz kould; may ent mayt VEring hör CEkıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali bildirirken 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "POSSIBILITY",
    "category": "Could - Nazik Rica (Polite Request)",
    "tr": "Lütfen banyoya temiz havlu veya ayakkabı koyabilir misin?",
    "ua": "Чи не міг би ти поста́вити взуття́ бі́ля две́рей у ва́нну?",
    "uaPron": "çı ne mih bı tı posTAvıtı vzutTYA Bİlya DVErey u VANnu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Could you to put the shoes near the bathroom door?",
        "pron": "kud yuu tu put dı şuuz niır dı BETHruum door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'Could you' rica kalıbından sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Do you could put the shoes near the bathroom door?",
        "pron": "duu yuu kud put dı şuuz niır dı BETHruum door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' yardımcı fiili ile 'do' hiçbir zaman birlikte kullanılmaz."
      },
      {
        "en": "Could you put the shoes near the bathroom door?",
        "pron": "kud yuu put dı şuuz niır dı BETHruum door",
        "tag": "Polite Request (Could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "You could put the shoes near the bathroom door?",
        "pron": "yuu kud put dı şuuz niır dı BETHruum door",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Rica sorusu kurarken 'Could' kelimesi 'you' öznesinin başında yer almalıdır."
      },
      {
        "en": "Could you putting the shoes near the bathroom door?",
        "pron": "kud yuu PUting dı şuuz niır dı BETHruum door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'Could you' sonrasında ana fiil '-ing' almaz, yalın halde ('put') kalır."
      }
    ],
    "expTR": "Birinden nazikçe bir şey yapmasını isterken 'Could you + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'Could you + base verb (V1)?' to make a polite request.",
    "expUA": "Для ввічливого прохання вживається конструкція 'Could you + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Meslektaşım yeni internet bağlantısıyla raporu zamanında paylaşabilecek.",
    "ua": "Мій коле́га змо́же вча́сно поділи́тися зві́том із нови́м інтерне́т-з'є́днанням.",
    "uaPron": "miy koLEha ZMOje VÇASno podiLItısya ZVİtom iz noVİM interNET-ZYEDnannyam",
    "correctIndex": 2,
    "options": [
      {
        "en": "My colleague will can share the report on time with the new internet connection.",
        "pron": "may KAliig vil ken şeer dı riPOORT on taym vit dı nyuu İNtırnet kıNEKşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "My colleague will able to share the report on time with the new internet connection.",
        "pron": "may KAliig vil EYbıl tu şeer dı riPOORT on taym vit dı nyuu İNtırnet kıNEKşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "My colleague will be able to share the report on time with the new internet connection.",
        "pron": "may KAliig vil bii EYbıl tu şeer dı riPOORT on taym vit dı nyuu İNtırnet kıNEKşın",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My colleague will be able share the report on time with the new internet connection.",
        "pron": "may KAliig vil bii EYbıl şeer dı riPOORT on taym vit dı nyuu İNtırnet kıNEKşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My colleague will be able to sharing the report on time with the new internet connection.",
        "pron": "may KAliig vil bii EYbıl tu ŞEring dı riPOORT on taym vit dı nyuu İNtırnet kıNEKşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('share') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Yoğun trafiğe ve kalabalığa rağmen yolcular son uçağa yetişmeyi başardılar.",
    "ua": "Попри си́льний тра́фік і на́товп, пасажи́рам вдало́ся всти́гнути на оста́нній літа́к.",
    "uaPron": "POprı SILnıy TRAfik i NAtovp, pasaJIram vdaLOsya VSTIHnutı na osTANniy liTAK",
    "correctIndex": 0,
    "options": [
      {
        "en": "Despite the heavy traffic and crowd, the passengers managed to catch the last plane.",
        "pron": "disPAYT dı HEvi TREfik end kraud, dı PEsıncırz MEnicd tu keç dı last pleyn",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "Despite the heavy traffic and crowd, the passengers could catch the last plane.",
        "pron": "disPAYT dı HEvi TREfik end kraud, dı PEsıncırz kud keç dı last pleyn",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte çaba gerektiren tek seferlik olumlu başarıda 'could' yerine 'managed to' veya 'were able to' kullanılır."
      },
      {
        "en": "Despite the heavy traffic and crowd, the passengers managed catch the last plane.",
        "pron": "disPAYT dı HEvi TREfik end kraud, dı PEsıncırz MEnicd keç dı last pleyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Despite the heavy traffic and crowd, the passengers was able to catch the last plane.",
        "pron": "disPAYT dı HEvi TREfik end kraud, dı PEsıncırz vaz EYbıl tu keç dı last pleyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: Çoğul 'the passengers' öznesi ile 'was' değil 'were' yardımcı fiili kullanılır."
      },
      {
        "en": "Despite the heavy traffic and crowd, the passengers managed to caught the last plane.",
        "pron": "disPAYT dı HEvi TREfik end kraud, dı PEsıncırz MEnicd tu koot dı last pleyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra fiilin 2. hâli ('caught') değil yalın hâli ('catch') gelir."
      }
    ],
    "expTR": "Geçmişte zorlu koşullara rağmen gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı tercih edilir.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished despite difficulties in the past.",
    "expUA": "Для одноразового позитивного досягнення попри труднощі в минулому вживається 'managed to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was/were able to - Wh- Başarı Sorusu (How + were + able to)",
    "tr": "Takım arkadaşın fener olmadan karanlıkta anahtarlarını nasıl bulabildi?",
    "ua": "Як твій това́риш по кома́нді зміг знайти́ свої́ ключі́ в те́мряві без ліхта́рика?",
    "uaPron": "yak tviy toVAriş po koMANdi zmih znayTI svoYİ klyuÇİ v TEMryavi bez lihTArika",
    "correctIndex": 4,
    "options": [
      {
        "en": "How did your teammate able to find his keys without a flashlight?",
        "pron": "hau did yor TİİMmeyt EYbıl tu faynd hiz kiiz viDAUT ı FLEŞlayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'able to' bir sıfat öbeğidir; geçmiş zaman sorusu 'did' ile değil 'was / were' ile kurulur."
      },
      {
        "en": "How your teammate was able to find his keys without a flashlight?",
        "pron": "hau yor TİİMmeyt vaz EYbıl tu faynd hiz kiiz viDAUT ı FLEŞlayt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'was' yardımcı fiili 'your teammate' öznesinden önce yer almalıdır."
      },
      {
        "en": "How were your teammate able to find his keys without a flashlight?",
        "pron": "hau vöör yor TİİMmeyt EYbıl tu faynd hiz kiiz viDAUT ı FLEŞlayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'your teammate' tekil özne olduğu için 'were' değil 'was' kullanılır."
      },
      {
        "en": "How was your teammate able find his keys without a flashlight?",
        "pron": "hau vaz yor TİİMmeyt EYbıl faynd hiz kiiz viDAUT ı FLEŞlayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "How was your teammate able to find his keys without a flashlight?",
        "pron": "hau vaz yor TİİMmeyt EYbıl tu faynd hiz kiiz viDAUT ı FLEŞlayt",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki belirli bir başarının nasıl gerçekleştiğini sorarken 'How + was/were + Özne + able to + V1?' kalıbı kullanılır.",
    "expEN": "To ask how a specific past achievement happened, use 'How + was/were + Subject + able to + V1?'.",
    "expUA": "Щоб запитати, як відбулося конкретне досягнення в минулому, вживайте 'How + was/were + Підмет + able to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Belirsiz Durum ve İhtimal (Possibility)",
    "tr": "Şemsiyeni sırt çantana koy; toplantıdan sonra hava değişebilir ve yağmur başlayabilir.",
    "ua": "Поклади́ парасо́льку в рюкза́к; пі́сля зу́стрічі пого́да мо́же зміни́тися і поча́тися дощ.",
    "uaPron": "poklaDI paraSOLku v ryukZAK; PİSlya ZUstriçi poHOda MOje zmiNItısya i poÇAtısya doşç",
    "correctIndex": 1,
    "options": [
      {
        "en": "Put your umbrella in your backpack; the rain might to start after the meeting.",
        "pron": "put yor amBREla in yor BEKpek; dı reyn mayt tu start AFtır dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Put your umbrella in your backpack; the rain might start after the meeting.",
        "pron": "put yor amBREla in yor BEKpek; dı reyn mayt start AFtır dı Mİİting",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Put your umbrella in your backpack; the rain mights start after the meeting.",
        "pron": "put yor amBREla in yor BEKpek; dı reyn mayts start AFtır dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "Put your umbrella in your backpack; the rain will start after the meeting.",
        "pron": "put yor amBREla in yor BEKpek; dı reyn vil start AFtır dı Mİİting",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir gelecek ('başlayacak') yerine ihtimal ('başlayabilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "Put your umbrella in your backpack; the rain might starting after the meeting.",
        "pron": "put yor amBREla in yor BEKpek; dı reyn mayt STARting AFtır dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimal ve uyarı bildirirken 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility or precaution.",
    "expUA": "Для вираження невпевненої ймовірності чи застереження вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "could / might - Wh- İhtimal Seçimi (Which + could)",
    "tr": "Sence hangi gönüllü bu hafta sonu gençlere projeyi açıklayabilir?",
    "ua": "Як ти ду́маєш, яки́й волонте́р міг би поясни́ти проє́кт мо́лоді ци́ми вихідни́ми?",
    "uaPron": "yak tı DUmayeş, yaKIY volonTER mih bı poyasNItı proYEKT MOlodi TSImı vıhidNImı",
    "correctIndex": 3,
    "options": [
      {
        "en": "Which volunteer do you think could to explain the project to young people this weekend?",
        "pron": "viç valınTİİR duu yuu tink kud tu ikSPLEYN dı PRAcekt tu yang Pİİpıl dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Which volunteer do you think could explains the project to young people this weekend?",
        "pron": "viç valınTİİR duu yuu tink kud ikSPLEYNZ dı PRAcekt tu yang Pİİpıl dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' yardımcı fiilinden sonra ana fiil '-s' takısı almaz, yalın ('explain') kalır."
      },
      {
        "en": "Which volunteer does you think could explain the project to young people this weekend?",
        "pron": "viç valınTİİR daz yuu tink kud ikSPLEYN dı PRAcekt tu yang Pİİpıl dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'you' öznesi ile soru sorulurken 'does' değil 'do' yardımcı fiili kullanılır."
      },
      {
        "en": "Which volunteer do you think could explain the project to young people this weekend?",
        "pron": "viç valınTİİR duu yuu tink kud ikSPLEYN dı PRAcekt tu yang Pİİpıl dis Vİİkend",
        "tag": "Possibility (could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Which volunteer do you think could explaining the project to young people this weekend?",
        "pron": "viç valınTİİR duu yuu tink kud ikSPLEYning dı PRAcekt tu yang Pİİpıl dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında fiil '-ing' almaz, yalın halde ('explain') kalır."
      }
    ],
    "expTR": "Seçenekler arasında bir ihtimal veya uygunluk sorarken 'Which + İsim + ... + could + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "Use 'Which + Noun + ... + could + base verb (V1)?' when asking about possibilities among options.",
    "expUA": "Для запитань про можливість вибору серед варіантів вживається 'Which + Іменник + ... + could + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Yöneticim yarın ofiste yeni programı tartışabilecek.",
    "ua": "Мій ме́неджер змо́же обговори́ти нови́й гра́фік в о́фісі за́втра.",
    "uaPron": "miy MEnecer ZMOje obhovoRItı noVIY HRAfik v Ofisi ZAVtra",
    "correctIndex": 3,
    "options": [
      {
        "en": "My manager will can discuss the new schedule at the office tomorrow.",
        "pron": "may MEnıcır vil ken disKAS dı nyuu SKEcuul et di Ofis tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "My manager will able to discuss the new schedule at the office tomorrow.",
        "pron": "may MEnıcır vil EYbıl tu disKAS dı nyuu SKEcuul et di Ofis tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "My manager will be able discuss the new schedule at the office tomorrow.",
        "pron": "may MEnıcır vil bii EYbıl disKAS dı nyuu SKEcuul et di Ofis tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My manager will be able to discuss the new schedule at the office tomorrow.",
        "pron": "may MEnıcır vil bii EYbıl tu disKAS dı nyuu SKEcuul et di Ofis tıMOrou",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My manager will be able to discussing the new schedule at the office tomorrow.",
        "pron": "may MEnıcır vil bii EYbıl tu disKAsing dı nyuu SKEcuul et di Ofis tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('discuss') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Gürültüye rağmen tamirci bisikleti zamanında onarmayı başardı.",
    "ua": "Попри шум, меха́нік зміг вча́сно відремонтува́ти велосипе́д.",
    "uaPron": "POprı şum, meHAnik zmih VÇASno vidremontuVAtı velosıPED",
    "correctIndex": 1,
    "options": [
      {
        "en": "Despite the noise, the mechanic could repair the bicycle on time.",
        "pron": "disPAYT dı noyz, dı mıKEnik kud riPEER dı BAYsıkıl on taym",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte zorlu bir durumda elde edilen tek seferlik olumlu başarıda 'could' yerine 'was able to' tercih edilir."
      },
      {
        "en": "Despite the noise, the mechanic was able to repair the bicycle on time.",
        "pron": "disPAYT dı noyz, dı mıKEnik vaz EYbıl tu riPEER dı BAYsıkıl on taym",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "Despite the noise, the mechanic were able to repair the bicycle on time.",
        "pron": "disPAYT dı noyz, dı mıKEnik vöör EYbıl tu riPEER dı BAYsıkıl on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'the mechanic' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "Despite the noise, the mechanic was able repair the bicycle on time.",
        "pron": "disPAYT dı noyz, dı mıKEnik vaz EYbıl riPEER dı BAYsıkıl on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'was able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Despite the noise, the mechanic was able to repaired the bicycle on time.",
        "pron": "disPAYT dı noyz, dı mıKEnik vaz EYbıl tu riPEERD dı BAYsıkıl on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'was able to' kalıbından sonra ana fiil '-ed' almaz, yalın halde ('repair') kalır."
      }
    ],
    "expTR": "Tekil öznelerle geçmişte zorluklara rağmen gerçekleştirilen tek seferlik başarılarda 'was able to + V1' kalıbı kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' for a single specific achievement accomplished despite difficulties.",
    "expUA": "З підметами в однині для одноразового досягнення попри труднощі в минулому вживається 'was able to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Wh- Başarı Sorusu (How + did + manage to)",
    "tr": "Müşteri cüzdanı olmadan faturayı nasıl ödemeyi başardı?",
    "ua": "Як кліє́нтові вдало́ся оплати́ти раху́нок без гаманця́?",
    "uaPron": "yak kliYENtovi vdaLOsya oplaTItı raHUnok bez hamanTSYA",
    "correctIndex": 4,
    "options": [
      {
        "en": "How could the customer pay the bill without a wallet?",
        "pron": "hau kud dı KAStımır pey dı bil viDAUT ı VAlıt",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Zor bir durumdaki tek seferlik başarıyı vurgulamak için 'did ... manage to' yapısı tercih edilir."
      },
      {
        "en": "How did the customer managed to pay the bill without a wallet?",
        "pron": "hau did dı KAStımır MEnicd tu pey dı bil viDAUT ı VAlıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: Soru cümlesinde 'did' yardımcı fiili varken 'manage' fiili '-ed' almaz, yalın kalır."
      },
      {
        "en": "How the customer did manage to pay the bill without a wallet?",
        "pron": "hau dı KAStımır did MEnic tu pey dı bil viDAUT ı VAlıt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'did' yardımcı fiili 'the customer' öznesinden önce yer almalıdır."
      },
      {
        "en": "How did the customer manage pay the bill without a wallet?",
        "pron": "hau did dı KAStımır MEnic pey dı bil viDAUT ı VAlıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'manage to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "How did the customer manage to pay the bill without a wallet?",
        "pron": "hau did dı KAStımır MEnic tu pey dı bil viDAUT ı VAlıt",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "'manage to' bir ana fiil gibi çekimlendiği için geçmiş zaman Wh- soruları 'Wh- + did + Özne + manage to + V1?' şeklinde kurulur.",
    "expEN": "Because 'manage to' behaves like a main verb, form past Wh- questions with 'Wh- + did + Subject + manage to + V1?'.",
    "expUA": "Оскільки 'manage to' відмінюється як основне дієслово, питання в минулому часі будуються за схемою 'Wh- + did + Підмет + manage to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Ulaşım ve Olay İhtimali (Possibility)",
    "tr": "Köprüdeki kaza yüzünden iş arkadaşım otobüsü kaçırabilir.",
    "ua": "Че́рез ава́рію на мосту́ мій коле́га по робо́ті мо́же спізни́тися на авто́бус.",
    "uaPron": "ÇErez aVAriyu na mosTU miy koLEha po roBOti MOje spizNItısya na avTObus",
    "correctIndex": 0,
    "options": [
      {
        "en": "Because of the accident on the bridge, my coworker might miss the bus.",
        "pron": "biKAZ ov di EKsıdınt on dı bric, may KOUvörkır mayt mis dı bas",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Because of the accident on the bridge, my coworker might to miss the bus.",
        "pron": "biKAZ ov di EKsıdınt on dı bric, may KOUvörkır mayt tu mis dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Because of the accident on the bridge, my coworker mights miss the bus.",
        "pron": "biKAZ ov di EKsıdınt on dı bric, may KOUvörkır mayts mis dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "Because of the accident on the bridge, my coworker will miss the bus.",
        "pron": "biKAZ ov di EKsıdınt on dı bric, may KOUvörkır vil mis dı bas",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir sonuç ('kaçıracak') yerine ihtimal ('kaçırabilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "Because of the accident on the bridge, my coworker might missing the bus.",
        "pron": "biKAZ ov di EKsıdınt on dı bric, may KOUvörkır mayt Mİsing dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali ifade etmek için 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "could - Wh- İhtimal Seçimi (Which + could)",
    "tr": "Sence yerel sakinler mahalleyi iyileştirmek için hangi fikri önerebilirler?",
    "ua": "Як ти ду́маєш, яку́ іде́ю місце́ві жи́телі могли́ б запропонува́ти, щоб покра́щити райо́н?",
    "uaPron": "yak tı DUmayeş, yaKU iDEyu misTSEvi JIteli mohLI b zaproponuVAtı, şçob pokRAşçıtı raYON",
    "correctIndex": 2,
    "options": [
      {
        "en": "Which idea do you think local residents could to suggest to improve the neighborhood?",
        "pron": "viç ayDİİı duu yuu tink LOUkıl REzıdınts kud tu sıCEst tu imPRUUV dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Which idea do you think local residents could suggests to improve the neighborhood?",
        "pron": "viç ayDİİı duu yuu tink LOUkıl REzıdınts kud sıCEsts tu imPRUUV dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' yardımcı fiilinden sonra ana fiil '-s' takısı almaz, yalın ('suggest') kalır."
      },
      {
        "en": "Which idea do you think local residents could suggest to improve the neighborhood?",
        "pron": "viç ayDİİı duu yuu tink LOUkıl REzıdınts kud sıCEst tu imPRUUV dı NEYbırhud",
        "tag": "Possibility (could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Which idea does you think local residents could suggest to improve the neighborhood?",
        "pron": "viç ayDİİı daz yuu tink LOUkıl REzıdınts kud sıCEst tu imPRUUV dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'you' öznesi ile soru sorulurken 'does' değil 'do' yardımcı fiili kullanılır."
      },
      {
        "en": "Which idea do you think local residents could suggesting to improve the neighborhood?",
        "pron": "viç ayDİİı duu yuu tink LOUkıl REzıdınts kud sıCESting tu imPRUUV dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında fiil '-ing' almaz, yalın halde ('suggest') kalır."
      }
    ],
    "expTR": "Seçenekler arasında bir ihtimal veya öneri sorarken 'Which + İsim + ... + could + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "Use 'Which + Noun + ... + could + base verb (V1)?' when asking about possible suggestions among options.",
    "expUA": "Для запитань про можливі пропозиції серед варіантів вживається 'Which + Іменник + ... + could + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Antrenörümüz gelecek hafta koşu pistinde takımı eğitebilecek.",
    "ua": "Наш тре́нер змо́же тренува́ти кома́нду на бігові́й дорі́жці насту́пного ти́жня.",
    "uaPron": "naş TREner ZMOje trenuVAtı koMANdu na bihoVİY doRİJtsi nasTUPnoho TIJnya",
    "correctIndex": 4,
    "options": [
      {
        "en": "Our coach will can train the team on the running track next week.",
        "pron": "aur kouç vil ken treyn dı tiim on dı RAning trek nekst viik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "Our coach will able to train the team on the running track next week.",
        "pron": "aur kouç vil EYbıl tu treyn dı tiim on dı RAning trek nekst viik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "Our coach will be able train the team on the running track next week.",
        "pron": "aur kouç vil bii EYbıl treyn dı tiim on dı RAning trek nekst viik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Our coach will be able to training the team on the running track next week.",
        "pron": "aur kouç vil bii EYbıl tu TREYning dı tiim on dı RAning trek nekst viik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('train') kalır."
      },
      {
        "en": "Our coach will be able to train the team on the running track next week.",
        "pron": "aur kouç vil bii EYbıl tu treyn dı tiim on dı RAning trek nekst viik",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Uzun sıraya rağmen ortağım kredi kartıyla ödemeyi tamamlamayı başardı.",
    "ua": "Попри до́вгу че́ргу, моє́му партне́рові вдало́ся заплати́ти креди́тною ка́рткою.",
    "uaPron": "POprı DOVhu ÇERhu, moYEmu partNErovi vdaLOsya zaplaTItı kreDITnoyu KARTkoyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Despite the long queue, my partner could pay with his credit card.",
        "pron": "disPAYT dı long kyuu, may PARTnır kud pey vit hiz KREdit kard",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte zorlu bir durumda elde edilen tek seferlik olumlu başarıda 'could' yerine 'managed to' kullanılır."
      },
      {
        "en": "Despite the long queue, my partner managed pay with his credit card.",
        "pron": "disPAYT dı long kyuu, may PARTnır MEnicd pey vit hiz KREdit kard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Despite the long queue, my partner managed to pay with his credit card.",
        "pron": "disPAYT dı long kyuu, may PARTnır MEnicd tu pey vit hiz KREdit kard",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "Despite the long queue, my partner were able to pay with his credit card.",
        "pron": "disPAYT dı long kyuu, may PARTnır vöör EYbıl tu pey vit hiz KREdit kard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'my partner' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "Despite the long queue, my partner managed to paid with his credit card.",
        "pron": "disPAYT dı long kyuu, may PARTnır MEnicd tu peyd vit hiz KREdit kard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra fiilin 2. hâli ('paid') değil yalın hâli ('pay') gelir."
      }
    ],
    "expTR": "Geçmişte zorluklara rağmen gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı tercih edilir.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished despite difficulties in the past.",
    "expUA": "Для одноразового позитивного досягнення попри труднощі в минулому вживається 'managed to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was/were able to - Wh- Başarı Sorusu (Where + were + able to)",
    "tr": "Polis memurları yoğun trafiğe rağmen şehir merkezine nasıl ulaşabildiler?",
    "ua": "Як поліце́йські змогли́ діста́тися це́нтру мі́ста попри си́льний тра́фік?",
    "uaPron": "yak poliTSEYski zmohLI disTAtısya TSENtru MİSta POprı SILnıy TRAfik",
    "correctIndex": 0,
    "options": [
      {
        "en": "How were the police officers able to reach downtown despite the heavy traffic?",
        "pron": "hau vöör dı pıLİİS Ofısırz EYbıl tu riiç DAUNtaun disPAYT dı HEvi TREfik",
        "tag": "Achievement (were able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "How did the police officers able to reach downtown despite the heavy traffic?",
        "pron": "hau did dı pıLİİS Ofısırz EYbıl tu riiç DAUNtaun disPAYT dı HEvi TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'able to' bir sıfat öbeğidir; geçmiş zaman sorusu 'did' ile değil 'was / were' ile kurulur."
      },
      {
        "en": "How the police officers were able to reach downtown despite the heavy traffic?",
        "pron": "hau dı pıLİİS Ofısırz vöör EYbıl tu riiç DAUNtaun disPAYT dı HEvi TREfik",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'were' yardımcı fiili 'the police officers' öznesinden önce yer almalıdır."
      },
      {
        "en": "How was the police officers able to reach downtown despite the heavy traffic?",
        "pron": "hau vaz dı pıLİİS Ofısırz EYbıl tu riiç DAUNtaun disPAYT dı HEvi TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: Çoğul 'the police officers' öznesi ile 'was' değil 'were' yardımcı fiili kullanılır."
      },
      {
        "en": "How were the police officers able reach downtown despite the heavy traffic?",
        "pron": "hau vöör dı pıLİİS Ofısırz EYbıl riiç DAUNtaun disPAYT dı HEvi TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      }
    ],
    "expTR": "Çoğul öznelerle geçmişteki belirli bir başarının nasıl gerçekleştiğini sorarken 'How + were + Özne + able to + V1?' kalıbı kullanılır.",
    "expEN": "With plural subjects, ask how a specific past achievement happened using 'How + were + Subject + able to + V1?'.",
    "expUA": "З підметами у множині питання про конкретне досягнення в минулому будуються за схемою 'How + were + Підмет + able to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "might not - Belirsiz Durum ve Olumsuz İhtimal (Negative Possibility)",
    "tr": "Akrabam yüksek fiyattan dolayı bu tatili karşılayamayabilir.",
    "ua": "Мій ро́дич мо́же не ма́ти змо́ги оплати́ти цю відпу́стку.",
    "uaPron": "miy ROdıç MOje ne MAtı ZMOhı oplaTItı tsyu vidPUSTku",
    "correctIndex": 3,
    "options": [
      {
        "en": "My relative doesn't might afford this vacation this year.",
        "pron": "may RElıtiv DAzınt mayt ıFOORD dis veyKEYşın dis yiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' olumsuz yapılırken 'doesn't' kullanılmaz; doğrudan 'might not' şeklinde yapılır."
      },
      {
        "en": "My relative might not to afford this vacation this year.",
        "pron": "may RElıtiv mayt nat tu ıFOORD dis veyKEYşın dis yiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might not' sonrasında gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My relative won't afford this vacation this year.",
        "pron": "may RElıtiv vount ıFOORD dis veyKEYşın dis yiır",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir durum ('karşılayamayacak') yerine ihtimal ('karşılayamayabilir') anlatıldığı için 'might not' kullanılır."
      },
      {
        "en": "My relative might not afford this vacation this year.",
        "pron": "may RElıtiv mayt nat ıFOORD dis veyKEYşın dis yiır",
        "tag": "Possibility (might not)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "My relative might not affording this vacation this year.",
        "pron": "may RElıtiv mayt nat ıFOORding dis veyKEYşın dis yiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might not' sonrasında ana fiil '-ing' almaz, yalın halde ('afford') kalır."
      }
    ],
    "expTR": "Kesin olmayan olumsuz ihtimalleri anlatmak için 'might not + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might not + base verb (V1)' to express an uncertain negative possibility.",
    "expUA": "Для вираження невпевненої заперечної ймовірності вживається 'might not + початкове дієслово (V1)'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "could - Wh- İhtimal Sorusu (Who + could)",
    "tr": "Sessizliğe rağmen kütüphanede bu akşam toplantıyı kim düzenleyebilir?",
    "ua": "Хто міг би організува́ти зу́стріч у бібліоте́ці сього́дні вве́чері?",
    "uaPron": "hto mih bı orhanizuVAtı ZUstriç u biblioTEtsi syoHODni VVEçeri",
    "correctIndex": 1,
    "options": [
      {
        "en": "Who could to organize the meeting at the library this evening?",
        "pron": "huu kud tu OORgınayz dı Mİİting et dı LAYbreri dis İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who could organize the meeting at the library this evening?",
        "pron": "huu kud OORgınayz dı Mİİting et dı LAYbreri dis İİVning",
        "tag": "Possibility (could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Who coulds organize the meeting at the library this evening?",
        "pron": "huu kudz OORgınayz dı Mİİting et dı LAYbreri dis İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' yardımcı fiili hiçbir zaman '-s' takısı almaz."
      },
      {
        "en": "Who does could organize the meeting at the library this evening?",
        "pron": "huu daz kud OORgınayz dı Mİİting et dı LAYbreri dis İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' kendi başına soru kurabilir; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Who could organizing the meeting at the library this evening?",
        "pron": "huu kud OORgınayzing dı Mİİting et dı LAYbreri dis İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında fiil '-ing' almaz, yalın halde ('organize') kalır."
      }
    ],
    "expTR": "Kimin bir işi yapabileceğine dair ihtimal sorarken 'Who + could + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "Use 'Who + could + base verb (V1)?' when asking who might be able to do something.",
    "expUA": "Для запитання про те, хто міг би виконати дію, вживається 'Who + could + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Gönüllüler yarın sabah saat onda fabrikadaki malzemeleri kontrol edebilecekler.",
    "ua": "Волонте́ри змо́жуть переві́рити матеріа́ли на фа́бриці за́втра о деся́тій ра́нку.",
    "uaPron": "volonTErı ZMOjut pereVİrıtı materiAlı na FABrıtsi ZAVtra o deSYAtiy RANku",
    "correctIndex": 1,
    "options": [
      {
        "en": "The volunteers will can check the materials at the factory tomorrow morning.",
        "pron": "dı valınTİİRZ vil ken çek dı mıTİİriılz et dı FEKtıri tıMOrou MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "The volunteers will be able to check the equipment at the factory tomorrow.",
        "pron": "dı valınTİİRZ vil bii EYbıl tu çek dı baksız et dı FEKtıri tıMOrou",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "The volunteers will able to check the boxes at the factory tomorrow.",
        "pron": "dı valınTİİRZ vil EYbıl tu çek dı BAKsız et dı FEKtıri tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "The volunteers will be able check the boxes at the factory tomorrow.",
        "pron": "dı valınTİİRZ vil bii EYbıl çek dı BAKsız et dı FEKtıri tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The volunteers will be able to checking the boxes at the factory tomorrow.",
        "pron": "dı valınTİİRZ vil bii EYbıl tu ÇEking dı BAKsız et dı FEKtıri tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('check') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Sakatlığa rağmen sporcumuz stadyumdaki yarışı kazanmayı başardı.",
    "ua": "Попри тра́вму, на́шому спортсме́нові вдало́ся ви́грати змага́ння на стадіо́ні.",
    "uaPron": "POprı TRAVmu, NAşomu sportsMEnovi vdaLOsya VIhratı zmaHANnya na stadiOni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Despite the injury, our teammate could win the game at the stadium.",
        "pron": "disPAYT di İNcıri, aur TİİMmeyt kud vin dı geym et dı STEYdiım",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte zorlu bir durumda elde edilen tek seferlik olumlu başarıda 'could' yerine 'managed to' kullanılır."
      },
      {
        "en": "Despite the injury, our teammate managed win the game at the stadium.",
        "pron": "disPAYT di İNcıri, aur TİİMmeyt MEnicd vin dı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Despite the injury, our teammate were able to win the game at the stadium.",
        "pron": "disPAYT di İNcıri, aur TİİMmeyt vöör EYbıl tu vin dı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'our teammate' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "Despite the injury, our teammate managed to won the game at the stadium.",
        "pron": "disPAYT di İNcıri, aur TİİMmeyt MEnicd tu van dı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra fiilin 2. hâli ('won') değil yalın hâli ('win') gelir."
      },
      {
        "en": "Despite the injury, our teammate managed to win the game at the stadium.",
        "pron": "disPAYT di İNcıri, aur TİİMmeyt MEnicd tu vin dı geym et dı STEYdiım",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte zorluklara rağmen gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı tercih edilir.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished despite difficulties in the past.",
    "expUA": "Для одноразового позитивного досягнення попри труднощі в минулому вживається 'managed to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was/were able to - Wh- Başarı Sorusu (How + was + able to)",
    "tr": "Patronun makbuz olmadan banka hesabındaki hatayı nasıl fark edebildi?",
    "ua": "Як твій бос зміг помі́тити поми́лку на ба́нківському раху́нку без квита́нції?",
    "uaPron": "yak tviy bos zmih poMİtıtı poMILku na BANkivskomu raHUnku bez kvıTANtsiyi",
    "correctIndex": 0,
    "options": [
      {
        "en": "How was your boss able to notice the mistake in the bank account without a receipt?",
        "pron": "hau vaz yor bas EYbıl tu NOUtıs dı misTEYK in dı benk ıKAUNT viDAUT ı riSİİT",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "How did your boss able to notice the mistake in the bank account without a receipt?",
        "pron": "hau did yor bas EYbıl tu NOUtıs dı misTEYK in dı benk ıKAUNT viDAUT ı riSİİT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'able to' bir sıfat öbeğidir; geçmiş zaman sorusu 'did' ile değil 'was / were' ile kurulur."
      },
      {
        "en": "How your boss was able to notice the mistake in the bank account without a receipt?",
        "pron": "hau yor bas vaz EYbıl tu NOUtıs dı misTEYK in dı benk ıKAUNT viDAUT ı riSİİT",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'was' yardımcı fiili 'your boss' öznesinden önce yer almalıdır."
      },
      {
        "en": "How were your boss able to notice the mistake in the bank account without a receipt?",
        "pron": "hau vöör yor bas EYbıl tu NOUtıs dı misTEYK in dı benk ıKAUNT viDAUT ı riSİİT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'your boss' tekil özne olduğu için 'were' değil 'was' kullanılır."
      },
      {
        "en": "How was your boss able notice the mistake in the bank account without a receipt?",
        "pron": "hau vaz yor bas EYbıl NOUtıs dı misTEYK in dı benk ıKAUNT viDAUT ı riSİİT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      }
    ],
    "expTR": "Geçmişteki belirli bir başarının nasıl gerçekleştiğini sorarken 'How + was/were + Özne + able to + V1?' kalıbı kullanılır.",
    "expEN": "To ask how a specific past achievement happened, use 'How + was/were + Subject + able to + V1?'.",
    "expUA": "Щоб запитати, як відбулося конкретне досягнення в минулому, вживайте 'How + was/were + Підмет + able to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Belirsiz Durum ve İhtimal (Possibility)",
    "tr": "Düşük pil yüzünden dizüstü bilgisayarın ekranı toplantı sırasında kapanabilir.",
    "ua": "Че́рез слабку́ батаре́ю екра́н ноутбу́ка мо́же ви́мкнутися під час зу́стрічі.",
    "uaPron": "ÇErez slabKU bataREyu ekRAN noutBUka MOje VIMknutısya pid ças ZUstriçi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Because of the low battery, the laptop screen might to stop during the meeting.",
        "pron": "biKAZ ov dı lou BEtıri, dı LEPtap skriin mayt tu stap DYUUring dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Because of the low battery, the laptop screen mights stop during the meeting.",
        "pron": "biKAZ ov dı lou BEtıri, dı LEPtap skriin mayts stap DYUUring dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "Because of the low battery, the laptop screen will stop during the meeting.",
        "pron": "biKAZ ov dı lou BEtıri, dı LEPtap skriin vil stap DYUUring dı Mİİting",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir sonuç ('duracak') yerine ihtimal ('durabilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "Because of the low battery, the laptop screen might stop during the meeting.",
        "pron": "biKAZ ov dı lou BEtıri, dı LEPtap skriin mayt stap DYUUring dı Mİİting",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Because of the low battery, the laptop screen might stopping during the meeting.",
        "pron": "biKAZ ov dı lou BEtıri, dı LEPtap skriin mayt STAping DYUUring dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali ifade etmek için 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "could - Wh- İhtimal Seçimi (Which + could)",
    "tr": "Sence hangi şirket üniversite öğrencilerine gelecek yıl daha iyi bir maaş sunabilir?",
    "ua": "Як ти ду́маєш, яка́ компа́нія могла́ б запропонува́ти кра́щу зарпла́ту насту́пного ро́ку?",
    "uaPron": "yak tı DUmayeş, yaKA komPAniya mohLA b zaproponuVAtı KRAşçu zarPLAtu nasTUPnoho ROku",
    "correctIndex": 2,
    "options": [
      {
        "en": "Which company do you think could to suggest a better salary next year?",
        "pron": "viç KAMpıni duu yuu tink kud tu sıCEst ı BEtır SElıri nekst yiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Which company do you think could suggests a better salary next year?",
        "pron": "viç KAMpıni duu yuu tink kud sıCEsts ı BEtır SElıri nekst yiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' yardımcı fiilinden sonra ana fiil '-s' takısı almaz, yalın ('suggest') kalır."
      },
      {
        "en": "Which company do you think could suggest a better salary next year?",
        "pron": "viç KAMpıni duu yuu tink kud sıCEst ı BEtır SElıri nekst yiır",
        "tag": "Possibility (could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Which company does you think could suggest a better salary next year?",
        "pron": "viç KAMpıni daz yuu tink kud sıCEst ı BEtır SElıri nekst yiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'you' öznesi ile soru sorulurken 'does' değil 'do' yardımcı fiili kullanılır."
      },
      {
        "en": "Which company do you think could suggesting a better salary next year?",
        "pron": "viç KAMpıni duu yuu tink kud sıCESting ı BEtır SElıri nekst yiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında fiil '-ing' almaz, yalın halde ('suggest') kalır."
      }
    ],
    "expTR": "Seçenekler arasında bir ihtimal sorarken 'Which + İsim + ... + could + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "Use 'Which + Noun + ... + could + base verb (V1)?' when asking about possibilities among options.",
    "expUA": "Для запитань про можливість вибору серед варіантів вживається 'Which + Іменник + ... + could + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "İtfaiyeci sırt çantasını evden taşıyabilecek.",
    "ua": "Поже́жник змо́же ви́нести рюкза́к із буди́нку.",
    "uaPron": "poJEJnık ZMOje VInestı ryukZAK iz buDYNku",
    "correctIndex": 4,
    "options": [
      {
        "en": "The firefighter will can carry the backpack from the house.",
        "pron": "dı FAYırfaytır vil ken KEri dı BEKpek fram dı haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "The firefighter will able to carry the backpack from the house.",
        "pron": "dı FAYırfaytır vil EYbıl tu KEri dı BEKpek fram dı haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "The firefighter will be able carry the backpack from the house.",
        "pron": "dı FAYırfaytır vil bii EYbıl KEri dı BEKpek fram dı haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The firefighter will be able to carrying the backpack from the house.",
        "pron": "dı FAYırfaytır vil bii EYbıl tu KEri-ing dı BEKpek fram dı haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('carry') kalır."
      },
      {
        "en": "The firefighter will be able to carry the backpack from the house.",
        "pron": "dı FAYırfaytır vil bii EYbıl tu KEri dı BEKpek fram dı haus",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Ağrıya rağmen ortağım projeyi zamanında bitirmeyi başardı.",
    "ua": "Попри біль, моє́му партне́рові вдало́ся вча́сно закінчи́ти проє́кт.",
    "uaPron": "POprı bil, moYEmu partNErovi vdaLOsya VÇASno zakinÇItı proYEKT",
    "correctIndex": 1,
    "options": [
      {
        "en": "Despite the pain, my partner could finish the project on time.",
        "pron": "disPAYT dı peyn, may PARTnır kud Fİniş dı PRAcekt on taym",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte zorlu bir durumda elde edilen tek seferlik olumlu başarıda 'could' yerine 'managed to' kullanılır."
      },
      {
        "en": "Despite the pain, my partner managed to finish the project on time.",
        "pron": "disPAYT dı peyn, may PARTnır MEnicd tu Fİniş dı PRAcekt on taym",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "Despite the pain, my partner managed finish the project on time.",
        "pron": "disPAYT dı peyn, may PARTnır MEnicd Fİniş dı PRAcekt on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Despite the pain, my partner were able to finish the project on time.",
        "pron": "disPAYT dı peyn, may PARTnır vöör EYbıl tu Fİniş dı PRAcekt on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'my partner' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "Despite the pain, my partner managed to finished the project on time.",
        "pron": "disPAYT dı peyn, may PARTnır MEnicd tu Fİnişt dı PRAcekt on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra ana fiil '-ed' almaz, yalın halde ('finish') kalır."
      }
    ],
    "expTR": "Geçmişte zorluklara rağmen gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı tercih edilir.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished despite difficulties in the past.",
    "expUA": "Для одноразового позитивного досягнення попри труднощі в минулому вживається 'managed to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was/were able to - Wh- Başarı Sorusu (How + were + able to)",
    "tr": "Yolcular kar sırasında köprüden nasıl geçebildiler?",
    "ua": "Як пасажи́ри змогли́ перейти́ міст під час снігопа́ду?",
    "uaPron": "yak pasaJIrı zmohLI pereyTI mist pid ças snihoPAdu",
    "correctIndex": 3,
    "options": [
      {
        "en": "How did the passengers able to cross the bridge during the snow?",
        "pron": "hau did dı PEsıncırz EYbıl tu kras dı bric DYUUring dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'able to' bir sıfat öbeğidir; geçmiş zaman sorusu 'did' ile değil 'was / were' ile kurulur."
      },
      {
        "en": "How the passengers were able to cross the bridge during the snow?",
        "pron": "hau dı PEsıncırz vöör EYbıl tu kras dı bric DYUUring dı snou",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'were' yardımcı fiili 'the passengers' öznesinden önce yer almalıdır."
      },
      {
        "en": "How was the passengers able to cross the bridge during the snow?",
        "pron": "hau vaz dı PEsıncırz EYbıl tu kras dı bric DYUUring dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: Çoğul 'the passengers' öznesi ile 'was' değil 'were' yardımcı fiili kullanılır."
      },
      {
        "en": "How were the passengers able to cross the bridge during the snow?",
        "pron": "hau vöör dı PEsıncırz EYbıl tu kras dı bric DYUUring dı snou",
        "tag": "Achievement (were able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "How were the passengers able cross the bridge during the snow?",
        "pron": "hau vöör dı PEsıncırz EYbıl kras dı bric DYUUring dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      }
    ],
    "expTR": "Çoğul öznelerle geçmişteki belirli bir başarının nasıl gerçekleştiğini sorarken 'How + were + Özne + able to + V1?' kalıbı kullanılır.",
    "expEN": "With plural subjects, ask how a specific past achievement happened using 'How + were + Subject + able to + V1?'.",
    "expUA": "З підметами у множині питання про конкретне досягнення в минулому будуються за схемою 'How + were + Підмет + able to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Belirsiz Durum ve İhtimal (Possibility)",
    "tr": "Şirket kar yüzünden toplantıyı iptal edebilir.",
    "ua": "Компа́нія мо́же скасува́ти зу́стріч че́рез сніг.",
    "uaPron": "komPAniya MOje skasuVAtı ZUstriç ÇErez snih",
    "correctIndex": 0,
    "options": [
      {
        "en": "The company might cancel the meeting because of the snow.",
        "pron": "dı KAMpıni mayt KENsıl dı Mİİting biKAZ ov dı snou",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "The company might to cancel the meeting because of the snow.",
        "pron": "dı KAMpıni mayt tu KENsıl dı Mİİting biKAZ ov dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The company mights cancel the meeting because of the snow.",
        "pron": "dı KAMpıni mayts KENsıl dı Mİİting biKAZ ov dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "The company will cancel the meeting because of the snow.",
        "pron": "dı KAMpıni vil KENsıl dı Mİİting biKAZ ov dı snou",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir karar ('iptal edecek') yerine ihtimal ('iptal edebilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "The company might canceling the meeting because of the snow.",
        "pron": "dı KAMpıni mayt KENsıling dı Mİİting biKAZ ov dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali ifade etmek için 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "could - Wh- İhtimal Sorusu (Who + could)",
    "tr": "Üniversite için iş arkadaşıma kim dizüstü bilgisayar ödünç verebilir?",
    "ua": "Хто міг би пози́чити моє́му коле́зі ноутбу́к для університе́ту?",
    "uaPron": "hto mih bı poZIçıtı moYEmu koLEzi noutBUK dlya universıTEtu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Who could to lend my coworker a laptop for the university?",
        "pron": "huu kud tu lend may KOUvörkır ı LEPtap for dı yuunıVÖRşıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who coulds lend my coworker a laptop for the university?",
        "pron": "huu kudz lend may KOUvörkır ı LEPtap for dı yuunıVÖRşıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' yardımcı fiili hiçbir zaman '-s' takısı almaz."
      },
      {
        "en": "Who could lend my coworker a laptop for the university?",
        "pron": "huu kud lend may KOUvörkır ı LEPtap for dı yuunıVÖRşıti",
        "tag": "Possibility (could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Who does could lend my coworker a laptop for the university?",
        "pron": "huu daz kud lend may KOUvörkır ı LEPtap for dı yuunıVÖRşıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' kendi başına soru kurabilir; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Who could lending my coworker a laptop for the university?",
        "pron": "huu kud LENding may KOUvörkır ı LEPtap for dı yuunıVÖRşıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında fiil '-ing' almaz, yalın halde ('lend') kalır."
      }
    ],
    "expTR": "Kimin bir işi yapabileceğine dair ihtimal sorarken 'Who + could + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "Use 'Who + could + base verb (V1)?' when asking who might be able to do something.",
    "expUA": "Для запитання про те, хто міг би виконати дію, вживається 'Who + could + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Kalabalığa rağmen müşteri sıranın yakınında cüzdanını bulmayı başardı.",
    "ua": "Попри на́товп, кліє́нт зміг знайти́ свій гамане́ць бі́ля че́рги.",
    "uaPron": "POprı NAtovp, kliYENT zmih znayTI sviy hamaNETS Bİlya ÇERhı",
    "correctIndex": 3,
    "options": [
      {
        "en": "Despite the crowd, the customer could find his wallet near the line.",
        "pron": "disPAYT dı kraud, dı KAStımır kud faynd hiz VAlıt niır dı layn",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte zorlu bir durumda elde edilen tek seferlik olumlu başarıda 'could' yerine 'was able to' tercih edilir."
      },
      {
        "en": "Despite the crowd, the customer were able to find his wallet near the line.",
        "pron": "disPAYT dı kraud, dı KAStımır vöör EYbıl tu faynd hiz VAlıt niır dı layn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'the customer' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "Despite the crowd, the customer was able find his wallet near the line.",
        "pron": "disPAYT dı kraud, dı KAStımır vaz EYbıl faynd hiz VAlıt niır dı layn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'was able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Despite the crowd, the customer was able to find his wallet near the line.",
        "pron": "disPAYT dı kraud, dı KAStımır vaz EYbıl tu faynd hiz VAlıt niır dı layn",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "Despite the crowd, the customer was able to found his wallet near the line.",
        "pron": "disPAYT dı kraud, dı KAStımır vaz EYbıl tu faund hiz VAlıt niır dı layn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'was able to' kalıbından sonra fiilin 2. hâli ('found') değil yalın hâli ('find') gelir."
      }
    ],
    "expTR": "Tekil öznelerle geçmişte zorluklara rağmen gerçekleştirilen tek seferlik başarılarda 'was able to + V1' kalıbı kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' for a single specific achievement accomplished despite difficulties.",
    "expUA": "З підметами в однині для одноразового досягнення попри труднощі в минулому вживається 'was able to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Wh- Başarı Sorusu (How + did + manage to)",
    "tr": "Kaza yüzünden polis memurları otoyola nasıl ulaşmayı başardılar?",
    "ua": "Як поліце́йським вдало́ся діста́тися шосе́ че́рез ава́рію?",
    "uaPron": "yak poliTSEYskım vdaLOsya disTAtısya şoSE ÇErez aVAriyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "How did the police officers manage to reach the highway because of the accident?",
        "pron": "hau did dı pıLİİS Ofısırz MEnic tu riiç dı HAYvey biKAZ ov di EKsıdınt",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "How could the police officers reach the highway because of the accident?",
        "pron": "hau kud dı pıLİİS Ofısırz riiç dı HAYvey biKAZ ov di EKsıdınt",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Zor bir durumdaki tek seferlik başarıyı vurgulamak için 'did ... manage to' yapısı tercih edilir."
      },
      {
        "en": "How did the police officers managed to reach the highway because of the accident?",
        "pron": "hau did dı pıLİİS Ofısırz MEnicd tu riiç dı HAYvey biKAZ ov di EKsıdınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: Soru cümlesinde 'did' yardımcı fiili varken 'manage' fiili '-ed' almaz, yalın kalır."
      },
      {
        "en": "How the police officers did manage to reach the highway because of the accident?",
        "pron": "hau dı pıLİİS Ofısırz did MEnic tu riiç dı HAYvey biKAZ ov di EKsıdınt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'did' yardımcı fiili 'the police officers' öznesinden önce yer almalıdır."
      },
      {
        "en": "How did the police officers manage reach the highway because of the accident?",
        "pron": "hau did dı pıLİİS Ofısırz MEnic riiç dı HAYvey biKAZ ov di EKsıdınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'manage to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      }
    ],
    "expTR": "'manage to' bir ana fiil gibi çekimlendiği için geçmiş zaman Wh- soruları 'Wh- + did + Özne + manage to + V1?' şeklinde kurulur.",
    "expEN": "Because 'manage to' behaves like a main verb, form past Wh- questions with 'Wh- + did + Subject + manage to + V1?'.",
    "expUA": "Оскільки 'manage to' відмінюється як основне дієслово, питання в минулому часі будуються за схемою 'Wh- + did + Підмет + manage to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Belirsiz Durum ve İhtimal (Possibility)",
    "tr": "Gürültü yüzünden komşularım şikayet edebilirler.",
    "ua": "Че́рез шум мої́ сусі́ди мо́жуть поска́ржитися.",
    "uaPron": "ÇErez şum moYİ suSİdı MOjut posKARjıtısya",
    "correctIndex": 4,
    "options": [
      {
        "en": "Because of the noise, my neighbors might to complain.",
        "pron": "biKAZ ov dı noyz, may NEYbırz mayt tu kımPLEYN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Because of the noise, my neighbors mights complain.",
        "pron": "biKAZ ov dı noyz, may NEYbırz mayts kımPLEYN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili hiçbir özneye göre '-s' takısı almaz."
      },
      {
        "en": "Because of the noise, my neighbors will complain.",
        "pron": "biKAZ ov dı noyz, may NEYbırz vil kımPLEYN",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir sonuç ('şikayet edecekler') yerine ihtimal ('şikayet edebilirler') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "Because of the noise, my neighbors might complaining.",
        "pron": "biKAZ ov dı noyz, may NEYbırz mayt kımPLEYning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      },
      {
        "en": "Because of the noise, my neighbors might complain.",
        "pron": "biKAZ ov dı noyz, may NEYbırz mayt kımPLEYN",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali ifade etmek için 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "could - Wh- İhtimal Seçimi (Which + could)",
    "tr": "Sence hangi akraban bu hafta sonu oturma odasını boyamamıza yardım edebilir?",
    "ua": "Як ти ду́маєш, яки́й ро́дич міг би допомогти́ нам пофарбува́ти віта́льню ци́ми вихідни́ми?",
    "uaPron": "yak tı DUmayeş, yaKIY ROdıç mih bı dopomohTI nam pofarbuVAtı viTALnyu TSImı vıhidNImı",
    "correctIndex": 2,
    "options": [
      {
        "en": "Which relative do you think could to help us paint the living room this weekend?",
        "pron": "viç RElıtiv duu yuu tink kud tu help as peynt dı Lİving ruum dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Which relative do you think could helps us paint the living room this weekend?",
        "pron": "viç RElıtiv duu yuu tink kud helps as peynt dı Lİving ruum dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' yardımcı fiilinden sonra ana fiil '-s' takısı almaz, yalın ('help') kalır."
      },
      {
        "en": "Which relative do you think could help us paint the living room this weekend?",
        "pron": "viç RElıtiv duu yuu tink kud help as peynt dı Lİving ruum dis Vİİkend",
        "tag": "Possibility (could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Which relative does you think could help us paint the living room this weekend?",
        "pron": "viç RElıtiv daz yuu tink kud help as peynt dı Lİving ruum dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'you' öznesi ile soru sorulurken 'does' değil 'do' yardımcı fiili kullanılır."
      },
      {
        "en": "Which relative do you think could helping us paint the living room this weekend?",
        "pron": "viç RElıtiv duu yuu tink kud HELping as peynt dı Lİving ruum dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında fiil '-ing' almaz, yalın halde ('help') kalır."
      }
    ],
    "expTR": "Seçenekler arasında bir ihtimal sorarken 'Which + İsim + ... + could + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "Use 'Which + Noun + ... + could + base verb (V1)?' when asking about possibilities among options.",
    "expUA": "Для запитань про можливість вибору серед варіантів вживається 'Which + Іменник + ... + could + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Gençler spor salonunda kendilerini geliştirebilecekler.",
    "ua": "Мо́лодь змо́же розвива́ти себе́ у спортза́лі.",
    "uaPron": "MOlod ZMOje rozvıVAtı seBE u sportZAli",
    "correctIndex": 1,
    "options": [
      {
        "en": "Young people will can develop themselves at the gym.",
        "pron": "yang Pİİpıl vil ken diVElıp demSELVZ et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "Young people will be able to develop themselves at the gym.",
        "pron": "yang Pİİpıl vil bii EYbıl tu diVElıp demSELVZ et dı cim",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "Young people will able to develop themselves at the gym.",
        "pron": "yang Pİİpıl vil EYbıl tu diVElıp demSELVZ et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "Young people will be able develop themselves at the gym.",
        "pron": "yang Pİİpıl vil bii EYbıl diVElıp demSELVZ et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Young people will be able to developing themselves at the gym.",
        "pron": "yang Pİİpıl vil bii EYbıl tu diVElıping demSELVZ et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('develop') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "B1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Gönüllü bu hafta sonu üniversitedeki programı planlayabilecek.",
    "ua": "Волонте́р змо́же спланува́ти гра́фік в університе́ті ци́ми вихідни́ми.",
    "uaPron": "volonTER ZMOje splanuVAtı HRAfik v universıTEti TSImı vıhidNImı",
    "correctIndex": 3,
    "options": [
      {
        "en": "The volunteer will can plan the schedule at the university this weekend.",
        "pron": "dı valınTİİR vil ken plen dı SKEcuul et dı yuunıVÖRşıti dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "The volunteer will able to plan the schedule at the university this weekend.",
        "pron": "dı valınTİİR vil EYbıl tu plen dı SKEcuul et dı yuunıVÖRşıti dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "The volunteer will be able plan the schedule at the university this weekend.",
        "pron": "dı valınTİİR vil bii EYbıl plen dı SKEcuul et dı yuunıVÖRşıti dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The volunteer will be able to plan the schedule at the university this weekend.",
        "pron": "dı valınTİİR vil bii EYbıl tu plen dı SKEcuul et dı yuunıVÖRşıti dis Vİİkend",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "The volunteer will be able to planning the schedule at the university this weekend.",
        "pron": "dı valınTİİR vil bii EYbıl tu PLEning dı SKEcuul et dı yuunıVÖRşıti dis Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('plan') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Yağmura rağmen itfaiyeci fabrikadaki her odayı kontrol etmeyi başardı.",
    "ua": "Попри дощ, поже́жникові вдало́ся переві́рити ко́жну кімна́ту на фа́бриці.",
    "uaPron": "POprı doşç, poJEJnıkovi vdaLOsya pereVİrıtı KOJnu kimNAtu na FABrıtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Despite the rain, the firefighter managed to check every room in the factory.",
        "pron": "disPAYT dı reyn, dı FAYırfaytır MEnicd tu çek EVri ruum in dı FEKtıri",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "Despite the rain, the firefighter could check every room in the factory.",
        "pron": "disPAYT dı reyn, dı FAYırfaytır kud çek EVri ruum in dı FEKtıri",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte zorlu bir durumda elde edilen tek seferlik olumlu başarıda 'could' yerine 'managed to' kullanılır."
      },
      {
        "en": "Despite the rain, the firefighter managed check every room in the factory.",
        "pron": "disPAYT dı reyn, dı FAYırfaytır MEnicd çek EVri ruum in dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Despite the rain, the firefighter were able to check every room in the factory.",
        "pron": "disPAYT dı reyn, dı FAYırfaytır vöör EYbıl tu çek EVri ruum in dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'the firefighter' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "Despite the rain, the firefighter managed to checked every room in the factory.",
        "pron": "disPAYT dı reyn, dı FAYırfaytır MEnicd tu çekt EVri ruum in dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra ana fiil '-ed' almaz, yalın halde ('check') kalır."
      }
    ],
    "expTR": "Geçmişte zorluklara rağmen gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı tercih edilir.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished despite difficulties in the past.",
    "expUA": "Для одноразового позитивного досягнення попри труднощі в минулому вживається 'managed to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was/were able to - Wh- Başarı Sorusu (How + was + able to)",
    "tr": "İş arkadaşın kalabalığın içinde müşteriyi nasıl tanıyabildi?",
    "ua": "Як твій коле́га по робо́ті зміг упізна́ти кліє́нта в на́товпі?",
    "uaPron": "yak tviy koLEha po roBOti zmih upizNAtı kliYENta v NAtovpi",
    "correctIndex": 4,
    "options": [
      {
        "en": "How did your coworker able to recognize the customer in the crowd?",
        "pron": "hau did yor KOUvörkır EYbıl tu REkıgnayz dı KAStımır in dı kraud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'able to' bir sıfat öbeğidir; geçmiş zaman sorusu 'did' ile değil 'was / were' ile kurulur."
      },
      {
        "en": "How your coworker was able to recognize the customer in the crowd?",
        "pron": "hau yor KOUvörkır vaz EYbıl tu REkıgnayz dı KAStımır in dı kraud",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'was' yardımcı fiili 'your coworker' öznesinden önce yer almalıdır."
      },
      {
        "en": "How were your coworker able to recognize the customer in the crowd?",
        "pron": "hau vöör yor KOUvörkır EYbıl tu REkıgnayz dı KAStımır in dı kraud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'your coworker' tekil özne olduğu için 'were' değil 'was' kullanılır."
      },
      {
        "en": "How was your coworker able recognize the customer in the crowd?",
        "pron": "hau vaz yor KOUvörkır EYbıl REkıgnayz dı KAStımır in dı kraud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "How was your coworker able to recognize the customer in the crowd?",
        "pron": "hau vaz yor KOUvörkır EYbıl tu REkıgnayz dı KAStımır in dı kraud",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki belirli bir başarının nasıl gerçekleştiğini sorarken 'How + was/were + Özne + able to + V1?' kalıbı kullanılır.",
    "expEN": "To ask how a specific past achievement happened, use 'How + was/were + Subject + able to + V1?'.",
    "expUA": "Щоб запитати, як відбулося конкретне досягнення в минулому, вживайте 'How + was/were + Підмет + able to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Belirsiz Durum ve İhtimal (Possibility)",
    "tr": "Sözleşmedeki bir hata yüzünden yönetici toplantıyı erteleyebilir.",
    "ua": "Че́рез поми́лку в контра́кті ме́неджер мо́же відкла́сти зу́стріч.",
    "uaPron": "ÇErez poMILku v konTRAKti MEnecer MOje vidKLAstı ZUstriç",
    "correctIndex": 1,
    "options": [
      {
        "en": "Because of a mistake in the contract, the manager might to delay the meeting.",
        "pron": "biKAZ ov ı misTEYK in dı KANtrekt, dı MEnıcır mayt tu diLEY dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Because of a mistake in the contract, the manager might delay the meeting.",
        "pron": "biKAZ ov ı misTEYK in dı KANtrekt, dı MEnıcır mayt diLEY dı Mİİting",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Because of a mistake in the contract, the manager mights delay the meeting.",
        "pron": "biKAZ ov ı misTEYK in dı KANtrekt, dı MEnıcır mayts diLEY dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "Because of a mistake in the contract, the manager will delay the meeting.",
        "pron": "biKAZ ov ı misTEYK in dı KANtrekt, dı MEnıcır vil diLEY dı Mİİting",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir sonuç ('erteleyecek') yerine ihtimal ('erteleyebilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "Because of a mistake in the contract, the manager might delaying the meeting.",
        "pron": "biKAZ ov ı misTEYK in dı KANtrekt, dı MEnıcır mayt diLEYing dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali ifade etmek için 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "could - Wh- İhtimal Sorusu (Who + could)",
    "tr": "Spor salonunda gençlere kuralları kim açıklayabilir?",
    "ua": "Хто міг би поясни́ти пра́вила мо́лоді у спортза́лі?",
    "uaPron": "hto mih bı poyasNItı PRAvıla MOlodi u sportZAli",
    "correctIndex": 2,
    "options": [
      {
        "en": "Who could to explain the rules to young people at the gym?",
        "pron": "huu kud tu ikSPLEYN dı ruulz tu yang Pİİpıl et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who coulds explain the rules to young people at the gym?",
        "pron": "huu kudz ikSPLEYN dı ruulz tu yang Pİİpıl et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' yardımcı fiili hiçbir zaman '-s' takısı almaz."
      },
      {
        "en": "Who could explain the rules to young people at the gym?",
        "pron": "huu kud ikSPLEYN dı ruulz tu yang Pİİpıl et dı cim",
        "tag": "Possibility (could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Who does could explain the rules to young people at the gym?",
        "pron": "huu daz kud ikSPLEYN dı ruulz tu yang Pİİpıl et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' kendi başına soru kurabilir; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Who could explaining the rules to young people at the gym?",
        "pron": "huu kud ikSPLEYning dı ruulz tu yang Pİİpıl et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında fiil '-ing' almaz, yalın halde ('explain') kalır."
      }
    ],
    "expTR": "Kimin bir işi yapabileceğine dair ihtimal sorarken 'Who + could + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "Use 'Who + could + base verb (V1)?' when asking who might be able to do something.",
    "expUA": "Для запитання про те, хто міг би виконати дію, вживається 'Who + could + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Tamirci yeni parçalarla yarın şirketin otobüsünü onarabilecek.",
    "ua": "Меха́нік змо́же відремонтува́ти авто́бус компа́нії за́втра з нови́ми дета́лями.",
    "uaPron": "meHAnik ZMOje vidremontuVAtı avTObus komPAniyi ZAVtra z noVImı deTAlyamı",
    "correctIndex": 2,
    "options": [
      {
        "en": "The mechanic will can repair the company bus tomorrow.",
        "pron": "dı mıKEnik vil ken riPEER dı KAMpıni bas tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "The mechanic will able to repair the company bus tomorrow.",
        "pron": "dı mıKEnik vil EYbıl tu riPEER dı KAMpıni bas tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "The mechanic will be able to repair the company bus tomorrow.",
        "pron": "dı mıKEnik vil bii EYbıl tu riPEER dı KAMpıni bas tıMOrou",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic will be able repair the company bus tomorrow.",
        "pron": "dı mıKEnik vil bii EYbıl riPEER dı KAMpıni bas tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "The mechanic will be able to repairing the company bus tomorrow.",
        "pron": "dı mıKEnik vil bii EYbıl tu riPEEring dı KAMpıni bas tıMOrou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('repair') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Zayıf internet bağlantısına rağmen meslektaşım raporu patrona göndermeyi başardı.",
    "ua": "Попри слабке́ інтерне́т-з'є́днання, моє́му коле́зі вдало́ся надісла́ти звіт бо́сові.",
    "uaPron": "POprı slabKE interNET-ZYEDnannya, moYEmu koLEzi vdaLOsya nadisLAtı zvit BOsovi",
    "correctIndex": 4,
    "options": [
      {
        "en": "Despite the weak internet connection, my colleague could send the report to the boss.",
        "pron": "disPAYT dı viik İNtırnet kıNEKşın, may KAliig kud send dı riPOORT tu dı bas",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte zorlu bir durumda elde edilen tek seferlik olumlu başarıda 'could' yerine 'managed to' kullanılır."
      },
      {
        "en": "Despite the weak internet connection, my colleague managed send the report to the boss.",
        "pron": "disPAYT dı viik İNtırnet kıNEKşın, may KAliig MEnicd send dı riPOORT tu dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'managed to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Despite the weak internet connection, my colleague were able to send the report to the boss.",
        "pron": "disPAYT dı viik İNtırnet kıNEKşın, may KAliig vöör EYbıl tu send dı riPOORT tu dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'my colleague' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "Despite the weak internet connection, my colleague managed to sent the report to the boss.",
        "pron": "disPAYT dı viik İNtırnet kıNEKşın, may KAliig MEnicd tu sent dı riPOORT tu dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'managed to' yapısından sonra fiilin 2. hâli ('sent') değil yalın hâli ('send') gelir."
      },
      {
        "en": "Despite the weak internet connection, my colleague managed to send the report to the boss.",
        "pron": "disPAYT dı viik İNtırnet kıNEKşın, may KAliig MEnicd tu send dı riPOORT tu dı bas",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte zorluklara rağmen gerçekleştirilen tek seferlik olumlu başarılarda 'managed to + V1' kalıbı tercih edilir.",
    "expEN": "Use 'managed to + V1' for a single positive achievement accomplished despite difficulties in the past.",
    "expUA": "Для одноразового позитивного досягнення попри труднощі в минулому вживається 'managed to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was/were able to - Wh- Başarı Sorusu (How + was + able to)",
    "tr": "Antrenör sakatlığa rağmen takım arkadaşını stadyumdaki maça nasıl hazırlayabildi?",
    "ua": "Як тре́нер зміг підготува́ти твого́ това́риша по кома́нді до ма́тчу на стадіо́ні попри тра́вму?",
    "uaPron": "yak TREner zmih pidhotuVAtı tvoHO toVArişa po koMANdi do MATçu na stadiOni POprı TRAVmu",
    "correctIndex": 0,
    "options": [
      {
        "en": "How was the coach able to prepare your teammate for the game at the stadium despite the injury?",
        "pron": "hau vaz dı kouç EYbıl tu priPEER yor TİİMmeyt for dı geym et dı STEYdiım disPAYT di İNcıri",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "How did the coach able to prepare your teammate for the game at the stadium despite the injury?",
        "pron": "hau did dı kouç EYbıl tu priPEER yor TİİMmeyt for dı geym et dı STEYdiım disPAYT di İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'able to' bir sıfat öbeğidir; geçmiş zaman sorusu 'did' ile değil 'was / were' ile kurulur."
      },
      {
        "en": "How the coach was able to prepare your teammate for the game at the stadium despite the injury?",
        "pron": "hau dı kouç vaz EYbıl tu priPEER yor TİİMmeyt for dı geym et dı STEYdiım disPAYT di İNcıri",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'was' yardımcı fiili 'the coach' öznesinden önce yer almalıdır."
      },
      {
        "en": "How were the coach able to prepare your teammate for the game at the stadium despite the injury?",
        "pron": "hau vöör dı kouç EYbıl tu priPEER yor TİİMmeyt for dı geym et dı STEYdiım disPAYT di İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'the coach' tekil özne olduğu için 'were' değil 'was' kullanılır."
      },
      {
        "en": "How was the coach able prepare your teammate for the game at the stadium despite the injury?",
        "pron": "hau vaz dı kouç EYbıl priPEER yor TİİMmeyt for dı geym et dı STEYdiım disPAYT di İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      }
    ],
    "expTR": "Geçmişteki belirli bir başarının nasıl gerçekleştiğini sorarken 'How + was/were + Özne + able to + V1?' kalıbı kullanılır.",
    "expEN": "To ask how a specific past achievement happened, use 'How + was/were + Subject + able to + V1?'.",
    "expUA": "Щоб запитати, як відбулося конкретне досягнення в минулому, вживайте 'How + was/were + Підмет + able to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "might not - Belirsiz Durum ve Olumsuz İhtimal (Negative Possibility)",
    "tr": "Uzun sıra yüzünden yolcular saat üçteki uçağa yetişemeyebilirler.",
    "ua": "Че́рез до́вгу че́ргу пасажи́ри мо́жуть не всти́гнути на літа́к о тре́тій годи́ні.",
    "uaPron": "ÇErez DOVhu ÇERhu pasaJIrı MOjut ne VSTIHnutı na liTAK o TREtiy hoDIni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Because of the long queue, the passengers don't might catch the plane.",
        "pron": "biKAZ ov dı long kyuu, dı PEsıncırz dount mayt keç dı pleyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' olumsuz yapılırken 'don't' kullanılmaz; doğrudan 'might not' şeklinde yapılır."
      },
      {
        "en": "Because of the long queue, the passengers might not to catch the plane.",
        "pron": "biKAZ ov dı long kyuu, dı PEsıncırz mayt nat tu keç dı pleyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might not' sonrasında gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Because of the long queue, the passengers won't catch the plane.",
        "pron": "biKAZ ov dı long kyuu, dı PEsıncırz vount keç dı pleyn",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir sonuç ('yetişemeyecekler') yerine ihtimal ('yetişemeyebilirler') anlatıldığı için 'might not' kullanılır."
      },
      {
        "en": "Because of the long queue, the passengers might not catch the plane.",
        "pron": "biKAZ ov dı long kyuu, dı PEsıncırz mayt nat keç dı pleyn",
        "tag": "Possibility (might not)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Because of the long queue, the passengers might not catching the plane.",
        "pron": "biKAZ ov dı long kyuu, dı PEsıncırz mayt nat KEçing dı pleyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might not' sonrasında ana fiil '-ing' almaz, yalın halde ('catch') kalır."
      }
    ],
    "expTR": "Kesin olmayan olumsuz ihtimalleri anlatmak için 'might not + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might not + base verb (V1)' to express an uncertain negative possibility.",
    "expUA": "Для вираження невпевненої заперечної ймовірності вживається 'might not + початкове дієслово (V1)'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "could - Wh- İhtimal Seçimi (Which + could)",
    "tr": "Sence yerel sakinler şehir merkezindeki yoğun trafiği azaltmak için hangi projeyi destekleyebilirler?",
    "ua": "Як ти ду́маєш, яки́й проє́кт місце́ві жи́телі могли́ б підтри́мати, щоб зме́ншити тра́фік?",
    "uaPron": "yak tı DUmayeş, yaKIY proYEKT misTSEvi JIteli mohLI b pidTRImatı, şçob ZMENşıtı TRAfik",
    "correctIndex": 1,
    "options": [
      {
        "en": "Which project do you think local residents could to support to reduce traffic?",
        "pron": "viç PRAcekt duu yuu tink LOUkıl REzıdınts kud tu sıPOORT tu riDYUUS TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Which project do you think local residents could support to reduce traffic?",
        "pron": "viç PRAcekt duu yuu tink LOUkıl REzıdınts kud sıPOORT tu riDYUUS TREfik",
        "tag": "Possibility (could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Which project do you think local residents could supports to reduce traffic?",
        "pron": "viç PRAcekt duu yuu tink LOUkıl REzıdınts kud sıPOORTS tu riDYUUS TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' yardımcı fiilinden sonra ana fiil '-s' takısı almaz, yalın ('support') kalır."
      },
      {
        "en": "Which project does you think local residents could support to reduce traffic?",
        "pron": "viç PRAcekt daz yuu tink LOUkıl REzıdınts kud sıPOORT tu riDYUUS TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'you' öznesi ile soru sorulurken 'does' değil 'do' yardımcı fiili kullanılır."
      },
      {
        "en": "Which project do you think local residents could supporting to reduce traffic?",
        "pron": "viç PRAcekt duu yuu tink LOUkıl REzıdınts kud sıPOORting tu riDYUUS TREfik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında fiil '-ing' almaz, yalın halde ('support') kalır."
      }
    ],
    "expTR": "Seçenekler arasında bir ihtimal sorarken 'Which + İsim + ... + could + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "Use 'Which + Noun + ... + could + base verb (V1)?' when asking about possibilities among options.",
    "expUA": "Для запитань про можливість вибору серед варіантів вживається 'Which + Іменник + ... + could + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "ABILITY",
    "category": "will be able to - Gelecek Yetenek Tuzağı (Future Ability)",
    "tr": "Patronum yarın öğleden sonra banka hesabındaki sorunu çözebilecek.",
    "ua": "Мій бос змо́же ви́рішити пробле́му з ба́нківським раху́нком за́втра пі́сля обі́ду.",
    "uaPron": "miy bos ZMOje VIrişıtı probLEmu z BANkivskım raHUnkom ZAVtra PİSlya oBİdu",
    "correctIndex": 1,
    "options": [
      {
        "en": "My boss will can fix the problem in the bank account tomorrow afternoon.",
        "pron": "may bas vil ken fiks dı PRAblım in dı benk ıKAUNT tıMOrou eftırNUUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gelecek Zamanda 'can' Tuzağı: İki modal yan yana gelmez; 'will can' yerine 'will be able to' kullanılır."
      },
      {
        "en": "My boss will be able to fix the problem in the bank account tomorrow afternoon.",
        "pron": "may bas vil bii EYbıl tu fiks dı PRAblım in dı benk ıKAUNT tıMOrou eftırNUUN",
        "tag": "Future Ability (will be able to)",
        "tagClass": "kt-ability",
        "whyNotTR": ""
      },
      {
        "en": "My boss will able to fix the problem in the bank account tomorrow afternoon.",
        "pron": "may bas vil EYbıl tu fiks dı PRAblım in dı benk ıKAUNT tıMOrou eftırNUUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'will able to' kalıbında 'be' fiili eksik bırakılamaz ('will be able to' olmalıdır)."
      },
      {
        "en": "My boss will be able fix the problem in the bank account tomorrow afternoon.",
        "pron": "may bas vil bii EYbıl fiks dı PRAblım in dı benk ıKAUNT tıMOrou eftırNUUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'be able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "My boss will be able to fixing the problem in the bank account tomorrow afternoon.",
        "pron": "may bas vil bii EYbıl tu FİKsing dı PRAblım in dı benk ıKAUNT tıMOrou eftırNUUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'will be able to' kalıbından sonra ana fiil '-ing' almaz, yalın halde ('fix') kalır."
      }
    ],
    "expTR": "Gelecek zamanda '-ebilmek' anlamı vermek için 'will can' yerine mutlaka 'will be able to + V1' kalıbı kullanılır.",
    "expEN": "To express ability in the future, always use 'will be able to + V1' (never 'will can').",
    "expUA": "Щоб виразити можливість у майбутньому, завжди вживайте 'will be able to + V1' (ніколи 'will can')."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "was able to - Tek Seferlik Zor Başarı (Specific Achievement)",
    "tr": "Uzun sıraya rağmen müşteri mağazadaki makbuzu kontrol etmeyi başardı.",
    "ua": "Попри до́вгу че́ргу, кліє́нт зміг переві́рити квита́нцію в магази́ні.",
    "uaPron": "POprı DOVhu ÇERhu, kliYENT zmih pereVİrıtı kvıTANtsiyu v mahaZİni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Despite the long line, the customer could check the receipt at the store.",
        "pron": "disPAYT dı long layn, dı KAStımır kud çek dı riSİİT et dı stoor",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Geçmişte zorlu bir durumda elde edilen tek seferlik olumlu başarıda 'could' yerine 'was able to' tercih edilir."
      },
      {
        "en": "Despite the long line, the customer were able to check the receipt at the store.",
        "pron": "disPAYT dı long layn, dı KAStımır vöör EYbıl tu çek dı riSİİT et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'be able to' Yardımcı Fiil Hatası: 'the customer' tekil özne olduğu için 'were' değil 'was' kullanılmalıdır."
      },
      {
        "en": "Despite the long line, the customer was able check the receipt at the store.",
        "pron": "disPAYT dı long layn, dı KAStımır vaz EYbıl çek dı riSİİT et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'was able to' yapısında 'to' edatı zorunludur; eksiltilemez."
      },
      {
        "en": "Despite the long line, the customer was able to check the receipt at the store.",
        "pron": "disPAYT dı long layn, dı KAStımır vaz EYbıl tu çek dı riSİİT et dı stoor",
        "tag": "Achievement (was able to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "Despite the long line, the customer was able to checked the receipt at the store.",
        "pron": "disPAYT dı long layn, dı KAStımır vaz EYbıl tu çekt dı riSİİT et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'was able to' kalıbından sonra ana fiil '-ed' almaz, yalın halde ('check') kalır."
      }
    ],
    "expTR": "Tekil öznelerle geçmişte zorluklara rağmen gerçekleştirilen tek seferlik başarılarda 'was able to + V1' kalıbı kullanılır.",
    "expEN": "With singular subjects, use 'was able to + V1' for a single specific achievement accomplished despite difficulties.",
    "expUA": "З підметами в однині для одноразового досягнення попри труднощі в минулому вживається 'was able to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ACHIEVEMENT",
    "category": "managed to - Wh- Başarı Sorusu (How + did + manage to)",
    "tr": "Gönüllüler fener olmadan karanlıkta şehir merkezine nasıl ulaşmayı başardılar?",
    "ua": "Як волонте́рам вдало́ся діста́тися це́нтру мі́ста в те́мряві без ліхта́рика?",
    "uaPron": "yak volonTEram vdaLOsya disTAtısya TSENtru MİSta v TEMryavi bez lihTArika",
    "correctIndex": 0,
    "options": [
      {
        "en": "How did the volunteers manage to reach downtown in the dark without a flashlight?",
        "pron": "hau did dı valınTİİRZ MEnic tu riiç DAUNtaun in dı dark viDAUT ı FLEŞlayt",
        "tag": "Achievement (managed to)",
        "tagClass": "kt-achievement",
        "whyNotTR": ""
      },
      {
        "en": "How could the volunteers reach downtown in the dark without a flashlight?",
        "pron": "hau kud dı valınTİİRZ riiç DAUNtaun in dı dark viDAUT ı FLEŞlayt",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Tek Seferlik Zor Başarı Tuzağı: Zor bir durumdaki tek seferlik başarıyı vurgulamak için 'did ... manage to' yapısı tercih edilir."
      },
      {
        "en": "How did the volunteers managed to reach downtown in the dark without a flashlight?",
        "pron": "hau did dı valınTİİRZ MEnicd tu riiç DAUNtaun in dı dark viDAUT ı FLEŞlayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çekim Eki Hatası: Soru cümlesinde 'did' yardımcı fiili varken 'manage' fiili '-ed' almaz, yalın kalır."
      },
      {
        "en": "How the volunteers did manage to reach downtown in the dark without a flashlight?",
        "pron": "hau dı valınTİİRZ did MEnic tu riiç DAUNtaun in dı dark viDAUT ı FLEŞlayt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru Hali Hatası: Soru cümlesinde 'did' yardımcı fiili 'the volunteers' öznesinden önce yer almalıdır."
      },
      {
        "en": "How did the volunteers manage reach downtown in the dark without a flashlight?",
        "pron": "hau did dı valınTİİRZ MEnic riiç DAUNtaun in dı dark viDAUT ı FLEŞlayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'manage to' kalıbında 'to' edatı zorunludur; eksiltilemez."
      }
    ],
    "expTR": "'manage to' bir ana fiil gibi çekimlendiği için geçmiş zaman Wh- soruları 'Wh- + did + Özne + manage to + V1?' şeklinde kurulur.",
    "expEN": "Because 'manage to' behaves like a main verb, form past Wh- questions with 'Wh- + did + Subject + manage to + V1?'.",
    "expUA": "Оскільки 'manage to' відмінюється як основне дієслово, питання в минулому часі будуються за схемою 'Wh- + did + Підмет + manage to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "might - Belirsiz Durum ve İhtimal (Possibility)",
    "tr": "Otoyoldaki yoğun trafik yüzünden antrenörümüz toplantıyı kaçırabilir.",
    "ua": "Че́рез си́льний тра́фік на шосе́ наш тре́нер мо́же спізни́тися на зу́стріч.",
    "uaPron": "ÇErez SILnıy TRAfik na şoSE naş TREner MOje spizNItısya na ZUstriç",
    "correctIndex": 4,
    "options": [
      {
        "en": "Because of the heavy traffic on the highway, our coach might to miss the meeting.",
        "pron": "biKAZ ov dı HEvi TREfik on dı HAYvey, aur kouç mayt tu mis dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Because of the heavy traffic on the highway, our coach mights miss the meeting.",
        "pron": "biKAZ ov dı HEvi TREfik on dı HAYvey, aur kouç mayts mis dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiili 3. tekil şahıslarda dahi '-s' takısı almaz."
      },
      {
        "en": "Because of the heavy traffic on the highway, our coach will miss the meeting.",
        "pron": "biKAZ ov dı HEvi TREfik on dı HAYvey, aur kouç vil mis dı Mİİting",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtimal vs. Kesinlik Çeldiricisi: Kesin bir sonuç ('kaçıracak') yerine ihtimal ('kaçırabilir') anlatıldığı için 'might' kullanılır."
      },
      {
        "en": "Because of the heavy traffic on the highway, our coach might missing the meeting.",
        "pron": "biKAZ ov dı HEvi TREfik on dı HAYvey, aur kouç mayt Mİsing dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' yardımcı fiilinden sonra ana fiil '-ing' almaz."
      },
      {
        "en": "Because of the heavy traffic on the highway, our coach might miss the meeting.",
        "pron": "biKAZ ov dı HEvi TREfik on dı HAYvey, aur kouç mayt mis dı Mİİting",
        "tag": "Possibility (might)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kesin olmayan bir ihtimali ifade etmek için 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження невпевненої ймовірності вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "could - Wh- İhtimal Sorusu (Who + could)",
    "tr": "Mahalledeki gençlere yeni kuralları kim açıklayabilir?",
    "ua": "Хто міг би поясни́ти нові́ пра́вила мо́лоді в райо́ні?",
    "uaPron": "hto mih bı poyasNItı noVİ PRAvıla MOlodi v raYOni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Who could to explain the new rules to young people in the neighborhood?",
        "pron": "huu kud tu ikSPLEYN dı nyuu ruulz tu yang Pİİpıl in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who coulds explain the new rules to young people in the neighborhood?",
        "pron": "huu kudz ikSPLEYN dı nyuu ruulz tu yang Pİİpıl in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' yardımcı fiili hiçbir zaman '-s' takısı almaz."
      },
      {
        "en": "Who could explain the new rules to young people in the neighborhood?",
        "pron": "huu kud ikSPLEYN dı nyuu ruulz tu yang Pİİpıl in dı NEYbırhud",
        "tag": "Possibility (could)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "Who does could explain the new rules to young people in the neighborhood?",
        "pron": "huu daz kud ikSPLEYN dı nyuu ruulz tu yang Pİİpıl in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' kendi başına soru kurabilir; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Who could explaining the new rules to young people in the neighborhood?",
        "pron": "huu kud ikSPLEYning dı nyuu ruulz tu yang Pİİpıl in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında fiil '-ing' almaz, yalın halde ('explain') kalır."
      }
    ],
    "expTR": "Kimin bir işi yapabileceğine dair ihtimal sorarken 'Who + could + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "Use 'Who + could + base verb (V1)?' when asking who might be able to do something.",
    "expUA": "Для запитання про те, хто міг би виконати дію, вживається 'Who + could + початкове дієслово (V1)?'."
  }
];
