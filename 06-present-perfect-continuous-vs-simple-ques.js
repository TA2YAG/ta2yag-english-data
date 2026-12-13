  const PPCS_QUESTION_BANK = [
    /* ==================== A1 SEVİYESİ (6 SORU - TEMEL SÜREÇ & SONUÇ GİRİŞ) ==================== */
    {
      level: "A1",
      sentenceType: "PERFECT_CONT",
      category: "Süren Eylem - Tren Garında Bekleyiş (Perfect Continuous)",
      tr: "Kırk dakikadır tren garında bekliyoruz.",
      ua: "Ми чека́ємо на вокза́лі вже со́рок хвили́н.",
      uaPron: "mı çeKAyemo na vokZAli vje SOrok hvıLIN",
      correctIndex: 0,
      options: [
        {
          en: "We have been waiting at the train station for forty minutes.",
          pron: "vii hev biin VEYting et dı treyn STEYşın for FOORti Mİnıts",
          tag: "Continuous (Süren Eylem)",
          tagClass: "kt-pcont",
          whyNotTR: ""
        },
        {
          en: "We are waiting at the train station for forty minutes.",
          pron: "vii aar VEYting et dı treyn STEYşın for FOORti Mİnıts",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şimdiki Zaman Tuzağı: Türkçede '-yor' olarak çevrilse de 'for forty minutes' (kırk dakikadır) gibi süre ifadeleriyle 'are waiting' değil 'have been waiting' kullanılır."
        },
        {
          en: "We have waiting at the train station for forty minutes.",
          pron: "vii hev VEYting et dı treyn STEYşın for FOORti Mİnıts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına mutlaka 'been' getirilmelidir."
        },
        {
          en: "We has been waiting at the train station for forty minutes.",
          pron: "vii hez biin VEYting et dı treyn STEYşın for FOORti Mİnıts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'We' çoğul öznesi ile 'has' değil 'have' kullanılır."
        },
        {
          en: "We have waited at the train station for forty minutes.",
          pron: "vii hev VEYtıd et dı treyn STEYşın for FOORti Mİnıts",
          tag: "Zıt Yapı (Simple)",
          tagClass: "kt-psimple",
          whyNotTR: "Bekleme gibi devam eden hareketli eylemlerin süresini ('for forty minutes') vurgularken Perfect Continuous tercih edilir."
        }
      ],
      expTR: "Geçmişte başlayıp şu an hala devam eden eylemler 'for / since' ile anlatılırken 'have/has been + V-ing' kullanılır.",
      expEN: "Use 'have/has been + V-ing' with 'for/since' for actions that started in the past and are still continuing now.",
      expUA: "Для дій, що почалися в минулому і тривають досі з 'for/since', використовується 'have/has been + V-ing'."
    },
    {
      level: "A1",
      sentenceType: "PERFECT_SIMPLE",
      category: "Durum Fiili - Tanışıklık Süresi (Stative Verb)",
      tr: "En iyi arkadaşımı 2019'dan beri tanıyorum.",
      ua: "Я зна́ю свого́ найлі́пшого дру́га з дві ти́сячі дев'ятна́дцятого ро́ку.",
      uaPron: "ya ZNAyu svoHO nayLİPşoho DRUha z dvi TIsyaçi devyatNADtsyatoho ROku",
      correctIndex: 1,
      options: [
        {
          en: "I have been knowing my best friend since 2019.",
          pron: "ay hev biin NOUing may best frend sins tuu TAUzınd naynTİİN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Durum Fiili Tuzağı: 'know' (tanımak/bilmek) bir durum fiilidir; cümlede 'since' olsa bile asla '-ing' almaz."
        },
        {
          en: "I have known my best friend since 2019.",
          pron: "ay hev noun may best frend sins tuu TAUzınd naynTİİN",
          tag: "Simple & Stative",
          tagClass: "kt-stative",
          whyNotTR: ""
        },
        {
          en: "I am knowing my best friend since 2019.",
          pron: "ay em NOUing may best frend sins tuu TAUzınd naynTİİN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'know' fiili hem '-ing' almaz hem de 'since' ile Şimdiki Zaman kullanılmaz."
        },
        {
          en: "I know my best friend since 2019.",
          pron: "ay nou may best frend sins tuu TAUzınd naynTİİN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişten bugüne uzanan süre ('since 2019') Geniş Zamanla ('know') değil, Present Perfect ('have known') ile anlatılır."
        },
        {
          en: "I has known my best friend since 2019.",
          pron: "ay hez noun may best frend sins tuu TAUzınd naynTİİN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'I' öznesi ile 'has' değil 'have' yardımcı fiili kullanılır."
        }
      ],
      expTR: "'Know' durum fiili olduğu için '-ing' almaz. Geçmişten bugüne süren tanışıklık 'have/has + V3 (known)' ile ifade edilir.",
      expEN: "'Know' is a stative verb and cannot take '-ing'. Express duration from past to present using 'have/has + V3 (known)'.",
      expUA: "'Know' є дієсловом стану і не приймає '-ing'. Тривалість від минулого до теперішнього виражається через 'have/has + V3 (known)'."
    },
    {
      level: "A1",
      sentenceType: "PERFECT_CONT",
      category: "Wh- Sorusu - Dil Öğrenme Süreci (Perfect Continuous Wh-)",
      tr: "Arkadaşlarınla ne zamandır İngilizce öğreniyorsun?",
      ua: "Як до́вго ти вивча́єш англі́йську мо́ву зі свої́ми дру́зями?",
      uaPron: "yak DOVho tı vıvÇAyeş anhLİYsku MOvu zi svoYİmı DRUzyamı",
      correctIndex: 2,
      options: [
        {
          en: "How long are you learning English with your friends?",
          pron: "hau long aar yuu LÖÖRning İNGliş vit yor frendz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) sorusunda 'are you learning' değil 'have you been learning' kullanılır."
        },
        {
          en: "How long you have been learning English with your friends?",
          pron: "hau long yuu hev biin LÖÖRning İNGliş vit yor frendz",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'have' yardımcı fiili özneden ('you') önce gelmelidir."
        },
        {
          en: "How long have you been learning English with your friends?",
          pron: "hau long hev yuu biin LÖÖRning İNGliş vit yor frendz",
          tag: "Continuous (Süren Eylem)",
          tagClass: "kt-pcont",
          whyNotTR: ""
        },
        {
          en: "How long have you learning English with your friends?",
          pron: "hau long hev yuu LÖÖRning İNGliş vit yor frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yapıda 'been' yardımcı fiili eksik bırakılmıştır."
        },
        {
          en: "How many have you learned English with your friends?",
          pron: "hau MEni hev yuu lörnd İNGliş vit yor frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Süre sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
        }
      ],
      expTR: "'How long...?' (Ne zamandır?) sorusu eylemin devam eden süresini sorduğu için 'How long + have/has + özne + been + V-ing' kalıbıyla kurulur.",
      expEN: "'How long...?' asks about ongoing duration and uses the pattern 'How long + have/has + subject + been + V-ing'.",
      expUA: "Питання 'How long...?' запитує про тривалість дії і будується за схемою 'How long + have/has + підмет + been + V-ing'."
    },
    {
      level: "A1",
      sentenceType: "PERFECT_SIMPLE",
      category: "Tamamlanmış Miktar - Kafe Sohbeti (Perfect Simple)",
      tr: "O bugün kafede üç fincan kahve içti.",
      ua: "Вона́ сього́дні ви́пила три ча́шки ка́ви в кафе́.",
      uaPron: "voNA syoHODni VIpıla trı ÇAşkı KAvı v kaFE",
      correctIndex: 3,
      options: [
        {
          en: "She has been drinking three cups of coffee at the cafe today.",
          pron: "şii hez biin DRİNking trii kaps ov KAfi et dı kaFEY tıDEY",
          tag: "Zıt Yapı (Continuous)",
          tagClass: "kt-pcont",
          whyNotTR: "Süreç vs. Miktar Tuzağı: 'three cups of coffee' (üç fincan kahve) tamamlanmış net bir miktar belirttiği için Continuous yerine Perfect Simple kullanılır."
        },
        {
          en: "She have drunk three cups of coffee at the cafe today.",
          pron: "şii hev drank trii kaps ov KAfi et dı kaFEY tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'She' tekil öznesi ile 'have' değil 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "She is drinking three cups of coffee at the cafe today.",
          pron: "şii iz DRİNking trii kaps ov KAfi et dı kaFEY tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Bitmiş bir sayıyı ve sonucu ('üç fincan içti') anlatmak için Şimdiki Zaman kullanılmaz."
        },
        {
          en: "She has drunk three cups of coffee at the cafe today.",
          pron: "şii hez drank trii kaps ov KAfi et dı kaFEY tıDEY",
          tag: "Simple & Stative",
          tagClass: "kt-psimple",
          whyNotTR: ""
        },
        {
          en: "She has drink three cups of coffee at the cafe today.",
          pron: "şii hez drink trii kaps ov KAfi et dı kaFEY tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('drink') değil 3. hali ('drunk') gelmelidir."
        }
      ],
      expTR: "Tamamlanmış net bir sayı veya miktar ('three cups') verildiğinde eylemin sonucu öne çıkar ve 'has + V3 (drunk)' kullanılır.",
      expEN: "When a completed number or quantity ('three cups') is stated, focus on the result using 'has + V3 (drunk)'.",
      expUA: "Коли вказано завершену кількість ('three cups'), акцент робиться на результаті, тому вживається 'has + V3 (drunk)'."
    },
    {
      level: "A1",
      sentenceType: "PERFECT_CONT",
      category: "Süren Eylem - Spor Salonu Antrenmanı (Perfect Continuous)",
      tr: "Sabah saat sekizden beri spor salonunda antrenman yapıyorum.",
      ua: "Я трену́юся у спортза́лі з восьмо́ї годи́ни ра́нку.",
      uaPron: "ya treNUyusya u sportZAli z vosMOyi hoDInı RANku",
      correctIndex: 4,
      options: [
        {
          en: "I am working out at the gym since eight o'clock in the morning.",
          pron: "ay em VÖRking aut et dı cim sins eyt ıKLAK in dı MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şimdiki Zaman Tuzağı: 'since eight o'clock' (saat sekizden beri) başlangıç noktası verildiği için 'am working out' değil 'have been working out' kullanılmalıdır."
        },
        {
          en: "I have working out at the gym since eight o'clock in the morning.",
          pron: "ay hev VÖRking aut et dı cim sins eyt ıKLAK in dı MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Present Perfect Continuous yapısında 'been' kelimesi unutulmuştur."
        },
        {
          en: "I work out at the gym since eight o'clock in the morning.",
          pron: "ay vörk aut et dı cim sins eyt ıKLAK in dı MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since' ile Geniş Zaman kullanılmaz."
        },
        {
          en: "I have worked out at the gym since eight o'clock in the morning.",
          pron: "ay hev vörkt aut et dı cim sins eyt ıKLAK in dı MOORning",
          tag: "Zıt Yapı (Simple)",
          tagClass: "kt-psimple",
          whyNotTR: "Devam eden fiziksel antrenman sürecini vurgularken Perfect Continuous ('have been working out') doğaldır."
        },
        {
          en: "I have been working out at the gym since eight o'clock in the morning.",
          pron: "ay hev biin VÖRking aut et dı cim sins eyt ıKLAK in dı MOORning",
          tag: "Continuous (Süren Eylem)",
          tagClass: "kt-pcont",
          whyNotTR: ""
        }
      ],
      expTR: "'Since + başlangıç zamanı' ile devam eden eylemler 'have/has been + V-ing' yapısıyla kurulur.",
      expEN: "Ongoing actions paired with 'since + starting point' are formed with 'have/has been + V-ing'.",
      expUA: "Тривалі дії зі словом 'since + початковий момент' утворюються за формулою 'have/has been + V-ing'."
    },
    {
      level: "A1",
      sentenceType: "PERFECT_SIMPLE",
      category: "Wh- Sorusu - Kitap Sayfası Miktarı (Perfect Simple Wh-)",
      tr: "Bugün o seyahat kitabının kaç sayfasını okudun?",
      ua: "Скі́льки сторіно́к тіє́ї кни́ги про по́дорожі ти прочита́в сього́дні?",
      uaPron: "SKİLkı storiNOK tiYEyi KNIhı pro POdoroji tı proçıTAV syoHODni",
      correctIndex: 0,
      options: [
        {
          en: "How many pages of that travel book have you read today?",
          pron: "hau MEni PEYcız ov det TREvıl buk hev yuu red tıDEY",
          tag: "Simple & Stative",
          tagClass: "kt-psimple",
          whyNotTR: ""
        },
        {
          en: "How many pages of that travel book have you been reading today?",
          pron: "hau MEni PEYcız ov det TREvıl buk hev yuu biin Rİİding tıDEY",
          tag: "Zıt Yapı (Continuous)",
          tagClass: "kt-pcont",
          whyNotTR: "'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('have you read') kullanılır."
        },
        {
          en: "How long pages of that travel book have you read today?",
          pron: "hau long PEYcız ov det TREvıl buk hev yuu red tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Sayılabilir miktar ('pages') sorulurken 'How long' değil 'How many' kullanılır."
        },
        {
          en: "How many pages of that travel book you have read today?",
          pron: "hau MEni PEYcız ov det TREvıl buk yuu hev red tıDEY",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'have' yardımcı fiili özneden ('you') önce gelmelidir."
        },
        {
          en: "How many pages of that travel book has you read today?",
          pron: "hau MEni PEYcız ov det TREvıl buk hez yuu red tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile 'has' değil 'have' kullanılır."
        }
      ],
      expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için Present Perfect Simple ('have/has + V3') kullanılır.",
      expEN: "'How many...?' questions ask about completed quantity and therefore require the Present Perfect Simple ('have/has + V3').",
      expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому використовується Present Perfect Simple ('have/has + V3')."
    },

    /* ==================== A2 SEVİYESİ (7 SORU - GÜNLÜK HAYAT & WH- SORULARI) ==================== */
    {
      level: "A2",
      sentenceType: "PERFECT_CONT",
      category: "Görünen İz - Yağmurlu Yürüyüş (Perfect Continuous)",
      tr: "Ayakkabıların neden ıslak? Yağmurda mı yürüyordun?",
      ua: "Чому́ твоє́ взуття́ мо́кре? Ти гуля́в під доще́м?",
      uaPron: "çoMU tvoYE vzutTYA MOkre? tı huLYAV pid doşÇEM",
      correctIndex: 1,
      options: [
        {
          en: "Why are your shoes wet? Are you walking in the rain?",
          pron: "vay aar yor şuuz vet? aar yuu VOOking in dı reyn",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Kişi şu an kapalı alanda ve ayakkabıları ıslak; az önce bitip izi kalan eylem için 'Are you walking' değil 'Have you been walking' kullanılır."
        },
        {
          en: "Why are your shoes wet? Have you been walking in the rain?",
          pron: "vay aar yor şuuz vet? hev yuu biin VOOking in dı reyn",
          tag: "Continuous (Süren Eylem)",
          tagClass: "kt-pcont",
          whyNotTR: ""
        },
        {
          en: "Why are your shoes wet? Have you walking in the rain?",
          pron: "vay aar yor şuuz vet? hev yuu VOOking in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yardımcı fiil olan 'been' unutulmuştur ('Have you been walking')."
        },
        {
          en: "Why are your shoes wet? Has you been walking in the rain?",
          pron: "vay aar yor şuuz vet? hez yuu biin VOOking in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile 'Has' değil 'Have' kullanılır."
        },
        {
          en: "Why are your shoes wet? Have you walked in the rain?",
          pron: "vay aar yor şuuz vet? hev yuu vookt in dı reyn",
          tag: "Zıt Yapı (Simple)",
          tagClass: "kt-psimple",
          whyNotTR: "Şu anki fiziksel belirtinin (ıslak ayakkabılar) arkasındaki az önce sürmüş eylemi açıklarken Continuous kullanılır."
        }
      ],
      expTR: "Az önce sona ermiş ancak etkisi/izi şu an gözle görülen eylemler için Present Perfect Continuous kullanılır.",
      expEN: "Use the Present Perfect Continuous for actions that have recently stopped but left visible evidence in the present.",
      expUA: "Для дій, що щойно припинилися, але залишили видимий слід у теперішньому, вживається Present Perfect Continuous."
    },
    {
      level: "A2",
      sentenceType: "PERFECT_SIMPLE",
      category: "Tamamlanmış Deneyim - Şehir Keşfi (Perfect Simple)",
      tr: "Tatili boyunca dört farklı şehri ziyaret etti.",
      ua: "Вона́ відві́дала чоти́ри рі́зні мі́ста під час відпу́стки.",
      uaPron: "voNA vidVİdala çoTIrı Rİzni MİSta pid ças vidPUSTkı",
      correctIndex: 2,
      options: [
        {
          en: "She has been visiting four different cities during her vacation.",
          pron: "şii hez biin Vİzıting foor Dİfrınt Sİtiiz DYUring hör veyKEYşın",
          tag: "Zıt Yapı (Continuous)",
          tagClass: "kt-pcont",
          whyNotTR: "Süreç vs. Miktar Tuzağı: 'four different cities' (dört farklı şehir) tamamlanmış bir sayı verdiği için Continuous kullanılmaz."
        },
        {
          en: "She have visited four different cities during her vacation.",
          pron: "şii hev Vİzıtıd foor Dİfrınt Sİtiiz DYUring hör veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'She' tekil öznesiyle 'have' değil 'has' kullanılmalıdır."
        },
        {
          en: "She has visited four different cities during her vacation.",
          pron: "şii hez Vİzıtıd foor Dİfrınt Sİtiiz DYUring hör veyKEYşın",
          tag: "Simple & Stative",
          tagClass: "kt-psimple",
          whyNotTR: ""
        },
        {
          en: "She is visiting four different cities during her vacation.",
          pron: "şii iz Vİzıting foor Dİfrınt Sİtiiz DYUring hör veyKEYşın",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış sonucu ('ziyaret etti') ifade etmek için Şimdiki Zaman kullanılmaz."
        },
        {
          en: "She has visit four different cities during her vacation.",
          pron: "şii hez Vİzıt foor Dİfrınt Sİtiiz DYUring hör veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiil V3 ('visited') olmalıdır."
        }
      ],
      expTR: "Belirli bir zaman diliminde kaç yer gezildiğini veya kaç iş bitirildiğini anlatırken 'have/has + V3' kullanılır.",
      expEN: "Use 'have/has + V3' when stating how many places were visited or how many tasks were completed.",
      expUA: "Коли йдеться про те, скільки місць відвідано або справ завершено, вживається 'have/has + V3'."
    },
    {
      level: "A2",
      sentenceType: "PERFECT_CONT",
      category: "Havaalanı Bekleyişi - Gecikmeli Uçuş (Perfect Continuous)",
      tr: "Yolcular iki saattir biniş kapısının önünde bekliyorlar.",
      ua: "Пасажи́ри чека́ють бі́ля ви́ходу на поса́дку вже дві годи́ни.",
      uaPron: "pasaJIrı çeKAyut Bİlya VIhodu na poSADku vje dvi hoDInı",
      correctIndex: 3,
      options: [
        {
          en: "The passengers are waiting in front of the boarding gate for two hours.",
          pron: "dı PEsıncırz aar VEYting in frant ov dı BOORding geyt for tuu AURZ",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şimdiki Zaman Tuzağı: 'for two hours' (iki saattir) süresi olduğu için 'are waiting' yerine 'have been waiting' kullanılmalıdır."
        },
        {
          en: "The passengers has been waiting in front of the boarding gate for two hours.",
          pron: "dı PEsıncırz hez biin VEYting in frant ov dı BOORding geyt for tuu AURZ",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul bir özne olduğu için 'has' değil 'have' kullanılır."
        },
        {
          en: "The passengers have waiting in front of the boarding gate for two hours.",
          pron: "dı PEsıncırz hev VEYting in frant ov dı BOORding geyt for tuu AURZ",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yapıda 'been' yardımcı fiili eksiktir."
        },
        {
          en: "The passengers have been waiting in front of the boarding gate for two hours.",
          pron: "dı PEsıncırz hev biin VEYting in frant ov dı BOORding geyt for tuu AURZ",
          tag: "Continuous (Süren Eylem)",
          tagClass: "kt-pcont",
          whyNotTR: ""
        },
        {
          en: "The passengers have waited in front of the boarding gate for two hours.",
          pron: "dı PEsıncırz hev VEYtıd in frant ov dı BOORding geyt for tuu AURZ",
          tag: "Zıt Yapı (Simple)",
          tagClass: "kt-psimple",
          whyNotTR: "Halen kapıda sürmekte olan bekleyişin süresini vurgularken Continuous yapı ('have been waiting') kullanılır."
        }
      ],
      expTR: "Çoğul öznelerle geçmişte başlayıp süren bekleyişleri anlatmak için 'have been + V-ing' kullanılır.",
      expEN: "With plural subjects, use 'have been + V-ing' to describe ongoing waiting that started in the past.",
      expUA: "З підметом у множині для опису тривалого очікування, що почалося в минулому, вживається 'have been + V-ing'."
    },
    {
      level: "A2",
      sentenceType: "PERFECT_SIMPLE",
      category: "Durum Fiili - Sahiplik Süresi (Stative Verb)",
      tr: "Bu spor çantasına üniversiteye başladığımdan beri sahibim.",
      ua: "Я ма́ю цю спорти́вну су́мку, відко́ли вступи́в до університе́ту.",
      uaPron: "ya MAyu tsyu sporTIVnu SUMku, vidKOlI vstuPIV do universıTEtu",
      correctIndex: 0,
      options: [
        {
          en: "I have had this gym bag since I started university.",
          pron: "ay hev hed dis cim beg sins ay STAARtıd yuunıVÖRsıti",
          tag: "Simple & Stative",
          tagClass: "kt-stative",
          whyNotTR: ""
        },
        {
          en: "I have been having this gym bag since I started university.",
          pron: "ay hev biin HEving dis cim beg sins ay STAARtıd yuunıVÖRsıti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Durum Fiili Tuzağı: 'have' fiili 'sahip olmak' anlamında durum fiilidir; 'since' olsa bile '-ing' almaz."
        },
        {
          en: "I am having this gym bag since I started university.",
          pron: "ay em HEving dis cim beg sins ay STAARtıd yuunıVÖRsıti",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since' ile Şimdiki Zaman ('am having') kullanılmaz."
        },
        {
          en: "I has had this gym bag since I started university.",
          pron: "ay hez hed dis cim beg sins ay STAARtıd yuunıVÖRsıti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'I' öznesi ile 'has' değil 'have' yardımcı fiili kullanılır."
        },
        {
          en: "I have have this gym bag since I started university.",
          pron: "ay hev hev dis cim beg sins ay STAARtıd yuunıVÖRsıti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yardımcı fiil 'have'den sonra ana fiilin 3. hali olan 'had' gelmelidir ('have had')."
        }
      ],
      expTR: "'Have' fiili sahiplik bildirdiğinde durum fiilidir ve '-ing' almaz. Perfect Simple kalıbında 'have had / has had' şeklinde kullanılır.",
      expEN: "When 'have' means possession, it is a stative verb and cannot take '-ing'. Use 'have had / has had' in the Perfect Simple.",
      expUA: "Коли 'have' означає володіння, це дієслово стану без '-ing'. У Perfect Simple вживається форма 'have had / has had'."
    },
    {
      level: "A2",
      sentenceType: "PERFECT_CONT",
      category: "Wh- Sorusu - Kafe Sohbeti ve Bekleyiş (Perfect Continuous Wh-)",
      tr: "Beni bu köşe kafede ne kadar süredir bekliyorsun?",
      ua: "Як до́вго ти чека́єш на ме́не в цьо́му кутово́му кафе́?",
      uaPron: "yak DOVho tı çeKAyeş na MEne v TSYOmu kutoVOmu kaFE",
      correctIndex: 4,
      options: [
        {
          en: "How long are you waiting for me at this corner cafe?",
          pron: "hau long aar yuu VEYting for mii et dis KOORnır kaFEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' sorusunda 'are you waiting' değil 'have you been waiting' kullanılır."
        },
        {
          en: "How long have you waited for me at this corner cafe?",
          pron: "hau long hev yuu VEYtıd for mii et dis KOORnır kaFEY",
          tag: "Zıt Yapı (Simple)",
          tagClass: "kt-psimple",
          whyNotTR: "Kişi hala kafede oturup beklemeye devam ettiği için hareketli süreç bildiren Continuous ('have you been waiting') kullanılır."
        },
        {
          en: "How long have you waiting for me at this corner cafe?",
          pron: "hau long hev yuu VEYting for mii et dis KOORnır kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'been' yardımcı fiili unutulmuştur."
        },
        {
          en: "Where have you been waiting for me at this corner cafe?",
          pron: "veer hev yuu biin VEYting for mii et dis KOORnır kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ne kadar süredir' anlamı için 'Where' (Nerede) değil 'How long' soru kalıbı kullanılmalıdır."
        },
        {
          en: "How long have you been waiting for me at this corner cafe?",
          pron: "hau long hev yuu biin VEYting for mii et dis KOORnır kaFEY",
          tag: "Continuous (Süren Eylem)",
          tagClass: "kt-pcont",
          whyNotTR: ""
        }
      ],
      expTR: "Devam eden bir bekleyişin süresini sormak için 'How long + have/has + özne + been + V-ing' kullanılır.",
      expEN: "Use 'How long + have/has + subject + been + V-ing' to ask about the duration of ongoing waiting.",
      expUA: "Щоб запитати про тривалість очікування, вживайте 'How long + have/has + підмет + been + V-ing'."
    },
    {
      level: "A2",
      sentenceType: "PERFECT_SIMPLE",
      category: "Wh- Sorusu - Feribot Yolculuğu Sayısı (Perfect Simple Wh-)",
      tr: "Bu yaz adaya feribotla kaç kez gittin?",
      ua: "Скі́льки разі́в ти ї́здив на о́стрів поро́мом цьо́го лі́та?",
      uaPron: "SKİLkı raZİV tı YİZdIv na OStriv poROmom TSYOho Lİta",
      correctIndex: 1,
      options: [
        {
          en: "How many times have you been going to the island by ferry this summer?",
          pron: "hau MEni taymz hev yuu biin GOUing tu dı AYlınd bay FEri dis SAmır",
          tag: "Zıt Yapı (Continuous)",
          tagClass: "kt-pcont",
          whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many times' (Kaç kez) tekrarlanan tamamlanmış sayıyı sorduğu için Continuous kullanılmaz."
        },
        {
          en: "How many times have you been to the island by ferry this summer?",
          pron: "hau MEni taymz hev yuu biin tu dı AYlınd bay FEri dis SAmır",
          tag: "Simple & Stative",
          tagClass: "kt-psimple",
          whyNotTR: ""
        },
        {
          en: "How long have you been to the island by ferry this summer?",
          pron: "hau long hev yuu biin tu dı AYlınd bay FEri dis SAmır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Kaç kez' sorusu için 'How long' değil 'How many times' kullanılır."
        },
        {
          en: "How many times you have been to the island by ferry this summer?",
          pron: "hau MEni taymz yuu hev biin tu dı AYlınd bay FEri dis SAmır",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'have' yardımcı fiili özneden önce gelmelidir."
        },
        {
          en: "How many times did you been to the island by ferry this summer?",
          pron: "hau MEni taymz did yuu biin tu dı AYlınd bay FEri dis SAmır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' ile V3 ('been') bir arada kullanılmaz; 'this summer' (henüz bitmemiş zaman dilimi) ile 'have been' kullanılır."
        }
      ],
      expTR: "Bir yere gidip dönme deneyimini ve kaç kez yapıldığını ('How many times') anlatırken 'have/has been to' (Perfect Simple) kullanılır.",
      expEN: "Use 'have/has been to' (Perfect Simple) when asking how many times someone has visited a place and returned.",
      expUA: "Коли запитується, скільки разів хтось відвідав місце і повернувся ('How many times'), вживається 'have/has been to'."
    },
    {
      level: "A2",
      sentenceType: "PERFECT_CONT",
      category: "Olumsuz Süreç - Yeni Şehir Keşfi (Perfect Continuous Negative)",
      tr: "Son birkaç gündür yeni şehri keşfetmiyoruz çünkü yağmur yağıyor.",
      ua: "Ми не досліджу́ємо нове́ мі́сто оста́нні кі́лька днів, бо йде дощ.",
      uaPron: "mı ne dosLİDjuyemo noVE MİSto osTANni KİLka dniv, bo yde doşç",
      correctIndex: 2,
      options: [
        {
          en: "We are not exploring the new city for the last few days because it is raining.",
          pron: "vii aar nat iksPLOOring dı nyuu Sİti for dı lest fyuu deyz biKOZ it iz REYning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for the last few days' (son birkaç gündür) geçmişten bugüne uzanan bir zaman dilimi olduğu için 'are not' yerine 'have not been' kullanılır."
        },
        {
          en: "We have not exploring the new city for the last few days because it is raining.",
          pron: "vii hev nat iksPLOOring dı nyuu Sİti for dı lest fyuu deyz biKOZ it iz REYning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumsuz yapıda 'have not' ile '-ing' arasına mutlaka 'been' gelmelidir."
        },
        {
          en: "We have not been exploring the new city for the last few days because it is raining.",
          pron: "vii hev nat biin iksPLOOring dı nyuu Sİti for dı lest fyuu deyz biKOZ it iz REYning",
          tag: "Continuous (Süren Eylem)",
          tagClass: "kt-pcont",
          whyNotTR: ""
        },
        {
          en: "We has not been exploring the new city for the last few days because it is raining.",
          pron: "vii hez nat biin iksPLOOring dı nyuu Sİti for dı lest fyuu deyz biKOZ it iz REYning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'We' öznesiyle 'has' değil 'have' kullanılır."
        },
        {
          en: "We do not explore the new city for the last few days because it is raining.",
          pron: "vii duu nat iksPLOOR dı nyuu Sİti for dı lest fyuu deyz biKOZ it iz REYning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for the last few days' ile Geniş Zaman ('do not') kullanılmaz."
        }
      ],
      expTR: "Olumsuz Present Perfect Continuous cümleleri 'have / has + not + been + V-ing' kalıbıyla kurulur.",
      expEN: "Negative Present Perfect Continuous sentences follow the structure 'have / has + not + been + V-ing'.",
      expUA: "Заперечні речення у Present Perfect Continuous будуються за схемою 'have / has + not + been + V-ing'."
    },

    /* ==================== B1 SEVİYESİ (7 SORU - İNCE AYRIMLAR & WH- SORULARI) ==================== */
    {
      level: "B1",
      sentenceType: "PERFECT_SIMPLE",
      category: "Durum Fiili Tuzağı - Yeni Dil ve Gramer (Stative Verb)",
      tr: "Bu sabah alıştırmaya başladığımızdan beri yeni gramer kuralını anlıyorum.",
      ua: "Я розумі́ю нове́ грамати́чне пра́вило, відко́ли ми почали́ впра́ву цьо́го ра́нку.",
      uaPron: "ya rozuMİyu noVE hramaTIÇne PRAvılo, vidKOlI mı poçaLI VPRAvu TSYOho RANku",
      correctIndex: 0,
      options: [
        {
          en: "I have understood the new grammar rule since we started the exercise this morning.",
          pron: "ay hev andırSTUD dı nyuu GREmır ruul sins vii STAARtıd dı EKşırsayz dis MOORning",
          tag: "Simple & Stative",
          tagClass: "kt-stative",
          whyNotTR: ""
        },
        {
          en: "I have been understanding the new grammar rule since we started the exercise this morning.",
          pron: "ay hev biin andırSTENding dı nyuu GREmır ruul sins vii STAARtıd dı EKşırsayz dis MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Durum Fiili Tuzağı: 'understand' (anlamak) zihinsel bir durum fiilidir; 'since' olsa bile '-ing' takısı almaz."
        },
        {
          en: "I am understanding the new grammar rule since we started the exercise this morning.",
          pron: "ay em andırSTENding dı nyuu GREmır ruul sins vii STAARtıd dı EKşırsayz dis MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since' ile Şimdiki Zaman kullanılmaz ve 'understand' '-ing' almaz."
        },
        {
          en: "I have understand the new grammar rule since we started the exercise this morning.",
          pron: "ay hev andırSTEND dı nyuu GREmır ruul sins vii STAARtıd dı EKşırsayz dis MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' yardımcı fiilinden sonra fiilin 3. hali ('understood') kullanılmalıdır."
        },
        {
          en: "I understood the new grammar rule since we started the exercise this morning.",
          pron: "ay andırSTUD dı nyuu GREmır ruul sins vii STAARtıd dı EKşırsayz dis MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since' bağlacıyla temel cümlede Past Simple ('understood') değil Present Perfect ('have understood') kullanılır."
        }
      ],
      expTR: "'Understand' durum fiili olduğu için '-ing' almaz. 'Since + Past Simple' yan cümlesiyle birlikte temel cümlede 'have/has + V3' kullanılır.",
      expEN: "'Understand' is a stative verb and cannot take '-ing'. Pair 'since + Past Simple' with 'have/has + V3' in the main clause.",
      expUA: "'Understand' — дієслово стану без '-ing'. У головному реченні зі сполучником 'since + Past Simple' вживається 'have/has + V3'."
    },
    {
      level: "B1",
      sentenceType: "PERFECT_CONT",
      category: "Wh- Sorusu - Görünen İz ve Yorgunluk (Perfect Continuous Wh-)",
      tr: "Neden bu kadar yorgun görünüyorsun? Bütün öğleden sonra spor salonunda mı koşuyordun?",
      ua: "Чому́ ти вигляда́єш таки́м вто́мленим? Ти бі́гав у спортза́лі весь день пі́сля обі́ду?",
      uaPron: "çoMU tı vıhlyaDAyeş taKIM VTOMlenım? tı Bİhav u sportZAli ves den PİSlya oBİdu",
      correctIndex: 1,
      options: [
        {
          en: "Why do you look so tired? Did you run at the gym all afternoon?",
          pron: "vay duu yuu luk sou TAYırd? did yuu ran et dı cim ool aftırNUUN",
          tag: "Zıt Yapı (Simple)",
          tagClass: "kt-trap",
          whyNotTR: "Kişinin şu anki fiziksel yorgunluğunun ('look so tired') sebebini, az önce bitmiş hareketli bir süreçle açıklarken Perfect Continuous kullanılır."
        },
        {
          en: "Why do you look so tired? Have you been running at the gym all afternoon?",
          pron: "vay duu yuu luk sou TAYırd? hev yuu biin RAning et dı cim ool aftırNUUN",
          tag: "Continuous (Süren Eylem)",
          tagClass: "kt-pcont",
          whyNotTR: ""
        },
        {
          en: "Why do you look so tired? Are you running at the gym all afternoon?",
          pron: "vay duu yuu luk sou TAYırd? aar yuu RAning et dı cim ool aftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şimdiki Zaman Tuzağı: 'all afternoon' (bütün öğleden sonra) sürecini ifade etmek için 'Are you running' kullanılmaz."
        },
        {
          en: "Why do you look so tired? Have you running at the gym all afternoon?",
          pron: "vay duu yuu luk sou TAYırd? hev yuu RAning et dı cim ool aftırNUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yapıda 'been' yardımcı fiili eksiktir."
        },
        {
          en: "Why do you look so tired? Has you been running at the gym all afternoon?",
          pron: "vay duu yuu luk sou TAYırd? hez yuu biin RAning et dı cim ool aftırNUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile 'Has' değil 'Have' kullanılır."
        }
      ],
      expTR: "Şu anda gözle görülen bir sonucun (yorgun görünmek) nedenini az önce devam etmiş bir eyleme bağlarken 'have/has been + V-ing' kullanılır.",
      expEN: "Use 'have/has been + V-ing' to explain a visible present state (looking tired) through a recent continuous activity.",
      expUA: "Використовуйте 'have/has been + V-ing', щоб пояснити видимий теперішній стан (втомлений вигляд) нещодавньою тривалою дією."
    },
    {
      level: "B1",
      sentenceType: "PERFECT_SIMPLE",
      category: "Tamamlanmış Sonuç - Havaalanı İşlemleri (Perfect Simple)",
      tr: "Yolcular pasaport kontrolünden zaten geçtiler ve şimdi kapıda bekliyorlar.",
      ua: "Пасажи́ри вже пройшли́ па́спортний контро́ль і за́раз чека́ють бі́ля ви́ходу.",
      uaPron: "pasaJIrı vje proyşLI PASportnıy kontROL i ZAraz çeKAyut Bİlya VIhodu",
      correctIndex: 2,
      options: [
        {
          en: "The passengers have already been passing through passport control and are waiting at the gate now.",
          pron: "dı PEsıncırz hev oolREdi biin PAsing truu PASport kınTROUL end aar VEYting et dı geyt nau",
          tag: "Zıt Yapı (Continuous)",
          tagClass: "kt-pcont",
          whyNotTR: "'already' (zaten/çoktan) ile tamamlanmış ve bitmiş bir eylem vurgulandığı için Continuous değil Perfect Simple ('have already passed') kullanılır."
        },
        {
          en: "The passengers has already passed through passport control and are waiting at the gate now.",
          pron: "dı PEsıncırz hez oolREdi pest truu PASport kınTROUL end aar VEYting et dı geyt nau",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul özne olduğu için 'has' değil 'have' kullanılmalıdır."
        },
        {
          en: "The passengers have already passed through passport control and are waiting at the gate now.",
          pron: "dı PEsıncırz hev oolREdi pest truu PASport kınTROUL end aar VEYting et dı geyt nau",
          tag: "Simple & Stative",
          tagClass: "kt-psimple",
          whyNotTR: ""
        },
        {
          en: "The passengers are already passing through passport control and are waiting at the gate now.",
          pron: "dı PEsıncırz aar oolREdi PAsing truu PASport kınTROUL end aar VEYting et dı geyt nau",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylem tamamlanmış ve yolcular şu an kapıya geçmiş durumdadır; 'already' ile bitmiş sonuç bildirilir."
        },
        {
          en: "The passengers have already pass through passport control and are waiting at the gate now.",
          pron: "dı PEsıncırz hev oolREdi pes truu PASport kınTROUL end aar VEYting et dı geyt nau",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' yardımcı fiilinden sonra fiil V3 ('passed') olmalıdır."
        }
      ],
      expTR: "'Already' (çoktan/zaten) zarfıyla tamamlanmış eylemler anlatılırken Present Perfect Simple ('have/has + V3') kullanılır.",
      expEN: "Use the Present Perfect Simple ('have/has + V3') with 'already' to describe completed actions with present results.",
      expUA: "Зі словом 'already' (вже) для опису завершених дій вживається Present Perfect Simple ('have/has + V3')."
    },
    {
      level: "B1",
      sentenceType: "PERFECT_CONT",
      category: "Wh- Sorusu - Tren Yolculuğu ve Okuma Süreci (Perfect Continuous Wh-)",
      tr: "Trene bindiğimizden beri çantanda hangi kitabı okuyorsun?",
      ua: "Яку́ кни́гу ти чита́єш у доро́зі, відко́ли ми сі́ли в по́їзд?",
      uaPron: "yaKU KNIhu tı çıTAyeş u doROzi, vidKOlI mı Sİlı v POyizd",
      correctIndex: 3,
      options: [
        {
          en: "Which book are you reading since we got on the train?",
          pron: "viç buk aar yuu Rİİding sins vii gat on dı treyn",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şimdiki Zaman Tuzağı: 'since we got on the train' (trene bindiğimizden beri) ifadesi varken 'are you reading' yerine 'have you been reading' kullanılır."
        },
        {
          en: "Which book have you read since we got on the train?",
          pron: "viç buk hev yuu red sins vii gat on dı treyn",
          tag: "Zıt Yapı (Simple)",
          tagClass: "kt-psimple",
          whyNotTR: "Kitap henüz bitmemiş ve yolculuk boyunca okuma eylemi devam ettiği için süreç bildiren Continuous tercih edilir."
        },
        {
          en: "Which book have you reading since we got on the train?",
          pron: "viç buk hev yuu Rİİding sins vii gat on dı treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yapıda 'been' yardımcı fiili eksik bırakılmıştır."
        },
        {
          en: "Which book have you been reading since we got on the train?",
          pron: "viç buk hev yuu biin Rİİding sins vii gat on dı treyn",
          tag: "Continuous (Süren Eylem)",
          tagClass: "kt-pcont",
          whyNotTR: ""
        },
        {
          en: "Which book has you been reading since we got on the train?",
          pron: "viç buk hez yuu biin Rİİding sins vii gat on dı treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesiyle 'has' değil 'have' yardımcı fiili kullanılır."
        }
      ],
      expTR: "Henüz bitmemiş ve 'since + Past Simple' ile belirtilen noktadan beri süren eylemler için 'Which + isim + have/has + özne + been + V-ing' kullanılır.",
      expEN: "For unfinished actions continuing since a past event ('since + Past Simple'), use 'Which + noun + have/has + subject + been + V-ing'.",
      expUA: "Для незавершених дій, що тривають з певного моменту в минулому ('since + Past Simple'), вживається 'Which + іменник + have/has + підмет + been + V-ing'."
    },
    {
      level: "B1",
      sentenceType: "PERFECT_SIMPLE",
      category: "Durum Fiili Tuzağı - Duygu ve Tercih (Stative Verb)",
      tr: "Bu sahil kafesine ilk geldiğimizden beri burayı her zaman sevdik.",
      ua: "Нам завжди́ подо́балося це прибере́жне кафе́, відко́ли ми вперше сюди́ прийшли́.",
      uaPron: "nam zavjDI poDObalosya tse prıbeREjne kaFE, vidKOlI mı VPERşe syuDI prıyşLI",
      correctIndex: 4,
      options: [
        {
          en: "We have always been loving this seaside cafe since we first came here.",
          pron: "vii hev OOLveyz biin LAving dis Sİİsayd kaFEY sins vii först keym hiir",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Durum Fiili Tuzağı: 'love' (sevmek) bir duygu/durum fiilidir; 'since' olsa bile '-ing' almaz."
        },
        {
          en: "We are always loving this seaside cafe since we first came here.",
          pron: "vii aar OOLveyz LAving dis Sİİsayd kaFEY sins vii först keym hiir",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since' ile Şimdiki Zaman kullanılmaz ve 'love' '-ing' almaz."
        },
        {
          en: "We has always loved this seaside cafe since we first came here.",
          pron: "vii hez OOLveyz lavd dis Sİİsayd kaFEY sins vii först keym hiir",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'We' öznesi ile 'has' değil 'have' kullanılır."
        },
        {
          en: "We always loved this seaside cafe since we first came here.",
          pron: "vii OOLveyz lavd dis Sİİsayd kaFEY sins vii först keym hiir",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since we first came here' geçmişten bugüne uzanan süreyi ifade ettiği için temel cümle Present Perfect ('have always loved') olmalıdır."
        },
        {
          en: "We have always loved this seaside cafe since we first came here.",
          pron: "vii hev OOLveyz lavd dis Sİİsayd kaFEY sins vii först keym hiir",
          tag: "Simple & Stative",
          tagClass: "kt-stative",
          whyNotTR: ""
        }
      ],
      expTR: "'Love, like, hate' gibi duygu bildiren durum fiilleri '-ing' almaz; geçmişten bugüne süren duygular 'have/has + V3' ile ifade edilir.",
      expEN: "Stative verbs of emotion like 'love, like, hate' do not take '-ing'; use 'have/has + V3' for feelings continuing up to now.",
      expUA: "Дієслова стану та почуттів ('love, like, hate') не приймають '-ing'; для почуттів, що тривають дотепер, вживається 'have/has + V3'."
    },
    {
      level: "B1",
      sentenceType: "PERFECT_CONT",
      category: "Wh- Sorusu - Uzun Uçuş ve Zaman Dilimi (Perfect Continuous Wh-)",
      tr: "Öğleden beri bu yağmurun altında kim feribotu bekliyor?",
      ua: "Хто чека́є на поро́м під цим доще́м з обі́ду?",
      uaPron: "hto çeKAye na poROM pid tsım doşÇEM z oBİdu",
      correctIndex: 0,
      options: [
        {
          en: "Who has been waiting for the ferry in this rain since noon?",
          pron: "huu hez biin VEYting for dı FEri in dis reyn sins nuun",
          tag: "Continuous (Süren Eylem)",
          tagClass: "kt-pcont",
          whyNotTR: ""
        },
        {
          en: "Who is waiting for the ferry in this rain since noon?",
          pron: "huu iz VEYting for dı FEri in dis reyn sins nuun",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şimdiki Zaman Tuzağı: 'since noon' (öğleden beri) ifadesi olduğu için 'is waiting' değil 'has been waiting' kullanılır."
        },
        {
          en: "Who have been waiting for the ferry in this rain since noon?",
          pron: "huu hev biin VEYting for dı FEri in dis reyn sins nuun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Who' özne sorusu olarak kullanıldığında tekil kabul edilir ve 'have' değil 'has' alır."
        },
        {
          en: "Who has waiting for the ferry in this rain since noon?",
          pron: "huu hez VEYting for dı FEri in dis reyn sins nuun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'been' yardımcı fiili unutulmuştur."
        },
        {
          en: "Who has waited for the ferry in this rain since noon?",
          pron: "huu hez VEYtıd for dı FEri in dis reyn sins nuun",
          tag: "Zıt Yapı (Simple)",
          tagClass: "kt-psimple",
          whyNotTR: "Yağmur altında halen devam eden bekleyişin sürecini vurgularken Perfect Continuous ('has been waiting') kullanılır."
        }
      ],
      expTR: "Özneyi soran 'Who' sorularında fiil tekil çekimlenir ve devam eden süreç için 'Who + has been + V-ing' yapısı kullanılır.",
      expEN: "In subject questions with 'Who', treat the subject as singular and use 'Who + has been + V-ing' for ongoing duration.",
      expUA: "У питаннях до підмета зі словом 'Who' дієслово вживається в однині за формулою 'Who + has been + V-ing'."
    },
    {
      level: "B1",
      sentenceType: "PERFECT_SIMPLE",
      category: "Miktar vs. Süreç Ayrımı - Antrenman ve Mesafe (Perfect Simple)",
      tr: "Koşucu bu hafta parkta şimdiden yirmi kilometre koştu.",
      ua: "Бігу́н вже пробі́г два́дцять кіломе́трів у па́рку цьо́го ти́жня.",
      uaPron: "biHUN vje proBİH DVADtsyat kiloMETriv u PARku TSYOho TIJnya",
      correctIndex: 1,
      options: [
        {
          en: "The runner has already been running twenty kilometers in the park this week.",
          pron: "dı RAnır hez oolREdi biin RAning TVENti kıLAmitırz in dı paark dis viik",
          tag: "Zıt Yapı (Continuous)",
          tagClass: "kt-pcont",
          whyNotTR: "Süreç vs. Miktar Tuzağı: 'twenty kilometers' (yirmi kilometre) tamamlanmış net bir mesafe/miktar olduğu için Continuous yerine Perfect Simple kullanılır."
        },
        {
          en: "The runner has already run twenty kilometers in the park this week.",
          pron: "dı RAnır hez oolREdi ran TVENti kıLAmitırz in dı paark dis viik",
          tag: "Simple & Stative",
          tagClass: "kt-psimple",
          whyNotTR: ""
        },
        {
          en: "The runner have already run twenty kilometers in the park this week.",
          pron: "dı RAnır hev oolREdi ran TVENti kıLAmitırz in dı paark dis viik",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The runner' tekil özne olduğu için 'have' değil 'has' kullanılır."
        },
        {
          en: "The runner is already running twenty kilometers in the park this week.",
          pron: "dı RAnır iz oolREdi RAning TVENti kıLAmitırz in dı paark dis viik",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir toplam mesafeyi ('yirmi kilometre koştu') ifade etmek için Şimdiki Zaman kullanılmaz."
        },
        {
          en: "The runner has already ran twenty kilometers in the park this week.",
          pron: "dı RAnır hez oolREdi ren TVENti kıLAmitırz in dı paark dis viik",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'run' fiilinin 3. hali (V3) 'ran' değil yine 'run' şeklindedir (run - ran - run)."
        }
      ],
      expTR: "Ne kadar süre koşulduğu ('for two hours') sorulsaydı Continuous; ne kadar mesafe tamamlandığı ('twenty kilometers') söylendiği için Perfect Simple ('has run') kullanılır.",
      expEN: "Use Continuous for duration ('for two hours'), but use Perfect Simple ('has run') for completed distance or quantity ('twenty kilometers').",
      expUA: "Для тривалості ('for two hours') вживається Continuous, а для завершеної відстані чи кількості ('twenty kilometers') — Perfect Simple ('has run')."
    },
/* ==========================================================================
     A1 PART 2 (SORULAR: 7 - 11) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Müzik Pratiği (Perfect Continuous)",
    tr: "Sophia iki saattir müzik odasında piyano çalışıyor.",
    ua: "Софі́я гра́є на піані́но в музи́чній кімна́ті вже дві годи́ни.",
    uaPron: "soFİya HRAye na piaNİno v muZIÇniy kimNAti vje dvi hoDInı",
    correctIndex: 2,
    options: [
      {
        en: "Sophia is practicing the piano in the music room for two hours.",
        pron: "souFİİa iz PREKtising dı piEnou in dı MYUUzik ruum for tuu AURZ",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Türkçede '-yor' ekiyle çevrilse de 'for two hours' (iki saattir) süre ifadesi varken 'is practicing' değil 'has been practicing' kullanılır."
      },
      {
        en: "Sophia has practicing the piano in the music room for two hours.",
        pron: "souFİİa hez PREKtising dı piEnou in dı MYUUzik ruum for tuu AURZ",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "Sophia has been practicing the piano in the music room for two hours.",
        pron: "souFİİa hez biin PREKtising dı piEnou in dı MYUUzik ruum for tuu AURZ",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Sophia have been practicing the piano in the music room for two hours.",
        pron: "souFİİa hev biin PREKtising dı piEnou in dı MYUUzik ruum for tuu AURZ",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Sophia' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Sophia has practiced the piano in the music room for two hours.",
        pron: "souFİİa hez PREKtist dı piEnou in dı MYUUzik ruum for tuu AURZ",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: İki saattir devam eden hareketli bir çalışma sürecini vurgulamak için Perfect Continuous ('has been practicing') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for two hours') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for two hours') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for two hours'), що почалася в минулому і триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Sevgi ve Aidiyet (Stative Verb)",
    tr: "Liam ve Noah buraya taşındıklarından beri bu sahil kasabasını seviyorlar.",
    ua: "Лі́ам і Но́а лю́блять це прибере́жне місте́чко, відко́ли сюди́ переї́хали.",
    uaPron: "Lİam i NOa LYUBlyat tse prıbeREJne misTEÇko, vidKOlI syuDI pereYİhalı",
    correctIndex: 0,
    options: [
      {
        en: "Liam and Noah have loved this coastal town since they moved here.",
        pron: "Lİİım end NOUa hev lavd dis KOUstıl taun sins dey muuvd hiir",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Liam and Noah have been loving this coastal town since they moved here.",
        pron: "Lİİım end NOUa hev biin LAving dis KOUstıl taun sins dey muuvd hiir",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'love' (sevmek) bir duygu ve durum fiilidir; cümlede 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Liam and Noah are loving this coastal town since they moved here.",
        pron: "Lİİım end NOUa aar LAving dis KOUstıl taun sins dey muuvd hiir",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'love' fiiline '-ing' eklenmez."
      },
      {
        en: "Liam and Noah has loved this coastal town since they moved here.",
        pron: "Lİİım end NOUa hez lavd dis KOUstıl taun sins dey muuvd hiir",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Liam and Noah' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Liam and Noah love this coastal town since they moved here.",
        pron: "Lİİım end NOUa lav dis KOUstıl taun sins dey muuvd hiir",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since they moved here') Geniş Zamanla ('love') değil, Present Perfect ('have loved') ile anlatılır."
      }
    ],
    expTR: "'Love' bir durum fiili (Stative Verb) olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren duygular 'have/has + V3 (loved)' ile kurulur.",
    expEN: "'Love' is a stative verb and cannot take '-ing'; express ongoing feelings with 'since' using 'have/has + V3 (loved)'.",
    expUA: "'Love' є дієсловом стану і не приймає '-ing'; почуття, що тривають від минулого дотепер зі словом 'since', виражаються через 'have/has + V3 (loved)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Mutfakta Yemek Pişirme Süresi (Perfect Continuous Wh-)",
    tr: "Kuzenlerin mutfakta ne zamandır akşam yemeği pişiriyor?",
    ua: "Як до́вго твої́ двою́рідні брати́ готу́ють вече́рю на ку́хні?",
    uaPron: "yak DOVho tvoYİ dvoYURidni braTI hoTUyut veÇEryu na KUHni",
    correctIndex: 4,
    options: [
      {
        en: "How long are your cousins cooking dinner in the kitchen?",
        pron: "hau long aar yor KAzınz KUking Dİnır in dı Kİçın",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... cooking' değil 'have ... been cooking' kullanılır."
      },
      {
        en: "How long have your cousins cooking dinner in the kitchen?",
        pron: "hau long hev yor KAzınz KUking Dİnır in dı Kİçın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have your cousins been cooking')."
      },
      {
        en: "How long has your cousins been cooking dinner in the kitchen?",
        pron: "hau long hez yor KAzınz biin KUking Dİnır in dı Kİçın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your cousins' çoğul özne olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How many have your cousins cooked dinner in the kitchen?",
        pron: "hau MEni hev yor KAzınz kukt Dİnır in dı Kİçın",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Eylemin devam eden süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      },
      {
        en: "How long have your cousins been cooking dinner in the kitchen?",
        pron: "hau long hev yor KAzınz biin KUking Dİnır in dı Kİçın",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Fırın Alışverişi (Perfect Simple)",
    tr: "Bu sabah köşedeki fırından dört taze kruvasan aldım.",
    ua: "Цьо́го ра́нку я купи́в чоти́ри сві́жі круаса́ни в пека́рні на розі́.",
    uaPron: "TSYOho RANku ya kuPIV çoTIrı SVİji kruaSAnı v peKARni na roZİ",
    correctIndex: 1,
    options: [
      {
        en: "I have been buying four fresh croissants from the corner bakery this morning.",
        pron: "ay hev biin BAYing foor freş krıSANTS fram dı KOORnır BEYkıri dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'four fresh croissants' (dört taze kruvasan) tamamlanmış net bir sayı belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "I have bought four fresh croissants from the corner bakery this morning.",
        pron: "ay hev boot foor freş krıSANTS fram dı KOORnır BEYkıri dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "I am buying four fresh croissants from the corner bakery this morning.",
        pron: "ay em BAYing foor freş krıSANTS fram dı KOORnır BEYkıri dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Alışveriş tamamlanmış ve net bir miktar ('dört kruvasan') elde edilmiş olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "I has bought four fresh croissants from the corner bakery this morning.",
        pron: "ay hez boot foor freş krıSANTS fram dı KOORnır BEYkıri dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'I' öznesi ile 'has' değil 'have' yardımcı fiili kullanılır."
      },
      {
        en: "I have buy four fresh croissants from the corner bakery this morning.",
        pron: "ay hev bay foor freş krıSANTS fram dı KOORnır BEYkıri dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'have' yardımcı fiilinden sonra fiilin yalın hali ('buy') değil 3. hali ('bought') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet veya miktar ('four fresh croissants') bildirildiğinde eylemin sonucu vurgulanır ve 'have/has + V3 (bought)' kullanılır.",
    expEN: "When a completed exact quantity ('four fresh croissants') is stated, focus on the result using 'have/has + V3 (bought)'.",
    expUA: "Коли вказано точну завершену кількість ('four fresh croissants'), акцент робиться на результаті, тому вживається 'have/has + V3 (bought)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Doğa Yürüyüşü ve Tırmanış (Perfect Continuous)",
    tr: "Doğa yürüyüşçüleri sabah dokuzdan beri bu orman patikasına tırmanıyorlar.",
    ua: "Тури́сти підніма́ються ціє́ю лісово́ю сте́жкою з дев'я́тої годи́ни ра́нку.",
    uaPron: "tuRIStı pidniMAyutsya tsiYEyu lisoVOyu STEJkoyu z devYAtoyi hoDInı RANku",
    correctIndex: 3,
    options: [
      {
        en: "The hikers are climbing this forest trail since nine in the morning.",
        pron: "dı HAYkırz aar KLAYming dis FOrıst treyl sins nayn in dı MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since nine in the morning' (sabah dokuzdan beri) başlangıç noktası verildiğinde 'are climbing' değil 'have been climbing' kullanılır."
      },
      {
        en: "The hikers have climbing this forest trail since nine in the morning.",
        pron: "dı HAYkırz hev KLAYming dis FOrıst treyl sins nayn in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The hikers has been climbing this forest trail since nine in the morning.",
        pron: "dı HAYkırz hez biin KLAYming dis FOrıst treyl sins nayn in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The hikers' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The hikers have been climbing this forest trail since nine in the morning.",
        pron: "dı HAYkırz hev biin KLAYming dis FOrıst treyl sins nayn in dı MOORning",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The hikers have climbed this forest trail since nine in the morning.",
        pron: "dı HAYkırz hev klaymd dis FOrıst treyl sins nayn in dı MOORning",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden fiziksel tırmanış sürecini vurgularken Perfect Continuous ('have been climbing') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ile geçmişte başlayıp konuşma anında da süren hareketli eylemler 'have/has been + V-ing' yapısıyla kurulur.",
    expEN: "Ongoing physical actions paired with 'since + starting time' are formed with 'have/has been + V-ing'.",
    expUA: "Тривалі активні дії зі словом 'since + початковий час' утворюються за формулою 'have/has been + V-ing'."
  },
/* ==========================================================================
     A1 PART 3 (SORULAR: 12 - 16) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Resim Çizme (Perfect Continuous)",
    tr: "Emma bir saattir masada renkli resimler çiziyor.",
    ua: "Е́мма малю́є кольоро́ві карти́нки за столо́м вже годи́ну.",
    uaPron: "EMma maLYUye kolyoROvi karTINkı za stoLOM vje hoDInu",
    correctIndex: 1,
    options: [
      {
        en: "Emma is drawing colorful pictures at the table for an hour.",
        pron: "Emı iz DROOing KAlırfıl PİKçırz et dı TEYbıl for en AUR",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Türkçede '-yor' ekiyle çevrilse de 'for an hour' (bir saattir) süre ifadesi varken 'is drawing' değil 'has been drawing' kullanılır."
      },
      {
        en: "Emma has been drawing colorful pictures at the table for an hour.",
        pron: "Emı hez biin DROOing KAlırfıl PİKçırz et dı TEYbıl for en AUR",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Emma has drawing colorful pictures at the table for an hour.",
        pron: "Emı hez DROOing KAlırfıl PİKçırz et dı TEYbıl for en AUR",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "Emma have been drawing colorful pictures at the table for an hour.",
        pron: "Emı hev biin DROOing KAlırfıl PİKçırz et dı TEYbıl for en AUR",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Emma' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Emma has drawn colorful pictures at the table for an hour.",
        pron: "Emı hez droon KAlırfıl PİKçırz et dı TEYbıl for en AUR",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Bir saattir devam eden hareketli çizim sürecini vurgularken Perfect Continuous ('has been drawing') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for an hour') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to show the duration ('for an hour') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for an hour'), що почалася в минулому і триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Evcil Hayvan Sahipliği (Stative Verb)",
    tr: "Jack ve kız kardeşi geçen yazdan beri küçük beyaz bir köpeğe sahipler.",
    ua: "Джек і його́ сестра́ ма́ють мале́нького бі́лого соба́ку з мину́лого лі́та.",
    uaPron: "djek i yoHO sesTRA MAyut maLENkoho Bİloho soBAku z mıNUloho Lİta",
    correctIndex: 4,
    options: [
      {
        en: "Jack and his sister have been having a small white dog since last summer.",
        pron: "cek end hiz SİStır hev biin HEving ı smool vayt dog sins lest SAmır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'have' fiili 'sahip olmak' anlamında durum fiilidir; 'since' olsa bile '-ing' almaz."
      },
      {
        en: "Jack and his sister are having a small white dog since last summer.",
        pron: "cek end hiz SİStır aar HEving ı smool vayt dog sins lest SAmır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since last summer' (geçen yazdan beri) ifadesiyle Şimdiki Zaman ('are having') kullanılmaz."
      },
      {
        en: "Jack and his sister has had a small white dog since last summer.",
        pron: "cek end hiz SİStır hez hed ı smool vayt dog sins lest SAmır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Jack and his sister' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Jack and his sister have have a small white dog since last summer.",
        pron: "cek end hiz SİStır hev hev ı smool vayt dog sins lest SAmır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı fiil 'have' sonrasında ana fiilin 3. hali olan 'had' gelmelidir ('have had')."
      },
      {
        en: "Jack and his sister have had a small white dog since last summer.",
        pron: "cek end hiz SİStır hev hed ı smool vayt dog sins lest SAmır",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      }
    ],
    expTR: "'Have' fiili sahiplik bildirdiğinde durum fiilidir ve '-ing' almaz. Perfect Simple kalıbında 'have had / has had' şeklinde kullanılır.",
    expEN: "When 'have' shows possession, it is a stative verb and cannot take '-ing'. Use 'have had / has had' in Perfect Simple.",
    expUA: "Коли 'have' означає володіння, це дієслово стану без '-ing'. У Perfect Simple вживається 'have had / has had'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Televizyon İzleme Süresi (Perfect Continuous Wh-)",
    tr: "Çocuklar oturma odasında ne zamandır çizgi film izliyorlar?",
    ua: "Як до́вго ді́ти ди́вляться мультфі́льми у віта́льні?",
    uaPron: "yak DOVho Dİtı DIVlyatsya multFİLMI u viTALni",
    correctIndex: 0,
    options: [
      {
        en: "How long have the children been watching cartoons in the living room?",
        pron: "hau long hev dı ÇİLdrın biin VAçing kaarTUUNZ in dı Lİving ruum",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long are the children watching cartoons in the living room?",
        pron: "hau long aar dı ÇİLdrın VAçing kaarTUUNZ in dı Lİving ruum",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) sorusunda 'are ... watching' değil 'have ... been watching' kullanılır."
      },
      {
        en: "How long have the children watching cartoons in the living room?",
        pron: "hau long hev dı ÇİLdrın VAçing kaarTUUNZ in dı Lİving ruum",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the children been watching')."
      },
      {
        en: "How long has the children been watching cartoons in the living room?",
        pron: "hau long hez dı ÇİLdrın biin VAçing kaarTUUNZ in dı Lİving ruum",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the children' çoğul özne olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How many have the children watched cartoons in the living room?",
        pron: "hau MEni hev dı ÇİLdrın vaçt kaarTUUNZ in dı Lİving ruum",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: İzleme süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerle 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Meyve Yeme (Perfect Simple)",
    tr: "Leo bugün okulda öğle yemeğinden sonra iki kırmızı elma yedi.",
    ua: "Ле́о сього́дні з'їв два черво́ні я́блука пі́сля обі́ду в шко́лі.",
    uaPron: "LEo syoHODni zyiv dva çerVOni YAbluka PİSlya oBİdu v ŞKOli",
    correctIndex: 3,
    options: [
      {
        en: "Leo has been eating two red apples after lunch at school today.",
        pron: "Lİİou hez biin İİting tuu red Epılz AFtır lanç et skuul tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'two red apples' (iki kırmızı elma) tamamlanmış net bir sayı belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Leo have eaten two red apples after lunch at school today.",
        pron: "Lİİou hev İİtın tuu red Epılz AFtır lanç et skuul tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Leo' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Leo is eating two red apples after lunch at school today.",
        pron: "Lİİou iz İİting tuu red Epılz AFtır lanç et skuul tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Eylem tamamlanmış ve net bir miktar ('iki elma yedi') elde edilmiş olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Leo has eaten two red apples after lunch at school today.",
        pron: "Lİİou hez İİtın tuu red Epılz AFtır lanç et skuul tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Leo has eat two red apples after lunch at school today.",
        pron: "Lİİou hez iit tuu red Epılz AFtır lanç et skuul tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('eat') değil 3. hali ('eaten') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet veya miktar ('two red apples') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (eaten)' kullanılır.",
    expEN: "When a completed exact number ('two red apples') is stated, focus on the result using 'has + V3 (eaten)'.",
    expUA: "Коли вказано точну завершену кількість ('two red apples'), акцент робиться на результаті, тому вживається 'has + V3 (eaten)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Araba Yıkama (Perfect Continuous)",
    tr: "Babam sabah saat ondan beri bahçede arabayı yıkıyor.",
    ua: "Мій та́то ми́є маши́ну у дворі́ з деся́тої годи́ни ра́нку.",
    uaPron: "miy TAto MIye maŞInu u dvoRİ z deSYAtoyi hoDInı RANku",
    correctIndex: 2,
    options: [
      {
        en: "My father is washing the car in the yard since ten o'clock in the morning.",
        pron: "may FAadır iz VAşing dı kaar in dı yaard sins ten ıKLAK in dı MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since ten o'clock' (saat ondan beri) başlangıç noktası verildiğinde 'is washing' değil 'has been washing' kullanılır."
      },
      {
        en: "My father have been washing the car in the yard since ten o'clock in the morning.",
        pron: "may FAadır hev biin VAşing dı kaar in dı yaard sins ten ıKLAK in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My father' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My father has been washing the car in the yard since ten o'clock in the morning.",
        pron: "may FAadır hez biin VAşing dı kaar in dı yaard sins ten ıKLAK in dı MOORning",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "My father has washing the car in the yard since ten o'clock in the morning.",
        pron: "may FAadır hez VAşing dı kaar in dı yaard sins ten ıKLAK in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "My father has washed the car in the yard since ten o'clock in the morning.",
        pron: "may FAadır hez vaşt dı kaar in dı yaard sins ten ıKLAK in dı MOORning",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden yıkama sürecini vurgularken Perfect Continuous ('has been washing') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ile geçmişte başlayıp konuşma anında da süren hareketli eylemler tekil öznelerde 'has been + V-ing' yapısıyla kurulur.",
    expEN: "Ongoing physical actions paired with 'since + starting time' use 'has been + V-ing' for singular subjects.",
    expUA: "Тривалі активні дії зі словом 'since + початковий час' в однині утворюються за формулою 'has been + V-ing'."
  },
/* ==========================================================================
     A1 PART 4 (SORULAR: 17 - 26) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Müzik ve Park (Perfect Continuous)",
    tr: "Lucas kırk beş dakikadır parkta gitar çalıyor.",
    ua: "Лу́кас гра́є на гіта́рі в па́рку вже со́рок п'ять хвили́н.",
    uaPron: "LUkas HRAye na hiTAri v PARku vje SOrok pyat hvıLIN",
    correctIndex: 0,
    options: [
      {
        en: "Lucas has been playing the guitar in the park for forty-five minutes.",
        pron: "LUUkıs hez biin PLEYing dı giTAAR in dı paark for FOORti fayv Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Lucas is playing the guitar in the park for forty-five minutes.",
        pron: "LUUkıs iz PLEYing dı giTAAR in dı paark for FOORti fayv Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for forty-five minutes' (kırk beş dakikadır) süre ifadesi varken 'is playing' değil 'has been playing' kullanılır."
      },
      {
        en: "Lucas has playing the guitar in the park for forty-five minutes.",
        pron: "LUUkıs hez PLEYing dı giTAAR in dı paark for FOORti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "Lucas have been playing the guitar in the park for forty-five minutes.",
        pron: "LUUkıs hev biin PLEYing dı giTAAR in dı paark for FOORti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Lucas' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Lucas has played the guitar in the park for forty-five minutes.",
        pron: "LUUkıs hez pleyd dı giTAAR in dı paark for FOORti fayv Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden müzik çalma sürecini vurgulamak için Perfect Continuous ('has been playing') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da devam eden eylemlerin süresini ('for forty-five minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for forty-five minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for forty-five minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Kartpostal Yazma (Perfect Simple)",
    tr: "Olivia bu sabah büyükannesine üç kartpostal yazdı.",
    ua: "Олі́вія цьо́го ра́нку написа́ла три листі́вки свої́й бабу́сі.",
    uaPron: "oLİviya TSYOho RANku napıSAla trı lısTİvkı svoYİY baBUsi",
    correctIndex: 3,
    options: [
      {
        en: "Olivia has been writing three postcards to her grandmother this morning.",
        pron: "oLİviya hez biin RAYting trii POUSTkaardz tu hör GRENDmadır dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'three postcards' (üç kartpostal) tamamlanmış net bir sayı belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Olivia have written three postcards to her grandmother this morning.",
        pron: "oLİviya hev Rİtın trii POUSTkaardz tu hör GRENDmadır dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Olivia' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Olivia is writing three postcards to her grandmother this morning.",
        pron: "oLİviya iz RAYting trii POUSTkaardz tu hör GRENDmadır dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Yazma eylemi tamamlanmış ve net bir miktar ('üç kartpostal') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Olivia has written three postcards to her grandmother this morning.",
        pron: "oLİviya hez Rİtın trii POUSTkaardz tu hör GRENDmadır dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Olivia has wrote three postcards to her grandmother this morning.",
        pron: "oLİviya hez rout trii POUSTkaardz tu hör GRENDmadır dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin 2. hali ('wrote') değil 3. hali ('written') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir sayı ('three postcards') verildiğinde eylemin sonucu vurgulanır ve 'has + V3 (written)' kullanılır.",
    expEN: "When an exact completed number ('three postcards') is stated, focus on the result using 'has + V3 (written)'.",
    expUA: "Коли вказано точну завершену кількість ('three postcards'), акцент робиться на результаті, тому вживається 'has + V3 (written)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Uyku Süresi (Perfect Continuous Wh-)",
    tr: "Küçük kedi kanepede ne zamandır uyuyor?",
    ua: "Як до́вго мале́нький кіт спить на дива́ні?",
    uaPron: "yak DOVho maLENkıy kit spit na dıVAni",
    correctIndex: 1,
    options: [
      {
        en: "How long is the small cat sleeping on the sofa?",
        pron: "hau long iz dı smool ket SLİİping on dı SOUfı",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla 'is ... sleeping' değil 'has ... been sleeping' kullanılır."
      },
      {
        en: "How long has the small cat been sleeping on the sofa?",
        pron: "hau long hez dı smool ket biin SLİİping on dı SOUfı",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long has the small cat sleeping on the sofa?",
        pron: "hau long hez dı smool ket SLİİping on dı SOUfı",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has the small cat been sleeping')."
      },
      {
        en: "How long have the small cat been sleeping on the sofa?",
        pron: "hau long hev dı smool ket biin SLİİping on dı SOUfı",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the small cat' tekil özne ('it') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has the small cat slept on the sofa?",
        pron: "hau MEni hez dı smool ket slept on dı SOUfı",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Devam eden uyku süresini sormak için 'How many' değil 'How long' kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir durumun süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - İstek ve Hedef (Stative Verb)",
    tr: "Noah doğum gününden beri yeni bir kırmızı bisiklet istiyor.",
    ua: "Но́а хо́че нови́й черво́ний велосипе́д зі свого́ дня наро́дження.",
    uaPron: "NOa HOçe noVIY çerVOnıy velosıPED zi svoHO dnya naROJdennya",
    correctIndex: 4,
    options: [
      {
        en: "Noah has been wanting a new red bicycle since his birthday.",
        pron: "NOUa hez biin VANting ı nyuu red BAYsıkıl sins hiz BÖRTdey",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'want' (istemek) bir durum fiilidir; cümlede 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Noah is wanting a new red bicycle since his birthday.",
        pron: "NOUa iz VANting ı nyuu red BAYsıkıl sins hiz BÖRTdey",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'want' fiiline '-ing' eklenmez."
      },
      {
        en: "Noah have wanted a new red bicycle since his birthday.",
        pron: "NOUa hev VANtıd ı nyuu red BAYsıkıl sins hiz BÖRTdey",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Noah' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Noah wants a new red bicycle since his birthday.",
        pron: "NOUa vants ı nyuu red BAYsıkıl sins hiz BÖRTdey",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since his birthday') Geniş Zamanla ('wants') değil, Present Perfect ('has wanted') ile anlatılır."
      },
      {
        en: "Noah has wanted a new red bicycle since his birthday.",
        pron: "NOUa hez VANtıd ı nyuu red BAYsıkıl sins hiz BÖRTdey",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      }
    ],
    expTR: "'Want' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren istekler 'has + V3 (wanted)' ile kurulur.",
    expEN: "'Want' is a stative verb and cannot take '-ing'; express ongoing wishes with 'since' using 'has + V3 (wanted)'.",
    expUA: "'Want' є дієсловом стану і не приймає '-ing'; бажання, що тривають від минулого дотепер зі словом 'since', виражаються через 'has + V3 (wanted)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Oda Temizliği (Perfect Continuous)",
    tr: "Mia ve Chloe otuz dakikadır yatak odalarını temizliyorlar.",
    ua: "Мі́а та Хло́я прибира́ють свою́ спа́льню вже три́дцять хвили́н.",
    uaPron: "Mİa ta HLOya prıbıRAyut svoYU SPALnyu vje TRIDtsyat hvıLIN",
    correctIndex: 2,
    options: [
      {
        en: "Mia and Chloe are cleaning their bedroom for thirty minutes.",
        pron: "Mİİa end KLOUi aar KLİİning deyr BEDruum for TÖRti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for thirty minutes' (otuz dakikadır) süre ifadesi varken 'are cleaning' değil 'have been cleaning' kullanılır."
      },
      {
        en: "Mia and Chloe have cleaning their bedroom for thirty minutes.",
        pron: "Mİİa end KLOUi hev KLİİning deyr BEDruum for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Mia and Chloe have been cleaning their bedroom for thirty minutes.",
        pron: "Mİİa end KLOUi hev biin KLİİning deyr BEDruum for TÖRti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Mia and Chloe has been cleaning their bedroom for thirty minutes.",
        pron: "Mİİa end KLOUi hez biin KLİİning deyr BEDruum for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Mia and Chloe' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Mia and Chloe have cleaned their bedroom for thirty minutes.",
        pron: "Mİİa end KLOUi hev kliind deyr BEDruum for TÖRti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden temizlik sürecini vurgularken Perfect Continuous ('have been cleaning') tercih edilir."
      }
    ],
    expTR: "Çoğul öznelerle geçmişte başlayıp süren eylemlerin süresini ('for thirty minutes') anlatmak için 'have been + V-ing' kullanılır.",
    expEN: "With plural subjects, use 'have been + V-ing' to express the duration ('for thirty minutes') of an ongoing action.",
    expUA: "З підметом у множині для вираження тривалості дії ('for thirty minutes') вживається 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Mesaj Sayısı (Perfect Simple Wh-)",
    tr: "Bugün antrenörümüze kaç kısa mesaj gönderdin?",
    ua: "Скі́льки тексто́вих повідо́млень ти відпра́вив на́шому тре́неру сього́дні?",
    uaPron: "SKİLkı teksTOvıh poviDOMlen tı vidPRAvıv NAşomu TREneru syoHODni",
    correctIndex: 0,
    options: [
      {
        en: "How many text messages have you sent to our coach today?",
        pron: "hau MEni tekst MEsıcız hev yuu sent tu aur kouç tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How many text messages have you been sending to our coach today?",
        pron: "hau MEni tekst MEsıcız hev yuu biin SENding tu aur kouç tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı sorduğu için Continuous yerine Perfect Simple ('have you sent') kullanılır."
      },
      {
        en: "How long text messages have you sent to our coach today?",
        pron: "hau long tekst MEsıcız hev yuu sent tu aur kouç tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('text messages') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many text messages you have sent to our coach today?",
        pron: "hau MEni tekst MEsıcız yuu hev sent tu aur kouç tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'have' yardımcı fiili özneden ('you') önce gelmelidir."
      },
      {
        en: "How many text messages has you sent to our coach today?",
        pron: "hau MEni tekst MEsıcız hez yuu sent tu aur kouç tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'you' öznesi ile 'has' değil 'have' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış sayı sorulduğu için Present Perfect Simple ('have/has + V3') kullanılır.",
    expEN: "'How many...?' questions ask about completed numbers and require the Present Perfect Simple ('have/has + V3').",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому використовується Present Perfect Simple ('have/has + V3')."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Yüzme Havuzu (Perfect Continuous)",
    tr: "Ava sabah saat ondan beri otel havuzunda yüzüyor.",
    ua: "А́ва пла́ває в готе́льному басе́йні з деся́тої годи́ни ра́нку.",
    uaPron: "Ava PLAvaye v hoTELnomu baSEYni z deSYAtoyi hoDInı RANku",
    correctIndex: 4,
    options: [
      {
        en: "Ava is swimming in the hotel pool since ten o'clock in the morning.",
        pron: "EYvı iz SVİming in dı houTEL puul sins ten ıKLAK in dı MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since ten o'clock' (saat ondan beri) başlangıç noktası verildiğinde 'is swimming' değil 'has been swimming' kullanılır."
      },
      {
        en: "Ava has swimming in the hotel pool since ten o'clock in the morning.",
        pron: "EYvı hez SVİming in dı houTEL puul sins ten ıKLAK in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Ava have been swimming in the hotel pool since ten o'clock in the morning.",
        pron: "EYvı hev biin SVİming in dı houTEL puul sins ten ıKLAK in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Ava' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Ava has swum in the hotel pool since ten o'clock in the morning.",
        pron: "EYvı hez svam in dı houTEL puul sins ten ıKLAK in dı MOORning",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden yüzme eylemini vurgularken Perfect Continuous ('has been swimming') tercih edilir."
      },
      {
        en: "Ava has been swimming in the hotel pool since ten o'clock in the morning.",
        pron: "EYvı hez biin SVİming in dı houTEL puul sins ten ıKLAK in dı MOORning",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "'Since + başlangıç zamanı' ile geçmişte başlayıp konuşma anında da süren eylemler tekil öznelerde 'has been + V-ing' yapısıyla kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' use 'has been + V-ing' for singular subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' в однині утворюються за формулою 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - İhtiyaç Süresi (Stative Verb)",
    tr: "Ethan iki aydır yeni koşu ayakkabılarına ihtiyaç duyuyor.",
    ua: "І́тан потребу́є нови́х бігови́х кросі́вок вже два мі́сяці.",
    uaPron: "İtan potreBUye noVIH bihoVIH kroSİvok vje dva Mİsyatsi",
    correctIndex: 1,
    options: [
      {
        en: "Ethan has been needing new running shoes for two months.",
        pron: "İİtın hez biin Nİİding nyuu RAning şuuz for tuu mants",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'need' (ihtiyaç duymak) bir durum fiilidir; cümlede 'for two months' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Ethan has needed new running shoes for two months.",
        pron: "İİtın hez Nİİdıd nyuu RAning şuuz for tuu mants",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Ethan is needing new running shoes for two months.",
        pron: "İİtın iz Nİİding nyuu RAning şuuz for tuu mants",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'for two months' ile Şimdiki Zaman kullanılmaz hem de 'need' fiiline '-ing' eklenmez."
      },
      {
        en: "Ethan have needed new running shoes for two months.",
        pron: "İİtın hev Nİİdıd nyuu RAning şuuz for tuu mants",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Ethan' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Ethan needs new running shoes for two months.",
        pron: "İİtın niidz nyuu RAning şuuz for tuu mants",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('for two months') Geniş Zamanla ('needs') değil, Present Perfect ('has needed') ile anlatılır."
      }
    ],
    expTR: "'Need' durum fiili olduğu için '-ing' almaz; 'for' ile geçmişten bugüne süren ihtiyaçlar 'has + V3 (needed)' ile ifade edilir.",
    expEN: "'Need' is a stative verb and cannot take '-ing'; express ongoing needs with 'for' using 'has + V3 (needed)'.",
    expUA: "'Need' є дієсловом стану і не приймає '-ing'; потреби, що тривають від минулого дотепер зі словом 'for', виражаються через 'has + V3 (needed)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Bisiklet Sürme (Perfect Continuous)",
    tr: "Mason okuldan beri sokakta mavi bisikletini sürüyor.",
    ua: "Ме́йсон ката́ється на своє́му си́ньому велосипе́ді на ву́лиці пі́сля шко́ли.",
    uaPron: "MEYson kaTAyetsya na svoYEmu SInyomu velosıPEdi na VUlitsi PİSlya ŞKOlı",
    correctIndex: 3,
    options: [
      {
        en: "Mason is riding his blue bike on the street since school.",
        pron: "MEYsın iz RAYding hiz bluu bayk on dı striit sins skuul",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since school' (okuldan beri) başlangıç noktası varken 'is riding' değil 'has been riding' kullanılır."
      },
      {
        en: "Mason has riding his blue bike on the street since school.",
        pron: "MEYsın hez RAYding hiz bluu bayk on dı striit sins skuul",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' getirilmelidir."
      },
      {
        en: "Mason have been riding his blue bike on the street since school.",
        pron: "MEYsın hev biin RAYding hiz bluu bayk on dı striit sins skuul",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Mason' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Mason has been riding his blue bike on the street since school.",
        pron: "MEYsın hez biin RAYding hiz bluu bayk on dı striit sins skuul",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Mason has ridden his blue bike on the street since school.",
        pron: "MEYsın hez Rİdın hiz bluu bayk on dı striit sins skuul",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden bisiklet sürme eylemini vurgularken Perfect Continuous ('has been riding') tercih edilir."
      }
    ],
    expTR: "Geçmişteki bir başlangıç noktasından ('since school') beri süren fiziksel eylemler tekil öznelerde 'has been + V-ing' ile kurulur.",
    expEN: "Physical actions continuing since a past point ('since school') use 'has been + V-ing' with singular subjects.",
    expUA: "Фізичні дії, що тривають з певного моменту в минулому ('since school'), в однині утворюються за формулою 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Piknik Hazırlığı (Perfect Simple)",
    tr: "Harper bu sabah piknik için altı peynirli sandviç yaptı.",
    ua: "Га́рпер цьо́го ра́нку зроби́ла шість бутербро́дів із си́ром для пікніка́.",
    uaPron: "HARper TSYOho RANku zroBIla şist buterBROdiv iz SIrom dlya pikniKA",
    correctIndex: 2,
    options: [
      {
        en: "Harper has been making six cheese sandwiches for the picnic this morning.",
        pron: "HAARpır hez biin MEYking siks çiiz SENDviçız for dı PİKnik dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'six cheese sandwiches' (altı peynirli sandviç) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Harper have made six cheese sandwiches for the picnic this morning.",
        pron: "HAARpır hev meyd siks çiiz SENDviçız for dı PİKnik dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Harper' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Harper has made six cheese sandwiches for the picnic this morning.",
        pron: "HAARpır hez meyd siks çiiz SENDviçız for dı PİKnik dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Harper is making six cheese sandwiches for the picnic this morning.",
        pron: "HAARpır iz MEYking siks çiiz SENDviçız for dı PİKnik dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Hazırlık tamamlanmış ve net bir miktar ('altı sandviç') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Harper has make six cheese sandwiches for the picnic this morning.",
        pron: "HAARpır hez meyk siks çiiz SENDviçız for dı PİKnik dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('make') değil 3. hali ('made') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir miktar ('six cheese sandwiches') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (made)' kullanılır.",
    expEN: "When an exact completed quantity ('six cheese sandwiches') is stated, focus on the result using 'has + V3 (made)'.",
    expUA: "Коли вказано точну завершену кількість ('six cheese sandwiches'), акцент робиться на результаті, тому вживається 'has + V3 (made)'."
  },
/* ==========================================================================
     A1 PART 5 (SORULAR: 27 - 36) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Bahçe Sulama (Perfect Continuous)",
    tr: "Oliver yirmi dakikadır bahçe çiçeklerini suluyor.",
    ua: "О́лівер полива́є садо́ві кві́ти вже два́дцять хвили́н.",
    uaPron: "Oliver polıVAye saDOvi KVİtı vje DVADtsyat hvıLIN",
    correctIndex: 3,
    options: [
      {
        en: "Oliver is watering the garden flowers for twenty minutes.",
        pron: "Alıvır iz VOtıring dı GAArdın FLAUırz for TVENti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Türkçede '-yor' ekiyle çevrilse de 'for twenty minutes' (yirmi dakikadır) süre ifadesi varken 'is watering' değil 'has been watering' kullanılır."
      },
      {
        en: "Oliver has watering the garden flowers for twenty minutes.",
        pron: "Alıvır hez VOtıring dı GAArdın FLAUırz for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "Oliver have been watering the garden flowers for twenty minutes.",
        pron: "Alıvır hev biin VOtıring dı GAArdın FLAUırz for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Oliver' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Oliver has been watering the garden flowers for twenty minutes.",
        pron: "Alıvır hez biin VOtıring dı GAArdın FLAUırz for TVENti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Oliver has watered the garden flowers for twenty minutes.",
        pron: "Alıvır hez VOtırd dı GAArdın FLAUırz for TVENti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden sulama sürecini vurgulamak için Perfect Continuous ('has been watering') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da devam eden hareketli eylemlerin süresini ('for twenty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to show the duration ('for twenty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for twenty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Öğretmen Tanışıklığı (Stative Verb)",
    tr: "Claire müzik öğretmenini üç yıldır tanıyor.",
    ua: "Клер зна́є свого́ вчи́теля му́зики вже три ро́ки.",
    uaPron: "kler ZNAye svoHO VÇItelya MUzıkı vje trı ROkı",
    correctIndex: 1,
    options: [
      {
        en: "Claire has been knowing her music teacher for three years.",
        pron: "kleer hez biin NOUing hör MYUUzik Tİİçır for trii yiirz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'know' (tanımak/bilmek) bir durum fiilidir; cümlede 'for three years' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Claire has known her music teacher for three years.",
        pron: "kleer hez noun hör MYUUzik Tİİçır for trii yiirz",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Claire is knowing her music teacher for three years.",
        pron: "kleer iz NOUing hör MYUUzik Tİİçır for trii yiirz",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'for three years' ile Şimdiki Zaman kullanılmaz hem de 'know' fiiline '-ing' eklenmez."
      },
      {
        en: "Claire have known her music teacher for three years.",
        pron: "kleer hev noun hör MYUUzik Tİİçır for trii yiirz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Claire' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Claire knows her music teacher for three years.",
        pron: "kleer nouz hör MYUUzik Tİİçır for trii yiirz",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('for three years') Geniş Zamanla ('knows') değil, Present Perfect ('has known') ile anlatılır."
      }
    ],
    expTR: "'Know' durum fiili olduğu için '-ing' almaz; 'for' ile geçmişten bugüne süren tanışıklık tekil öznelerde 'has + V3 (known)' ile ifade edilir.",
    expEN: "'Know' is a stative verb and cannot take '-ing'; express duration with 'for' using 'has + V3 (known)' for singular subjects.",
    expUA: "'Know' є дієсловом стану і не приймає '-ing'; тривалість зі словом 'for' в однині виражається через 'has + V3 (known)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Otobüs Durağında Bekleyiş (Perfect Continuous Wh-)",
    tr: "Daniel otobüs durağında ne zamandır bekliyor?",
    ua: "Як до́вго Де́ніел чека́є на авто́бусній зупи́нці?",
    uaPron: "yak DOVho DEniel çeKAye na avTObusniy zuPINtsi",
    correctIndex: 4,
    options: [
      {
        en: "How long is Daniel waiting at the bus stop?",
        pron: "hau long iz DENyıl VEYting et dı bas stap",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... waiting' değil 'has ... been waiting' kullanılır."
      },
      {
        en: "How long has Daniel waiting at the bus stop?",
        pron: "hau long hez DENyıl VEYting et dı bas stap",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has Daniel been waiting')."
      },
      {
        en: "How long have Daniel been waiting at the bus stop?",
        pron: "hau long hev DENyıl biin VEYting et dı bas stap",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Daniel' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has Daniel waited at the bus stop?",
        pron: "hau MEni hez DENyıl VEYtıd et dı bas stap",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Bekleme süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      },
      {
        en: "How long has Daniel been waiting at the bus stop?",
        pron: "hau long hez DENyıl biin VEYting et dı bas stap",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Kışlık Alışveriş (Perfect Simple)",
    tr: "Grace kış için iki sıcak ceket satın aldı.",
    ua: "Грейс купи́ла дві те́плі ку́ртки на зи́му.",
    uaPron: "hreys kuPIla dvi TEPli KURTkı na ZImu",
    correctIndex: 0,
    options: [
      {
        en: "Grace has bought two warm jackets for the winter.",
        pron: "greys hez boot tuu voorm CEkıts for dı VİNtır",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Grace has been buying two warm jackets for the winter.",
        pron: "greys hez biin BAYing tuu voorm CEkıts for dı VİNtır",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'two warm jackets' (iki sıcak ceket) tamamlanmış net bir sayı belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Grace have bought two warm jackets for the winter.",
        pron: "greys hev boot tuu voorm CEkıts for dı VİNtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Grace' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Grace is buying two warm jackets for the winter.",
        pron: "greys iz BAYing tuu voorm CEkıts for dı VİNtır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Alışveriş tamamlanmış ve net bir miktar ('iki ceket satın aldı') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Grace has buy two warm jackets for the winter.",
        pron: "greys hez bay tuu voorm CEkıts for dı VİNtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('buy') değil 3. hali ('bought') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet veya miktar ('two warm jackets') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (bought)' kullanılır.",
    expEN: "When an exact completed quantity ('two warm jackets') is stated, focus on the result using 'has + V3 (bought)'.",
    expUA: "Коли вказано точну завершену кількість ('two warm jackets'), акцент робиться на результаті, тому вживається 'has + V3 (bought)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Kütüphanede Ders Çalışma (Perfect Continuous)",
    tr: "Sam ve Lily öğleden beri kütüphanede ders çalışıyorlar.",
    ua: "Сем і Лі́лі вча́ться в бібліоте́ці з обі́ду.",
    uaPron: "sem i Lİli VÇAtsya v biblioTEtsi z oBİdu",
    correctIndex: 2,
    options: [
      {
        en: "Sam and Lily are studying in the library since noon.",
        pron: "sem end Lİli aar STAdiing in dı LAYbreri sins nuun",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since noon' (öğleden beri) başlangıç noktası verildiğinde 'are studying' değil 'have been studying' kullanılır."
      },
      {
        en: "Sam and Lily have studying in the library since noon.",
        pron: "sem end Lİli hev STAdiing in dı LAYbreri sins nuun",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Sam and Lily have been studying in the library since noon.",
        pron: "sem end Lİli hev biin STAdiing in dı LAYbreri sins nuun",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Sam and Lily has been studying in the library since noon.",
        pron: "sem end Lİli hez biin STAdiing in dı LAYbreri sins nuun",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Sam and Lily' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Sam and Lily have studied in the library since noon.",
        pron: "sem end Lİli hev STAdiid in dı LAYbreri sins nuun",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen kütüphanede devam eden çalışma sürecini vurgularken Perfect Continuous ('have been studying') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since noon') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since noon') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since noon') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Su İçme Miktarı (Perfect Simple Wh-)",
    tr: "Henry bugün kaç bardak su içti?",
    ua: "Скі́льки скляно́к води́ Ге́нрі ви́пив сього́дні?",
    uaPron: "SKİLkı sklyaNOK voDI HENri VIpıv syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many glasses of water has Henry been drinking today?",
        pron: "hau MEni GLEsız ov VOtır hez HENri biin DRİNking tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has Henry drunk') kullanılır."
      },
      {
        en: "How many glasses of water has Henry drunk today?",
        pron: "hau MEni GLEsız ov VOtır hez HENri drank tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long glasses of water has Henry drunk today?",
        pron: "hau long GLEsız ov VOtır hez HENri drank tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('glasses of water') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many glasses of water Henry has drunk today?",
        pron: "hau MEni GLEsız ov VOtır HENri hez drank tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('Henry') önce gelmelidir."
      },
      {
        en: "How many glasses of water have Henry drunk today?",
        pron: "hau MEni GLEsız ov VOtır hev HENri drank tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Henry' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için Present Perfect Simple ('has + V3 / drunk') kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and require the Present Perfect Simple ('has + V3 / drunk').",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому використовується Present Perfect Simple ('has + V3 / drunk')."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Kurabiye Pişirme (Perfect Continuous)",
    tr: "Nora sabahtan beri mutfakta çikolatalı kurabiye pişiriyor.",
    ua: "Но́ра пече́ шокола́дне пе́чиво на ку́хні з ра́нку.",
    uaPron: "NOra peÇE şokoLADne PEçıvo na KUHni z RANku",
    correctIndex: 4,
    options: [
      {
        en: "Nora is baking chocolate cookies in the kitchen since morning.",
        pron: "NOOrı iz BEYking ÇAKlıt KUkiiz in dı Kİçın sins MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since morning' (sabahtan beri) başlangıç noktası varken 'is baking' değil 'has been baking' kullanılır."
      },
      {
        en: "Nora has baking chocolate cookies in the kitchen since morning.",
        pron: "NOOrı hez BEYking ÇAKlıt KUkiiz in dı Kİçın sins MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Nora have been baking chocolate cookies in the kitchen since morning.",
        pron: "NOOrı hev biin BEYking ÇAKlıt KUkiiz in dı Kİçın sins MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Nora' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Nora has baked chocolate cookies in the kitchen since morning.",
        pron: "NOOrı hez beykt ÇAKlıt KUkiiz in dı Kİçın sins MOORning",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen mutfakta devam eden pişirme sürecini vurgularken Perfect Continuous ('has been baking') tercih edilir."
      },
      {
        en: "Nora has been baking chocolate cookies in the kitchen since morning.",
        pron: "NOOrı hez biin BEYking ÇAKlıt KUkiiz in dı Kİçın sins MOORning",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since morning') ile geçmişte başlayıp hala süren eylemler tekil öznelerde 'has been + V-ing' yapısıyla kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since morning') use 'has been + V-ing' for singular subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since morning') в однині утворюються за формулою 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Fırın Sahipliği (Stative Verb)",
    tr: "Annem ve babam on yıldır bu küçük fırının sahipler.",
    ua: "Мої́ батьки́ володі́ють ціє́ю мале́нькою пека́рнею вже де́сять ро́ків.",
    uaPron: "moYİ batKI voloDİyut tsiYEyu maLENkoyu peKARneyu vje DEsyat ROkiv",
    correctIndex: 0,
    options: [
      {
        en: "My parents have owned this small bakery for ten years.",
        pron: "may PErınts hev ound dis smool BEYkıri for ten yiirz",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "My parents have been owning this small bakery for ten years.",
        pron: "may PErınts hev biin OUning dis smool BEYkıri for ten yiirz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'own' (sahip olmak) bir durum fiilidir; cümlede 'for ten years' olsa bile '-ing' takısı almaz."
      },
      {
        en: "My parents are owning this small bakery for ten years.",
        pron: "may PErınts aar OUning dis smool BEYkıri for ten yiirz",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'for ten years' ile Şimdiki Zaman kullanılmaz hem de 'own' fiiline '-ing' eklenmez."
      },
      {
        en: "My parents has owned this small bakery for ten years.",
        pron: "may PErınts hez ound dis smool BEYkıri for ten yiirz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My parents' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "My parents own this small bakery for ten years.",
        pron: "may PErınts oun dis smool BEYkıri for ten yiirz",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('for ten years') Geniş Zamanla ('own') değil, Present Perfect ('have owned') ile anlatılır."
      }
    ],
    expTR: "'Own' durum fiili olduğu için '-ing' almaz; 'for' ile geçmişten bugüne süren sahiplik çoğul öznelerde 'have + V3 (owned)' ile kurulur.",
    expEN: "'Own' is a stative verb and cannot take '-ing'; express duration of ownership with 'for' using 'have + V3 (owned)'.",
    expUA: "'Own' є дієсловом стану і не приймає '-ing'; тривалість володіння зі словом 'for' у множині виражається через 'have + V3 (owned)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Dışarıda Futbol Oynama Süresi (Perfect Continuous Wh-)",
    tr: "İkiz erkek kardeşlerin dışarıda ne zamandır futbol oynuyorlar?",
    ua: "Як до́вго твої́ брати́-близнюки́ гра́ють у футбо́л на ву́лиці?",
    uaPron: "yak DOVho tvoYİ braTI-blıznyuKI HRAyut u futBOL na VUlitsi",
    correctIndex: 3,
    options: [
      {
        en: "How long are your twin brothers playing soccer outside?",
        pron: "hau long aar yor tvin BRAdırz PLEYing SAkır autSAYD",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) sorusunda 'are ... playing' değil 'have ... been playing' kullanılır."
      },
      {
        en: "How long have your twin brothers playing soccer outside?",
        pron: "hau long hev yor tvin BRAdırz PLEYing SAkır autSAYD",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have your twin brothers been playing')."
      },
      {
        en: "How long has your twin brothers been playing soccer outside?",
        pron: "hau long hez yor tvin BRAdırz biin PLEYing SAkır autSAYD",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your twin brothers' çoğul özne olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How long have your twin brothers been playing soccer outside?",
        pron: "hau long hev yor tvin BRAdırz biin PLEYing SAkır autSAYD",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many have your twin brothers played soccer outside?",
        pron: "hau MEni hev yor tvin BRAdırz pleyd SAkır autSAYD",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Oyun süresini sormak için 'How many' değil 'How long' kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Garajda Tamir (Perfect Simple)",
    tr: "Ryan bugün garajda üç kırık sandalyeyi tamir etti.",
    ua: "Ра́ян сього́дні поремонтува́в три злама́ні стільці́ в гаражі́.",
    uaPron: "RAyan syoHODni poremonTUvav trı zlaMAni stilTSİ v haraJİ",
    correctIndex: 2,
    options: [
      {
        en: "Ryan has been fixing three broken chairs in the garage today.",
        pron: "RAYın hez biin FİKsing trii BROUkın çeerz in dı gıRAAJ tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'three broken chairs' (üç kırık sandalye) tamamlanmış net bir sayı belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Ryan have fixed three broken chairs in the garage today.",
        pron: "RAYın hev fikst trii BROUkın çeerz in dı gıRAAJ tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Ryan' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Ryan has fixed three broken chairs in the garage today.",
        pron: "RAYın hez fikst trii BROUkın çeerz in dı gıRAAJ tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Ryan is fixing three broken chairs in the garage today.",
        pron: "RAYın iz FİKsing trii BROUkın çeerz in dı gıRAAJ tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Tamir işlemi tamamlanmış ve net bir miktar ('üç sandalye tamir etti') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Ryan has fix three broken chairs in the garage today.",
        pron: "RAYın hez fiks trii BROUkın çeerz in dı gıRAAJ tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('fix') değil 3. hali ('fixed') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('three broken chairs') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (fixed)' kullanılır.",
    expEN: "When an exact completed number ('three broken chairs') is stated, focus on the result using 'has + V3 (fixed)'.",
    expUA: "Коли вказано точну завершену кількість ('three broken chairs'), акцент робиться на результаті, тому вживається 'has + V3 (fixed)'."
  },
/* ==========================================================================
     A1 PART 6 (SORULAR: 37 - 46) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Sabah Koşusu (Perfect Continuous)",
    tr: "Hannah ve ikiz kız kardeşi yirmi beş dakikadır sahilde koşuyorlar.",
    ua: "Га́нна та її́ сестра́-близню́чка бі́гають по пля́жу вже два́дцять п'ять хвили́н.",
    uaPron: "HANna ta yiYİ sesTRA-blızNYUÇka Bİhayut po PLYAju vje DVADtsyat pyat hvıLIN",
    correctIndex: 1,
    options: [
      {
        en: "Hannah and her twin sister are running on the beach for twenty-five minutes.",
        pron: "HEnı end hör tvin SİStır aar RAning on dı biiç for TVENti fayv Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Türkçede '-yor' ekiyle çevrilse de 'for twenty-five minutes' (yirmi beş dakikadır) süre ifadesi varken 'are running' değil 'have been running' kullanılır."
      },
      {
        en: "Hannah and her twin sister have been running on the beach for twenty-five minutes.",
        pron: "HEnı end hör tvin SİStır hev biin RAning on dı biiç for TVENti fayv Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Hannah and her twin sister have running on the beach for twenty-five minutes.",
        pron: "HEnı end hör tvin SİStır hev RAning on dı biiç for TVENti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "Hannah and her twin sister has been running on the beach for twenty-five minutes.",
        pron: "HEnı end hör tvin SİStır hez biin RAning on dı biiç for TVENti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Hannah and her twin sister' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Hannah and her twin sister have run on the beach for twenty-five minutes.",
        pron: "HEnı end hör tvin SİStır hev ran on dı biiç for TVENti fayv Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden koşu sürecini vurgularken Perfect Continuous ('have been running') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for twenty-five minutes') anlatırken çoğul öznelerle 'have been + V-ing' kullanılır.",
    expEN: "Use 'have been + V-ing' with plural subjects to express the duration ('for twenty-five minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for twenty-five minutes'), що триває досі, у множині вживається 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Mavi Ceket Beğenisi (Stative Verb)",
    tr: "Caleb bu sabah mağazada gördüğünden beri o mavi ceketi beğeniyor.",
    ua: "Ке́йлебу подо́бається та си́ня ку́ртка, відко́ли він поба́чив її́ цьо́го ра́нку в магази́ні.",
    uaPron: "KEYlebu poDObayetsya ta SInya KURTka, vidKOlI vin poBAçıv yiYİ TSYOho RANku v mahaZIni",
    correctIndex: 4,
    options: [
      {
        en: "Caleb has been liking that blue jacket since he saw it at the store this morning.",
        pron: "KEYlıb hez biin LAYking det bluu CEkıt sins hii soo it et dı stoor dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'like' (beğenmek/sevmek) bir durum fiilidir; cümlede 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Caleb is liking that blue jacket since he saw it at the store this morning.",
        pron: "KEYlıb iz LAYking det bluu CEkıt sins hii soo it et dı stoor dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'like' fiiline '-ing' eklenmez."
      },
      {
        en: "Caleb have liked that blue jacket since he saw it at the store this morning.",
        pron: "KEYlıb hev laykt det bluu CEkıt sins hii soo it et dı stoor dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Caleb' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Caleb likes that blue jacket since he saw it at the store this morning.",
        pron: "KEYlıb layks det bluu CEkıt sins hii soo it et dı stoor dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since he saw it') Geniş Zamanla ('likes') değil, Present Perfect ('has liked') ile anlatılır."
      },
      {
        en: "Caleb has liked that blue jacket since he saw it at the store this morning.",
        pron: "KEYlıb hez laykt det bluu CEkıt sins hii soo it et dı stoor dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      }
    ],
    expTR: "'Like' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren beğeni 'has + V3 (liked)' ile ifade edilir.",
    expEN: "'Like' is a stative verb and cannot take '-ing'; express ongoing liking with 'since' using 'has + V3 (liked)'.",
    expUA: "'Like' є дієсловом стану і не приймає '-ing'; уподобання, що триває від минулого дотепер зі словом 'since', виражається через 'has + V3 (liked)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Bahçe Kapısını Boyama Süresi (Perfect Continuous Wh-)",
    tr: "Büyükbaban bahçe kapısını ne zamandır yeşile boyuyor?",
    ua: "Як до́вго твій діду́сь фарбу́є садо́ву хві́ртку в зеле́ний ко́лір?",
    uaPron: "yak DOVho tviy diDUS farBUye saDOvu HVİRTku v zeLEnıy KOlir",
    correctIndex: 0,
    options: [
      {
        en: "How long has your grandfather been painting the garden gate green?",
        pron: "hau long hez yor GRENDfaadır biin PEYNting dı GAArdın geyt griin",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long is your grandfather painting the garden gate green?",
        pron: "hau long iz yor GRENDfaadır PEYNting dı GAArdın geyt griin",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla 'is ... painting' değil 'has ... been painting' kullanılır."
      },
      {
        en: "How long has your grandfather painting the garden gate green?",
        pron: "hau long hez yor GRENDfaadır PEYNting dı GAArdın geyt griin",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has your grandfather been painting')."
      },
      {
        en: "How long have your grandfather been painting the garden gate green?",
        pron: "hau long hev yor GRENDfaadır biin PEYNting dı GAArdın geyt griin",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your grandfather' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has your grandfather painted the garden gate green?",
        pron: "hau MEni hez yor GRENDfaadır PEYNtıd dı GAArdın geyt griin",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Boyama süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir işin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - E-posta Gönderimi (Perfect Simple)",
    tr: "Emily bugün ofisteki müdürüne beş kısa e-posta gönderdi.",
    ua: "Е́мілі сього́дні відпра́вила п'ять коро́тких електро́нних листі́в своє́му ме́неджеру в о́фісі.",
    uaPron: "Emili syoHODni vidPRAvıla pyat koROTkıh elektRONnıh lısTİV svoYEmu MEnejeru v Ofisi",
    correctIndex: 3,
    options: [
      {
        en: "Emily has been sending five short emails to her manager at the office today.",
        pron: "Emıli hez biin SENding fayv şoort İİmeylz tu hör MEnıcır et di Ofis tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'five short emails' (beş kısa e-posta) tamamlanmış net bir sayı belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Emily have sent five short emails to her manager at the office today.",
        pron: "Emıli hev sent fayv şoort İİmeylz tu hör MEnıcır et di Ofis tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Emily' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Emily is sending five short emails to her manager at the office today.",
        pron: "Emıli iz SENding fayv şoort İİmeylz tu hör MEnıcır et di Ofis tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Gönderim tamamlanmış ve net bir sayı ('beş e-posta') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Emily has sent five short emails to her manager at the office today.",
        pron: "Emıli hez sent fayv şoort İİmeylz tu hör MEnıcır et di Ofis tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Emily has send five short emails to her manager at the office today.",
        pron: "Emıli hez send fayv şoort İİmeylz tu hör MEnıcır et di Ofis tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('send') değil 3. hali ('sent') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('five short emails') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (sent)' kullanılır.",
    expEN: "When an exact completed number ('five short emails') is stated, focus on the result using 'has + V3 (sent)'.",
    expUA: "Коли вказано точну завершену кількість ('five short emails'), акцент робиться на результаті, тому вживається 'has + V3 (sent)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Salonda Dans Provası (Perfect Continuous)",
    tr: "Genç dansçılar saat ikiden beri büyük salonda pratik yapıyorlar.",
    ua: "Молоді́ танцюри́сти репети́рують у вели́кій за́лі з друго́ї годи́ни.",
    uaPron: "moloDİ tantsyuRIStı repeTIruyut u veLİkiy ZAli z DRUhoyi hoDInı",
    correctIndex: 2,
    options: [
      {
        en: "The young dancers are practicing in the big hall since two o'clock.",
        pron: "dı yang DENsırz aar PREKtising in dı big hool sins tuu ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since two o'clock' (saat ikiden beri) başlangıç noktası verildiğinde 'are practicing' değil 'have been practicing' kullanılır."
      },
      {
        en: "The young dancers have practicing in the big hall since two o'clock.",
        pron: "dı yang DENsırz hev PREKtising in dı big hool sins tuu ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The young dancers have been practicing in the big hall since two o'clock.",
        pron: "dı yang DENsırz hev biin PREKtising in dı big hool sins tuu ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young dancers has been practicing in the big hall since two o'clock.",
        pron: "dı yang DENsırz hez biin PREKtising in dı big hool sins tuu ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young dancers' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The young dancers have practiced in the big hall since two o'clock.",
        pron: "dı yang DENsırz hev PREKtist in dı big hool sins tuu ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen salonda süren dans çalışmasını vurgularken Perfect Continuous ('have been practicing') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since two o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since two o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since two o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Elma Toplama Miktarı (Perfect Simple Wh-)",
    tr: "Amcan bugün bahçedeki ağaçtan kaç tane tatlı elma topladı?",
    ua: "Скі́льки соло́дких я́блук твій дя́дько зібра́в із садо́вого де́рева сього́дні?",
    uaPron: "SKİLkı soLODkıh YAbluk tviy DYADko zibRAV iz saDOvoho DEreva syoHODni",
    correctIndex: 4,
    options: [
      {
        en: "How many sweet apples has your uncle been picking from the garden tree today?",
        pron: "hau MEni sviit Epılz hez yor ANkıl biin Pİking fram dı GAArdın trii tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has your uncle picked') kullanılır."
      },
      {
        en: "How long sweet apples has your uncle picked from the garden tree today?",
        pron: "hau long sviit Epılz hez yor ANkıl pikt fram dı GAArdın trii tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('sweet apples') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many sweet apples your uncle has picked from the garden tree today?",
        pron: "hau MEni sviit Epılz yor ANkıl hez pikt fram dı GAArdın trii tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('your uncle') önce gelmelidir."
      },
      {
        en: "How many sweet apples have your uncle picked from the garden tree today?",
        pron: "hau MEni sviit Epılz hev yor ANkıl pikt fram dı GAArdın trii tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your uncle' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many sweet apples has your uncle picked from the garden tree today?",
        pron: "hau MEni sviit Epılz hez yor ANkıl pikt fram dı GAArdın trii tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Balkonda Çay İçme ve Sohbet (Perfect Continuous)",
    tr: "Ben ve kız kardeşim kırk dakikadır balkonda sıcak çay içiyoruz.",
    ua: "Ми з сестро́ю п'ємо́ гаря́чий чай на балко́ні вже со́рок хвили́н.",
    uaPron: "mı z sesTROyu pyeMO haRYAçıy çay na balKOni vje SOrok hvıLIN",
    correctIndex: 0,
    options: [
      {
        en: "My sister and I have been drinking hot tea on the balcony for forty minutes.",
        pron: "may SİStır end ay hev biin DRİNking hat tii on dı BELkıni for FOORti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "My sister and I are drinking hot tea on the balcony for forty minutes.",
        pron: "may SİStır end ay aar DRİNking hat tii on dı BELkıni for FOORti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for forty minutes' (kırk dakikadır) süre ifadesi varken 'are drinking' değil 'have been drinking' kullanılır."
      },
      {
        en: "My sister and I have drinking hot tea on the balcony for forty minutes.",
        pron: "may SİStır end ay hev DRİNking hat tii on dı BELkıni for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "My sister and I has been drinking hot tea on the balcony for forty minutes.",
        pron: "may SİStır end ay hez biin DRİNking hat tii on dı BELkıni for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My sister and I' çoğul özne ('we') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "My sister and I have drunk hot tea on the balcony for forty minutes.",
        pron: "may SİStır end ay hev drank hat tii on dı BELkıni for FOORti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Net bir fincan sayısı verilmeden devam eden süreç ('for forty minutes') vurgulandığı için Continuous tercih edilir."
      }
    ],
    expTR: "Net bir adet verilmeden eylemin ne kadar süredir devam ettiği ('for forty minutes') anlatılırken çoğul öznelerle 'have been + V-ing' kullanılır.",
    expEN: "When emphasizing duration ('for forty minutes') without a specific number of items, use 'have been + V-ing' with plural subjects.",
    expUA: "Коли підкреслюється тривалість ('for forty minutes') без точної кількості, у множині вживається 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Bu Kasabada Yaşama ve Bulunma (Stative Verb 'be')",
    tr: "Teyzem 2020'den beri bu sakin köyde yaşıyor (bulunuyor).",
    ua: "Моя́ ті́тка живе́ в цьо́му ти́хому селі́ з дві ти́сячі двадця́того ро́ку.",
    uaPron: "moYA TİTka jıVE v TSYOmu TIhomu seLİ z dvi TIsyaçi dvadTSYAtoho ROku",
    correctIndex: 2,
    options: [
      {
        en: "My aunt has been being in this quiet village since 2020.",
        pron: "may ent hez biin Bİİing in dis KVAYıt Vİlıc sins tuu TAUzınd TVENti",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'be' (olmak/bulunmak) bir durum fiilidir; cümlede 'since' olsa bile 'been being' şeklinde '-ing' almaz."
      },
      {
        en: "My aunt is being in this quiet village since 2020.",
        pron: "may ent iz Bİİing in dis KVAYıt Vİlıc sins tuu TAUzınd TVENti",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since 2020' ile Şimdiki Zaman kullanılmaz hem de 'be' fiiline '-ing' eklenmez."
      },
      {
        en: "My aunt has been in this quiet village since 2020.",
        pron: "may ent hez biin in dis KVAYıt Vİlıc sins tuu TAUzınd TVENti",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "My aunt have been in this quiet village since 2020.",
        pron: "may ent hev biin in dis KVAYıt Vİlıc sins tuu TAUzınd TVENti",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My aunt' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My aunt is in this quiet village since 2020.",
        pron: "may ent iz in dis KVAYıt Vİlıc sins tuu TAUzınd TVENti",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since 2020') Geniş Zamanla ('is') değil, Present Perfect ('has been') ile anlatılır."
      }
    ],
    expTR: "'Be' (bulunmak/olmak) durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne bir yerde bulunma süresi 'has been / have been' ile kurulur.",
    expEN: "'Be' is a stative verb and cannot take '-ing'; express duration in a place with 'since' using 'has been / have been'.",
    expUA: "'Be' є дієсловом стану і не приймає '-ing'; перебування в певному місці зі словом 'since' виражається через 'has been / have been'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Göl Kenarında Balık Tutma Süresi (Perfect Continuous Wh-)",
    tr: "Erkek kardeşin göl kenarında ne zamandır balık tutuyor?",
    ua: "Як до́вго твій брат ло́вить ри́бу бі́ля о́зера?",
    uaPron: "yak DOVho tviy brat LOvıt RIbu Bİlya Ozera",
    correctIndex: 1,
    options: [
      {
        en: "How long is your brother fishing by the lake?",
        pron: "hau long iz yor BRAdır Fİşing bay dı leyk",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... fishing' değil 'has ... been fishing' kullanılır."
      },
      {
        en: "How long has your brother been fishing by the lake?",
        pron: "hau long hez yor BRAdır biin Fİşing bay dı leyk",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long has your brother fishing by the lake?",
        pron: "hau long hez yor BRAdır Fİşing bay dı leyk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has your brother been fishing')."
      },
      {
        en: "How long have your brother been fishing by the lake?",
        pron: "hau long hev yor BRAdır biin Fİşing bay dı leyk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your brother' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has your brother fished by the lake?",
        pron: "hau MEni hez yor BRAdır fişt bay dı leyk",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Balık tutma süresini sormak için 'How many' değil 'How long' kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Fotoğraf Çekimi (Perfect Simple)",
    tr: "Owen bugün şehir hayvanat bahçesinde sekiz fotoğraf çekti.",
    ua: "О́уен сього́дні зроби́в ві́сім фотогра́фій у місько́му зоопа́рку.",
    uaPron: "Ouen syoHODni zroBIV Vİsim fotohRAfiy u misKOmu zooPARku",
    correctIndex: 3,
    options: [
      {
        en: "Owen has been taking eight photos at the city zoo today.",
        pron: "OUın hez biin TEYking eyt FOUtouz et dı Sİti zuu tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'eight photos' (sekiz fotoğraf) tamamlanmış net bir sayı belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Owen have taken eight photos at the city zoo today.",
        pron: "OUın hev TEYkın eyt FOUtouz et dı Sİti zuu tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Owen' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Owen is taking eight photos at the city zoo today.",
        pron: "OUın iz TEYking eyt FOUtouz et dı Sİti zuu tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Fotoğraf çekimi tamamlanmış ve net bir sayı ('sekiz fotoğraf') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Owen has taken eight photos at the city zoo today.",
        pron: "OUın hez TEYkın eyt FOUtouz et dı Sİti zuu tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Owen has took eight photos at the city zoo today.",
        pron: "OUın hez tuk eyt FOUtouz et dı Sİti zuu tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin 2. hali ('took') değil 3. hali ('taken') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('eight photos') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (taken)' kullanılır.",
    expEN: "When an exact completed number ('eight photos') is stated, focus on the result using 'has + V3 (taken)'.",
    expUA: "Коли вказано точну завершену кількість ('eight photos'), акцент робиться на результаті, тому вживається 'has + V3 (taken)'."
  },
/* ==========================================================================
     A1 PART 7 (SORULAR: 47 - 56) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Taze Meyve Suyu Hazırlama (Perfect Continuous)",
    tr: "Sarah otuz dakikadır mutfakta taze portakal suyu sıkıyor.",
    ua: "Са́ра вича́влює сві́жий апельси́новий сік на ку́хні вже три́дцять хвили́н.",
    uaPron: "SAra vıÇAVlyuye SVİjıy apelSInovıy sik na KUHni vje TRIDtsyat hvıLIN",
    correctIndex: 2,
    options: [
      {
        en: "Sarah is squeezing fresh orange juice in the kitchen for thirty minutes.",
        pron: "SErı iz SKVİİzing freş Orınc cuus in dı Kİçın for TÖRti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Türkçede '-yor' ekiyle çevrilse de 'for thirty minutes' (otuz dakikadır) süre ifadesi varken 'is squeezing' değil 'has been squeezing' kullanılır."
      },
      {
        en: "Sarah has squeezing fresh orange juice in the kitchen for thirty minutes.",
        pron: "SErı hez SKVİİzing freş Orınc cuus in dı Kİçın for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "Sarah has been squeezing fresh orange juice in the kitchen for thirty minutes.",
        pron: "SErı hez biin SKVİİzing freş Orınc cuus in dı Kİçın for TÖRti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Sarah have been squeezing fresh orange juice in the kitchen for thirty minutes.",
        pron: "SErı hev biin SKVİİzing freş Orınc cuus in dı Kİçın for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Sarah' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Sarah has squeezed fresh orange juice in the kitchen for thirty minutes.",
        pron: "SErı hez skviizd freş Orınc cuus in dı Kİçın for TÖRti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden sıkma sürecini vurgulamak için Perfect Continuous ('has been squeezing') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da devam eden eylemlerin süresini ('for thirty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for thirty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for thirty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Okul Çantası Hazırlığı (Perfect Simple)",
    tr: "Alice bu sabah sırt çantasına üç kalın defter yerleştirdi.",
    ua: "А́ліса цьо́го ра́нку покла́ла три товсті́ зо́шити у свій рюкза́к.",
    uaPron: "Alisa TSYOho RANku pokLAla trı tovSTİ ZOşıtı u sviy ryukZAK",
    correctIndex: 0,
    options: [
      {
        en: "Alice has packed three thick notebooks into her backpack this morning.",
        pron: "Elıs hez pekt trii θik NOUTbuks İNtu hör BEKpek dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Alice has been packing three thick notebooks into her backpack this morning.",
        pron: "Elıs hez biin PEking trii θik NOUTbuks İNtu hör BEKpek dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'three thick notebooks' (üç kalın defter) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Alice have packed three thick notebooks into her backpack this morning.",
        pron: "Elıs hev pekt trii θik NOUTbuks İNtu hör BEKpek dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Alice' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Alice is packing three thick notebooks into her backpack this morning.",
        pron: "Elıs iz PEking trii θik NOUTbuks İNtu hör BEKpek dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Yerleştirme tamamlanmış ve net bir sayı ('üç defter') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Alice has pack three thick notebooks into her backpack this morning.",
        pron: "Elıs hez pek trii θik NOUTbuks İNtu hör BEKpek dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('pack') değil 3. hali ('packed') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('three thick notebooks') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (packed)' kullanılır.",
    expEN: "When an exact completed number ('three thick notebooks') is stated, focus on the result using 'has + V3 (packed)'.",
    expUA: "Коли вказано точну завершену кількість ('three thick notebooks'), акцент робиться на результаті, тому вживається 'has + V3 (packed)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Garajda Tamir Süresi (Perfect Continuous Wh-)",
    tr: "Tom garajda ne zamandır eski radyosunu tamir ediyor?",
    ua: "Як до́вго Том ремонту́є своє́ старе́ ра́діо в гаражі́?",
    uaPron: "yak DOVho tom remonTUye svoYE staRE RAdio v haraJİ",
    correctIndex: 4,
    options: [
      {
        en: "How long is Tom repairing his old radio in the garage?",
        pron: "hau long iz tam riPEring hiz ould REYdiou in dı gıRAAJ",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... repairing' değil 'has ... been repairing' kullanılır."
      },
      {
        en: "How long has Tom repairing his old radio in the garage?",
        pron: "hau long hez tam riPEring hiz ould REYdiou in dı gıRAAJ",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has Tom been repairing')."
      },
      {
        en: "How long have Tom been repairing his old radio in the garage?",
        pron: "hau long hev tam biin riPEring hiz ould REYdiou in dı gıRAAJ",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Tom' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has Tom repaired his old radio in the garage?",
        pron: "hau MEni hez tam riPEərd hiz ould REYdiou in dı gıRAAJ",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Tamir süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      },
      {
        en: "How long has Tom been repairing his old radio in the garage?",
        pron: "hau long hez tam biin riPEring hiz ould REYdiou in dı gıRAAJ",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Sırt Çantası Sahipliği (Stative Verb)",
    tr: "Sophie 2021'den beri bu mavi sırt çantasına sahip.",
    ua: "Софі́ має цей си́ній рюкза́к з дві ти́сячі два́дцять пе́ршого ро́ку.",
    uaPron: "soFİ MAye tsey SIniy ryukZAK z dvi TIsyaçi DVADtsyat PERşoho ROku",
    correctIndex: 1,
    options: [
      {
        en: "Sophie has been having this blue backpack since 2021.",
        pron: "SOUfi hez biin HEving dis bluu BEKpek sins tuu TAUzınd TVENti van",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'have' fiili 'sahip olmak' anlamında durum fiilidir; 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Sophie has had this blue backpack since 2021.",
        pron: "SOUfi hez hed dis bluu BEKpek sins tuu TAUzınd TVENti van",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Sophie is having this blue backpack since 2021.",
        pron: "SOUfi iz HEving dis bluu BEKpek sins tuu TAUzınd TVENti van",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since 2021' (2021'den beri) ifadesiyle Şimdiki Zaman ('is having') kullanılmaz."
      },
      {
        en: "Sophie have had this blue backpack since 2021.",
        pron: "SOUfi hev hed dis bluu BEKpek sins tuu TAUzınd TVENti van",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Sophie' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Sophie has have this blue backpack since 2021.",
        pron: "SOUfi hez hev dis bluu BEKpek sins tuu TAUzınd TVENti van",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin 3. hali olan 'had' gelmelidir ('has had')."
      }
    ],
    expTR: "'Have' fiili sahiplik bildirdiğinde durum fiilidir ve '-ing' almaz. Tekil öznelerle Perfect Simple kalıbında 'has had' şeklinde kullanılır.",
    expEN: "When 'have' means possession, it is a stative verb and cannot take '-ing'. Use 'has had' with singular subjects.",
    expUA: "Коли 'have' означає володіння, це дієслово стану без '-ing'. Для однини у Perfect Simple вживається форма 'has had'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Sınıfta Şarkı Söyleme (Perfect Continuous)",
    tr: "Öğrenciler saat dokuzdan beri sınıfta yeni şarkılar söylüyorlar.",
    ua: "У́чні співа́ють нові́ пісні́ в кла́сі з дев'я́тої годи́ни.",
    uaPron: "UÇni spiVAyut noVİ pisNİ v KLAsi z devYAtoyi hoDInı",
    correctIndex: 3,
    options: [
      {
        en: "The students are singing new songs in the classroom since nine o'clock.",
        pron: "dı STUUdınts aar SİNging nyuu songz in dı KLESruum sins nayn ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since nine o'clock' (saat dokuzdan beri) başlangıç noktası verildiğinde 'are singing' değil 'have been singing' kullanılır."
      },
      {
        en: "The students have singing new songs in the classroom since nine o'clock.",
        pron: "dı STUUdınts hev SİNging nyuu songz in dı KLESruum sins nayn ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The students has been singing new songs in the classroom since nine o'clock.",
        pron: "dı STUUdınts hez biin SİNging nyuu songz in dı KLESruum sins nayn ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The students' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The students have been singing new songs in the classroom since nine o'clock.",
        pron: "dı STUUdınts hev biin SİNging nyuu songz in dı KLESruum sins nayn ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The students have sung new songs in the classroom since nine o'clock.",
        pron: "dı STUUdınts hev sang nyuu songz in dı KLESruum sins nayn ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen sınıfta süren şarkı söyleme eylemini vurgularken Perfect Continuous ('have been singing') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since nine o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since nine o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since nine o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Kütüphaneden Kitap Ödünç Alma (Perfect Simple Wh-)",
    tr: "Ben bugün kütüphaneden kaç tane İngilizce hikaye kitabı ödünç aldı?",
    ua: "Скі́льки англі́йських кни́жок з оповіда́ннями Бен взяв у бібліоте́ці сього́дні?",
    uaPron: "SKİLkı anhLİYskıh knıJOK z opoviDANnyamı ben vzyav u biblioTEtsi syoHODni",
    correctIndex: 2,
    options: [
      {
        en: "How many English storybooks has Ben been borrowing from the library today?",
        pron: "hau MEni İNGliş STOOribuks hez ben biin BArouing fram dı LAYbreri tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has Ben borrowed') kullanılır."
      },
      {
        en: "How long English storybooks has Ben borrowed from the library today?",
        pron: "hau long İNGliş STOOribuks hez ben BAroud fram dı LAYbreri tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('storybooks') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many English storybooks has Ben borrowed from the library today?",
        pron: "hau MEni İNGliş STOOribuks hez ben BAroud fram dı LAYbreri tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How many English storybooks Ben has borrowed from the library today?",
        pron: "hau MEni İNGliş STOOribuks ben hez BAroud fram dı LAYbreri tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('Ben') önce gelmelidir."
      },
      {
        en: "How many English storybooks have Ben borrowed from the library today?",
        pron: "hau MEni İNGliş STOOribuks hev ben BAroud fram dı LAYbreri tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Ben' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Yün Atkı Örme (Perfect Continuous)",
    tr: "Büyükannem kırk dakikadır oturma odasında sıcak bir atkı örüyor.",
    ua: "Моя́ бабу́ся в'я́же те́плий шарф у віта́льні вже со́рок хвили́н.",
    uaPron: "moYA baBUsya VYAje TEPlıy şarf u viTALni vje SOrok hvıLIN",
    correctIndex: 0,
    options: [
      {
        en: "My grandmother has been knitting a warm scarf in the living room for forty minutes.",
        pron: "may GRENDmadır hez biin Nİting ı voorm skaarf in dı Lİving ruum for FOORti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "My grandmother is knitting a warm scarf in the living room for forty minutes.",
        pron: "may GRENDmadır iz Nİting ı voorm skaarf in dı Lİving ruum for FOORti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for forty minutes' (kırk dakikadır) süre ifadesi varken 'is knitting' değil 'has been knitting' kullanılır."
      },
      {
        en: "My grandmother has knitting a warm scarf in the living room for forty minutes.",
        pron: "may GRENDmadır hez Nİting ı voorm skaarf in dı Lİving ruum for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "My grandmother have been knitting a warm scarf in the living room for forty minutes.",
        pron: "may GRENDmadır hev biin Nİting ı voorm skaarf in dı Lİving ruum for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My grandmother' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My grandmother has knitted a warm scarf in the living room for forty minutes.",
        pron: "may GRENDmadır hez Nİtıd ı voorm skaarf in dı Lİving ruum for FOORti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden örgü sürecini vurgularken Perfect Continuous ('has been knitting') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden el işi ve hareketli eylemlerin süresini ('for forty minutes') anlatırken 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the duration ('for forty minutes') of an ongoing activity.",
    expUA: "Для підкреслення тривалості дії ('for forty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Öğretmen Sevgisi (Stative Verb)",
    tr: "Çocuklar eylül ayından beri yeni matematik öğretmenlerini seviyorlar.",
    ua: "Ді́ти лю́блять свого́ ново́го вчи́теля матема́тики з ве́ресня.",
    uaPron: "Dİtı LYUBlyat svoHO noVOho VÇItelya mateMAtıkı z VEresnya",
    correctIndex: 4,
    options: [
      {
        en: "The children have been loving their new math teacher since September.",
        pron: "dı ÇİLdrın hev biin LAving deyr nyuu meθ Tİİçır sins sepTEMbır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'love' (sevmek) bir duygu ve durum fiilidir; cümlede 'since September' olsa bile '-ing' takısı almaz."
      },
      {
        en: "The children are loving their new math teacher since September.",
        pron: "dı ÇİLdrın aar LAving deyr nyuu meθ Tİİçır sins sepTEMbır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'love' fiiline '-ing' eklenmez."
      },
      {
        en: "The children has loved their new math teacher since September.",
        pron: "dı ÇİLdrın hez lavd deyr nyuu meθ Tİİçır sins sepTEMbır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The children' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The children love their new math teacher since September.",
        pron: "dı ÇİLdrın lav deyr nyuu meθ Tİİçır sins sepTEMbır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since September') Geniş Zamanla ('love') değil, Present Perfect ('have loved') ile anlatılır."
      },
      {
        en: "The children have loved their new math teacher since September.",
        pron: "dı ÇİLdrın hev lavd deyr nyuu meθ Tİİçır sins sepTEMbır",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      }
    ],
    expTR: "'Love' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren duygular çoğul öznelerde 'have + V3 (loved)' ile kurulur.",
    expEN: "'Love' is a stative verb and cannot take '-ing'; express ongoing feelings with 'since' using 'have + V3 (loved)' for plural subjects.",
    expUA: "'Love' є дієсловом стану і не приймає '-ing'; почуття, що тривають від минулого дотепер зі словом 'since', виражаються через 'have + V3 (loved)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Bahçede Yaprak Süpürme Süresi (Perfect Continuous Wh-)",
    tr: "Kuzenin bahçede ne zamandır kuru yaprakları süpürüyor?",
    ua: "Як до́вго твій двою́рідний брат підміта́є сухе́ ли́стя у дворі́?",
    uaPron: "yak DOVho tviy dvoYURidnıy brat pidmiTAye suHE LIStya u dvoRİ",
    correctIndex: 1,
    options: [
      {
        en: "How long is your cousin sweeping the dry leaves in the yard?",
        pron: "hau long iz yor KAzın SVİİping dı dray liivz in dı yaard",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... sweeping' değil 'has ... been sweeping' kullanılır."
      },
      {
        en: "How long has your cousin been sweeping the dry leaves in the yard?",
        pron: "hau long hez yor KAzın biin SVİİping dı dray liivz in dı yaard",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long has your cousin sweeping the dry leaves in the yard?",
        pron: "hau long hez yor KAzın SVİİping dı dray liivz in dı yaard",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has your cousin been sweeping')."
      },
      {
        en: "How long have your cousin been sweeping the dry leaves in the yard?",
        pron: "hau long hev yor KAzın biin SVİİping dı dray liivz in dı yaard",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your cousin' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has your cousin swept the dry leaves in the yard?",
        pron: "hau MEni hez yor KAzın svept dı dray liivz in dı yaard",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Süpürme süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Kargo Teslimatı (Perfect Simple)",
    tr: "Kurye bugün apartmanımıza altı büyük kutu teslim etti.",
    ua: "Кур'є́р сього́дні доста́вив шість вели́ких коро́бок до на́шого буди́нку.",
    uaPron: "kurYER syoHODni doSTAvıv şist veLIkıh koRObok do NAşoho buDINku",
    correctIndex: 3,
    options: [
      {
        en: "The courier has been delivering six large boxes to our apartment building today.",
        pron: "dı KUriır hez biin diLİvıring siks laarc BAKsız tu aur ıPAARTmınt BİLding tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'six large boxes' (altı büyük kutu) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The courier have delivered six large boxes to our apartment building today.",
        pron: "dı KUriır hev diLİvırd siks laarc BAKsız tu aur ıPAARTmınt BİLding tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The courier' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The courier is delivering six large boxes to our apartment building today.",
        pron: "dı KUriır iz diLİvıring siks laarc BAKsız tu aur ıPAARTmınt BİLding tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Teslimat tamamlanmış ve net bir miktar ('altı büyük kutu') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The courier has delivered six large boxes to our apartment building today.",
        pron: "dı KUriır hez diLİvırd siks laarc BAKsız tu aur ıPAARTmınt BİLding tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The courier has deliver six large boxes to our apartment building today.",
        pron: "dı KUriır hez diLİvır siks laarc BAKsız tu aur ıPAARTmınt BİLding tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('deliver') değil 3. hali ('delivered') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('six large boxes') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (delivered)' kullanılır.",
    expEN: "When an exact completed number ('six large boxes') is stated, focus on the result using 'has + V3 (delivered)'.",
    expUA: "Коли вказано точну завершену кількість ('six large boxes'), акцент робиться на результаті, тому вживається 'has + V3 (delivered)'."
  },
/* ==========================================================================
     A1 PART 8 (SORULAR: 57 - 66) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Karda Yürüyüş (Perfect Continuous)",
    tr: "Julia ve David otuz dakikadır parktaki beyaz karda yürüyorlar.",
    ua: "Джу́лія та Де́від гуля́ють по бі́лому сні́гу в па́рку вже три́дцять хвили́н.",
    uaPron: "DJUliya ta DEvid huLYAyut po Bİlomu SNİhu v PARku vje TRIDtsyat hvıLIN",
    correctIndex: 1,
    options: [
      {
        en: "Julia and David are walking in the white snow for thirty minutes.",
        pron: "CUUliya end DEYvid aar VOOking in dı vayt snou for TÖRti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for thirty minutes' (otuz dakikadır) süre ifadesi varken 'are walking' değil 'have been walking' kullanılır."
      },
      {
        en: "Julia and David have been walking in the white snow for thirty minutes.",
        pron: "CUUliya end DEYvid hev biin VOOking in dı vayt snou for TÖRti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Julia and David have walking in the white snow for thirty minutes.",
        pron: "CUUliya end DEYvid hev VOOking in dı vayt snou for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "Julia and David has been walking in the white snow for thirty minutes.",
        pron: "CUUliya end DEYvid hez biin VOOking in dı vayt snou for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Julia and David' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Julia and David have walked in the white snow for thirty minutes.",
        pron: "CUUliya end DEYvid hev vookt in dı vayt snou for TÖRti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden yürüyüş sürecini vurgulamak için Perfect Continuous ('have been walking') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for thirty minutes') anlatırken çoğul öznelerle 'have been + V-ing' kullanılır.",
    expEN: "Use 'have been + V-ing' with plural subjects to express the duration ('for thirty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for thirty minutes'), що триває досі, у множині вживається 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - İnanç ve Güven (Stative Verb 'believe')",
    tr: "Annem çocukluğumdan beri o eski aile hikayesine inanıyor.",
    ua: "Моя́ ма́ма ві́рить у ту стару́ сіме́йну істо́рію з мого́ дити́нства.",
    uaPron: "moYA MAma Vİrıt u tu staRU siMEYnu isTOriyu z moHO dıTINstva",
    correctIndex: 3,
    options: [
      {
        en: "My mother has been believing that old family story since my childhood.",
        pron: "may MAdır hez biin biLİİving det ould FEmıli STOOri sins may ÇAYLDhud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'believe' (inanmak) zihinsel bir durum fiilidir; cümlede 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "My mother is believing that old family story since my childhood.",
        pron: "may MAdır iz biLİİving det ould FEmıli STOOri sins may ÇAYLDhud",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'believe' fiiline '-ing' eklenmez."
      },
      {
        en: "My mother have believed that old family story since my childhood.",
        pron: "may MAdır hev biLİİVD det ould FEmıli STOOri sins may ÇAYLDhud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My mother' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My mother has believed that old family story since my childhood.",
        pron: "may MAdır hez biLİİVD det ould FEmıli STOOri sins may ÇAYLDhud",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "My mother believes that old family story since my childhood.",
        pron: "may MAdır biLİİVZ det ould FEmıli STOOri sins may ÇAYLDhud",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since my childhood') Geniş Zamanla ('believes') değil, Present Perfect ('has believed') ile anlatılır."
      }
    ],
    expTR: "'Believe' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren inanç 'has + V3 (believed)' ile ifade edilir.",
    expEN: "'Believe' is a stative verb and cannot take '-ing'; express ongoing belief with 'since' using 'has + V3 (believed)'.",
    expUA: "'Believe' є дієсловом стану і не приймає '-ing'; переконання, що триває від минулого дотепер зі словом 'since', виражається через 'has + V3 (believed)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Çiçek Sulama Süresi (Perfect Continuous Wh-)",
    tr: "Bahçıvan sabah güneşi altında ne zamandır gülleri suluyor?",
    ua: "Як до́вго садівни́к полива́є троя́нди під ра́нковим со́нцем?",
    uaPron: "yak DOVho sadivNIK polıVAye troYANdı pid RANkovım SONtsem",
    correctIndex: 0,
    options: [
      {
        en: "How long has the gardener been watering the roses in the sun?",
        pron: "hau long hez dı GAARdınır biin VOtıring dı ROUzız in dı san",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long is the gardener watering the roses in the sun?",
        pron: "hau long iz dı GAARdınır VOtıring dı ROUzız in dı san",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... watering' değil 'has ... been watering' kullanılır."
      },
      {
        en: "How long has the gardener watering the roses in the sun?",
        pron: "hau long hez dı GAARdınır VOtıring dı ROUzız in dı san",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has the gardener been watering')."
      },
      {
        en: "How long have the gardener been watering the roses in the sun?",
        pron: "hau long hev dı GAARdınır biin VOtıring dı ROUzız in dı san",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the gardener' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has the gardener watered the roses in the sun?",
        pron: "hau MEni hez dı GAARdınır VOtırd dı ROUzız in dı san",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Devam eden süreyi sormak için 'How many' değil 'How long' kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Kahvaltı Hazırlığı (Perfect Simple)",
    tr: "Isaac bu sabah kahvaltı için beş sıcak krep pişirdi.",
    ua: "А́йзек сього́дні вра́нці спе́к п'ять гаря́чих млинці́в на сніда́нок.",
    uaPron: "AYzek syoHODni VRANtsi spek pyat haRYAçıh mlınTSİV na sniDAnok",
    correctIndex: 4,
    options: [
      {
        en: "Isaac has been cooking five hot pancakes for breakfast this morning.",
        pron: "AYzık hez biin KUking fayv hat PENkeyks for BREKfıst dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'five hot pancakes' (beş sıcak krep) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Isaac have cooked five hot pancakes for breakfast this morning.",
        pron: "AYzık hev kukt fayv hat PENkeyks for BREKfıst dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Isaac' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Isaac is cooking five hot pancakes for breakfast this morning.",
        pron: "AYzık iz KUking fayv hat PENkeyks for BREKfıst dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Pişirme tamamlanmış ve net bir adet ('beş krep') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Isaac has cook five hot pancakes for breakfast this morning.",
        pron: "AYzık hez kuk fayv hat PENkeyks for BREKfıst dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('cook') değil 3. hali ('cooked') gelmelidir."
      },
      {
        en: "Isaac has cooked five hot pancakes for breakfast this morning.",
        pron: "AYzık hez kukt fayv hat PENkeyks for BREKfıst dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      }
    ],
    expTR: "Tamamlanmış net bir adet ('five hot pancakes') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (cooked)' kullanılır.",
    expEN: "When an exact completed number ('five hot pancakes') is stated, focus on the result using 'has + V3 (cooked)'.",
    expUA: "Коли вказано точну завершену кількість ('five hot pancakes'), акцент робиться на результаті, тому вживається 'has + V3 (cooked)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Masa Tenisi Maçı (Perfect Continuous)",
    tr: "Adam ve Mark öğleden beri kulüpte masa tenisi oynuyorlar.",
    ua: "А́дам і Марк гра́ють у насті́льний те́ніс у клу́бі з обі́ду.",
    uaPron: "Adam i mark HRAyut u naSTİLniy TEnis u KLUbi z oBİdu",
    correctIndex: 2,
    options: [
      {
        en: "Adam and Mark are playing table tennis at the club since noon.",
        pron: "Edım end maark aar PLEYing TEYbıl TEnıs et dı klab sins nuun",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since noon' (öğleden beri) başlangıç noktası verildiğinde 'are playing' değil 'have been playing' kullanılır."
      },
      {
        en: "Adam and Mark have playing table tennis at the club since noon.",
        pron: "Edım end maark hev PLEYing TEYbıl TEnıs et dı klab sins nuun",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Adam and Mark have been playing table tennis at the club since noon.",
        pron: "Edım end maark hev biin PLEYing TEYbıl TEnıs et dı klab sins nuun",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Adam and Mark has been playing table tennis at the club since noon.",
        pron: "Edım end maark hez biin PLEYing TEYbıl TEnıs et dı klab sins nuun",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Adam and Mark' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Adam and Mark have played table tennis at the club since noon.",
        pron: "Edım end maark hev pleyd TEYbıl TEnıs et dı klab sins nuun",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden maç sürecini vurgularken Perfect Continuous ('have been playing') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since noon') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since noon') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since noon') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Muz Satın Alma Miktarı (Perfect Simple Wh-)",
    tr: "Büyükannen bugün pazardan kaç tane sarı muz satın aldı?",
    ua: "Скі́льки жо́втих бана́нів твоя́ бабу́ся купи́ла на ри́нку сього́дні?",
    uaPron: "SKİLkı JOVtıh baNAniv tvoYA baBUsya kuPIla na RINku syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many yellow bananas has your grandmother been buying at the market today?",
        pron: "hau MEni YElou bıNEnız hez yor GRENDmadır biin BAYing et dı MAARkıt tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has your grandmother bought') kullanılır."
      },
      {
        en: "How many yellow bananas has your grandmother bought at the market today?",
        pron: "hau MEni YElou bıNEnız hez yor GRENDmadır boot et dı MAARkıt tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long yellow bananas has your grandmother bought at the market today?",
        pron: "hau long YElou bıNEnız hez yor GRENDmadır boot et dı MAARkıt tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('yellow bananas') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many yellow bananas your grandmother has bought at the market today?",
        pron: "hau MEni YElou bıNEnız yor GRENDmadır hez boot et dı MAARkıt tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('your grandmother') önce gelmelidir."
      },
      {
        en: "How many yellow bananas have your grandmother bought at the market today?",
        pron: "hau MEni YElou bıNEnız hev yor GRENDmadır boot et dı MAARkıt tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your grandmother' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Kumsalda Kumdan Kale Yapımı (Perfect Continuous)",
    tr: "İki küçük çocuk kırk dakikadır kumdan büyük bir kale yapıyor.",
    ua: "Дво́є мале́ньких діте́й бу́дують вели́кий піща́ний за́мок вже со́рок хвили́н.",
    uaPron: "DVOye maLENkıh diTEY buDUyut veLIkıy pişÇAnıy ZAmok vje SOrok hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "Two little kids are building a big sandcastle for forty minutes.",
        pron: "tuu Lİtıl kidz aar BİLding ı big SENDkesıl for FOORti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for forty minutes' (kırk dakikadır) süre ifadesi varken 'are building' değil 'have been building' kullanılır."
      },
      {
        en: "Two little kids have building a big sandcastle for forty minutes.",
        pron: "tuu Lİtıl kidz hev BİLding ı big SENDkesıl for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Two little kids has been building a big sandcastle for forty minutes.",
        pron: "tuu Lİtıl kidz hez biin BİLding ı big SENDkesıl for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Two little kids' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Two little kids have built a big sandcastle for forty minutes.",
        pron: "tuu Lİtıl kidz hev bilt ı big SENDkesıl for FOORti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden yapım sürecini vurgularken Perfect Continuous ('have been building') tercih edilir."
      },
      {
        en: "Two little kids have been building a big sandcastle for forty minutes.",
        pron: "tuu Lİtıl kidz hev biin BİLding ı big SENDkesıl for FOORti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden yapım sürecini ('for forty minutes') anlatırken çoğul öznelerle 'have been + V-ing' kullanılır.",
    expEN: "Use 'have been + V-ing' with plural subjects to emphasize the ongoing duration ('for forty minutes') of building.",
    expUA: "Для підкреслення тривалості будівництва ('for forty minutes'), що триває досі, у множині вживається 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım Üyeliği (Stative Verb 'be')",
    tr: "Ella geçen ocak ayından beri okul satranç kulübünde bulunuyor.",
    ua: "Е́лла перебува́є у шкільно́му ша́ховому клу́бі з мину́лого сі́чня.",
    uaPron: "ELla perebuVAye u şkilNOmu ŞAhovomu KLUbi z mıNUloho SİÇnya",
    correctIndex: 0,
    options: [
      {
        en: "Ella has been in the school chess club since last January.",
        pron: "Elı hez biin in dı skuul çes klab sins lest CENyueri",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Ella has been being in the school chess club since last January.",
        pron: "Elı hez biin Bİİing in dı skuul çes klab sins lest CENyueri",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'be' (bulunmak/olmak) bir durum fiilidir; cümlede 'since' olsa bile 'been being' şeklinde '-ing' almaz."
      },
      {
        en: "Ella is being in the school chess club since last January.",
        pron: "Elı iz Bİİing in dı skuul çes klab sins lest CENyueri",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since last January' ile Şimdiki Zaman kullanılmaz hem de 'be' fiiline '-ing' eklenmez."
      },
      {
        en: "Ella have been in the school chess club since last January.",
        pron: "Elı hev biin in dı skuul çes klab sins lest CENyueri",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Ella' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Ella is in the school chess club since last January.",
        pron: "Elı iz in dı skuul çes klab sins lest CENyueri",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since last January') Geniş Zamanla ('is') değil, Present Perfect ('has been') ile anlatılır."
      }
    ],
    expTR: "'Be' durum fiili olduğu için '-ing' almaz; 'since' ile bir kulüpte veya yerde bulunma süresi tekil öznelerde 'has been' ile kurulur.",
    expEN: "'Be' is a stative verb and cannot take '-ing'; express duration in a club or place with 'since' using 'has been'.",
    expUA: "'Be' є дієсловом стану і не приймає '-ing'; перебування в клубі чи місці зі словом 'since' в однині виражається через 'has been'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Gemi Seyahati Süresi (Perfect Continuous Wh-)",
    tr: "Mavi feribot açık denizde ne zamandır yol alıyor?",
    ua: "Як до́вго си́ній поро́м пливе́ у відкри́тому мо́рі?",
    uaPron: "yak DOVho Sİniy poROM plıVE u vidKRItomu MOri",
    correctIndex: 3,
    options: [
      {
        en: "How long is the blue ferry sailing on the open sea?",
        pron: "hau long iz dı bluu FEri SEYling on di OUpın sii",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... sailing' değil 'has ... been sailing' kullanılır."
      },
      {
        en: "How long has the blue ferry sailing on the open sea?",
        pron: "hau long hez dı bluu FEri SEYling on di OUpın sii",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has the blue ferry been sailing')."
      },
      {
        en: "How long have the blue ferry been sailing on the open sea?",
        pron: "hau long hev dı bluu FEri biin SEYling on di OUpın sii",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the blue ferry' tekil özne ('it') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How long has the blue ferry been sailing on the open sea?",
        pron: "hau long hez dı bluu FEri biin SEYling on di OUpın sii",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many has the blue ferry sailed on the open sea?",
        pron: "hau MEni hez dı bluu FEri seyld on di OUpın sii",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Yolculuk süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir yolculuğun süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing travel duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість подорожі і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Yatak Odası Boyama (Perfect Simple)",
    tr: "Amcam bugün yeni dairemizdeki iki yatak odasını boyadı.",
    ua: "Мій дя́дько сього́дні пофарбува́в дві спа́льні в на́шій нові́й кварти́рі.",
    uaPron: "miy DYADko syoHODni pofarbuVAV dvi SPALni v NAşiy noVİY kvarTIri",
    correctIndex: 2,
    options: [
      {
        en: "My uncle has been painting two bedrooms in our new apartment today.",
        pron: "may ANkıl hez biin PEYNting tuu BEDruumz in aur nyuu ıPAARTmınt tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'two bedrooms' (iki yatak odası) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "My uncle have painted two bedrooms in our new apartment today.",
        pron: "may ANkıl hev PEYNtıd tuu BEDruumz in aur nyuu ıPAARTmınt tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My uncle' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My uncle has painted two bedrooms in our new apartment today.",
        pron: "may ANkıl hez PEYNtıd tuu BEDruumz in aur nyuu ıPAARTmınt tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "My uncle is painting two bedrooms in our new apartment today.",
        pron: "may ANkıl iz PEYNting tuu BEDruumz in aur nyuu ıPAARTmınt tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Boyama tamamlanmış ve net bir adet ('iki yatak odası') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "My uncle has paint two bedrooms in our new apartment today.",
        pron: "may ANkıl hez peynt tuu BEDruumz in aur nyuu ıPAARTmınt tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('paint') değil 3. hali ('painted') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('two bedrooms') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (painted)' kullanılır.",
    expEN: "When an exact completed number ('two bedrooms') is stated, focus on the result using 'has + V3 (painted)'.",
    expUA: "Коли вказано точну завершену кількість ('two bedrooms'), акцент робиться на результаті, тому вживається 'has + V3 (painted)'."
  },
/* ==========================================================================
     A1 PART 9 (SORULAR: 67 - 76) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Kışlık Örgü (Perfect Continuous)",
    tr: "Clara elli dakikadır salonda kalın bir kazak örüyor.",
    ua: "Кла́ра в'я́же те́плий све́тр у віта́льні вже п'ятдеся́т хвили́н.",
    uaPron: "KLAra VYAje TEPlıy svetr u viTALni vje pyatdeSYAT hvıLIN",
    correctIndex: 2,
    options: [
      {
        en: "Clara is knitting a thick sweater in the living room for fifty minutes.",
        pron: "KLErı iz Nİting ı θik SVEtır in dı Lİving ruum for FİFti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Türkçede '-yor' ekiyle çevrilse de 'for fifty minutes' (elli dakikadır) süre ifadesi varken 'is knitting' değil 'has been knitting' kullanılır."
      },
      {
        en: "Clara has knitting a thick sweater in the living room for fifty minutes.",
        pron: "KLErı hez Nİting ı θik SVEtır in dı Lİving ruum for FİFti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "Clara has been knitting a thick sweater in the living room for fifty minutes.",
        pron: "KLErı hez biin Nİting ı θik SVEtır in dı Lİving ruum for FİFti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Clara have been knitting a thick sweater in the living room for fifty minutes.",
        pron: "KLErı hev biin Nİting ı θik SVEtır in dı Lİving ruum for FİFti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Clara' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Clara has knitted a thick sweater in the living room for fifty minutes.",
        pron: "KLErı hez Nİtıd ı θik SVEtır in dı Lİving ruum for FİFti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden örme sürecini vurgulamak için Perfect Continuous ('has been knitting') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for fifty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for fifty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for fifty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım Arkadaşlığı (Stative Verb 'know')",
    tr: "Benjamin ve Jacob ilkokuldan beri birbirlerini tanıyorlar.",
    ua: "Бе́нджамін і Дже́йкоб зна́ють оди́н о́дного з початко́вої шко́ли.",
    uaPron: "BENdjamin i DJEYkob ZNAyut oDIN ODnoho z poçatKOvoyi ŞKOlI",
    correctIndex: 0,
    options: [
      {
        en: "Benjamin and Jacob have known each other since elementary school.",
        pron: "BENcımın end CEYkıb hev noun iiç Adır sins elıMENtri skuul",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Benjamin and Jacob have been knowing each other since elementary school.",
        pron: "BENcımın end CEYkıb hev biin NOUing iiç Adır sins elıMENtri skuul",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'know' (tanımak/bilmek) bir durum fiilidir; cümlede 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Benjamin and Jacob are knowing each other since elementary school.",
        pron: "BENcımın end CEYkıb aar NOUing iiç Adır sins elıMENtri skuul",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'know' fiiline '-ing' eklenmez."
      },
      {
        en: "Benjamin and Jacob has known each other since elementary school.",
        pron: "BENcımın end CEYkıb hez noun iiç Adır sins elıMENtri skuul",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Benjamin and Jacob' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Benjamin and Jacob know each other since elementary school.",
        pron: "BENcımın end CEYkıb nou iiç Adır sins elıMENtri skuul",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan tanışıklık süresi ('since elementary school') Geniş Zamanla ('know') değil, Present Perfect ('have known') ile anlatılır."
      }
    ],
    expTR: "'Know' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren tanışıklık çoğul öznelerde 'have + V3 (known)' ile ifade edilir.",
    expEN: "'Know' is a stative verb and cannot take '-ing'; express ongoing acquaintance with 'since' using 'have + V3 (known)'.",
    expUA: "'Know' є дієсловом стану і не приймає '-ing'; знайомство, що триває з минулого зі словом 'since', виражається через 'have + V3 (known)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Kütüphanede Okuma Süresi (Perfect Continuous Wh-)",
    tr: "Natalie kütüphane masasında ne zamandır tarih kitabı okuyor?",
    ua: "Як до́вго Наталі́ чита́є кни́гу з істо́рії за бібліоте́чним столо́м?",
    uaPron: "yak DOVho nataLİ çıTAye KNIhu z isTOriyi za biblioTEÇnım stoLOM",
    correctIndex: 4,
    options: [
      {
        en: "How long is Natalie reading the history book at the library desk?",
        pron: "hau long iz NEtali Rİİding dı HİStri buk et dı LAYbreri desk",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... reading' değil 'has ... been reading' kullanılır."
      },
      {
        en: "How long has Natalie reading the history book at the library desk?",
        pron: "hau long hez NEtali Rİİding dı HİStri buk et dı LAYbreri desk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has Natalie been reading')."
      },
      {
        en: "How long have Natalie been reading the history book at the library desk?",
        pron: "hau long hev NEtali biin Rİİding dı HİStri buk et dı LAYbreri desk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Natalie' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has Natalie read the history book at the library desk?",
        pron: "hau MEni hez NEtali red dı HİStri buk et dı LAYbreri desk",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Okuma süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      },
      {
        en: "How long has Natalie been reading the history book at the library desk?",
        pron: "hau long hez NEtali biin Rİİding dı HİStri buk et dı LAYbreri desk",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Fırın ve Kurabiye (Perfect Simple)",
    tr: "Fırıncı bu sabah dükkan için dört tepsi elmalı turta pişirdi.",
    ua: "Пе́кар сього́дні вра́нці спік чоти́ри де́ка я́блучних пирогі́в для крамни́ці.",
    uaPron: "PEkar syoHODni VRANtsi spik çoTIrı DEka YAbluçnıh pıroHİV dlya kramNItsi",
    correctIndex: 1,
    options: [
      {
        en: "The baker has been baking four trays of apple pies for the shop this morning.",
        pron: "dı BEYkır hez biin BEYking foor treyz ov Epıl payz for dı şap dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'four trays of apple pies' (dört tepsi elmalı turta) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The baker has baked four trays of apple pies for the shop this morning.",
        pron: "dı BEYkır hez beykt foor treyz ov Epıl payz for dı şap dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The baker have baked four trays of apple pies for the shop this morning.",
        pron: "dı BEYkır hev beykt foor treyz ov Epıl payz for dı şap dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The baker' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The baker is baking four trays of apple pies for the shop this morning.",
        pron: "dı BEYkır iz BEYking foor treyz ov Epıl payz for dı şap dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Pişirme tamamlanmış ve net bir adet ('dört tepsi') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The baker has bake four trays of apple pies for the shop this morning.",
        pron: "dı BEYkır hez beyk foor treyz ov Epıl payz for dı şap dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('bake') değil 3. hali ('baked') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('four trays of apple pies') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (baked)' kullanılır.",
    expEN: "When an exact completed number ('four trays of apple pies') is stated, focus on the result using 'has + V3 (baked)'.",
    expUA: "Коли вказано точну завершену кількість ('four trays of apple pies'), акцент робиться на результаті, тому вживається 'has + V3 (baked)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Keman Provası (Perfect Continuous)",
    tr: "Genç müzisyenler saat üçten beri okul salonunda keman çalıyorlar.",
    ua: "Молоді́ музика́нти гра́ють на скри́пці у шкільні́й за́лі з тре́тьої годи́ни.",
    uaPron: "moloDİ muzıKANtı HRAyut na SKRIPtsi u şkilNİY ZAli z TREtyoyi hoDInı",
    correctIndex: 3,
    options: [
      {
        en: "The young musicians are playing the violin in the school hall since three o'clock.",
        pron: "dı yang myuuZİşınz aar PLEYing dı vayILİN in dı skuul hool sins trii ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since three o'clock' (saat üçten beri) başlangıç noktası verildiğinde 'are playing' değil 'have been playing' kullanılır."
      },
      {
        en: "The young musicians have playing the violin in the school hall since three o'clock.",
        pron: "dı yang myuuZİşınz hev PLEYing dı vayILİN in dı skuul hool sins trii ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The young musicians has been playing the violin in the school hall since three o'clock.",
        pron: "dı yang myuuZİşınz hez biin PLEYing dı vayILİN in dı skuul hool sins trii ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young musicians' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The young musicians have been playing the violin in the school hall since three o'clock.",
        pron: "dı yang myuuZİşınz hev biin PLEYing dı vayILİN in dı skuul hool sins trii ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young musicians have played the violin in the school hall since three o'clock.",
        pron: "dı yang myuuZİşınz hev pleyd dı vayILİN in dı skuul hool sins trii ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen salonda süren müzik provasını vurgularken Perfect Continuous ('have been playing') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since three o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since three o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since three o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Müze Bileti Satın Alma (Perfect Simple Wh-)",
    tr: "Samuel bugün müze gişesinden kaç tane yetişkin bileti aldı?",
    ua: "Скі́льки доро́слих квиткі́в Са́муель купи́в у ка́сі музе́ю сього́дні?",
    uaPron: "SKİLkı doROslıh kvıtKİV SAmuel kuPIV u KAsi muZEyu syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many adult tickets has Samuel been buying at the museum desk today?",
        pron: "hau MEni ıDALT Tİkıts hez SEMyuıl biin BAYing et dı myuuZİİım desk tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has Samuel bought') kullanılır."
      },
      {
        en: "How many adult tickets has Samuel bought at the museum desk today?",
        pron: "hau MEni ıDALT Tİkıts hez SEMyuıl boot et dı myuuZİİım desk tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long adult tickets has Samuel bought at the museum desk today?",
        pron: "hau long ıDALT Tİkıts hez SEMyuıl boot et dı myuuZİİım desk tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('adult tickets') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many adult tickets Samuel has bought at the museum desk today?",
        pron: "hau MEni ıDALT Tİkıts SEMyuıl hez boot et dı myuuZİİım desk tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('Samuel') önce gelmelidir."
      },
      {
        en: "How many adult tickets have Samuel bought at the museum desk today?",
        pron: "hau MEni ıDALT Tİkıts hev SEMyuıl boot et dı myuuZİİım desk tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Samuel' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfak Masa Temizliği (Perfect Continuous)",
    tr: "Victoria on beş dakikadır mutfak masasını ve sandalyeleri siliyor.",
    ua: "Вікто́рія витира́є кухо́нний стіл і стільці́ вже п'ятна́дцять хвили́н.",
    uaPron: "vikTOriya vıtıRAye kuHONnıy stil i stilTSİ vje pyatNADtsyat hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "Victoria is wiping the kitchen table and chairs for fifteen minutes.",
        pron: "vikTOOria iz VAYping dı Kİçın TEYbıl end çeerz for fifTİİN Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for fifteen minutes' (on beş dakikadır) süre ifadesi varken 'is wiping' değil 'has been wiping' kullanılır."
      },
      {
        en: "Victoria has wiping the kitchen table and chairs for fifteen minutes.",
        pron: "vikTOOria hez VAYping dı Kİçın TEYbıl end çeerz for fifTİİN Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Victoria have been wiping the kitchen table and chairs for fifteen minutes.",
        pron: "vikTOOria hev biin VAYping dı Kİçın TEYbıl end çeerz for fifTİİN Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Victoria' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Victoria has wiped the kitchen table and chairs for fifteen minutes.",
        pron: "vikTOOria hez vaypt dı Kİçın TEYbıl end çeerz for fifTİİN Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden silme sürecini vurgularken Perfect Continuous ('has been wiping') tercih edilir."
      },
      {
        en: "Victoria has been wiping the kitchen table and chairs for fifteen minutes.",
        pron: "vikTOOria hez biin VAYping dı Kİçın TEYbıl end çeerz for fifTİİN Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da devam eden temizlik sürecini ('for fifteen minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for fifteen minutes') of cleaning.",
    expUA: "Для підкреслення тривалості прибирання ('for fifteen minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Mavi Kamera Sahipliği (Stative Verb 'have')",
    tr: "Arthur geçen nisan ayından beri küçük bir mavi kameraya sahip.",
    ua: "А́ртур ма́є мале́ньку си́ню ка́меру з мину́лого кві́тня.",
    uaPron: "ARtur MAye maLENku SInyu KAmeru z mıNUloho KVİTnya",
    correctIndex: 0,
    options: [
      {
        en: "Arthur has had a small blue camera since last April.",
        pron: "AARθır hez hed ı smool bluu KEMrı sins lest EYprıl",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Arthur has been having a small blue camera since last April.",
        pron: "AARθır hez biin HEving ı smool bluu KEMrı sins lest EYprıl",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'have' fiili 'sahip olmak' anlamında durum fiilidir; 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Arthur is having a small blue camera since last April.",
        pron: "AARθır iz HEving ı smool bluu KEMrı sins lest EYprıl",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since last April' (geçen nisandan beri) ifadesiyle Şimdiki Zaman ('is having') kullanılmaz."
      },
      {
        en: "Arthur have had a small blue camera since last April.",
        pron: "AARθır hev hed ı smool bluu KEMrı sins lest EYprıl",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Arthur' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Arthur has have a small blue camera since last April.",
        pron: "AARθır hez hev ı smool bluu KEMrı sins lest EYprıl",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin 3. hali olan 'had' gelmelidir ('has had')."
      }
    ],
    expTR: "'Have' fiili sahiplik bildirdiğinde durum fiilidir ve '-ing' almaz. Tekil öznelerle Perfect Simple kalıbında 'has had' şeklinde kullanılır.",
    expEN: "When 'have' means possession, it is a stative verb and cannot take '-ing'. Use 'has had' with singular subjects.",
    expUA: "Коли 'have' означає володіння, це дієслово стану без '-ing'. Для однини у Perfect Simple вживається форма 'has had'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Parkta Köpek Gezdirme Süresi (Perfect Continuous Wh-)",
    tr: "Elena yeşil parkta ne zamandır beyaz köpeğini gezdiriyor?",
    ua: "Як до́вго Еле́на вигу́лює свого́ бі́лого соба́ку в зеле́ному па́рку?",
    uaPron: "yak DOVho eLEna vıHUlyuye svoHO Bİloho soBAku v zeLEnomu PARku",
    correctIndex: 2,
    options: [
      {
        en: "How long is Elena walking her white dog in the green park?",
        pron: "hau long iz eLEYnı VOOking hör vayt dog in dı griin paark",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... walking' değil 'has ... been walking' kullanılır."
      },
      {
        en: "How long has Elena walking her white dog in the green park?",
        pron: "hau long hez eLEYnı VOOking hör vayt dog in dı griin paark",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has Elena been walking')."
      },
      {
        en: "How long has Elena been walking her white dog in the green park?",
        pron: "hau long hez eLEYnı biin VOOking hör vayt dog in dı griin paark",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long have Elena been walking her white dog in the green park?",
        pron: "hau long hev eLEYnı biin VOOking hör vayt dog in dı griin paark",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Elena' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has Elena walked her white dog in the green park?",
        pron: "hau MEni hez eLEYnı vookt hör vayt dog in dı griin paark",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Yürüyüş süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Elma Suyu Şişeleri (Perfect Simple)",
    tr: "Market görevlisi bugün ön raflara yedi şişe elma suyu yerleştirdi.",
    ua: "Працівни́к магази́ну сього́дні поста́вив сім пляшо́к я́блучного со́ку на пере́дні поли́ці.",
    uaPron: "pratsivNIK mahaZInu syoHODni poSTAvıv sim plyaŞOK YAbluçnoho SOku na peREDni poLItsi",
    correctIndex: 3,
    options: [
      {
        en: "The store clerk has been placing seven bottles of apple juice on the front shelves today.",
        pron: "dı stoor klörk hez biin PLEYsing SEvın BAtılz ov Epıl cuus on dı frant şelvz tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'seven bottles of apple juice' (yedi şişe elma suyu) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The store clerk have placed seven bottles of apple juice on the front shelves today.",
        pron: "dı stoor klörk hev pleyst SEvın BAtılz ov Epıl cuus on dı frant şelvz tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The store clerk' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The store clerk is placing seven bottles of apple juice on the front shelves today.",
        pron: "dı stoor klörk iz PLEYsing SEvın BAtılz ov Epıl cuus on dı frant şelvz tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Yerleştirme tamamlanmış ve net bir miktar ('yedi şişe') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The store clerk has placed seven bottles of apple juice on the front shelves today.",
        pron: "dı stoor klörk hez pleyst SEvın BAtılz ov Epıl cuus on dı frant şelvz tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The store clerk has place seven bottles of apple juice on the front shelves today.",
        pron: "dı stoor klörk hez pleys SEvın BAtılz ov Epıl cuus on dı frant şelvz tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('place') değil 3. hali ('placed') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('seven bottles of apple juice') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (placed)' kullanılır.",
    expEN: "When an exact completed number ('seven bottles of apple juice') is stated, focus on the result using 'has + V3 (placed)'.",
    expUA: "Коли вказано точну завершену кількість ('seven bottles of apple juice'), акцент робиться на результаті, тому вживається 'has + V3 (placed)'."
  },
/* ==========================================================================
     A1 PART 10 (SORULAR: 77 - 86) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Plajda Voleybol (Perfect Continuous)",
    tr: "Gabriel ve Mateo otuz beş dakikadır kumsalda voleybol oynuyorlar.",
    ua: "Габріе́ль і Мате́о гра́ють у волейбо́л на пля́жі вже три́дцять п'ять хвили́н.",
    uaPron: "habriEL i maTEo HRAyut u voleyBOL na PLYAji vje TRIDtsyat pyat hvıLIN",
    correctIndex: 1,
    options: [
      {
        en: "Gabriel and Mateo are playing volleyball on the sand for thirty-five minutes.",
        pron: "GEYbriıl end mıTEYou aar PLEYing VAliibool on dı send for TÖRti fayv Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for thirty-five minutes' (otuz beş dakikadır) süre ifadesi varken 'are playing' değil 'have been playing' kullanılır."
      },
      {
        en: "Gabriel and Mateo have been playing volleyball on the sand for thirty-five minutes.",
        pron: "GEYbriıl end mıTEYou hev biin PLEYing VAliibool on dı send for TÖRti fayv Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Gabriel and Mateo have playing volleyball on the sand for thirty-five minutes.",
        pron: "GEYbriıl end mıTEYou hev PLEYing VAliibool on dı send for TÖRti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "Gabriel and Mateo has been playing volleyball on the sand for thirty-five minutes.",
        pron: "GEYbriıl end mıTEYou hez biin PLEYing VAliibool on dı send for TÖRti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Gabriel and Mateo' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Gabriel and Mateo have played volleyball on the sand for thirty-five minutes.",
        pron: "GEYbriıl end mıTEYou hev pleyd VAliibool on dı send for TÖRti fayv Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden oyun sürecini vurgulamak için Perfect Continuous ('have been playing') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for thirty-five minutes') anlatırken çoğul öznelerle 'have been + V-ing' kullanılır.",
    expEN: "Use 'have been + V-ing' with plural subjects to express the duration ('for thirty-five minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for thirty-five minutes'), що триває досі, у множині вживається 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım Sahipliği ve Bağlılık (Stative Verb 'belong')",
    tr: "Bu eski taş ev üç nesildir bizim ailemize ait.",
    ua: "Цей стари́й ка́м'яний буди́нок нале́жить на́шій роди́ні вже три поколі́ння.",
    uaPron: "tsey staRIY KAMyanıy buDInok naLEjıt NAşiy roDIni vje trı pokoLİNnya",
    correctIndex: 3,
    options: [
      {
        en: "This old stone house has been belonging to our family for three generations.",
        pron: "dis ould stoun haus hez biin biLONging tu aur FEmıli for trii cenıREYşınz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'belong' (ait olmak) bir durum fiilidir; cümlede 'for three generations' olsa bile '-ing' takısı almaz."
      },
      {
        en: "This old stone house is belonging to our family for three generations.",
        pron: "dis ould stoun haus iz biLONging tu aur FEmıli for trii cenıREYşınz",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'for' ile Şimdiki Zaman kullanılmaz hem de 'belong' fiiline '-ing' eklenmez."
      },
      {
        en: "This old stone house have belonged to our family for three generations.",
        pron: "dis ould stoun haus hev biLONGD tu aur FEmıli for trii cenıREYşınz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'This old stone house' tekil özne ('it') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "This old stone house has belonged to our family for three generations.",
        pron: "dis ould stoun haus hez biLONGD tu aur FEmıli for trii cenıREYşınz",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "This old stone house belongs to our family for three generations.",
        pron: "dis ould stoun haus biLONGZ tu aur FEmıli for trii cenıREYşınz",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('for three generations') Geniş Zamanla ('belongs') değil, Present Perfect ('has belonged') ile anlatılır."
      }
    ],
    expTR: "'Belong' durum fiili olduğu için '-ing' almaz; 'for' ile geçmişten bugüne süren aidiyet tekil öznelerde 'has + V3 (belonged)' ile ifade edilir.",
    expEN: "'Belong' is a stative verb and cannot take '-ing'; express ongoing ownership with 'for' using 'has + V3 (belonged)'.",
    expUA: "'Belong' є дієсловом стану і не приймає '-ing'; приналежність, що триває зі словом 'for', виражається через 'has + V3 (belonged)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Postanede Sıra Bekleme Süresi (Perfect Continuous Wh-)",
    tr: "Amcan şehir postanesinde ne zamandır sıra bekliyor?",
    ua: "Як до́вго твій дя́дько чека́є в че́рзі в місько́му пошто́вому відді́ленні?",
    uaPron: "yak DOVho tviy DYADko çeKAye v ÇERzi v misKOmu poşTOvomu vidDİlenni",
    correctIndex: 0,
    options: [
      {
        en: "How long has your uncle been waiting in line at the post office?",
        pron: "hau long hez yor ANkıl biin VEYting in layn et dı poust Ofis",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long is your uncle waiting in line at the post office?",
        pron: "hau long iz yor ANkıl VEYting in layn et dı poust Ofis",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... waiting' değil 'has ... been waiting' kullanılır."
      },
      {
        en: "How long has your uncle waiting in line at the post office?",
        pron: "hau long hez yor ANkıl VEYting in layn et dı poust Ofis",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has your uncle been waiting')."
      },
      {
        en: "How long have your uncle been waiting in line at the post office?",
        pron: "hau long hev yor ANkıl biin VEYting in layn et dı poust Ofis",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your uncle' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has your uncle waited in line at the post office?",
        pron: "hau MEni hez yor ANkıl VEYtıd in layn et dı poust Ofis",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Bekleme süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir bekleme süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість очікування і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Çiçek Buketi Hazırlığı (Perfect Simple)",
    tr: "Çiçekçi bugün düğün salonu için beş beyaz buket hazırladı.",
    ua: "Флори́ст сього́дні підготува́в п'ять бі́лих буке́тів для весі́льної за́ли.",
    uaPron: "floRIST syoHODni pidhotuVAV pyat Bİlıh buKEtiv dlya veSİLnoYi ZAlı",
    correctIndex: 4,
    options: [
      {
        en: "The florist has been preparing five white bouquets for the wedding hall today.",
        pron: "dı FLOOrıst hez biin priPEring fayv vayt buKEYZ for dı VEding hool tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'five white bouquets' (beş beyaz buket) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The florist have prepared five white bouquets for the wedding hall today.",
        pron: "dı FLOOrıst hev priPEərd fayv vayt buKEYZ for dı VEding hool tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The florist' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The florist is preparing five white bouquets for the wedding hall today.",
        pron: "dı FLOOrıst iz priPEring fayv vayt buKEYZ for dı VEding hool tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Hazırlık tamamlanmış ve net bir adet ('beş buket') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The florist has prepare five white bouquets for the wedding hall today.",
        pron: "dı FLOOrıst hez priPEər fayv vayt buKEYZ for dı VEding hool tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('prepare') değil 3. hali ('prepared') gelmelidir."
      },
      {
        en: "The florist has prepared five white bouquets for the wedding hall today.",
        pron: "dı FLOOrıst hez priPEərd fayv vayt buKEYZ for dı VEding hool tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      }
    ],
    expTR: "Tamamlanmış net bir adet ('five white bouquets') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (prepared)' kullanılır.",
    expEN: "When an exact completed number ('five white bouquets') is stated, focus on the result using 'has + V3 (prepared)'.",
    expUA: "Коли вказано точну завершену кількість ('five white bouquets'), акцент робиться на результаті, тому вживається 'has + V3 (prepared)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfakta Sebze Doğrama (Perfect Continuous)",
    tr: "Aşçılar sabah sekizden beri lokanta mutfağında taze sebze doğruyorlar.",
    ua: "Ку́харі наріза́ють сві́жі о́вочі на ку́хні рестора́ну з восьмо́ї годи́ни ра́нку.",
    uaPron: "KUhări nariZAyut SVİji Ovoçi na KUHni restoRAnu z vosMOyi hoDInı RANku",
    correctIndex: 2,
    options: [
      {
        en: "The cooks are chopping fresh vegetables in the restaurant kitchen since eight in the morning.",
        pron: "dı kuks aar ÇAping freş VECtıbılz in dı REStrant Kİçın sins eyt in dı MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since eight in the morning' (sabah sekizden beri) başlangıç noktası verildiğinde 'are chopping' değil 'have been chopping' kullanılır."
      },
      {
        en: "The cooks have chopping fresh vegetables in the restaurant kitchen since eight in the morning.",
        pron: "dı kuks hev ÇAping freş VECtıbılz in dı REStrant Kİçın sins eyt in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The cooks have been chopping fresh vegetables in the restaurant kitchen since eight in the morning.",
        pron: "dı kuks hev biin ÇAping freş VECtıbılz in dı REStrant Kİçın sins eyt in dı MOORning",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The cooks has been chopping fresh vegetables in the restaurant kitchen since eight in the morning.",
        pron: "dı kuks hez biin ÇAping freş VECtıbılz in dı REStrant Kİçın sins eyt in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The cooks' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The cooks have chopped fresh vegetables in the restaurant kitchen since eight in the morning.",
        pron: "dı kuks hev çapt freş VECtıbılz in dı REStrant Kİçın sins eyt in dı MOORning",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen mutfakta devam eden doğrama sürecini vurgularken Perfect Continuous ('have been chopping') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Posta Pul Satın Alma Miktarı (Perfect Simple Wh-)",
    tr: "Büyükbaban bugün postaneden kaç tane renkli pul satın aldı?",
    ua: "Скі́льки кольоро́вих ма́рок твій діду́сь купи́в на по́шті сього́дні?",
    uaPron: "SKİLkı kolyoROvıh MArok tviy diDUS kuPIV na POŞti syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many colorful stamps has your grandfather been buying at the post office today?",
        pron: "hau MEni KAlırfıl stemps hez yor GRENDfaadır biin BAYing et dı poust Ofis tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has your grandfather bought') kullanılır."
      },
      {
        en: "How many colorful stamps has your grandfather bought at the post office today?",
        pron: "hau MEni KAlırfıl stemps hez yor GRENDfaadır boot et dı poust Ofis tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long colorful stamps has your grandfather bought at the post office today?",
        pron: "hau long KAlırfıl stemps hez yor GRENDfaadır boot et dı poust Ofis tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('colorful stamps') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many colorful stamps your grandfather has bought at the post office today?",
        pron: "hau MEni KAlırfıl stemps yor GRENDfaadır hez boot et dı poust Ofis tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('your grandfather') önce gelmelidir."
      },
      {
        en: "How many colorful stamps have your grandfather bought at the post office today?",
        pron: "hau MEni KAlırfıl stemps hev yor GRENDfaadır boot et dı poust Ofis tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your grandfather' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Kütüphanede Defter Düzenleme (Perfect Continuous)",
    tr: "Sınıf arkadaşımla ben yirmi dakikadır okul dolaplarını düzenliyoruz.",
    ua: "Ми з однокла́сником впорядко́вуємо шкільні́ ша́фки вже два́дцять хвили́н.",
    uaPron: "mı z odnoKLASnıkom vporyadKOvuyemo şkilNİ ŞAFkı vje DVADtsyat hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "My classmate and I are organizing the school lockers for twenty minutes.",
        pron: "may KLESmeyt end ay aar OORgınayzing dı skuul LAkırz for TVENti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for twenty minutes' (yirmi dakikadır) süre ifadesi varken 'are organizing' değil 'have been organizing' kullanılır."
      },
      {
        en: "My classmate and I have organizing the school lockers for twenty minutes.",
        pron: "may KLESmeyt end ay hev OORgınayzing dı skuul LAkırz for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "My classmate and I has been organizing the school lockers for twenty minutes.",
        pron: "may KLESmeyt end ay hez biin OORgınayzing dı skuul LAkırz for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My classmate and I' çoğul özne ('we') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "My classmate and I have organized the school lockers for twenty minutes.",
        pron: "may KLESmeyt end ay hev OORgınayzd dı skuul LAkırz for TVENti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden düzenleme sürecini vurgularken Perfect Continuous ('have been organizing') tercih edilir."
      },
      {
        en: "My classmate and I have been organizing the school lockers for twenty minutes.",
        pron: "may KLESmeyt end ay hev biin OORgınayzing dı skuul LAkırz for TVENti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden düzenleme sürecini ('for twenty minutes') anlatırken çoğul öznelerle 'have been + V-ing' kullanılır.",
    expEN: "Use 'have been + V-ing' with plural subjects to emphasize the ongoing duration ('for twenty minutes') of organizing.",
    expUA: "Для підкреслення тривалості впорядкування ('for twenty minutes'), що триває досі, у множині вживається 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Tatil İsteği (Stative Verb 'want')",
    tr: "Mila ve Maya geçen mayıs ayından beri İspanya'da yaz tatili istiyorlar.",
    ua: "Мі́ла та Ма́йя хо́чуть лі́тню відпу́стку в Іспа́нії з мину́лого тра́вня.",
    uaPron: "Mİla ta MAYya HOçut LİTnyu vidPUSTku v isPAniyi z mıNUloho TRAVnya",
    correctIndex: 0,
    options: [
      {
        en: "Mila and Maya have wanted a summer holiday in Spain since last May.",
        pron: "Mİİlı end MAYı hev VANtıd ı SAmır HAliidey in speyn sins lest mey",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Mila and Maya have been wanting a summer holiday in Spain since last May.",
        pron: "Mİİlı end MAYı hev biin VANting ı SAmır HAliidey in speyn sins lest mey",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'want' (istemek) bir durum fiilidir; cümlede 'since last May' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Mila and Maya are wanting a summer holiday in Spain since last May.",
        pron: "Mİİlı end MAYı aar VANting ı SAmır HAliidey in speyn sins lest mey",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'want' fiiline '-ing' eklenmez."
      },
      {
        en: "Mila and Maya has wanted a summer holiday in Spain since last May.",
        pron: "Mİİlı end MAYı hez VANtıd ı SAmır HAliidey in speyn sins lest mey",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Mila and Maya' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Mila and Maya want a summer holiday in Spain since last May.",
        pron: "Mİİlı end MAYı vant ı SAmır HAliidey in speyn sins lest mey",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since last May') Geniş Zamanla ('want') değil, Present Perfect ('have wanted') ile anlatılır."
      }
    ],
    expTR: "'Want' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren istekler çoğul öznelerde 'have + V3 (wanted)' ile kurulur.",
    expEN: "'Want' is a stative verb and cannot take '-ing'; express ongoing wishes with 'since' using 'have + V3 (wanted)' for plural subjects.",
    expUA: "'Want' є дієсловом стану і не приймає '-ing'; бажання, що тривають від минулого дотепер зі словом 'since', у множині виражаються через 'have + V3 (wanted)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Göl Kenarında Koşu Süresi (Perfect Continuous Wh-)",
    tr: "Antrenör sporcularla ne zamandır park pistinde koşuyor?",
    ua: "Як до́вго тре́нер бі́гає зі спортсме́нами на па́рковій дорі́жці?",
    uaPron: "yak DOVho TREner Bİhaye zi sportsMEnamı na PARkoviy doRİJtsi",
    correctIndex: 3,
    options: [
      {
        en: "How long is the coach jogging on the park track with the athletes?",
        pron: "hau long iz dı kouç CAging on dı paark trek vit di Eθliits",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... jogging' değil 'has ... been jogging' kullanılır."
      },
      {
        en: "How long has the coach jogging on the park track with the athletes?",
        pron: "hau long hez dı kouç CAging on dı paark trek vit di Eθliits",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has the coach been jogging')."
      },
      {
        en: "How long have the coach been jogging on the park track with the athletes?",
        pron: "hau long hev dı kouç biin CAging on dı paark trek vit di Eθliits",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the coach' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How long has the coach been jogging on the park track with the athletes?",
        pron: "hau long hez dı kouç biin CAging on dı paark trek vit di Eθliits",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many has the coach jogged on the park track with the athletes?",
        pron: "hau MEni hez dı kouç cagd on dı paark trek vit di Eθliits",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Koşu süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Kahve Fincanı Yıkama (Perfect Simple)",
    tr: "Garson bugün öğleden sonra mutfakta dokuz beyaz fincan yıkadı.",
    ua: "Офіціа́нт сього́дні пі́сля обі́ду поми́в де́в'ять бі́лих ча́шок на ку́хні.",
    uaPron: "ofitsiANT syoHODni PİSlya oBİdu poMIV DEvyat Bİlıh ÇAşok na KUHni",
    correctIndex: 2,
    options: [
      {
        en: "The waiter has been washing nine white cups in the kitchen this afternoon.",
        pron: "dı VEYtır hez biin VAşing nayn vayt kaps in dı Kİçın dis aftırNUUN",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'nine white cups' (dokuz beyaz fincan) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The waiter have washed nine white cups in the kitchen this afternoon.",
        pron: "dı VEYtır hev vaşt nayn vayt kaps in dı Kİçın dis aftırNUUN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The waiter' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The waiter has washed nine white cups in the kitchen this afternoon.",
        pron: "dı VEYtır hez vaşt nayn vayt kaps in dı Kİçın dis aftırNUUN",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The waiter is washing nine white cups in the kitchen this afternoon.",
        pron: "dı VEYtır iz VAşing nayn vayt kaps in dı Kİçın dis aftırNUUN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Yıkama tamamlanmış ve net bir adet ('dokuz beyaz fincan') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The waiter has wash nine white cups in the kitchen this afternoon.",
        pron: "dı VEYtır hez vaş nayn vayt kaps in dı Kİçın dis aftırNUUN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('wash') değil 3. hali ('washed') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('nine white cups') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (washed)' kullanılır.",
    expEN: "When an exact completed number ('nine white cups') is stated, focus on the result using 'has + V3 (washed)'.",
    expUA: "Коли вказано точну завершену кількість ('nine white cups'), акцент робиться на результаті, тому вживається 'has + V3 (washed)'."
  },
/* ==========================================================================
     A1 PART 11 (SORULAR: 87 - 96) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Bahçede Çim Biçme (Perfect Continuous)",
    tr: "Bahçıvan kırk dakikadır ön bahçedeki yeşil çimleri biçiyor.",
    ua: "Садівни́к ко́сить зеле́ну траву́ в паліса́днику вже со́рок хвили́н.",
    uaPron: "sadivNIK KOsıt zeLEnu traVU v paliSADnıku vje SOrok hvıLIN",
    correctIndex: 3,
    options: [
      {
        en: "The gardener is mowing the green grass in the front yard for forty minutes.",
        pron: "dı GAARdınır iz MOUing dı griin gres in dı frant yaard for FOORti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for forty minutes' (kırk dakikadır) süre ifadesi varken 'is mowing' değil 'has been mowing' kullanılır."
      },
      {
        en: "The gardener has mowing the green grass in the front yard for forty minutes.",
        pron: "dı GAARdınır hez MOUing dı griin gres in dı frant yaard for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "The gardener have been mowing the green grass in the front yard for forty minutes.",
        pron: "dı GAARdınır hev biin MOUing dı griin gres in dı frant yaard for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The gardener' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The gardener has been mowing the green grass in the front yard for forty minutes.",
        pron: "dı GAARdınır hez biin MOUing dı griin gres in dı frant yaard for FOORti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The gardener has mowed the green grass in the front yard for forty minutes.",
        pron: "dı GAARdınır hez moud dı griin gres in dı frant yaard for FOORti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden çim biçme sürecini vurgulamak için Perfect Continuous ('has been mowing') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for forty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for forty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for forty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım Sadakati ve Üyelik (Stative Verb 'be')",
    tr: "Daniel ve Oliver geçen sonbahardan beri okul yüzme takımındalar.",
    ua: "Даніе́ль і О́лівер перебува́ють у шкільні́й кома́нді з пла́вання з мину́лої о́сені.",
    uaPron: "daniEL i Oliver perebuVAyut u şkilNİY koMANdi z PLAvannya z mıNUloyi Oseni",
    correctIndex: 1,
    options: [
      {
        en: "Daniel and Oliver have been being on the school swim team since last autumn.",
        pron: "DENyıl end Alıvır hev biin Bİİing on dı skuul svim tiim sins lest OOtım",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'be' (olmak/bulunmak) bir durum fiilidir; cümlede 'since' olsa bile 'been being' şeklinde '-ing' almaz."
      },
      {
        en: "Daniel and Oliver have been on the school swim team since last autumn.",
        pron: "DENyıl end Alıvır hev biin on dı skuul svim tiim sins lest OOtım",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Daniel and Oliver are being on the school swim team since last autumn.",
        pron: "DENyıl end Alıvır aar Bİİing on dı skuul svim tiim sins lest OOtım",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'be' fiiline '-ing' eklenmez."
      },
      {
        en: "Daniel and Oliver has been on the school swim team since last autumn.",
        pron: "DENyıl end Alıvır hez biin on dı skuul svim tiim sins lest OOtım",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Daniel and Oliver' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Daniel and Oliver are on the school swim team since last autumn.",
        pron: "DENyıl end Alıvır aar on dı skuul svim tiim sins lest OOtım",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since last autumn') Geniş Zamanla ('are') değil, Present Perfect ('have been') ile anlatılır."
      }
    ],
    expTR: "'Be' durum fiili olduğu için '-ing' almaz; 'since' ile bir takımda bulunma süresi çoğul öznelerde 'have been' ile kurulur.",
    expEN: "'Be' is a stative verb and cannot take '-ing'; express duration on a team with 'since' using 'have been'.",
    expUA: "'Be' є дієсловом стану і не приймає '-ing'; перебування в команді зі словом 'since' у множині виражається через 'have been'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Kütüphanede Çizim Süresi (Perfect Continuous Wh-)",
    tr: "Clara sanat masasında ne zamandır suluboya manzara resmi yapıyor?",
    ua: "Як до́вго Кла́ра малю́є акваре́льний пейза́ж за худо́жнім столо́м?",
    uaPron: "yak DOVho KLAra maLYUye akvaRELnıy peyZAJ za huDOJnim stoLOM",
    correctIndex: 4,
    options: [
      {
        en: "How long is Clara painting the watercolor landscape at the art table?",
        pron: "hau long iz KLErı PEYNting dı VOtırkalır LENDskeyp et di aart TEYbıl",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... painting' değil 'has ... been painting' kullanılır."
      },
      {
        en: "How long has Clara painting the watercolor landscape at the art table?",
        pron: "hau long hez KLErı PEYNting dı VOtırkalır LENDskeyp et di aart TEYbıl",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has Clara been painting')."
      },
      {
        en: "How long have Clara been painting the watercolor landscape at the art table?",
        pron: "hau long hev KLErı biin PEYNting dı VOtırkalır LENDskeyp et di aart TEYbıl",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Clara' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has Clara painted the watercolor landscape at the art table?",
        pron: "hau MEni hez KLErı PEYNtıd dı VOtırkalır LENDskeyp et di aart TEYbıl",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Resim yapma süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      },
      {
        en: "How long has Clara been painting the watercolor landscape at the art table?",
        pron: "hau long hez KLErı biin PEYNting dı VOtırkalır LENDskeyp et di aart TEYbıl",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Meyve Sepeti Hazırlığı (Perfect Simple)",
    tr: "Liam bu sabah kahvaltı masası için dört taze portakal soydu.",
    ua: "Лі́ам сього́дні вра́нці почи́стив чоти́ри сві́жі апельси́ни для сніда́нкового сто́лу.",
    uaPron: "Lİam syoHODni VRANtsi poÇIStıv çoTIrı SVİji apelSInı dlya sniDANkovoho STOlu",
    correctIndex: 0,
    options: [
      {
        en: "Liam has peeled four fresh oranges for the breakfast table this morning.",
        pron: "Lİİım hez piild foor freş Orıncız for dı BREKfıst TEYbıl dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Liam has been peeling four fresh oranges for the breakfast table this morning.",
        pron: "Lİİım hez biin Pİİling foor freş Orıncız for dı BREKfıst TEYbıl dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'four fresh oranges' (dört taze portakal) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Liam have peeled four fresh oranges for the breakfast table this morning.",
        pron: "Lİİım hev piild foor freş Orıncız for dı BREKfıst TEYbıl dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Liam' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Liam is peeling four fresh oranges for the breakfast table this morning.",
        pron: "Lİİım iz Pİİling foor freş Orıncız for dı BREKfıst TEYbıl dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Soyma işlemi tamamlanmış ve net bir adet ('dört portakal') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Liam has peel four fresh oranges for the breakfast table this morning.",
        pron: "Lİİım hez piil foor freş Orıncız for dı BREKfıst TEYbıl dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('peel') değil 3. hali ('peeled') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('four fresh oranges') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (peeled)' kullanılır.",
    expEN: "When an exact completed number ('four fresh oranges') is stated, focus on the result using 'has + V3 (peeled)'.",
    expUA: "Коли вказано точну завершену кількість ('four fresh oranges'), акцент робиться на результаті, тому вживається 'has + V3 (peeled)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Kütüphanede Kitap Sıralama (Perfect Continuous)",
    tr: "Kütüphane görevlileri saat birden beri yeni çocuk kitaplarını raflara diziyorlar.",
    ua: "Бібліоте́карі розставля́ють нові́ дитя́чі кни́ги на поли́цях з пе́ршої годи́ни.",
    uaPron: "biblioTEkarı rozstavLYAyut noVİ dıTYAçi KNIhı na poLItsyah z PERşoyi hoDInı",
    correctIndex: 2,
    options: [
      {
        en: "The librarians are placing new children's books on the shelves since one o'clock.",
        pron: "dı layBREriınz aar PLEYsing nyuu ÇİLdrınz buks on dı şelvz sins van ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since one o'clock' (saat birden beri) başlangıç noktası verildiğinde 'are placing' değil 'have been placing' kullanılır."
      },
      {
        en: "The librarians have placing new children's books on the shelves since one o'clock.",
        pron: "dı layBREriınz hev PLEYsing nyuu ÇİLdrınz buks on dı şelvz sins van ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The librarians have been placing new children's books on the shelves since one o'clock.",
        pron: "dı layBREriınz hev biin PLEYsing nyuu ÇİLdrınz buks on dı şelvz sins van ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The librarians has been placing new children's books on the shelves since one o'clock.",
        pron: "dı layBREriınz hez biin PLEYsing nyuu ÇİLdrınz buks on dı şelvz sins van ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The librarians' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The librarians have placed new children's books on the shelves since one o'clock.",
        pron: "dı layBREriınz hev pleyst nyuu ÇİLdrınz buks on dı şelvz sins van ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen raflarda süren dizme sürecini vurgularken Perfect Continuous ('have been placing') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since one o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since one o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since one o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Göl Kenarında Taş Toplama (Perfect Simple Wh-)",
    tr: "Noah bugün nehir kıyısından kaç tane pürüzsüz beyaz taş topladı?",
    ua: "Скі́льки гладе́ньких бі́лих камінці́в Но́а зібра́в на бе́резі рі́чки сього́дні?",
    uaPron: "SKİLkı hlaDENkıh Bİlıh kaminTSİV NOa zibRAV na BErezi RİÇkı syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many smooth white stones has Noah been collecting by the river today?",
        pron: "hau MEni smuuθ vayt stounz hez NOUa biin kıLEKting bay dı Rİvır tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has Noah collected') kullanılır."
      },
      {
        en: "How many smooth white stones has Noah collected by the river today?",
        pron: "hau MEni smuuθ vayt stounz hez NOUa kıLEKtıd bay dı Rİvır tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long smooth white stones has Noah collected by the river today?",
        pron: "hau long smuuθ vayt stounz hez NOUa kıLEKtıd bay dı Rİvır tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('smooth white stones') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many smooth white stones Noah has collected by the river today?",
        pron: "hau MEni smuuθ vayt stounz NOUa hez kıLEKtıd bay dı Rİvır tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('Noah') önce gelmelidir."
      },
      {
        en: "How many smooth white stones have Noah collected by the river today?",
        pron: "hau MEni smuuθ vayt stounz hev NOUa kıLEKtıd bay dı Rİvır tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Noah' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfakta Hamur Yoğurma (Perfect Continuous)",
    tr: "Büyükannem yirmi beş dakikadır mutfakta taze ekmek hamuru yoğuruyor.",
    ua: "Моя́ бабу́ся мі́сить ті́сто для сві́жого хлі́ба на ку́хні вже два́дцять п'ять хвили́н.",
    uaPron: "moYA baBUsya Mİsıt TİSto dlya SVİjoho HLIba na KUHni vje DVADtsyat pyat hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "My grandmother is kneading fresh bread dough in the kitchen for twenty-five minutes.",
        pron: "may GRENDmadır iz Nİİding freş bred dou in dı Kİçın for TVENti fayv Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for twenty-five minutes' (yirmi beş dakikadır) süre ifadesi varken 'is kneading' değil 'has been kneading' kullanılır."
      },
      {
        en: "My grandmother has kneading fresh bread dough in the kitchen for twenty-five minutes.",
        pron: "may GRENDmadır hez Nİİding freş bred dou in dı Kİçın for TVENti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "My grandmother have been kneading fresh bread dough in the kitchen for twenty-five minutes.",
        pron: "may GRENDmadır hev biin Nİİding freş bred dou in dı Kİçın for TVENti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My grandmother' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My grandmother has kneaded fresh bread dough in the kitchen for twenty-five minutes.",
        pron: "may GRENDmadır hez Nİİdıd freş bred dou in dı Kİçın for TVENti fayv Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen mutfakta devam eden yoğurma sürecini vurgularken Perfect Continuous ('has been kneading') tercih edilir."
      },
      {
        en: "My grandmother has been kneading fresh bread dough in the kitchen for twenty-five minutes.",
        pron: "may GRENDmadır hez biin Nİİding freş bred dou in dı Kİçın for TVENti fayv Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden fiziksel eylemlerin süresini ('for twenty-five minutes') anlatırken 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for twenty-five minutes') of an action.",
    expUA: "Для підкреслення тривалості дії ('for twenty-five minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Şehir Tercihi (Stative Verb 'prefer')",
    tr: "Teyzem buraya taşındığından beri gürültülü caddeler yerine sakin parkları tercih ediyor.",
    ua: "Моя́ ті́тка відда́є перева́гу ти́хим па́ркам замі́сть галасли́вих ву́лиць, відко́ли переї́хала сюди́.",
    uaPron: "moYA TİTka viddaYE pereVAhu TIhım PARkam ZAmist halasLIvıh VUlIts, vidKOlI pereYİhala syuDI",
    correctIndex: 0,
    options: [
      {
        en: "My aunt has preferred quiet parks to noisy streets since she moved here.",
        pron: "may ent hez priFÖÖRD KVAYıt paarks tu NOYzi striits sins şii muuvd hiir",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "My aunt has been preferring quiet parks to noisy streets since she moved here.",
        pron: "may ent hez biin priFÖÖring KVAYıt paarks tu NOYzi striits sins şii muuvd hiir",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'prefer' (tercih etmek) bir durum fiilidir; cümlede 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "My aunt is preferring quiet parks to noisy streets since she moved here.",
        pron: "may ent iz priFÖÖring KVAYıt paarks tu NOYzi striits sins şii muuvd hiir",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'prefer' fiiline '-ing' eklenmez."
      },
      {
        en: "My aunt have preferred quiet parks to noisy streets since she moved here.",
        pron: "may ent hev priFÖÖRD KVAYıt paarks tu NOYzi striits sins şii muuvd hiir",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My aunt' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My aunt prefers quiet parks to noisy streets since she moved here.",
        pron: "may ent priFÖÖRZ KVAYıt paarks tu NOYzi striits sins şii muuvd hiir",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since she moved here') Geniş Zamanla ('prefers') değil, Present Perfect ('has preferred') ile anlatılır."
      }
    ],
    expTR: "'Prefer' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren tercihler tekil öznelerde 'has + V3 (preferred)' ile ifade edilir.",
    expEN: "'Prefer' is a stative verb and cannot take '-ing'; express ongoing preferences with 'since' using 'has + V3 (preferred)'.",
    expUA: "'Prefer' є дієсловом стану і не приймає '-ing'; уподобання, що тривають від минулого дотепер зі словом 'since', в однині виражаються через 'has + V3 (preferred)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Göl Kenarında Fotoğraf Çekme Süresi (Perfect Continuous Wh-)",
    tr: "Genç fotoğrafçı gün doğumundan beri iskelede ne zamandır kuşların fotoğrafını çekiyor?",
    ua: "Як до́вго молоди́й фото́граф фотографу́є птахі́в на при́стані зі світа́нку?",
    uaPron: "yak DOVho moloDIY foTOhraf fotohraFUye ptaHİV na PRIStani zi sviTANku",
    correctIndex: 3,
    options: [
      {
        en: "How long is the young photographer taking photos of birds on the pier?",
        pron: "hau long iz dı yang fıTAGrıfır TEYking FOUtouz ov bördz on dı piır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... taking' değil 'has ... been taking' kullanılır."
      },
      {
        en: "How long has the young photographer taking photos of birds on the pier?",
        pron: "hau long hez dı yang fıTAGrıfır TEYking FOUtouz ov bördz on dı piır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has the young photographer been taking')."
      },
      {
        en: "How long have the young photographer been taking photos of birds on the pier?",
        pron: "hau long hev dı yang fıTAGrıfır biin TEYking FOUtouz ov bördz on dı piır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the young photographer' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How long has the young photographer been taking photos of birds on the pier?",
        pron: "hau long hez dı yang fıTAGrıfır biin TEYking FOUtouz ov bördz on dı piır",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many has the young photographer taken photos of birds on the pier?",
        pron: "hau MEni hez dı yang fıTAGrıfır TEYkın FOUtouz ov bördz on dı piır",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Devam eden süreyi sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Okul Bahçesine Fidan Dikme (Perfect Simple)",
    tr: "Öğrenciler bugün okul bahçesine sekiz genç çam fidanı dikti.",
    ua: "У́чні сього́дні посади́ли ві́сім молоди́х со́сен на шкільно́му подві́р'ї.",
    uaPron: "UÇni syoHODni posaDILI Vİsim moloDIH SOsen na şkilNOmu podVİRyi",
    correctIndex: 2,
    options: [
      {
        en: "The students have been planting eight young pine trees in the school yard today.",
        pron: "dı STUUdınts hev biin PLENting eyt yang payn triiz in dı skuul yaard tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'eight young pine trees' (sekiz genç çam ağacı) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The students has planted eight young pine trees in the school yard today.",
        pron: "dı STUUdınts hez PLENtıd eyt yang payn triiz in dı skuul yaard tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The students' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The students have planted eight young pine trees in the school yard today.",
        pron: "dı STUUdınts hev PLENtıd eyt yang payn triiz in dı skuul yaard tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The students are planting eight young pine trees in the school yard today.",
        pron: "dı STUUdınts aar PLENting eyt yang payn triiz in dı skuul yaard tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Dikim işlemi tamamlanmış ve net bir sayı ('sekiz fidan') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The students have plant eight young pine trees in the school yard today.",
        pron: "dı STUUdınts hev plent eyt yang payn triiz in dı skuul yaard tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'have' yardımcı fiilinden sonra fiilin yalın hali ('plant') değil 3. hali ('planted') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('eight young pine trees') bildirildiğinde eylemin sonucu vurgulanır ve çoğul öznelerde 'have + V3 (planted)' kullanılır.",
    expEN: "When an exact completed number ('eight young pine trees') is stated, focus on the result using 'have + V3 (planted)'.",
    expUA: "Коли вказано точну завершену кількість ('eight young pine trees'), акцент робиться на результаті, тому вживається 'have + V3 (planted)'."
  },
/* ==========================================================================
     A1 PART 12 (SORULAR: 97 - 106) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfakta Çorba Karıştırma (Perfect Continuous)",
    tr: "Aşçı yirmi dakikadır mutfaktaki büyük tencerede sıcak sebze çorbasını karıştırıyor.",
    ua: "Ку́хар помі́шує гаря́чий овоче́вий суп у вели́кій кастру́лі вже два́дцять хвили́н.",
    uaPron: "KUhar poMİşuye haRYAçıy ovoÇEvıy sup u veLİkiy kasTRUli vje DVADtsyat hvıLIN",
    correctIndex: 1,
    options: [
      {
        en: "The chef is stirring the hot vegetable soup in the large pot for twenty minutes.",
        pron: "dı şef iz STÖring dı hat VECtıbıl suup in dı laarc pat for TVENti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for twenty minutes' (yirmi dakikadır) süre ifadesi varken 'is stirring' değil 'has been stirring' kullanılır."
      },
      {
        en: "The chef has been stirring the hot vegetable soup in the large pot for twenty minutes.",
        pron: "dı şef hez biin STÖring dı hat VECtıbıl suup in dı laarc pat for TVENti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The chef has stirring the hot vegetable soup in the large pot for twenty minutes.",
        pron: "dı şef hez STÖring dı hat VECtıbıl suup in dı laarc pat for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "The chef have been stirring the hot vegetable soup in the large pot for twenty minutes.",
        pron: "dı şef hev biin STÖring dı hat VECtıbıl suup in dı laarc pat for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The chef' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The chef has stirred the hot vegetable soup in the large pot for twenty minutes.",
        pron: "dı şef hez störd dı hat VECtıbıl suup in dı laarc pat for TVENti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden karıştırma sürecini vurgulamak için Perfect Continuous ('has been stirring') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for twenty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for twenty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for twenty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Evcil Hayvan Sevgisi (Stative Verb 'love')",
    tr: "Emily ve küçük erkek kardeşi geçen bahardan beri o beyaz tavşanı çok seviyorlar.",
    ua: "Е́мілі та її́ моло́дший брат ду́же лю́блять того́ бі́лого кро́лика з мину́лої весни́.",
    uaPron: "Emili ta yiYİ moLODşıy brat DUje LYUBlyat toHO Bİloho KROlıka z mıNUloyi vesNI",
    correctIndex: 4,
    options: [
      {
        en: "Emily and her little brother have been loving that white rabbit since last spring.",
        pron: "Emıli end hör Lİtıl BRAdır hev biin LAving det vayt REbıt sins lest spring",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'love' (sevmek) bir duygu/durum fiilidir; cümlede 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Emily and her little brother are loving that white rabbit since last spring.",
        pron: "Emıli end hör Lİtıl BRAdır aar LAving det vayt REbıt sins lest spring",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'love' fiiline '-ing' eklenmez."
      },
      {
        en: "Emily and her little brother has loved that white rabbit since last spring.",
        pron: "Emıli end hör Lİtıl BRAdır hez lavd det vayt REbıt sins lest spring",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Emily and her little brother' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Emily and her little brother love that white rabbit since last spring.",
        pron: "Emıli end hör Lİtıl BRAdır lav det vayt REbıt sins lest spring",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since last spring') Geniş Zamanla ('love') değil, Present Perfect ('have loved') ile anlatılır."
      },
      {
        en: "Emily and her little brother have loved that white rabbit since last spring.",
        pron: "Emıli end hör Lİtıl BRAdır hev lavd det vayt REbıt sins lest spring",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      }
    ],
    expTR: "'Love' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren duygular çoğul öznelerde 'have + V3 (loved)' ile ifade edilir.",
    expEN: "'Love' is a stative verb and cannot take '-ing'; express ongoing affection with 'since' using 'have + V3 (loved)' for plural subjects.",
    expUA: "'Love' є дієсловом стану і не приймає '-ing'; почуття, що тривають від минулого дотепер зі словом 'since', у множині виражаються через 'have + V3 (loved)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Parkta Kayak ve Kızak Süresi (Perfect Continuous Wh-)",
    tr: "Çocuklar karlı tepede ne zamandır kırmızı kızaklarıyla kayıyorlar?",
    ua: "Як до́вго ді́ти ката́ються на черво́них санча́тах на засні́женому па́горбі?",
    uaPron: "yak DOVho Dİtı kaTAyutsya na çerVOnıh sanÇAtah na zasNİjenomu PAhorbi",
    correctIndex: 0,
    options: [
      {
        en: "How long have the kids been sledding on the snowy hill?",
        pron: "hau long hev dı kidz biin SLEding on dı SNOUi hil",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long are the kids sledding on the snowy hill?",
        pron: "hau long aar dı kidz SLEding on dı SNOUi hil",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... sledding' değil 'have ... been sledding' kullanılır."
      },
      {
        en: "How long have the kids sledding on the snowy hill?",
        pron: "hau long hev dı kidz SLEding on dı SNOUi hil",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the kids been sledding')."
      },
      {
        en: "How long has the kids been sledding on the snowy hill?",
        pron: "hau long hez dı kidz biin SLEding on dı SNOUi hil",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the kids' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How many have the kids sledded on the snowy hill?",
        pron: "hau MEni hev dı kidz SLEdıd on dı SNOUi hil",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Devam eden oyun süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Kütüphaneye Kitap İadesi (Perfect Simple)",
    tr: "Hannah bugün okul kütüphanesine beş kalın roman geri verdi.",
    ua: "Га́нна сього́дні поверну́ла п'ять товсти́х рома́нів до шкільно́ї бібліоте́ки.",
    uaPron: "HANna syoHODni poverNUla pyat tovSTIH roMAniv do şkilNOyi biblioTEkı",
    correctIndex: 3,
    options: [
      {
        en: "Hannah has been returning five thick novels to the school library today.",
        pron: "HEnı hez biin riTÖRning fayv θik NAvılz tu dı skuul LAYbreri tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'five thick novels' (beş kalın roman) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Hannah have returned five thick novels to the school library today.",
        pron: "HEnı hev riTÖRND fayv θik NAvılz tu dı skuul LAYbreri tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Hannah' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Hannah is returning five thick novels to the school library today.",
        pron: "HEnı iz riTÖRning fayv θik NAvılz tu dı skuul LAYbreri tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: İade işlemi tamamlanmış ve net bir sayı ('beş roman') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Hannah has returned five thick novels to the school library today.",
        pron: "HEnı hez riTÖRND fayv θik NAvılz tu dı skuul LAYbreri tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Hannah has return five thick novels to the school library today.",
        pron: "HEnı hez riTÖRN fayv θik NAvılz tu dı skuul LAYbreri tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('return') değil 3. hali ('returned') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('five thick novels') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (returned)' kullanılır.",
    expEN: "When an exact completed number ('five thick novels') is stated, focus on the result using 'has + V3 (returned)'.",
    expUA: "Коли вказано точну завершену кількість ('five thick novels'), акцент робиться на результаті, тому вживається 'has + V3 (returned)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Spor Salonunda İp Atlama (Perfect Continuous)",
    tr: "Genç boksörler saat dörtten beri spor salonunda ip atlıyorlar.",
    ua: "Молоді́ боксе́ри стриба́ють на скака́лці у спортза́лі з четве́ртої годи́ни.",
    uaPron: "moloDİ bokSErı strıBAyut na skaKALtsi u sportZAli z çetVERtoyi hoDInı",
    correctIndex: 2,
    options: [
      {
        en: "The young boxers are jumping rope in the gym since four o'clock.",
        pron: "dı yang BAKsırz aar CAMping roup in dı cim sins foor ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since four o'clock' (saat dörtten beri) başlangıç noktası verildiğinde 'are jumping' değil 'have been jumping' kullanılır."
      },
      {
        en: "The young boxers have jumping rope in the gym since four o'clock.",
        pron: "dı yang BAKsırz hev CAMping roup in dı cim sins foor ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The young boxers have been jumping rope in the gym since four o'clock.",
        pron: "dı yang BAKsırz hev biin CAMping roup in dı cim sins foor ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young boxers has been jumping rope in the gym since four o'clock.",
        pron: "dı yang BAKsırz hez biin CAMping roup in dı cim sins foor ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young boxers' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The young boxers have jumped rope in the gym since four o'clock.",
        pron: "dı yang BAKsırz hev campt roup in dı cim sins foor ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen salonda süren antrenman eylemini vurgularken Perfect Continuous ('have been jumping') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since four o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since four o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since four o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Postanede Mektup Tartma Miktarı (Perfect Simple Wh-)",
    tr: "Postane görevlisi bugün gişede kaç tane uluslararası zarf tarttı?",
    ua: "Скі́льки міжнаро́дних конве́ртів пошто́вий працівни́к зва́жив у віко́нці сього́дні?",
    uaPron: "SKİLkı mijnarODnıh konVERtiv poşTOvıy pratsivNIK ZVAjıv u viKONtsi syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many international envelopes has the postal clerk been weighing at the counter today?",
        pron: "hau MEni intırNEşınıl ENvıloups hez dı POUstıl klörk biin VEYing et dı KAUNtır tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has the postal clerk weighed') kullanılır."
      },
      {
        en: "How many international envelopes has the postal clerk weighed at the counter today?",
        pron: "hau MEni intırNEşınıl ENvıloups hez dı POUstıl klörk veyd et dı KAUNtır tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long international envelopes has the postal clerk weighed at the counter today?",
        pron: "hau long intırNEşınıl ENvıloups hez dı POUstıl klörk veyd et dı KAUNtır tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('international envelopes') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many international envelopes the postal clerk has weighed at the counter today?",
        pron: "hau MEni intırNEşınıl ENvıloups dı POUstıl klörk hez veyd et dı KAUNtır tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('the postal clerk') önce gelmelidir."
      },
      {
        en: "How many international envelopes have the postal clerk weighed at the counter today?",
        pron: "hau MEni intırNEşınıl ENvıloups hev dı POUstıl klörk veyd et dı KAUNtır tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the postal clerk' tekil özne olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Balkonda Kuş Besleme (Perfect Continuous)",
    tr: "Yaşlı komşum on beş dakikadır taş balkonda beyaz güvercinleri besliyor.",
    ua: "Мій лі́тній сусі́д году́є бі́лих голубі́в на ка́м'яному балко́ні вже п'ятна́дцять хвили́н.",
    uaPron: "miy LİTniy suSİD hoDUye Bİlıh holuBİV na KAMyanomu balKOni vje pyatNADtsyat hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "My elderly neighbor is feeding the white pigeons on the stone balcony for fifteen minutes.",
        pron: "may ELdırli NEYbır iz Fİİding dı vayt Pİcınz on dı stoun BELkıni for fifTİİN Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for fifteen minutes' (on beş dakikadır) süre ifadesi varken 'is feeding' değil 'has been feeding' kullanılır."
      },
      {
        en: "My elderly neighbor has feeding the white pigeons on the stone balcony for fifteen minutes.",
        pron: "may ELdırli NEYbır hez Fİİding dı vayt Pİcınz on dı stoun BELkıni for fifTİİN Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "My elderly neighbor have been feeding the white pigeons on the stone balcony for fifteen minutes.",
        pron: "may ELdırli NEYbır hev biin Fİİding dı vayt Pİcınz on dı stoun BELkıni for fifTİİN Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My elderly neighbor' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My elderly neighbor has fed the white pigeons on the stone balcony for fifteen minutes.",
        pron: "may ELdırli NEYbır hez fed dı vayt Pİcınz on dı stoun BELkıni for fifTİİN Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen balkonda devam eden besleme sürecini vurgularken Perfect Continuous ('has been feeding') tercih edilir."
      },
      {
        en: "My elderly neighbor has been feeding the white pigeons on the stone balcony for fifteen minutes.",
        pron: "may ELdırli NEYbır hez biin Fİİding dı vayt Pİcınz on dı stoun BELkıni for fifTİİN Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for fifteen minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for fifteen minutes') of an action.",
    expUA: "Для підкреслення тривалості дії ('for fifteen minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım Çantası Sahipliği (Stative Verb 'have')",
    tr: "Büyükbabam 2015'ten beri ahşap garajda o ağır demir alet çantasına sahip.",
    ua: "Мій діду́сь ма́є той важки́й залі́зний я́щик для інструме́нтів у дерев'я́ному гаражі́ з дві ти́сячі п'ятна́дцятого ро́ку.",
    uaPron: "miy diDUS MAye toy vajKIY zaLİZniy YAşçık dlya instruMENtiv u derevYAnomu haraJİ z dvi TIsyaçi pyatNADtsyatoho ROku",
    correctIndex: 0,
    options: [
      {
        en: "My grandfather has had that heavy iron toolbox in the wooden garage since 2015.",
        pron: "may GRENDfaadır hez hed det HEvi AYırn TUULbaks in dı VUdın gıRAAJ sins tuu TAUzınd fifTİİN",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "My grandfather has been having that heavy iron toolbox in the wooden garage since 2015.",
        pron: "may GRENDfaadır hez biin HEving det HEvi AYırn TUULbaks in dı VUdın gıRAAJ sins tuu TAUzınd fifTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'have' fiili 'sahip olmak' anlamında durum fiilidir; 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "My grandfather is having that heavy iron toolbox in the wooden garage since 2015.",
        pron: "may GRENDfaadır iz HEving det HEvi AYırn TUULbaks in dı VUdın gıRAAJ sins tuu TAUzınd fifTİİN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since 2015' (2015'ten beri) ifadesiyle Şimdiki Zaman ('is having') kullanılmaz."
      },
      {
        en: "My grandfather have had that heavy iron toolbox in the wooden garage since 2015.",
        pron: "may GRENDfaadır hev hed det HEvi AYırn TUULbaks in dı VUdın gıRAAJ sins tuu TAUzınd fifTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My grandfather' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My grandfather has have that heavy iron toolbox in the wooden garage since 2015.",
        pron: "may GRENDfaadır hez hev det HEvi AYırn TUULbaks in dı VUdın gıRAAJ sins tuu TAUzınd fifTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin 3. hali olan 'had' gelmelidir ('has had')."
      }
    ],
    expTR: "'Have' fiili sahiplik bildirdiğinde durum fiilidir ve '-ing' almaz. Tekil öznelerle Perfect Simple kalıbında 'has had' şeklinde kullanılır.",
    expEN: "When 'have' means possession, it is a stative verb and cannot take '-ing'. Use 'has had' with singular subjects.",
    expUA: "Коли 'have' означає володіння, це дієслово стану без '-ing'. Для однини у Perfect Simple вживається форма 'has had'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Göl Kenarında Kamp Çadırı Kurma Süresi (Perfect Continuous Wh-)",
    tr: "İzciler çam ormanında ne zamandır büyük çadırları kuruyorlar?",
    ua: "Як до́вго ска́ути встановлю́ють вели́кі наме́ти в сосно́вому лі́сі?",
    uaPron: "yak DOVho SKAutı vstaNOVlyuyut veLIki naMEtı v sosNOvomu Lİsi",
    correctIndex: 3,
    options: [
      {
        en: "How long are the scouts setting up the large tents in the pine forest?",
        pron: "hau long aar dı skauts SEting ap dı laarc tents in dı payn FOrıst",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... setting up' değil 'have ... been setting up' kullanılır."
      },
      {
        en: "How long have the scouts setting up the large tents in the pine forest?",
        pron: "hau long hev dı skauts SEting ap dı laarc tents in dı payn FOrıst",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the scouts been setting up')."
      },
      {
        en: "How long has the scouts been setting up the large tents in the pine forest?",
        pron: "hau long hez dı skauts biin SEting ap dı laarc tents in dı payn FOrıst",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the scouts' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How long have the scouts been setting up the large tents in the pine forest?",
        pron: "hau long hev dı skauts biin SEting ap dı laarc tents in dı payn FOrıst",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many have the scouts set up the large tents in the pine forest?",
        pron: "hau MEni hev dı skauts set ap dı laarc tents in dı payn FOrıst",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Kurulum süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Kahvaltı Masasına Yumurta Haşlama (Perfect Simple)",
    tr: "Büyükbabam bu sabah kahvaltı için altı taze yumurta haşladı.",
    ua: "Мій діду́сь сього́дні вра́нці звари́в шість сві́жих яє́ць на сніда́нок.",
    uaPron: "miy diDUS syoHODni VRANtsi zvaRIV şist SVİjıh yaYETS na sniDAnok",
    correctIndex: 2,
    options: [
      {
        en: "My grandfather has been boiling six fresh eggs for breakfast this morning.",
        pron: "may GRENDfaadır hez biin BOYling siks freş egz for BREKfıst dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'six fresh eggs' (altı taze yumurta) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "My grandfather have boiled six fresh eggs for breakfast this morning.",
        pron: "may GRENDfaadır hev boyld siks freş egz for BREKfıst dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My grandfather' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My grandfather has boiled six fresh eggs for breakfast this morning.",
        pron: "may GRENDfaadır hez boyld siks freş egz for BREKfıst dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "My grandfather is boiling six fresh eggs for breakfast this morning.",
        pron: "may GRENDfaadır iz BOYling siks freş egz for BREKfıst dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Haşlama tamamlanmış ve net bir adet ('altı yumurta') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "My grandfather has boil six fresh eggs for breakfast this morning.",
        pron: "may GRENDfaadır hez boyl siks freş egz for BREKfıst dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('boil') değil 3. hali ('boiled') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('six fresh eggs') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (boiled)' kullanılır.",
    expEN: "When an exact completed number ('six fresh eggs') is stated, focus on the result using 'has + V3 (boiled)'.",
    expUA: "Коли вказано точну завершену кількість ('six fresh eggs'), акцент робиться на результаті, тому вживається 'has + V3 (boiled)'."
  },
/* ==========================================================================
     A1 PART 13 (SORULAR: 107 - 116) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfakta Limonata Hazırlama (Perfect Continuous)",
    tr: "Annem ve teyzem yirmi dakikadır mutfakta soğuk limonata hazırlıyorlar.",
    ua: "Моя́ ма́ма та ті́тка готу́ють холо́дний лимона́д на ку́хні вже два́дцять хвили́н.",
    uaPron: "moYA MAma ta TİTka hoTUyut hoLODnıy lımoNAD na KUHni vje DVADtsyat hvıLIN",
    correctIndex: 0,
    options: [
      {
        en: "My mother and aunt have been making cold lemonade in the kitchen for twenty minutes.",
        pron: "may MAdır end ent hev biin MEYking kould LEmıneyd in dı Kİçın for TVENti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "My mother and aunt are making cold lemonade in the kitchen for twenty minutes.",
        pron: "may MAdır end ent aar MEYking kould LEmıneyd in dı Kİçın for TVENti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for twenty minutes' (yirmi dakikadır) süre ifadesi varken 'are making' değil 'have been making' kullanılır."
      },
      {
        en: "My mother and aunt have making cold lemonade in the kitchen for twenty minutes.",
        pron: "may MAdır end ent hev MEYking kould LEmıneyd in dı Kİçın for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "My mother and aunt has been making cold lemonade in the kitchen for twenty minutes.",
        pron: "may MAdır end ent hez biin MEYking kould LEmıneyd in dı Kİçın for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My mother and aunt' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "My mother and aunt have made cold lemonade in the kitchen for twenty minutes.",
        pron: "may MAdır end ent hev meyd kould LEmıneyd in dı Kİçın for TVENti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen mutfakta devam eden hazırlık sürecini vurgulamak için Perfect Continuous ('have been making') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for twenty minutes') anlatırken çoğul öznelerle 'have been + V-ing' kullanılır.",
    expEN: "Use 'have been + V-ing' with plural subjects to express the duration ('for twenty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for twenty minutes'), що триває досі, у множині вживається 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Gözlük İhtiyacı (Stative Verb 'need')",
    tr: "Babam geçen yılın sonbaharından beri yeni okuma gözlüğüne ihtiyaç duyuyor.",
    ua: "Мій та́то потребу́є нови́х окуля́рів для чита́ння з о́сені мину́лого ро́ку.",
    uaPron: "miy TAto potreBUye noVIH okuLYAriv dlya çıTANnya z Oseni mıNUloho ROku",
    correctIndex: 3,
    options: [
      {
        en: "My father has been needing new reading glasses since last autumn.",
        pron: "may FAadır hez biin Nİİding nyuu Rİİding GLEsız sins lest OOtım",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'need' (ihtiyaç duymak) bir durum fiilidir; cümlede 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "My father is needing new reading glasses since last autumn.",
        pron: "may FAadır iz Nİİding nyuu Rİİding GLEsız sins lest OOtım",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'need' fiiline '-ing' eklenmez."
      },
      {
        en: "My father have needed new reading glasses since last autumn.",
        pron: "may FAadır hev Nİİdıd nyuu Rİİding GLEsız sins lest OOtım",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My father' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My father has needed new reading glasses since last autumn.",
        pron: "may FAadır hez Nİİdıd nyuu Rİİding GLEsız sins lest OOtım",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "My father needs new reading glasses since last autumn.",
        pron: "may FAadır niidz nyuu Rİİding GLEsız sins lest OOtım",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since last autumn') Geniş Zamanla ('needs') değil, Present Perfect ('has needed') ile anlatılır."
      }
    ],
    expTR: "'Need' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren ihtiyaç tekil öznelerde 'has + V3 (needed)' ile ifade edilir.",
    expEN: "'Need' is a stative verb and cannot take '-ing'; express ongoing need with 'since' using 'has + V3 (needed)'.",
    expUA: "'Need' є дієсловом стану і не приймає '-ing'; потреба, що триває від минулого дотепер зі словом 'since', виражається через 'has + V3 (needed)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Parkta Uçurtma Uçurma Süresi (Perfect Continuous Wh-)",
    tr: "Çocuklar rüzgarlı tepede ne zamandır renkli uçurtmalarını uçuruyorlar?",
    ua: "Як до́вго ді́ти запуска́ють кольоро́вих пові́тряних змі́їв на вітряно́му па́горбі?",
    uaPron: "yak DOVho Dİtı zapusKAyut kolyoROvıh poVİTryanıh ZMİyiv na vitryaNOmu PAhorbi",
    correctIndex: 4,
    options: [
      {
        en: "How long are the children flying their colorful kites on the windy hill?",
        pron: "hau long aar dı ÇİLdrın FLAYing deyr KAlırfıl kayts on dı VİNdi hil",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... flying' değil 'have ... been flying' kullanılır."
      },
      {
        en: "How long have the children flying their colorful kites on the windy hill?",
        pron: "hau long hev dı ÇİLdrın FLAYing deyr KAlırfıl kayts on dı VİNdi hil",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the children been flying')."
      },
      {
        en: "How long has the children been flying their colorful kites on the windy hill?",
        pron: "hau long hez dı ÇİLdrın biin FLAYing deyr KAlırfıl kayts on dı VİNdi hil",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the children' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How many have the children flown their colorful kites on the windy hill?",
        pron: "hau MEni hev dı ÇİLdrın floun deyr KAlırfıl kayts on dı VİNdi hil",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Devam eden oyun süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      },
      {
        en: "How long have the children been flying their colorful kites on the windy hill?",
        pron: "hau long hev dı ÇİLdrın biin FLAYing deyr KAlırfıl kayts on dı VİNdi hil",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Kırtasiye Alışverişi (Perfect Simple)",
    tr: "Sophia bugün kırtasiye dükkanından dört mavi tükenmez kalem satın aldı.",
    ua: "Софі́я сього́дні купи́ла чоти́ри си́ні ку́лькові ру́чки в канцеля́рській крамни́ці.",
    uaPron: "soFİya syoHODni kuPIla çoTIrı Sİni KULkovi RUÇkı v kantselYARskiy kramNItsi",
    correctIndex: 1,
    options: [
      {
        en: "Sophia has been buying four blue pens from the stationery shop today.",
        pron: "souFİİa hez biin BAYing foor bluu penz fram dı STEYşıneri şap tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'four blue pens' (dört mavi kalem) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "Sophia has bought four blue pens from the stationery shop today.",
        pron: "souFİİa hez boot foor bluu penz fram dı STEYşıneri şap tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "Sophia have bought four blue pens from the stationery shop today.",
        pron: "souFİİa hev boot foor bluu penz fram dı STEYşıneri şap tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Sophia' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "Sophia is buying four blue pens from the stationery shop today.",
        pron: "souFİİa iz BAYing foor bluu penz fram dı STEYşıneri şap tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Satın alma tamamlanmış ve net bir adet ('dört kalem') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "Sophia has buy four blue pens from the stationery shop today.",
        pron: "souFİİa hez bay foor bluu penz fram dı STEYşıneri şap tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('buy') değil 3. hali ('bought') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('four blue pens') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (bought)' kullanılır.",
    expEN: "When an exact completed number ('four blue pens') is stated, focus on the result using 'has + V3 (bought)'.",
    expUA: "Коли вказано точну завершену кількість ('four blue pens'), акцент робиться на результаті, тому вживається 'has + V3 (bought)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Salonda Satranç Oynama (Perfect Continuous)",
    tr: "İki yaşlı adam saat ikiden beri parktaki taş masada satranç oynuyor.",
    ua: "Дво́є лі́тніх чолові́ків гра́ють у ша́хи за ка́м'яним столо́м у па́рку з друго́ї годи́ни.",
    uaPron: "DVOye LİTnıh çoloviKİV HRAyut u ŞAhı za KAMyanım stoLOM u PARku z DRUhoyi hoDInı",
    correctIndex: 2,
    options: [
      {
        en: "Two elderly men are playing chess at the stone table in the park since two o'clock.",
        pron: "tuu ELdırli men aar PLEYing çes et dı stoun TEYbıl in dı paark sins tuu ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since two o'clock' (saat ikiden beri) başlangıç noktası verildiğinde 'are playing' değil 'have been playing' kullanılır."
      },
      {
        en: "Two elderly men have playing chess at the stone table in the park since two o'clock.",
        pron: "tuu ELdırli men hev PLEYing çes et dı stoun TEYbıl in dı paark sins tuu ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Two elderly men have been playing chess at the stone table in the park since two o'clock.",
        pron: "tuu ELdırli men hev biin PLEYing çes et dı stoun TEYbıl in dı paark sins tuu ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Two elderly men has been playing chess at the stone table in the park since two o'clock.",
        pron: "tuu ELdırli men hez biin PLEYing çes et dı stoun TEYbıl in dı paark sins tuu ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Two elderly men' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Two elderly men have played chess at the stone table in the park since two o'clock.",
        pron: "tuu ELdırli men hev pleyd çes et dı stoun TEYbıl in dı paark sins tuu ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden oyun sürecini vurgularken Perfect Continuous ('have been playing') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since two o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since two o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since two o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Kitapçıdan Dergi Satın Alma (Perfect Simple Wh-)",
    tr: "Lucas bugün köşedeki kitapçıdan kaç tane spor dergisi satın aldı?",
    ua: "Скі́льки спорти́вних журна́лів Лу́кас купи́в у книжко́вій крамни́ці на розі́ сього́дні?",
    uaPron: "SKİLkı sporTIVnıh jurNAliv LUkas kuPIV u knıjKOviy kramNItsi na roZİ syoHODni",
    correctIndex: 4,
    options: [
      {
        en: "How many sports magazines has Lucas been buying at the corner bookshop today?",
        pron: "hau MEni spoorts MEgıziinz hez LUUkıs biin BAYing et dı KOORnır BUKşap tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has Lucas bought') kullanılır."
      },
      {
        en: "How long sports magazines has Lucas bought at the corner bookshop today?",
        pron: "hau long spoorts MEgıziinz hez LUUkıs boot et dı KOORnır BUKşap tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('sports magazines') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many sports magazines Lucas has bought at the corner bookshop today?",
        pron: "hau MEni spoorts MEgıziinz LUUkıs hez boot et dı KOORnır BUKşap tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('Lucas') önce gelmelidir."
      },
      {
        en: "How many sports magazines have Lucas bought at the corner bookshop today?",
        pron: "hau MEni spoorts MEgıziinz hev LUUkıs boot et dı KOORnır BUKşap tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Lucas' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many sports magazines has Lucas bought at the corner bookshop today?",
        pron: "hau MEni spoorts MEgıziinz hez LUUkıs boot et dı KOORnır BUKşap tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Cam Temizleme (Perfect Continuous)",
    tr: "Temizlik görevlisi otuz dakikadır büyük dükkan camlarını siliyor.",
    ua: "Прибира́льник ми́є вели́кі ві́кна магази́ну вже три́дцять хвили́н.",
    uaPron: "prıbıRALnık MIye veLIki VİKna mahaZInu vje TRIDtsyat hvıLIN",
    correctIndex: 0,
    options: [
      {
        en: "The cleaner has been washing the large shop windows for thirty minutes.",
        pron: "dı KLİİnır hez biin VAşing dı laarc şap VİNdouz for TÖRti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The cleaner is washing the large shop windows for thirty minutes.",
        pron: "dı KLİİnır iz VAşing dı laarc şap VİNdouz for TÖRti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for thirty minutes' (otuz dakikadır) süre ifadesi varken 'is washing' değil 'has been washing' kullanılır."
      },
      {
        en: "The cleaner has washing the large shop windows for thirty minutes.",
        pron: "dı KLİİnır hez VAşing dı laarc şap VİNdouz for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The cleaner have been washing the large shop windows for thirty minutes.",
        pron: "dı KLİİnır hev biin VAşing dı laarc şap VİNdouz for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The cleaner' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The cleaner has washed the large shop windows for thirty minutes.",
        pron: "dı KLİİnır hez vaşt dı laarc şap VİNdouz for TÖRti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden cam silme sürecini vurgularken Perfect Continuous ('has been washing') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for thirty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for thirty minutes') of an action.",
    expUA: "Для підкреслення тривалості дії ('for thirty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım ve Kulüp Sahipliği (Stative Verb 'own')",
    tr: "Büyükbabam 2010 yılından beri göl kenarındaki o küçük ahşap tekneye sahip.",
    ua: "Мій діду́сь володі́є тим мале́ньким дерев'я́ним човно́м бі́ля о́зера з дві ти́сячі деся́того ро́ку.",
    uaPron: "miy diDUS voloDİye tım maLENkım derevYAnım çovNOM Bİlya Ozera z dvi TIsyaçi deSYAtoho ROku",
    correctIndex: 3,
    options: [
      {
        en: "My grandfather has been owning that small wooden boat by the lake since 2010.",
        pron: "may GRENDfaadır hez biin OUning det smool VUdın bout bay dı leyk sins tuu TAUzınd ten",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'own' (sahip olmak) bir durum fiilidir; cümlede 'since 2010' olsa bile '-ing' takısı almaz."
      },
      {
        en: "My grandfather is owning that small wooden boat by the lake since 2010.",
        pron: "may GRENDfaadır iz OUning det smool VUdın bout bay dı leyk sins tuu TAUzınd ten",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since 2010' ile Şimdiki Zaman kullanılmaz hem de 'own' fiiline '-ing' eklenmez."
      },
      {
        en: "My grandfather have owned that small wooden boat by the lake since 2010.",
        pron: "may GRENDfaadır hev ound det smool VUdın bout bay dı leyk sins tuu TAUzınd ten",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My grandfather' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My grandfather has owned that small wooden boat by the lake since 2010.",
        pron: "may GRENDfaadır hez ound det smool VUdın bout bay dı leyk sins tuu TAUzınd ten",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "My grandfather owns that small wooden boat by the lake since 2010.",
        pron: "may GRENDfaadır ounz det smool VUdın bout bay dı leyk sins tuu TAUzınd ten",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan süre ('since 2010') Geniş Zamanla ('owns') değil, Present Perfect ('has owned') ile anlatılır."
      }
    ],
    expTR: "'Own' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren sahiplik tekil öznelerde 'has + V3 (owned)' ile kurulur.",
    expEN: "'Own' is a stative verb and cannot take '-ing'; express ongoing ownership with 'since' using 'has + V3 (owned)'.",
    expUA: "'Own' є дієсловом стану і не приймає '-ing'; володіння, що триває від минулого дотепер зі словом 'since', в однині виражається через 'has + V3 (owned)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Mutfakta Kahve Hazırlama Süresi (Perfect Continuous Wh-)",
    tr: "Genç barista tezgahın arkasında ne zamandır taze kahve demliyor?",
    ua: "Як до́вго молоди́й бари́ста зава́рює сві́жу ка́ву за сті́йкою?",
    uaPron: "yak DOVho moloDIY baRISta zaVAryuye SVİju KAvu za STİYkoyu",
    correctIndex: 1,
    options: [
      {
        en: "How long is the young barista brewing fresh coffee behind the counter?",
        pron: "hau long iz dı yang bıRİİstı BRUUing freş KOfi biHAYND dı KAUNtır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... brewing' değil 'has ... been brewing' kullanılır."
      },
      {
        en: "How long has the young barista been brewing fresh coffee behind the counter?",
        pron: "hau long hez dı yang bıRİİstı biin BRUUing freş KOfi biHAYND dı KAUNtır",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long has the young barista brewing fresh coffee behind the counter?",
        pron: "hau long hez dı yang bıRİİstı BRUUing freş KOfi biHAYND dı KAUNtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has the young barista been brewing')."
      },
      {
        en: "How long have the young barista been brewing fresh coffee behind the counter?",
        pron: "hau long hev dı yang bıRİİstı biin BRUUing freş KOfi biHAYND dı KAUNtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the young barista' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has the young barista brewed fresh coffee behind the counter?",
        pron: "hau MEni hez dı yang bıRİİstı bruud freş KOfi biHAYND dı KAUNtır",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Devam eden demleme süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Havaalanında Bilet Kontrolü (Perfect Simple)",
    tr: "Havaalanı görevlisi bugün biniş kapısında dokuz pasaport kontrol etti.",
    ua: "Працівни́к аеропо́рту сього́дні переві́рив де́в'ять па́спортів бі́ля ви́ходу на поса́дку.",
    uaPron: "pratsivNIK aeroPORtu syoHODni pereVİrıv DEvyat PASportiv Bİlya VIhodu na poSADku",
    correctIndex: 2,
    options: [
      {
        en: "The airport agent has been checking nine passports at the boarding gate today.",
        pron: "di EERpoort EYcınt hez biin ÇEking nayn PESpoorts et dı BOORding geyt tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'nine passports' (dokuz pasaport) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The airport agent have checked nine passports at the boarding gate today.",
        pron: "di EERpoort EYcınt hev çekt nayn PESpoorts et dı BOORding geyt tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The airport agent' tekil özne olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The airport agent has checked nine passports at the boarding gate today.",
        pron: "di EERpoort EYcınt hez çekt nayn PESpoorts et dı BOORding geyt tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The airport agent is checking nine passports at the boarding gate today.",
        pron: "di EERpoort EYcınt iz ÇEking nayn PESpoorts et dı BOORding geyt tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Kontrol tamamlanmış ve net bir adet ('dokuz pasaport') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The airport agent has check nine passports at the boarding gate today.",
        pron: "di EERpoort EYcınt hez çek nayn PESpoorts et dı BOORding geyt tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('check') değil 3. hali ('checked') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('nine passports') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (checked)' kullanılır.",
    expEN: "When an exact completed number ('nine passports') is stated, focus on the result using 'has + V3 (checked)'.",
    expUA: "Коли вказано точну завершену кількість ('nine passports'), акцент робиться на результаті, тому вживається 'has + V3 (checked)'."
  },
/* ==========================================================================
     A1 PART 14 (SORULAR: 117 - 126) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Kütüphanede Harita İnceleme (Perfect Continuous)",
    tr: "Daniel ve kardeşi otuz dakikadır büyük masada eski dünya haritasını inceliyorlar.",
    ua: "Да́ніель і його́ брат розгляда́ють стару́ ка́рту сві́ту за вели́ким столо́м вже три́дцять хвили́н.",
    uaPron: "daNİEL i yoHO brat rozhlyaDAyut staRU KARtu SVİtu za veLIkım stoLOM vje TRIDtsyat hvıLIN",
    correctIndex: 1,
    options: [
      {
        en: "Daniel and his brother are examining the old world map at the big table for thirty minutes.",
        pron: "DENyıl end hiz BRAdır aar igZEmıning di ould vörld mep et dı big TEYbıl for TÖRti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for thirty minutes' (otuz dakikadır) süre ifadesi varken 'are examining' değil 'have been examining' kullanılır."
      },
      {
        en: "Daniel and his brother have been examining the old world map at the big table for thirty minutes.",
        pron: "DENyıl end hiz BRAdır hev biin igZEmıning di ould vörld mep et dı big TEYbıl for TÖRti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Daniel and his brother have examining the old world map at the big table for thirty minutes.",
        pron: "DENyıl end hiz BRAdır hev igZEmıning di ould vörld mep et dı big TEYbıl for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "Daniel and his brother has been examining the old world map at the big table for thirty minutes.",
        pron: "DENyıl end hiz BRAdır hez biin igZEmıning di ould vörld mep et dı big TEYbıl for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Daniel and his brother' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Daniel and his brother have examined the old world map at the big table for thirty minutes.",
        pron: "DENyıl end hiz BRAdır hev igZEmınd di ould vörld mep et dı big TEYbıl for TÖRti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden inceleme sürecini vurgulamak için Perfect Continuous ('have been examining') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for thirty minutes') anlatırken çoğul öznelerle 'have been + V-ing' kullanılır.",
    expEN: "Use 'have been + V-ing' with plural subjects to express the duration ('for thirty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for thirty minutes'), що триває досі, у множині вживається 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Şehir Bilgisi ve Tanıma (Stative Verb 'know')",
    tr: "Otobüs şoförü 2012 yılından beri şehir merkezindeki tüm dar sokakları biliyor.",
    ua: "Воді́й авто́буса зна́є всі вузькі́ ву́лиці в це́нтрі мі́ста з дві ти́сячі двана́дцятого ро́ку.",
    uaPron: "voDİY avTObusa ZNAye vsi vuzKİ VUlItsi v TSENtri MİSta z dvi TIsyaçi dvaNADtsyatoho ROku",
    correctIndex: 4,
    options: [
      {
        en: "The bus driver has been knowing all the narrow streets in the city center since 2012.",
        pron: "dı bas DRAYvır hez biin NOUing ool dı NErou striits in dı Sİti SENtır sins tuu TAUzınd tvelv",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'know' (bilmek) zihinsel bir durum fiilidir; cümlede 'since 2012' olsa bile '-ing' takısı almaz."
      },
      {
        en: "The bus driver is knowing all the narrow streets in the city center since 2012.",
        pron: "dı bas DRAYvır iz NOUing ool dı NErou striits in dı Sİti SENtır sins tuu TAUzınd tvelv",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since 2012' ile Şimdiki Zaman kullanılmaz hem de 'know' fiiline '-ing' eklenmez."
      },
      {
        en: "The bus driver have known all the narrow streets in the city center since 2012.",
        pron: "dı bas DRAYvır hev noun ool dı NErou striits in dı Sİti SENtır sins tuu TAUzınd tvelv",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The bus driver' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The bus driver knows all the narrow streets in the city center since 2012.",
        pron: "dı bas DRAYvır nouz ool dı NErou striits in dı Sİti SENtır sins tuu TAUzınd tvelv",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan bilgi süresi ('since 2012') Geniş Zamanla ('knows') değil, Present Perfect ('has known') ile anlatılır."
      },
      {
        en: "The bus driver has known all the narrow streets in the city center since 2012.",
        pron: "dı bas DRAYvır hez noun ool dı NErou striits in dı Sİti SENtır sins tuu TAUzınd tvelv",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      }
    ],
    expTR: "'Know' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren bilgi tekil öznelerde 'has + V3 (known)' ile ifade edilir.",
    expEN: "'Know' is a stative verb and cannot take '-ing'; express ongoing knowledge with 'since' using 'has + V3 (known)'.",
    expUA: "'Know' є дієсловом стану і не приймає '-ing'; знання, що триває від минулого дотепер зі словом 'since', в однині виражається через 'has + V3 (known)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Göl Kenarında Yüzme Süresi (Perfect Continuous Wh-)",
    tr: "Kuzenlerin berrak göl suyunda ne zamandır yüzüyorlar?",
    ua: "Як до́вго твої́ двою́рідні брати́ пла́вають у прозо́рій озе́рній воді́?",
    uaPron: "yak DOVho tvoYİ dvoYURidni braTI PLAvayut u proZOriy oZERniy voDİ",
    correctIndex: 0,
    options: [
      {
        en: "How long have your cousins been swimming in the clear lake water?",
        pron: "hau long hev yor KAzınz biin SVİming in dı kliır leyk VOtır",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long are your cousins swimming in the clear lake water?",
        pron: "hau long aar yor KAzınz SVİming in dı kliır leyk VOtır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... swimming' değil 'have ... been swimming' kullanılır."
      },
      {
        en: "How long have your cousins swimming in the clear lake water?",
        pron: "hau long hev yor KAzınz SVİming in dı kliır leyk VOtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have your cousins been swimming')."
      },
      {
        en: "How long has your cousins been swimming in the clear lake water?",
        pron: "hau long hez yor KAzınz biin SVİming in dı kliır leyk VOtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your cousins' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How many have your cousins swum in the clear lake water?",
        pron: "hau MEni hev yor KAzınz svam in dı kliır leyk VOtır",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Devam eden yüzme süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Meyve Kasası Taşıma (Perfect Simple)",
    tr: "Çiftçi bugün sabah saatlerinde ahşap depoya altı kasa taze şeftali taşıdı.",
    ua: "Фе́рмер сього́дні вра́нці перені́с шість я́щиків сві́жих пе́рсиків до дерев'я́ного скла́ду.",
    uaPron: "FERmer syoHODni VRANtsi pereNİS şist YAşçıkiv SVİjıh PERsıkiv do derevYAnoho SKLAdu",
    correctIndex: 3,
    options: [
      {
        en: "The farmer has been carrying six crates of fresh peaches to the wooden barn this morning.",
        pron: "dı FAARmır hez biin KEriing siks kreyts ov freş Pİİçız tu dı VUdın baarn dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'six crates of fresh peaches' (altı kasa taze şeftali) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The farmer have carried six crates of fresh peaches to the wooden barn this morning.",
        pron: "dı FAARmır hev KEriid siks kreyts ov freş Pİİçız tu dı VUdın baarn dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The farmer' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The farmer is carrying six crates of fresh peaches to the wooden barn this morning.",
        pron: "dı FAARmır iz KEriing siks kreyts ov freş Pİİçız tu dı VUdın baarn dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Taşıma tamamlanmış ve net bir sayı ('altı kasa şeftali') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The farmer has carried six crates of fresh peaches to the wooden barn this morning.",
        pron: "dı FAARmır hez KEriid siks kreyts ov freş Pİİçız tu dı VUdın baarn dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The farmer has carry six crates of fresh peaches to the wooden barn this morning.",
        pron: "dı FAARmır hez KEri siks kreyts ov freş Pİİçız tu dı VUdın baarn dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('carry') değil 3. hali ('carried') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('six crates of fresh peaches') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (carried)' kullanılır.",
    expEN: "When an exact completed number ('six crates of fresh peaches') is stated, focus on the result using 'has + V3 (carried)'.",
    expUA: "Коли вказано точну завершену кількість ('six crates of fresh peaches'), акцент робиться на результаті, тому вживається 'has + V3 (carried)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfakta Kahvaltı Hazırlama (Perfect Continuous)",
    tr: "Annem ve büyükannem sabah yediden beri mutfakta sıcak poğaça pişiriyorlar.",
    ua: "Моя́ ма́ма та бабу́ся печу́ть те́плі бу́лочки на ку́хні з сьо́мої годи́ни ра́нку.",
    uaPron: "moYA MAma ta baBUsya peÇUT TEPli BUloçkı na KUHni z SYOmoyi hoDInı RANku",
    correctIndex: 2,
    options: [
      {
        en: "My mother and grandmother are baking warm buns in the kitchen since seven in the morning.",
        pron: "may MAdır end GRENDmadır aar BEYking voorm banz in dı Kİçın sins SEvın in dı MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since seven in the morning' (sabah yediden beri) başlangıç noktası verildiğinde 'are baking' değil 'have been baking' kullanılır."
      },
      {
        en: "My mother and grandmother have baking warm buns in the kitchen since seven in the morning.",
        pron: "may MAdır end GRENDmadır hev BEYking voorm banz in dı Kİçın sins SEvın in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "My mother and grandmother have been baking warm buns in the kitchen since seven in the morning.",
        pron: "may MAdır end GRENDmadır hev biin BEYking voorm banz in dı Kİçın sins SEvın in dı MOORning",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "My mother and grandmother has been baking warm buns in the kitchen since seven in the morning.",
        pron: "may MAdır end GRENDmadır hez biin BEYking voorm banz in dı Kİçın sins SEvın in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My mother and grandmother' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "My mother and grandmother have baked warm buns in the kitchen since seven in the morning.",
        pron: "may MAdır end GRENDmadır hev beykt voorm banz in dı Kİçın sins SEvın in dı MOORning",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen mutfakta devam eden pişirme sürecini vurgularken Perfect Continuous ('have been baking') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since seven in the morning') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since seven in the morning') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since seven in the morning') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Postanede Koli Gönderimi (Perfect Simple Wh-)",
    tr: "Olivia bugün postaneden kaç tane küçük hediye paketi gönderdi?",
    ua: "Скі́льки мале́ньких подарунко́вих паку́нків Олі́вія відпра́вила з по́шти сього́дні?",
    uaPron: "SKİLkı maLENkıh podarunKOvıh paKUNkiv oLİviya vidPRAvıla z POŞtı syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many small gift parcels has Olivia been sending from the post office today?",
        pron: "hau MEni smool gift PAARsılz hez oLİviya biin SENding fram dı poust Ofis tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has Olivia sent') kullanılır."
      },
      {
        en: "How many small gift parcels has Olivia sent from the post office today?",
        pron: "hau MEni smool gift PAARsılz hez oLİviya sent fram dı poust Ofis tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long small gift parcels has Olivia sent from the post office today?",
        pron: "hau long smool gift PAARsılz hez oLİviya sent fram dı poust Ofis tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('small gift parcels') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many small gift parcels Olivia has sent from the post office today?",
        pron: "hau MEni smool gift PAARsılz oLİviya hez sent fram dı poust Ofis tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('Olivia') önce gelmelidir."
      },
      {
        en: "How many small gift parcels have Olivia sent from the post office today?",
        pron: "hau MEni smool gift PAARsılz hev oLİviya sent fram dı poust Ofis tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Olivia' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Bahçede Çit Tamiri (Perfect Continuous)",
    tr: "Marangoz kırk dakikadır arka bahçedeki ahşap çiti onarıyor.",
    ua: "Сто́ляр ремонту́є дерев'я́ний паркі́н на за́дньому дворі́ вже со́рок хвили́н.",
    uaPron: "STOlyar remonTUye derevYAnıy parKAN na ZADnyomu dvoRİ vje SOrok hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "The carpenter is fixing the wooden fence in the backyard for forty minutes.",
        pron: "dı KAARpıntır iz FİKsing dı VUdın fens in dı BEKyaard for FOORti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for forty minutes' (kırk dakikadır) süre ifadesi varken 'is fixing' değil 'has been fixing' kullanılır."
      },
      {
        en: "The carpenter has fixing the wooden fence in the backyard for forty minutes.",
        pron: "dı KAARpıntır hez FİKsing dı VUdın fens in dı BEKyaard for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The carpenter have been fixing the wooden fence in the backyard for forty minutes.",
        pron: "dı KAARpıntır hev biin FİKsing dı VUdın fens in dı BEKyaard for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The carpenter' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The carpenter has fixed the wooden fence in the backyard for forty minutes.",
        pron: "dı KAARpıntır hez fikst dı VUdın fens in dı BEKyaard for FOORti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen bahçede süren onarım sürecini vurgularken Perfect Continuous ('has been fixing') tercih edilir."
      },
      {
        en: "The carpenter has been fixing the wooden fence in the backyard for forty minutes.",
        pron: "dı KAARpıntır hez biin FİKsing dı VUdın fens in dı BEKyaard for FOORti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for forty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for forty minutes') of an action.",
    expUA: "Для підкреслення тривалості дії ('for forty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım Çantası ve Anahtar Sahipliği (Stative Verb 'have')",
    tr: "Mekanik ustası 2018 yılından beri atölyede bu ağır çelik anahtar setine sahip.",
    ua: "Меха́нік ма́є цей важки́й стале́вий набі́р ключі́в у майсте́рні з дві ти́сячі вісімна́дцятого ро́ку.",
    uaPron: "meHAnik MAye tsey vajKIY staLEvıy naBİR klyuÇİV u maySTERni z dvi TIsyaçi visimNADtsyatoho ROku",
    correctIndex: 0,
    options: [
      {
        en: "The mechanic has had this heavy steel wrench set in the workshop since 2018.",
        pron: "dı mıKEnik hez hed dis HEvi stiil renç set in dı VÖRKşap sins tuu TAUzınd eyTİİN",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "The mechanic has been having this heavy steel wrench set in the workshop since 2018.",
        pron: "dı mıKEnik hez biin HEving dis HEvi stiil renç set in dı VÖRKşap sins tuu TAUzınd eyTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'have' fiili 'sahip olmak' anlamında durum fiilidir; 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "The mechanic is having this heavy steel wrench set in the workshop since 2018.",
        pron: "dı mıKEnik iz HEving dis HEvi stiil renç set in dı VÖRKşap sins tuu TAUzınd eyTİİN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since 2018' (2018'den beri) ifadesiyle Şimdiki Zaman ('is having') kullanılmaz."
      },
      {
        en: "The mechanic have had this heavy steel wrench set in the workshop since 2018.",
        pron: "dı mıKEnik hev hed dis HEvi stiil renç set in dı VÖRKşap sins tuu TAUzınd eyTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The mechanic' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The mechanic has have this heavy steel wrench set in the workshop since 2018.",
        pron: "dı mıKEnik hez hev dis HEvi stiil renç set in dı VÖRKşap sins tuu TAUzınd eyTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin 3. hali olan 'had' gelmelidir ('has had')."
      }
    ],
    expTR: "'Have' fiili sahiplik bildirdiğinde durum fiilidir ve '-ing' almaz. Tekil öznelerle Perfect Simple kalıbında 'has had' şeklinde kullanılır.",
    expEN: "When 'have' means possession, it is a stative verb and cannot take '-ing'. Use 'has had' with singular subjects.",
    expUA: "Коли 'have' означає володіння, це дієслово стану без '-ing'. Для однини у Perfect Simple вживається форма 'has had'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Parkta Kayak ve Paten Süresi (Perfect Continuous Wh-)",
    tr: "Genç sporcular buz pistinde ne zamandır hızlı kayıyorlar?",
    ua: "Як до́вго молоді́ спортсме́ни шви́дко ката́ються на ковза́нці?",
    uaPron: "yak DOVho moloDİ sportsMEnı ŞVIDko kaTAyutsya na kovZANtsi",
    correctIndex: 3,
    options: [
      {
        en: "How long are the young athletes skating fast on the ice rink?",
        pron: "hau long aar dı yang Eθliits SKEYting fest on di ays ringk",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... skating' değil 'have ... been skating' kullanılır."
      },
      {
        en: "How long have the young athletes skating fast on the ice rink?",
        pron: "hau long hev dı yang Eθliits SKEYting fest on di ays ringk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the young athletes been skating')."
      },
      {
        en: "How long has the young athletes been skating fast on the ice rink?",
        pron: "hau long hez dı yang Eθliits biin SKEYting fest on di ays ringk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the young athletes' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How long have the young athletes been skating fast on the ice rink?",
        pron: "hau long hev dı yang Eθliits biin SKEYting fest on di ays ringk",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many have the young athletes skated fast on the ice rink?",
        pron: "hau MEni hev dı yang Eθliits SKEYtıd fest on di ays ringk",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Devam eden antrenman süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Kahvaltı Masasına Çay Bardağı Dizme (Perfect Simple)",
    tr: "Garson bugün kahvaltı salonundaki yuvarlak masaya sekiz cam bardak koydu.",
    ua: "Офіціа́нт сього́дні поста́вив ві́сім скля́нок на кру́глий стіл у за́лі для сніда́нків.",
    uaPron: "ofitsiANT syoHODni poSTAvıv Vİsim SKLYAnok na KRUHlıy stil u ZAli dlya sniDANkiv",
    correctIndex: 2,
    options: [
      {
        en: "The waiter has been putting eight glass cups on the round table in the breakfast room today.",
        pron: "dı VEYtır hez biin PUting eyt gles kaps on dı raund TEYbıl in dı BREKfıst ruum tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'eight glass cups' (sekiz cam bardak) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The waiter have put eight glass cups on the round table in the breakfast room today.",
        pron: "dı VEYtır hev put eyt gles kaps on dı raund TEYbıl in dı BREKfıst ruum tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The waiter' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The waiter has put eight glass cups on the round table in the breakfast room today.",
        pron: "dı VEYtır hez put eyt gles kaps on dı raund TEYbıl in dı BREKfıst ruum tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The waiter is putting eight glass cups on the round table in the breakfast room today.",
        pron: "dı VEYtır iz PUting eyt gles kaps on dı raund TEYbıl in dı BREKfıst ruum tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Yerleştirme tamamlanmış ve net bir sayı ('sekiz cam bardak') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The waiter has putted eight glass cups on the round table in the breakfast room today.",
        pron: "dı VEYtır hez PUtıd eyt gles kaps on dı raund TEYbıl in dı BREKfıst ruum tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'put' düzensiz bir fiildir ve 3. hali '-ed' almaz, yine 'put' olarak kalır (put - put - put)."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('eight glass cups') bildirildiğinde eylemin sonucu vurgulanır ve 'put' fiilinin 3. hali olan 'has put' kullanılır.",
    expEN: "When an exact completed number ('eight glass cups') is stated, focus on the result using 'has put' (V3 of 'put').",
    expUA: "Коли вказано точну завершену кількість ('eight glass cups'), акцент робиться на результаті, тому вживається третя форма дієслова 'has put'."
  },
/* ==========================================================================
     A1 PART 15 (SORULAR: 127 - 136) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Serada Bitki Sulama ve Bakım (Perfect Continuous)",
    tr: "Genç botanikçi otuz beş dakikadır cam seradaki yeşil bitkileri suluyor.",
    ua: "Молоди́й бота́нік полива́є зеле́ні росли́ни у скляні́й тепли́ці вже три́дцять п'ять хвили́н.",
    uaPron: "moloDIY boTAnik polıVAye zeLEni rosLInı u sklyaNİY tepLItsi vje TRIDtsyat pyat hvıLIN",
    correctIndex: 1,
    options: [
      {
        en: "The young botanist is watering the green plants in the glass greenhouse for thirty-five minutes.",
        pron: "dı yang BAtınıst iz VOtıring dı griin plents in dı gles GRİİNhaus for TÖRti fayv Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for thirty-five minutes' (otuz beş dakikadır) süre ifadesi varken 'is watering' değil 'has been watering' kullanılır."
      },
      {
        en: "The young botanist has been watering the green plants in the glass greenhouse for thirty-five minutes.",
        pron: "dı yang BAtınıst hez biin VOtıring dı griin plents in dı gles GRİİNhaus for TÖRti fayv Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young botanist has watering the green plants in the glass greenhouse for thirty-five minutes.",
        pron: "dı yang BAtınıst hez VOtıring dı griin plents in dı gles GRİİNhaus for TÖRti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "The young botanist have been watering the green plants in the glass greenhouse for thirty-five minutes.",
        pron: "dı yang BAtınıst hev biin VOtıring dı griin plents in dı gles GRİİNhaus for TÖRti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young botanist' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young botanist has watered the green plants in the glass greenhouse for thirty-five minutes.",
        pron: "dı yang BAtınıst hez VOtırd dı griin plents in dı gles GRİİNhaus for TÖRti fayv Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen devam eden sulama sürecini vurgulamak için Perfect Continuous ('has been watering') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for thirty-five minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for thirty-five minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for thirty-five minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım ve Kulüp Bağlılığı (Stative Verb 'belong')",
    tr: "Daniel ve kuzeni 2019 yılından beri şehir yelken kulübüne üyeler (aitler).",
    ua: "Да́ніель і його́ двою́рідний брат нале́жать до місько́го вітри́льного клу́бу з дві ти́сячі дев'ятна́дцятого ро́ку.",
    uaPron: "daNİEL i yoHO dvoYURidnıy brat naLEjat do misKOho vitRILnoho KLUbu z dvi TIsyaçi devyatNADtsyatoho ROku",
    correctIndex: 4,
    options: [
      {
        en: "Daniel and his cousin have been belonging to the city sailing club since 2019.",
        pron: "DENyıl end hiz KAzın hev biin biLONging tu dı Sİti SEYling klab sins tuu TAUzınd naynTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'belong to' (ait olmak / üye olmak) bir durum fiilidir; cümlede 'since 2019' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Daniel and his cousin are belonging to the city sailing club since 2019.",
        pron: "DENyıl end hiz KAzın aar biLONging tu dı Sİti SEYling klab sins tuu TAUzınd naynTİİN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since 2019' ile Şimdiki Zaman kullanılmaz hem de 'belong' fiiline '-ing' eklenmez."
      },
      {
        en: "Daniel and his cousin has belonged to the city sailing club since 2019.",
        pron: "DENyıl end hiz KAzın hez biLONGD tu dı Sİti SEYling klab sins tuu TAUzınd naynTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Daniel and his cousin' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Daniel and his cousin belong to the city sailing club since 2019.",
        pron: "DENyıl end hiz KAzın biLONG tu dı Sİti SEYling klab sins tuu TAUzınd naynTİİN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan üyelik süresi ('since 2019') Geniş Zamanla ('belong') değil, Present Perfect ('have belonged') ile anlatılır."
      },
      {
        en: "Daniel and his cousin have belonged to the city sailing club since 2019.",
        pron: "DENyıl end hiz KAzın hev biLONGD tu dı Sİti SEYling klab sins tuu TAUzınd naynTİİN",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      }
    ],
    expTR: "'Belong to' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren kulüp üyeliği çoğul öznelerde 'have + V3 (belonged)' ile kurulur.",
    expEN: "'Belong to' is a stative verb and cannot take '-ing'; express ongoing club membership with 'since' using 'have + V3 (belonged)'.",
    expUA: "'Belong to' є дієсловом стану і не приймає '-ing'; членство в клубі зі словом 'since' у множині виражається через 'have + V3 (belonged)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Gemi Güvertesinde Martı İzleme Süresi (Perfect Continuous Wh-)",
    tr: "Yolcular feribotun üst güvertesinde ne zamandır beyaz martıları izliyorlar?",
    ua: "Як до́вго пасажи́ри спостеріга́ють за бі́лими ча́йками на ве́рхній па́лубі поро́ма?",
    uaPron: "yak DOVho pasaJIrı sposteriHAyut za Bİlımı ÇAYkamı na VERHniy PAlubi poROma",
    correctIndex: 0,
    options: [
      {
        en: "How long have the passengers been watching the white seagulls on the upper deck?",
        pron: "hau long hev dı PEsıncırz biin VAçing dı vayt Sİİgalz on di Apır dek",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long are the passengers watching the white seagulls on the upper deck?",
        pron: "hau long aar dı PEsıncırz VAçing dı vayt Sİİgalz on di Apır dek",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... watching' değil 'have ... been watching' kullanılır."
      },
      {
        en: "How long have the passengers watching the white seagulls on the upper deck?",
        pron: "hau long hev dı PEsıncırz VAçing dı vayt Sİİgalz on di Apır dek",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the passengers been watching')."
      },
      {
        en: "How long has the passengers been watching the white seagulls on the upper deck?",
        pron: "hau long hez dı PEsıncırz biin VAçing dı vayt Sİİgalz on di Apır dek",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the passengers' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How many have the passengers watched the white seagulls on the upper deck?",
        pron: "hau MEni hev dı PEsıncırz vaçt dı vayt Sİİgalz on di Apır dek",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: İzleme süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Pastane Tepsisine Çörek Dizme (Perfect Simple)",
    tr: "Genç fırıncı bugün sabah saatlerinde sıcak tepsiye yedi tarçınlı çörek koydu.",
    ua: "Молоди́й пе́кар сього́дні вра́нці покла́в сім бу́лочок з кори́цею на гаря́че де́ко.",
    uaPron: "moloDIY PEkar syoHODni VRANtsi pokLAV sim BUloçok z koRItseyu na haRYAçe DEko",
    correctIndex: 3,
    options: [
      {
        en: "The young baker has been placing seven cinnamon rolls on the warm tray this morning.",
        pron: "dı yang BEYkır hez biin PLEYsing SEvın Sİnımın roulz on dı voorm trey dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'seven cinnamon rolls' (yedi tarçınlı çörek) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The young baker have placed seven cinnamon rolls on the warm tray this morning.",
        pron: "dı yang BEYkır hev pleyst SEvın Sİnımın roulz on dı voorm trey dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young baker' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young baker is placing seven cinnamon rolls on the warm tray this morning.",
        pron: "dı yang BEYkır iz PLEYsing SEvın Sİnımın roulz on dı voorm trey dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Yerleştirme tamamlanmış ve net bir adet ('yedi çörek') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The young baker has placed seven cinnamon rolls on the warm tray this morning.",
        pron: "dı yang BEYkır hez pleyst SEvın Sİnımın roulz on dı voorm trey dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The young baker has place seven cinnamon rolls on the warm tray this morning.",
        pron: "dı yang BEYkır hez pleys SEvın Sİnımın roulz on dı voorm trey dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('place') değil 3. hali ('placed') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('seven cinnamon rolls') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (placed)' kullanılır.",
    expEN: "When an exact completed number ('seven cinnamon rolls') is stated, focus on the result using 'has + V3 (placed)'.",
    expUA: "Коли вказано точну завершену кількість ('seven cinnamon rolls'), акцент робиться на результаті, тому вживається 'has + V3 (placed)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Müzik Odasında Flüt Çalma (Perfect Continuous)",
    tr: "İki genç kız saat üçten beri okul müzik odasında gümüş flüt çalıyor.",
    ua: "Дво́є молоди́х дівча́т гра́ють на срі́бних фле́йтах у шкільні́й музи́чній кімна́ті з тре́тьої годи́ни.",
    uaPron: "DVOye moloDIH divÇAT HRAyut na SRİBnıh FLEYtah u şkilNİY muZIÇniy kimNAti z TREtyoyi hoDInı",
    correctIndex: 2,
    options: [
      {
        en: "Two young girls are playing silver flutes in the music room since three o'clock.",
        pron: "tuu yang görlz aar PLEYing SİLvır fluuts in dı MYUUzik ruum sins trii ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since three o'clock' (saat üçten beri) başlangıç noktası verildiğinde 'are playing' değil 'have been playing' kullanılır."
      },
      {
        en: "Two young girls have playing silver flutes in the music room since three o'clock.",
        pron: "tuu yang görlz hev PLEYing SİLvır fluuts in dı MYUUzik ruum sins trii ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Two young girls have been playing silver flutes in the music room since three o'clock.",
        pron: "tuu yang görlz hev biin PLEYing SİLvır fluuts in dı MYUUzik ruum sins trii ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Two young girls has been playing silver flutes in the music room since three o'clock.",
        pron: "tuu yang görlz hez biin PLEYing SİLvır fluuts in dı MYUUzik ruum sins trii ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Two young girls' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Two young girls have played silver flutes in the music room since three o'clock.",
        pron: "tuu yang görlz hev pleyd SİLvır fluuts in dı MYUUzik ruum sins trii ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen müzik odasında süren çalma sürecini vurgularken Perfect Continuous ('have been playing') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since three o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since three o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since three o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Müze Mağazasından Kartpostal Alma (Perfect Simple Wh-)",
    tr: "Lucas bugün müze hediyelik eşya mağazasından kaç tane renkli kartpostal aldı?",
    ua: "Скі́льки кольоро́вих листі́вок Лу́кас купи́в у сувені́рній крамни́ці музе́ю сього́дні?",
    uaPron: "SKİLkı kolyoROvıh lısTİvok LUkas kuPIV u suveNİRniy kramNItsi muZEyu syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many colorful postcards has Lucas been buying at the museum gift shop today?",
        pron: "hau MEni KAlırfıl POUSTkaardz hez LUUkıs biin BAYing et dı myuuZİİım gift şap tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has Lucas bought') kullanılır."
      },
      {
        en: "How many colorful postcards has Lucas bought at the museum gift shop today?",
        pron: "hau MEni KAlırfıl POUSTkaardz hez LUUkıs boot et dı myuuZİİım gift şap tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long colorful postcards has Lucas bought at the museum gift shop today?",
        pron: "hau long KAlırfıl POUSTkaardz hez LUUkıs boot et dı myuuZİİım gift şap tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('colorful postcards') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many colorful postcards Lucas has bought at the museum gift shop today?",
        pron: "hau MEni KAlırfıl POUSTkaardz LUUkıs hez boot et dı myuuZİİım gift şap tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('Lucas') önce gelmelidir."
      },
      {
        en: "How many colorful postcards have Lucas bought at the museum gift shop today?",
        pron: "hau MEni KAlırfıl POUSTkaardz hev LUUkıs boot et dı myuuZİİım gift şap tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Lucas' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfakta Sebze Yıkama (Perfect Continuous)",
    tr: "Büyükannem on beş dakikadır mutfak lavabosunda taze ıspanakları yıkıyor.",
    ua: "Моя́ бабу́ся ми́є сві́жий шпина́т у кухо́нній ра́ковині вже п'ятна́дцять хвили́н.",
    uaPron: "moYA baBUsya MIye SVİjıy şpıNAT u kuHONniy RAkovıni vje pyatNADtsyat hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "My grandmother is washing the fresh spinach in the kitchen sink for fifteen minutes.",
        pron: "may GRENDmadır iz VAşing dı freş SPİnıç in dı Kİçın singk for fifTİİN Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for fifteen minutes' (on beş dakikadır) süre ifadesi varken 'is washing' değil 'has been washing' kullanılır."
      },
      {
        en: "My grandmother has washing the fresh spinach in the kitchen sink for fifteen minutes.",
        pron: "may GRENDmadır hez VAşing dı freş SPİnıç in dı Kİçın singk for fifTİİN Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "My grandmother have been washing the fresh spinach in the kitchen sink for fifteen minutes.",
        pron: "may GRENDmadır hev biin VAşing dı freş SPİnıç in dı Kİçın singk for fifTİİN Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My grandmother' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My grandmother has washed the fresh spinach in the kitchen sink for fifteen minutes.",
        pron: "may GRENDmadır hez vaşt dı freş SPİnıç in dı Kİçın singk for fifTİİN Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen lavaboda süren yıkama sürecini vurgularken Perfect Continuous ('has been washing') tercih edilir."
      },
      {
        en: "My grandmother has been washing the fresh spinach in the kitchen sink for fifteen minutes.",
        pron: "may GRENDmadır hez biin VAşing dı freş SPİnıç in dı Kİçın singk for fifTİİN Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for fifteen minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for fifteen minutes') of an action.",
    expUA: "Для підкреслення тривалості дії ('for fifteen minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Kitap ve Bilgi İsteği (Stative Verb 'want')",
    tr: "Kız kardeşim geçen yazdan beri kendi küçük odası için beyaz bir kitaplık istiyor.",
    ua: "Моя́ сестра́ хо́че бі́лу книжко́ву ша́фу для своє́ї мале́нької кімна́ти з мину́лого лі́та.",
    uaPron: "moYA sesTRA HOçe Bİlu knıjKOvu ŞAfu dlya svoYEyi maLENkoyi kimNAtı z mıNUloho Lİta",
    correctIndex: 0,
    options: [
      {
        en: "My sister has wanted a white bookcase for her small room since last summer.",
        pron: "may SİStır hez VANtıd ı vayt BUKkeys for hör smool ruum sins lest SAmır",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "My sister has been wanting a white bookcase for her small room since last summer.",
        pron: "may SİStır hez biin VANting ı vayt BUKkeys for hör smool ruum sins lest SAmır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'want' (istemek) bir durum fiilidir; cümlede 'since last summer' olsa bile '-ing' takısı almaz."
      },
      {
        en: "My sister is wanting a white bookcase for her small room since last summer.",
        pron: "may SİStır iz VANting ı vayt BUKkeys for hör smool ruum sins lest SAmır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'want' fiiline '-ing' eklenmez."
      },
      {
        en: "My sister have wanted a white bookcase for her small room since last summer.",
        pron: "may SİStır hev VANtıd ı vayt BUKkeys for hör smool ruum sins lest SAmır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My sister' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My sister wants a white bookcase for her small room since last summer.",
        pron: "may SİStır vants ı vayt BUKkeys for hör smool ruum sins lest SAmır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan istek süresi ('since last summer') Geniş Zamanla ('wants') değil, Present Perfect ('has wanted') ile anlatılır."
      }
    ],
    expTR: "'Want' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren istekler tekil öznelerde 'has + V3 (wanted)' ile kurulur.",
    expEN: "'Want' is a stative verb and cannot take '-ing'; express ongoing wishes with 'since' using 'has + V3 (wanted)' for singular subjects.",
    expUA: "'Want' є дієсловом стану і не приймає '-ing'; бажання, що тривають від минулого дотепер зі словом 'since', в однині виражаються через 'has + V3 (wanted)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Bahçede Çiçek Dikme Süresi (Perfect Continuous Wh-)",
    tr: "Teyzen güneşli ön bahçede ne zamandır sarı nergis dikiyor?",
    ua: "Як до́вго твоя́ ті́тка са́дить жо́вті нарци́си в со́нячному паліса́днику?",
    uaPron: "yak DOVho tvoYA TİTka SAdıt JOVti narTSIsı v SOnyaçnomu paliSADnıku",
    correctIndex: 3,
    options: [
      {
        en: "How long is your aunt planting yellow daffodils in the sunny front yard?",
        pron: "hau long iz yor ent PLENting YElou DEfıdılz in dı SAni frant yaard",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... planting' değil 'has ... been planting' kullanılır."
      },
      {
        en: "How long has your aunt planting yellow daffodils in the sunny front yard?",
        pron: "hau long hez yor ent PLENting YElou DEfıdılz in dı SAni frant yaard",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has your aunt been planting')."
      },
      {
        en: "How long have your aunt been planting yellow daffodils in the sunny front yard?",
        pron: "hau long hev yor ent biin PLENting YElou DEfıdılz in dı SAni frant yaard",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your aunt' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How long has your aunt been planting yellow daffodils in the sunny front yard?",
        pron: "hau long hez yor ent biin PLENting YElou DEfıdılz in dı SAni frant yaard",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many has your aunt planted yellow daffodils in the sunny front yard?",
        pron: "hau MEni hez yor ent PLENtıd YElou DEfıdılz in dı SAni frant yaard",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Dikim süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Kütüphanede Kitap Ödünç Verme (Perfect Simple)",
    tr: "Okul kütüphanecisi bugün ikinci sınıf öğrencilerine dokuz resimli kitap ödünç verdi.",
    ua: "Шкільни́й бібліоте́кар сього́дні пози́чив де́в'ять ілюстро́ваних книжо́к у́чням дру́гого кла́су.",
    uaPron: "şkilNIY biblioTEkar syoHODni poZIçıv DEvyat ilyustROvanıh knıJOK UÇnyam DRUhoho KLAsu",
    correctIndex: 2,
    options: [
      {
        en: "The school librarian has been lending nine picture books to second-grade students today.",
        pron: "dı skuul layBREriın hez biin LENding nayn PİKçır buks tu SEkınd-greyd STUUdınts tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'nine picture books' (dokuz resimli kitap) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The school librarian have lent nine picture books to second-grade students today.",
        pron: "dı skuul layBREriın hev lent nayn PİKçır buks tu SEkınd-greyd STUUdınts tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The school librarian' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The school librarian has lent nine picture books to second-grade students today.",
        pron: "dı skuul layBREriın hez lent nayn PİKçır buks tu SEkınd-greyd STUUdınts tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The school librarian is lending nine picture books to second-grade students today.",
        pron: "dı skuul layBREriın iz LENding nayn PİKçır buks tu SEkınd-greyd STUUdınts tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Ödünç verme tamamlanmış ve net bir adet ('dokuz resimli kitap') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The school librarian has lended nine picture books to second-grade students today.",
        pron: "dı skuul layBREriın hez LENdıd nayn PİKçır buks tu SEkınd-greyd STUUdınts tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'lend' düzensiz bir fiildir ve 3. hali '-ed' alarak 'lended' değil 'lent' şeklinde yazılır (lend - lent - lent)."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('nine picture books') bildirildiğinde eylemin sonucu vurgulanır ve 'lend' fiilinin 3. hali olan 'has lent' kullanılır.",
    expEN: "When an exact completed number ('nine picture books') is stated, focus on the result using 'has lent' (V3 of 'lend').",
    expUA: "Коли вказано точну завершену кількість ('nine picture books'), акцент робиться на результаті, тому вживається третя форма дієслова 'has lent'."
  },
/* ==========================================================================
     A1 PART 16 (SORULAR: 137 - 146) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Atölyede Seramik Boyama (Perfect Continuous)",
    tr: "Genç sanatçı kırk dakikadır atölyede beyaz seramik kaseleri boyuyor.",
    ua: "Молода́ худо́жниця розмальо́вує бі́лі керамі́чні ми́ски в майсте́рні вже со́рок хвили́н.",
    uaPron: "moloDA huDOJnıtsya rozmalYOvyuye Bİli keraMİÇni MIskı v maySTERni vje SOrok hvıLIN",
    correctIndex: 3,
    options: [
      {
        en: "The young artist is painting the white ceramic bowls in the studio for forty minutes.",
        pron: "dı yang AARtıst iz PEYNting dı vayt sıREmik boulz in dı STUUdiou for FOORti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for forty minutes' (kırk dakikadır) süre ifadesi varken 'is painting' değil 'has been painting' kullanılır."
      },
      {
        en: "The young artist has painting the white ceramic bowls in the studio for forty minutes.",
        pron: "dı yang AARtıst hez PEYNting dı vayt sıREmik boulz in dı STUUdiou for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "The young artist have been painting the white ceramic bowls in the studio for forty minutes.",
        pron: "dı yang AARtıst hev biin PEYNting dı vayt sıREmik boulz in dı STUUdiou for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young artist' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young artist has been painting the white ceramic bowls in the studio for forty minutes.",
        pron: "dı yang AARtıst hez biin PEYNting dı vayt sıREmik boulz in dı STUUdiou for FOORti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young artist has painted the white ceramic bowls in the studio for forty minutes.",
        pron: "dı yang AARtıst hez PEYNtıd dı vayt sıREmik boulz in dı STUUdiou for FOORti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen atölyede devam eden boyama sürecini vurgulamak için Perfect Continuous ('has been painting') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for forty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for forty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for forty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Evcil Hayvan Sevgisi (Stative Verb 'like')",
    tr: "Hannah ve kuzeni geçen kıştan beri kasaba hayvanat bahçesindeki küçük penguenleri seviyorlar.",
    ua: "Га́нна та її́ двою́рідна сестра́ лю́блять мале́ньких пінгві́нів у місько́му зоопа́рку з мину́лої зими́.",
    uaPron: "HANna ta yiYİ dvoYURidna sesTRA LYUBlyat maLENkıh pinhVİniv u misKOmu zooPARku z mıNUloyi zıMI",
    correctIndex: 1,
    options: [
      {
        en: "Hannah and her cousin have been liking the little penguins at the town zoo since last winter.",
        pron: "HEnı end hör KAzın hev biin LAYking dı Lİtıl PENGgvinz et dı taun zuu sins lest VİNtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'like' (sevmek/beğenmek) bir duygu/durum fiilidir; cümlede 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Hannah and her cousin have liked the little penguins at the town zoo since last winter.",
        pron: "HEnı end hör KAzın hev laykt dı Lİtıl PENGgvinz et dı taun zuu sins lest VİNtır",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Hannah and her cousin are liking the little penguins at the town zoo since last winter.",
        pron: "HEnı end hör KAzın aar LAYking dı Lİtıl PENGgvinz et dı taun zuu sins lest VİNtır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'like' fiiline '-ing' eklenmez."
      },
      {
        en: "Hannah and her cousin has liked the little penguins at the town zoo since last winter.",
        pron: "HEnı end hör KAzın hez laykt dı Lİtıl PENGgvinz et dı taun zuu sins lest VİNtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Hannah and her cousin' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Hannah and her cousin like the little penguins at the town zoo since last winter.",
        pron: "HEnı end hör KAzın layk dı Lİtıl PENGgvinz et dı taun zuu sins lest VİNtır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan beğeni süresi ('since last winter') Geniş Zamanla ('like') değil, Present Perfect ('have liked') ile anlatılır."
      }
    ],
    expTR: "'Like' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren beğeni çoğul öznelerde 'have + V3 (liked)' ile ifade edilir.",
    expEN: "'Like' is a stative verb and cannot take '-ing'; express ongoing liking with 'since' using 'have + V3 (liked)' for plural subjects.",
    expUA: "'Like' є дієсловом стану і не приймає '-ing'; уподобання, що триває від минулого дотепер зі словом 'since', у множині виражається через 'have + V3 (liked)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Göl Kenarında Kürek Çekme Süresi (Perfect Continuous Wh-)",
    tr: "İki kardeş sakin gölde ne zamandır sarı kanoyu kürekle yürütüyor?",
    ua: "Як до́вго дво́є браті́в веслу́ють на жо́втому кано́е по ти́хому о́зеру?",
    uaPron: "yak DOVho DVOye braTİV vesLUyut na JOVtomu kaNOe po TIhomu Ozeru",
    correctIndex: 4,
    options: [
      {
        en: "How long are the two brothers paddling the yellow canoe on the calm lake?",
        pron: "hau long aar dı tuu BRAdırz PEDling dı YElou kıNUU on dı kaam leyk",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... paddling' değil 'have ... been paddling' kullanılır."
      },
      {
        en: "How long have the two brothers paddling the yellow canoe on the calm lake?",
        pron: "hau long hev dı tuu BRAdırz PEDling dı YElou kıNUU on dı kaam leyk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the two brothers been paddling')."
      },
      {
        en: "How long has the two brothers been paddling the yellow canoe on the calm lake?",
        pron: "hau long hez dı tuu BRAdırz biin PEDling dı YElou kıNUU on dı kaam leyk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the two brothers' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How many have the two brothers paddled the yellow canoe on the calm lake?",
        pron: "hau MEni hev dı tuu BRAdırz PEDıld dı YElou kıNUU on dı kaam leyk",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Kürek çekme süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      },
      {
        en: "How long have the two brothers been paddling the yellow canoe on the calm lake?",
        pron: "hau long hev dı tuu BRAdırz biin PEDling dı YElou kıNUU on dı kaam leyk",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Pastanede Kek Dilimleme (Perfect Simple)",
    tr: "Pastane şefi bugün öğleden sonra tezgahın üzerinde dört çikolatalı kek dilimledi.",
    ua: "Шеф-конди́тер сього́дні пі́сля обі́ду нарі́зав чоти́ри шокола́дні кекс-торти́ на прила́вку.",
    uaPron: "şef-konDIter syoHODni PİSlya oBİdu naRİzav çoTIrı şokoLADni keks-torTI na prıLAVku",
    correctIndex: 0,
    options: [
      {
        en: "The pastry chef has sliced four chocolate cakes on the counter this afternoon.",
        pron: "dı PEYstri şef hez slayst foor ÇAKlıt keyks on dı KAUNtır dis aftırNUUN",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The pastry chef has been slicing four chocolate cakes on the counter this afternoon.",
        pron: "dı PEYstri şef hez biin SLAYsing foor ÇAKlıt keyks on dı KAUNtır dis aftırNUUN",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'four chocolate cakes' (dört çikolatalı kek) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The pastry chef have sliced four chocolate cakes on the counter this afternoon.",
        pron: "dı PEYstri şef hev slayst foor ÇAKlıt keyks on dı KAUNtır dis aftırNUUN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The pastry chef' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The pastry chef is slicing four chocolate cakes on the counter this afternoon.",
        pron: "dı PEYstri şef iz SLAYsing foor ÇAKlıt keyks on dı KAUNtır dis aftırNUUN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Dilimleme tamamlanmış ve net bir adet ('dört kek') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The pastry chef has slice four chocolate cakes on the counter this afternoon.",
        pron: "dı PEYstri şef hez slays foor ÇAKlıt keyks on dı KAUNtır dis aftırNUUN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('slice') değil 3. hali ('sliced') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('four chocolate cakes') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (sliced)' kullanılır.",
    expEN: "When an exact completed number ('four chocolate cakes') is stated, focus on the result using 'has + V3 (sliced)'.",
    expUA: "Коли вказано точну завершену кількість ('four chocolate cakes'), акцент робиться на результаті, тому вживається 'has + V3 (sliced)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Spor Salonunda Esneme Hareketleri (Perfect Continuous)",
    tr: "Genç jimnastikçiler sabah sekizden beri mavi minderlerin üzerinde esneme yapıyorlar.",
    ua: "Молоді́ гімна́сти ро́блять розтя́жку на си́ніх ма́тах з восьмо́ї годи́ни ра́нку.",
    uaPron: "moloDİ himNAStı ROBlyat rozTYAJku na Sİnih MAtah z vosMOyi hoDInı RANku",
    correctIndex: 2,
    options: [
      {
        en: "The young gymnasts are stretching on the blue mats since eight in the morning.",
        pron: "dı yang CİMnısts aar STREçing on dı bluu mets sins eyt in dı MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since eight in the morning' (sabah sekizden beri) başlangıç noktası verildiğinde 'are stretching' değil 'have been stretching' kullanılır."
      },
      {
        en: "The young gymnasts have stretching on the blue mats since eight in the morning.",
        pron: "dı yang CİMnısts hev STREçing on dı bluu mets sins eyt in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The young gymnasts have been stretching on the blue mats since eight in the morning.",
        pron: "dı yang CİMnısts hev biin STREçing on dı bluu mets sins eyt in dı MOORning",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young gymnasts has been stretching on the blue mats since eight in the morning.",
        pron: "dı yang CİMnısts hez biin STREçing on dı bluu mets sins eyt in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young gymnasts' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The young gymnasts have stretched on the blue mats since eight in the morning.",
        pron: "dı yang CİMnısts hev streçt on dı bluu mets sins eyt in dı MOORning",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen salonda süren antrenman sürecini vurgularken Perfect Continuous ('have been stretching') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since eight in the morning') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since eight in the morning') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since eight in the morning') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Çiçekçi Dükkanında Saksı Satın Alma (Perfect Simple Wh-)",
    tr: "Teyzen bugün köşedeki çiçekçiden kaç tane beyaz seramik saksı satın aldı?",
    ua: "Скі́льки бі́лих керамі́чних горщикі́в твоя́ ті́тка купи́ла у квітко́вій крамни́ці на розі́ сього́дні?",
    uaPron: "SKİLkı Bİlıh keraMİÇnıh HORşçıkiv tvoYA TİTka kuPIla u kvitKOviy kramNItsi na roZİ syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many white ceramic pots has your aunt been buying at the corner flower shop today?",
        pron: "hau MEni vayt sıREmik pats hez yor ent biin BAYing et dı KOORnır FLAUır şap tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has your aunt bought') kullanılır."
      },
      {
        en: "How many white ceramic pots has your aunt bought at the corner flower shop today?",
        pron: "hau MEni vayt sıREmik pats hez yor ent boot et dı KOORnır FLAUır şap tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long white ceramic pots has your aunt bought at the corner flower shop today?",
        pron: "hau long vayt sıREmik pats hez yor ent boot et dı KOORnır FLAUır şap tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('white ceramic pots') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many white ceramic pots your aunt has bought at the corner flower shop today?",
        pron: "hau MEni vayt sıREmik pats yor ent hez boot et dı KOORnır FLAUır şap tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('your aunt') önce gelmelidir."
      },
      {
        en: "How many white ceramic pots have your aunt bought at the corner flower shop today?",
        pron: "hau MEni vayt sıREmik pats hev yor ent boot et dı KOORnır FLAUır şap tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your aunt' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfakta Sebze Doğrama (Perfect Continuous)",
    tr: "Genç aşçı yirmi beş dakikadır büyük tahta üzerinde kırmızı havuçları dilimliyor.",
    ua: "Молоди́й ку́хар наріза́є черво́ну мо́ркву на вели́кій дерев'я́ній до́шці вже два́дцять п'ять хвили́н.",
    uaPron: "moloDIY KUhar nariZAye çerVOnu MORKvu na veLIkiy derevYAniy DOŞtsi vje DVADtsyat pyat hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "The young cook is cutting the red carrots on the large wooden board for twenty-five minutes.",
        pron: "dı yang kuk iz KAting dı red KErıts on dı laarc VUdın boord for TVENti fayv Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for twenty-five minutes' (yirmi beş dakikadır) süre ifadesi varken 'is cutting' değil 'has been cutting' kullanılır."
      },
      {
        en: "The young cook has cutting the red carrots on the large wooden board for twenty-five minutes.",
        pron: "dı yang kuk hez KAting dı red KErıts on dı laarc VUdın boord for TVENti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The young cook have been cutting the red carrots on the large wooden board for twenty-five minutes.",
        pron: "dı yang kuk hev biin KAting dı red KErıts on dı laarc VUdın boord for TVENti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young cook' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young cook has cut the red carrots on the large wooden board for twenty-five minutes.",
        pron: "dı yang kuk hez kat dı red KErıts on dı laarc VUdın boord for TVENti fayv Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen mutfakta süren doğrama sürecini vurgularken Perfect Continuous ('has been cutting') tercih edilir."
      },
      {
        en: "The young cook has been cutting the red carrots on the large wooden board for twenty-five minutes.",
        pron: "dı yang kuk hez biin KAting dı red KErıts on dı laarc VUdın boord for TVENti fayv Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for twenty-five minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for twenty-five minutes') of an action.",
    expUA: "Для підкреслення тривалості дії ('for twenty-five minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım Çantası ve Top Sahipliği (Stative Verb 'have')",
    tr: "Okul basketbol takımı geçen eylül ayından beri on yeni turuncu topa sahip.",
    ua: "Шкільна́ баскетбо́льна кома́нда ма́є де́сять нови́х помаранче́вих м'ячі́в з мину́лого ве́ресня.",
    uaPron: "şkilNA basketBOLna koMANda MAye DEsyat noVIH pomaranÇEvıh myaÇİV z mıNUloho VEresnya",
    correctIndex: 0,
    options: [
      {
        en: "The school basketball team has had ten new orange balls since last September.",
        pron: "dı skuul BEskıtbool tiim hez hed ten nyuu Orınc boolz sins lest sepTEMbır",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "The school basketball team has been having ten new orange balls since last September.",
        pron: "dı skuul BEskıtbool tiim hez biin HEving ten nyuu Orınc boolz sins lest sepTEMbır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'have' fiili 'sahip olmak' anlamında durum fiilidir; 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "The school basketball team is having ten new orange balls since last September.",
        pron: "dı skuul BEskıtbool tiim iz HEving ten nyuu Orınc boolz sins lest sepTEMbır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since last September' (geçen eylülden beri) ifadesiyle Şimdiki Zaman ('is having') kullanılmaz."
      },
      {
        en: "The school basketball team have had ten new orange balls since last September.",
        pron: "dı skuul BEskıtbool tiim hev hed ten nyuu Orınc boolz sins lest sepTEMbır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The school basketball team' tekil bir topluluk öznesi ('it') olarak çekimlendiğinde 'have' değil 'has' kullanılır."
      },
      {
        en: "The school basketball team has have ten new orange balls since last September.",
        pron: "dı skuul BEskıtbool tiim hez hev ten nyuu Orınc boolz sins lest sepTEMbır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin 3. hali olan 'had' gelmelidir ('has had')."
      }
    ],
    expTR: "'Have' fiili sahiplik bildirdiğinde durum fiilidir ve '-ing' almaz. Tekil öznelerle Perfect Simple kalıbında 'has had' şeklinde kullanılır.",
    expEN: "When 'have' means possession, it is a stative verb and cannot take '-ing'. Use 'has had' with singular subjects.",
    expUA: "Коли 'have' означає володіння, це дієслово стану без '-ing'. Для однини у Perfect Simple вживається форма 'has had'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Kumsalda Deniz Kabuğu Toplama Süresi (Perfect Continuous Wh-)",
    tr: "Küçük kız kardeşin güneşli sahilde ne zamandır parlak deniz kabukları topluyor?",
    ua: "Як до́вго твоя́ моло́дша сестра́ збира́є блиску́чі му́шлі на со́нячному пля́жі?",
    uaPron: "yak DOVho tvoYA moLODşa sesTRA zbıRAye blısKUçi MUşli na SOnyaçnomu PLYAji",
    correctIndex: 3,
    options: [
      {
        en: "How long is your younger sister collecting shiny seashells on the sunny beach?",
        pron: "hau long iz yor YANGgır SİStır kıLEKting ŞAYni Sİİşelz on dı SAni biiç",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... collecting' değil 'has ... been collecting' kullanılır."
      },
      {
        en: "How long has your younger sister collecting shiny seashells on the sunny beach?",
        pron: "hau long hez yor YANGgır SİStır kıLEKting ŞAYni Sİİşelz on dı SAni biiç",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has your younger sister been collecting')."
      },
      {
        en: "How long have your younger sister been collecting shiny seashells on the sunny beach?",
        pron: "hau long hev yor YANGgır SİStır biin kıLEKting ŞAYni Sİİşelz on dı SAni biiç",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your younger sister' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How long has your younger sister been collecting shiny seashells on the sunny beach?",
        pron: "hau long hez yor YANGgır SİStır biin kıLEKting ŞAYni Sİİşelz on dı SAni biiç",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many has your younger sister collected shiny seashells on the sunny beach?",
        pron: "hau MEni hez yor YANGgır SİStır kıLEKtıd ŞAYni Sİİşelz on dı SAni biiç",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Toplama süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Tren İstasyonunda Bilet Basımı (Perfect Simple)",
    tr: "Bilet memuru bugün sabah vardiyasında altı hızlı tren bileti bastı.",
    ua: "Квитко́вий каси́р сього́дні під час ра́нкової змі́ни надрукува́в шість квиткі́в на швидкісни́й по́їзд.",
    uaPron: "kvıtKOvıy kaSIR syoHODni pid ças RANkovoyi ZMİnı nadrukuVAV şist kvıtKİV na şvıdkısNIY POyizd",
    correctIndex: 2,
    options: [
      {
        en: "The ticket clerk has been printing six express train tickets during the morning shift today.",
        pron: "dı Tİkıt klörk hez biin PRİNting siks iksPRES treyn Tİkıts DYUring dı MOORning şift tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'six express train tickets' (altı hızlı tren bileti) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The ticket clerk have printed six express train tickets during the morning shift today.",
        pron: "dı Tİkıt klörk hev PRİNtıd siks iksPRES treyn Tİkıts DYUring dı MOORning şift tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The ticket clerk' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The ticket clerk has printed six express train tickets during the morning shift today.",
        pron: "dı Tİkıt klörk hez PRİNtıd siks iksPRES treyn Tİkıts DYUring dı MOORning şift tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The ticket clerk is printing six express train tickets during the morning shift today.",
        pron: "dı Tİkıt klörk iz PRİNting siks iksPRES treyn Tİkıts DYUring dı MOORning şift tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Basım işlemi tamamlanmış ve net bir adet ('altı bilet') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The ticket clerk has print six express train tickets during the morning shift today.",
        pron: "dı Tİkıt klörk hez print siks iksPRES treyn Tİkıts DYUring dı MOORning şift tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('print') değil 3. hali ('printed') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('six express train tickets') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (printed)' kullanılır.",
    expEN: "When an exact completed number ('six express train tickets') is stated, focus on the result using 'has + V3 (printed)'.",
    expUA: "Коли вказано точну завершену кількість ('six express train tickets'), акцент робиться на результаті, тому вживається 'has + V3 (printed)'."
  },
/* ==========================================================================
     A1 PART 17 (SORULAR: 147 - 156) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Kütüphanede Deri Kitap Ciltleme ve Onarım (Perfect Continuous)",
    tr: "Yaşlı ciltçi otuz dakikadır küçük atölyede eski deri kitapları onarıyor.",
    ua: "Лі́тній паліту́рник ремонту́є старі́ шкіряні́ кни́ги в мале́нькій майсте́рні вже три́дцять хвили́н.",
    uaPron: "LİTniy paliTURnık remonTUye staRİ şkiryaNİ KNIhı v maLENkiy maySTERni vje TRIDtsyat hvıLIN",
    correctIndex: 1,
    options: [
      {
        en: "The elderly bookbinder is repairing the old leather books in the small workshop for thirty minutes.",
        pron: "di ELdırli BUKbayndır iz riPEring di ould LEdır buks in dı smool VÖRKşap for TÖRti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for thirty minutes' (otuz dakikadır) süre ifadesi varken 'is repairing' değil 'has been repairing' kullanılır."
      },
      {
        en: "The elderly bookbinder has been repairing the old leather books in the small workshop for thirty minutes.",
        pron: "di ELdırli BUKbayndır hez biin riPEring di ould LEdır buks in dı smool VÖRKşap for TÖRti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The elderly bookbinder has repairing the old leather books in the small workshop for thirty minutes.",
        pron: "di ELdırli BUKbayndır hez riPEring di ould LEdır buks in dı smool VÖRKşap for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "The elderly bookbinder have been repairing the old leather books in the small workshop for thirty minutes.",
        pron: "di ELdırli BUKbayndır hev biin riPEring di ould LEdır buks in dı smool VÖRKşap for TÖRti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The elderly bookbinder' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The elderly bookbinder has repaired the old leather books in the small workshop for thirty minutes.",
        pron: "di ELdırli BUKbayndır hez riPEərd di ould LEdır buks in dı smool VÖRKşap for TÖRti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen atölyede devam eden onarım sürecini vurgulamak için Perfect Continuous ('has been repairing') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for thirty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for thirty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for thirty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım ve Şehir Bağlılığı (Stative Verb 'know')",
    tr: "Müzik öğretmeni 2016 yılından beri konservatuardaki tüm genç kemancıları tanıyor.",
    ua: "Вчи́тель му́зики зна́є всіх молоди́х скрипалі́в у консервато́рії з дві ти́сячі шістна́дцятого ро́ку.",
    uaPron: "VÇItel MUzıkı ZNAye vsih moloDIH skrıpaLİV u konservaTOriyi z dvi TIsyaçi şistNADtsyatoho ROku",
    correctIndex: 4,
    options: [
      {
        en: "The music teacher has been knowing all the young violinists at the conservatory since 2016.",
        pron: "dı MYUUzik Tİİçır hez biin NOUing ool dı yang vayILİNısts et dı kınSÖRvıtoori sins tuu TAUzınd siksTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'know' (tanımak/bilmek) zihinsel bir durum fiilidir; cümlede 'since 2016' olsa bile '-ing' takısı almaz."
      },
      {
        en: "The music teacher is knowing all the young violinists at the conservatory since 2016.",
        pron: "dı MYUUzik Tİİçır iz NOUing ool dı yang vayILİNısts et dı kınSÖRvıtoori sins tuu TAUzınd siksTİİN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since 2016' ile Şimdiki Zaman kullanılmaz hem de 'know' fiiline '-ing' eklenmez."
      },
      {
        en: "The music teacher have known all the young violinists at the conservatory since 2016.",
        pron: "dı MYUUzik Tİİçır hev noun ool dı yang vayILİNısts et dı kınSÖRvıtoori sins tuu TAUzınd siksTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The music teacher' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The music teacher knows all the young violinists at the conservatory since 2016.",
        pron: "dı MYUUzik Tİİçır nouz ool dı yang vayILİNısts et dı kınSÖRvıtoori sins tuu TAUzınd siksTİİN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan tanışıklık süresi ('since 2016') Geniş Zamanla ('knows') değil, Present Perfect ('has known') ile anlatılır."
      },
      {
        en: "The music teacher has known all the young violinists at the conservatory since 2016.",
        pron: "dı MYUUzik Tİİçır hez noun ool dı yang vayILİNısts et dı kınSÖRvıtoori sins tuu TAUzınd siksTİİN",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      }
    ],
    expTR: "'Know' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren tanışıklık tekil öznelerde 'has + V3 (known)' ile ifade edilir.",
    expEN: "'Know' is a stative verb and cannot take '-ing'; express ongoing acquaintance with 'since' using 'has + V3 (known)'.",
    expUA: "'Know' є дієсловом стану і не приймає '-ing'; знайомство, що триває від минулого дотепер зі словом 'since', в однині виражається через 'has + V3 (known)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Limanda Yelkenli İzleme Süresi (Perfect Continuous Wh-)",
    tr: "Liman bekçisi taş rıhtımda ne zamandır beyaz yelkenli tekneleri izliyor?",
    ua: "Як до́вго портови́й сто́рож спостеріга́є за бі́лими вітри́льниками на ка́м'яному прича́лі?",
    uaPron: "yak DOVho portoVIY STOroj sposteriHAye za Bİlımı vitRILnıkamı na KAMyanomu prıÇAli",
    correctIndex: 0,
    options: [
      {
        en: "How long has the harbor guard been watching the white sailboats on the stone pier?",
        pron: "hau long hez dı HAARbır gaard biin VAçing dı vayt SEYLbouts on dı stoun piır",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long is the harbor guard watching the white sailboats on the stone pier?",
        pron: "hau long iz dı HAARbır gaard VAçing dı vayt SEYLbouts on dı stoun piır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... watching' değil 'has ... been watching' kullanılır."
      },
      {
        en: "How long has the harbor guard watching the white sailboats on the stone pier?",
        pron: "hau long hez dı HAARbır gaard VAçing dı vayt SEYLbouts on dı stoun piır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has the harbor guard been watching')."
      },
      {
        en: "How long have the harbor guard been watching the white sailboats on the stone pier?",
        pron: "hau long hev dı HAARbır gaard biin VAçing dı vayt SEYLbouts on dı stoun piır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the harbor guard' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "How many has the harbor guard watched the white sailboats on the stone pier?",
        pron: "hau MEni hez dı HAARbır gaard vaçt dı vayt SEYLbouts on dı stoun piır",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: İzleme süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil öznelerde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Pastanede Kurabiye Paketleme (Perfect Simple)",
    tr: "Pastane çalışanı bugün sabah saatlerinde müşteriler için beş kutu bademli kurabiye paketledi.",
    ua: "Працівни́к пека́рні сього́дні вра́нці запакува́в п'ять коро́бок мигда́левого пе́чива для покупці́в.",
    uaPron: "pratsivNIK peKARni syoHODni VRANtsi zapakuVAV pyat koRObok mıhDAlevoho PEçıva dlya pokupTSİV",
    correctIndex: 3,
    options: [
      {
        en: "The bakery worker has been packing five boxes of almond cookies for customers this morning.",
        pron: "dı BEYkıri VÖRkır hez biin PEking fayv BAKsız ov AAmınd KUkiiz for KAStımırz dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'five boxes of almond cookies' (beş kutu bademli kurabiye) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The bakery worker have packed five boxes of almond cookies for customers this morning.",
        pron: "dı BEYkıri VÖRkır hev pekt fayv BAKsız ov AAmınd KUkiiz for KAStımırz dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The bakery worker' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The bakery worker is packing five boxes of almond cookies for customers this morning.",
        pron: "dı BEYkıri VÖRkır iz PEking fayv BAKsız ov AAmınd KUkiiz for KAStımırz dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Paketleme tamamlanmış ve net bir sayı ('beş kutu kurabiye') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The bakery worker has packed five boxes of almond cookies for customers this morning.",
        pron: "dı BEYkıri VÖRkır hez pekt fayv BAKsız ov AAmınd KUkiiz for KAStımırz dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The bakery worker has pack five boxes of almond cookies for customers this morning.",
        pron: "dı BEYkıri VÖRkır hez pek fayv BAKsız ov AAmınd KUkiiz for KAStımırz dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('pack') değil 3. hali ('packed') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('five boxes of almond cookies') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (packed)' kullanılır.",
    expEN: "When an exact completed number ('five boxes of almond cookies') is stated, focus on the result using 'has + V3 (packed)'.",
    expUA: "Коли вказано точну завершену кількість ('five boxes of almond cookies'), акцент робиться на результаті, тому вживається 'has + V3 (packed)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Okul Bahçesinde Basketbol Antrenmanı (Perfect Continuous)",
    tr: "Genç oyuncular saat dörtten beri açık sahada serbest atış çalışıyorlar.",
    ua: "Молоді́ гравці́ трену́ють штрафні́ кидки́ на відкри́тому майда́нчику з четве́ртої годи́ни.",
    uaPron: "moloDİ hravTSİ treNUyut ştrafNİ kıdKI na vidKRItomu mayDANçıku z çetVERtoyi hoDInı",
    correctIndex: 2,
    options: [
      {
        en: "The young players are practicing free throws on the outdoor court since four o'clock.",
        pron: "dı yang PLEYırz aar PREKtising frii θrouz on di AUTdoor koort sins foor ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since four o'clock' (saat dörtten beri) başlangıç noktası verildiğinde 'are practicing' değil 'have been practicing' kullanılır."
      },
      {
        en: "The young players have practicing free throws on the outdoor court since four o'clock.",
        pron: "dı yang PLEYırz hev PREKtising frii θrouz on di AUTdoor koort sins foor ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The young players have been practicing free throws on the outdoor court since four o'clock.",
        pron: "dı yang PLEYırz hev biin PREKtising frii θrouz on di AUTdoor koort sins foor ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young players has been practicing free throws on the outdoor court since four o'clock.",
        pron: "dı yang PLEYırz hez biin PREKtising frii θrouz on di AUTdoor koort sins foor ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young players' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The young players have practiced free throws on the outdoor court since four o'clock.",
        pron: "dı yang PLEYırz hev PREKtist frii θrouz on di AUTdoor koort sins foor ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen sahada devam eden antrenman sürecini vurgularken Perfect Continuous ('have been practicing') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since four o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since four o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since four o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Küçük Meyve Tezgahından Kavun Alma (Perfect Simple Wh-)",
    tr: "Amcan bugün köy pazarından kaç tane tatlı sarı kavun satın aldı?",
    ua: "Скі́льки соло́дких жо́втих динь твій дя́дько купи́в на сільсько́му ри́нку сього́дні?",
    uaPron: "SKİLkı soLODkıh JOVtıh dın tviy DYADko kuPIV na silSKOmu RINku syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many sweet yellow melons has your uncle been buying at the village market today?",
        pron: "hau MEni sviit YElou MElınz hez yor ANkıl biin BAYing et dı Vİlıc MAARkıt tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has your uncle bought') kullanılır."
      },
      {
        en: "How many sweet yellow melons has your uncle bought at the village market today?",
        pron: "hau MEni sviit YElou MElınz hez yor ANkıl boot et dı Vİlıc MAARkıt tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long sweet yellow melons has your uncle bought at the village market today?",
        pron: "hau long sviit YElou MElınz hez yor ANkıl boot et dı Vİlıc MAARkıt tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('sweet yellow melons') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many sweet yellow melons your uncle has bought at the village market today?",
        pron: "hau MEni sviit YElou MElınz yor ANkıl hez boot et dı Vİlıc MAARkıt tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('your uncle') önce gelmelidir."
      },
      {
        en: "How many sweet yellow melons have your uncle bought at the village market today?",
        pron: "hau MEni sviit YElou MElınz hev yor ANkıl boot et dı Vİlıc MAARkıt tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'your uncle' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfakta Ceviz Kırma ve Pasta Hazırlığı (Perfect Continuous)",
    tr: "Büyükannem yirmi dakikadır ahşap masada taze ceviz kırıyor.",
    ua: "Моя́ бабу́ся ко́ле сві́жі волоські́ горі́хи за дерев'я́ним столо́м вже два́дцять хвили́н.",
    uaPron: "moYA baBUsya KOle SVİji voLOSki hoRİhı za derevYAnım stoLOM vje DVADtsyat hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "My grandmother is cracking fresh walnuts at the wooden table for twenty minutes.",
        pron: "may GRENDmadır iz KREking freş VOOLnats et dı VUdın TEYbıl for TVENti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for twenty minutes' (yirmi dakikadır) süre ifadesi varken 'is cracking' değil 'has been cracking' kullanılır."
      },
      {
        en: "My grandmother has cracking fresh walnuts at the wooden table for twenty minutes.",
        pron: "may GRENDmadır hez KREking freş VOOLnats et dı VUdın TEYbıl for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "My grandmother have been cracking fresh walnuts at the wooden table for twenty minutes.",
        pron: "may GRENDmadır hev biin KREking freş VOOLnats et dı VUdın TEYbıl for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My grandmother' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My grandmother has cracked fresh walnuts at the wooden table for twenty minutes.",
        pron: "may GRENDmadır hez krekt freş VOOLnats et dı VUdın TEYbıl for TVENti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen masada devam eden ceviz kırma sürecini vurgularken Perfect Continuous ('has been cracking') tercih edilir."
      },
      {
        en: "My grandmother has been cracking fresh walnuts at the wooden table for twenty minutes.",
        pron: "may GRENDmadır hez biin KREking freş VOOLnats et dı VUdın TEYbıl for TVENti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for twenty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for twenty minutes') of an action.",
    expUA: "Для підкреслення тривалості дії ('for twenty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım Çantası ve Dürbün Sahipliği (Stative Verb 'have')",
    tr: "Park korucusu 2017 yılından beri gözetleme kulesinde bu güçlü dürbüne sahip.",
    ua: "Лісни́чий ма́є цей поту́жний біно́кль на оглядо́вій ве́жі з дві ти́сячі сімна́дцятого ро́ку.",
    uaPron: "lisNIçıy MAye tsey poTUJnıy biNOKl na ohlyaDOviy VEji z dvi TIsyaçi simNADtsyatoho ROku",
    correctIndex: 0,
    options: [
      {
        en: "The park ranger has had these strong binoculars in the watchtower since 2017.",
        pron: "dı paark REYNcır hez hed diiz strong bıNAkyulırz in dı VAÇtauır sins tuu TAUzınd sevınTİİN",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "The park ranger has been having these strong binoculars in the watchtower since 2017.",
        pron: "dı paark REYNcır hez biin HEving diiz strong bıNAkyulırz in dı VAÇtauır sins tuu TAUzınd sevınTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'have' fiili 'sahip olmak' anlamında durum fiilidir; 'since 2017' olsa bile '-ing' takısı almaz."
      },
      {
        en: "The park ranger is having these strong binoculars in the watchtower since 2017.",
        pron: "dı paark REYNcır iz HEving diiz strong bıNAkyulırz in dı VAÇtauır sins tuu TAUzınd sevınTİİN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since 2017' (2017'den beri) ifadesiyle Şimdiki Zaman ('is having') kullanılmaz."
      },
      {
        en: "The park ranger have had these strong binoculars in the watchtower since 2017.",
        pron: "dı paark REYNcır hev hed diiz strong bıNAkyulırz in dı VAÇtauır sins tuu TAUzınd sevınTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The park ranger' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The park ranger has have these strong binoculars in the watchtower since 2017.",
        pron: "dı paark REYNcır hez hev diiz strong bıNAkyulırz in dı VAÇtauır sins tuu TAUzınd sevınTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin 3. hali olan 'had' gelmelidir ('has had')."
      }
    ],
    expTR: "'Have' fiili sahiplik bildirdiğinde durum fiilidir ve '-ing' almaz. Tekil öznelerle Perfect Simple kalıbında 'has had' şeklinde kullanılır.",
    expEN: "When 'have' means possession, it is a stative verb and cannot take '-ing'. Use 'has had' with singular subjects.",
    expUA: "Коли 'have' означає володіння, це дієслово стану без '-ing'. Для однини у Perfect Simple вживається форма 'has had'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Göl Kenarında Balık Ağı Onarma Süresi (Perfect Continuous Wh-)",
    tr: "İki yaşlı balıkçı taş iskelede ne zamandır mavi ağlarını onarıyor?",
    ua: "Як до́вго дво́є лі́тніх риба́лок ла́годять свої́ си́ні сі́ті на ка́м'яній при́стані?",
    uaPron: "yak DOVho DVOye LİTnıh rıBAlok LAhodyat svoYİ Sİni Sİti na KAMyaniy PRIStani",
    correctIndex: 3,
    options: [
      {
        en: "How long are the two elderly fishermen mending their blue nets on the stone pier?",
        pron: "hau long aar dı tuu ELdırli Fİşırmın MENding deyr bluu nets on dı stoun piır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... mending' değil 'have ... been mending' kullanılır."
      },
      {
        en: "How long have the two elderly fishermen mending their blue nets on the stone pier?",
        pron: "hau long hev dı tuu ELdırli Fİşırmın MENding deyr bluu nets on dı stoun piır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the two elderly fishermen been mending')."
      },
      {
        en: "How long has the two elderly fishermen been mending their blue nets on the stone pier?",
        pron: "hau long hez dı tuu ELdırli Fİşırmın biin MENding deyr bluu nets on dı stoun piır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the two elderly fishermen' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How long have the two elderly fishermen been mending their blue nets on the stone pier?",
        pron: "hau long hev dı tuu ELdırli Fİşırmın biin MENding deyr bluu nets on dı stoun piır",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many have the two elderly fishermen mended their blue nets on the stone pier?",
        pron: "hau MEni hev dı tuu ELdırli Fİşırmın MENdıd deyr bluu nets on dı stoun piır",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Onarım süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Spor Salonunda Havlu Dağıtımı (Perfect Simple)",
    tr: "Spor salonu görevlisi bugün sabah saatlerinde üyelere sekiz temiz beyaz havlu verdi.",
    ua: "Працівни́к спортза́лу сього́дні вра́нці вида́в відві́дувачам ві́сім чи́стих бі́лих рушникі́в.",
    uaPron: "pratsivNIK sportZAlu syoHODni VRANtsi VIdav vidVİduvaçam Vİsim ÇIStıh Bİlıh ruşnıKİV",
    correctIndex: 2,
    options: [
      {
        en: "The gym attendant has been giving eight clean white towels to members this morning.",
        pron: "dı cim ıTENdınt hez biin Gİving eyt kliin vayt TAUılz tu MEMbırz dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'eight clean white towels' (sekiz temiz beyaz havlu) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The gym attendant have given eight clean white towels to members this morning.",
        pron: "dı cim ıTENdınt hev Gİvın eyt kliin vayt TAUılz tu MEMbırz dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The gym attendant' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The gym attendant has given eight clean white towels to members this morning.",
        pron: "dı cim ıTENdınt hez Gİvın eyt kliin vayt TAUılz tu MEMbırz dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The gym attendant is giving eight clean white towels to members this morning.",
        pron: "dı cim ıTENdınt iz Gİving eyt kliin vayt TAUılz tu MEMbırz dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Dağıtım tamamlanmış ve net bir adet ('sekiz havlu') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The gym attendant has gave eight clean white towels to members this morning.",
        pron: "dı cim ıTENdınt hez geyv eyt kliin vayt TAUılz tu MEMbırz dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin 2. hali ('gave') değil 3. hali ('given') gelmelidir (give - gave - given)."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('eight clean white towels') bildirildiğinde eylemin sonucu vurgulanır ve 'give' fiilinin 3. hali olan 'has given' kullanılır.",
    expEN: "When an exact completed number ('eight clean white towels') is stated, focus on the result using 'has given' (V3 of 'give').",
    expUA: "Коли вказано точну завершену кількість ('eight clean white towels'), акцент робиться на результаті, тому вживається третя форма дієслова 'has given'."
  },
/* ==========================================================================
     A1 PART 18 (SORULAR: 157 - 166) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Cam Atölyesinde Şekillendirme (Perfect Continuous)",
    tr: "Genç zanaatkar kırk beş dakikadır sıcak atölyede ince cam vazoyu şekillendiriyor.",
    ua: "Молоди́й майсте́р форму́є то́нку скляну́ ва́зу в гаря́чій майсте́рні вже со́рок п'ять хвили́н.",
    uaPron: "moloDIY MAYster forMUye TONku sklyaNU VAzu v haRYAçiy maySTERni vje SOrok pyat hvıLIN",
    correctIndex: 3,
    options: [
      {
        en: "The young artisan is shaping the thin glass vase in the warm studio for forty-five minutes.",
        pron: "dı yang AARtızın iz ŞEYping dı θin gles veys in dı voorm STUUdiou for FOORti fayv Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for forty-five minutes' (kırk beş dakikadır) süre ifadesi varken 'is shaping' değil 'has been shaping' kullanılır."
      },
      {
        en: "The young artisan has shaping the thin glass vase in the warm studio for forty-five minutes.",
        pron: "dı yang AARtızın hez ŞEYping dı θin gles veys in dı voorm STUUdiou for FOORti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "The young artisan have been shaping the thin glass vase in the warm studio for forty-five minutes.",
        pron: "dı yang AARtızın hev biin ŞEYping dı θin gles veys in dı voorm STUUdiou for FOORti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young artisan' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young artisan has been shaping the thin glass vase in the warm studio for forty-five minutes.",
        pron: "dı yang AARtızın hez biin ŞEYping dı θin gles veys in dı voorm STUUdiou for FOORti fayv Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young artisan has shaped the thin glass vase in the warm studio for forty-five minutes.",
        pron: "dı yang AARtızın hez şeypt dı θin gles veys in dı voorm STUUdiou for FOORti fayv Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen atölyede devam eden şekillendirme sürecini vurgulamak için Perfect Continuous ('has been shaping') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for forty-five minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for forty-five minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for forty-five minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım ve Şehir Bağlılığı (Stative Verb 'love')",
    tr: "Daniel ve kuzeni geçen yazdan beri sahildeki bu küçük taş deniz fenerini çok seviyorlar.",
    ua: "Да́ніель і його́ двою́рідний брат ду́же лю́блять цей мале́нький ка́м'яний мая́к на бе́резі з мину́лого лі́та.",
    uaPron: "daNİEL i yoHO dvoYURidnıy brat DUje LYUBlyat tsey maLENkıy KAMyanıy maYAK na BErezi z mıNUloho Lİta",
    correctIndex: 1,
    options: [
      {
        en: "Daniel and his cousin have been loving this small stone lighthouse on the coast since last summer.",
        pron: "DENyıl end hiz KAzın hev biin LAving dis smool stoun LAYThaus on dı koust sins lest SAmır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'love' (sevmek) bir duygu/durum fiilidir; cümlede 'since' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Daniel and his cousin have loved this small stone lighthouse on the coast since last summer.",
        pron: "DENyıl end hiz KAzın hev lavd dis smool stoun LAYThaus on dı koust sins lest SAmır",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "Daniel and his cousin are loving this small stone lighthouse on the coast since last summer.",
        pron: "DENyıl end hiz KAzın aar LAving dis smool stoun LAYThaus on dı koust sins lest SAmır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since' ile Şimdiki Zaman kullanılmaz hem de 'love' fiiline '-ing' eklenmez."
      },
      {
        en: "Daniel and his cousin has loved this small stone lighthouse on the coast since last summer.",
        pron: "DENyıl end hiz KAzın hez lavd dis smool stoun LAYThaus on dı koust sins lest SAmır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Daniel and his cousin' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Daniel and his cousin love this small stone lighthouse on the coast since last summer.",
        pron: "DENyıl end hiz KAzın lav dis smool stoun LAYThaus on dı koust sins lest SAmır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan sevgi süresi ('since last summer') Geniş Zamanla ('love') değil, Present Perfect ('have loved') ile anlatılır."
      }
    ],
    expTR: "'Love' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren duygular çoğul öznelerde 'have + V3 (loved)' ile ifade edilir.",
    expEN: "'Love' is a stative verb and cannot take '-ing'; express ongoing affection with 'since' using 'have + V3 (loved)' for plural subjects.",
    expUA: "'Love' є дієсловом стану і не приймає '-ing'; почуття, що тривають від минулого дотепер зі словом 'since', у множині виражаються через 'have + V3 (loved)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Göl Kenarında Kuş Gözlemi Süresi (Perfect Continuous Wh-)",
    tr: "Doğa fotoğrafçıları ahşap kulübede ne zamandır beyaz kuğuları bekliyorlar?",
    ua: "Як до́вго фото́графи приро́ди чека́ють на бі́лих ле́бедів у дерев'я́ній хати́нці?",
    uaPron: "yak DOVho foTOhrafı prıROdı çeKAyut na Bİlıh LEbediv u derevYAniy haTINtsi",
    correctIndex: 4,
    options: [
      {
        en: "How long are the nature photographers waiting for the white swans in the wooden cabin?",
        pron: "hau long aar dı NEYçır fıTAGrıfırz VEYting for dı vayt svanz in dı VUdın KEbın",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... waiting' değil 'have ... been waiting' kullanılır."
      },
      {
        en: "How long have the nature photographers waiting for the white swans in the wooden cabin?",
        pron: "hau long hev dı NEYçır fıTAGrıfırz VEYting for dı vayt svanz in dı VUdın KEbın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the nature photographers been waiting')."
      },
      {
        en: "How long has the nature photographers been waiting for the white swans in the wooden cabin?",
        pron: "hau long hez dı NEYçır fıTAGrıfırz biin VEYting for dı vayt svanz in dı VUdın KEbın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the nature photographers' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How many have the nature photographers waited for the white swans in the wooden cabin?",
        pron: "hau MEni hev dı NEYçır fıTAGrıfırz VEYtıd for dı vayt svanz in dı VUdın KEbın",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Bekleme süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      },
      {
        en: "How long have the nature photographers been waiting for the white swans in the wooden cabin?",
        pron: "hau long hev dı NEYçır fıTAGrıfırz biin VEYting for dı vayt svanz in dı VUdın KEbın",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Pastanede Börek Pişirme (Perfect Simple)",
    tr: "Genç aşçı bugün sabah kahvaltısı için dört tepsi peynirli börek pişirdi.",
    ua: "Молоди́й ку́хар сього́дні на сніда́нок спік чоти́ри де́ка си́рних пирогі́в.",
    uaPron: "moloDIY KUhar syoHODni na sniDAnok spik çoTIrı DEka SIRnıh pıroHİV",
    correctIndex: 0,
    options: [
      {
        en: "The young cook has baked four trays of cheese pastries for breakfast today.",
        pron: "dı yang kuk hez beykt foor treyz ov çiiz PEYstriiz for BREKfıst tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The young cook has been baking four trays of cheese pastries for breakfast today.",
        pron: "dı yang kuk hez biin BEYking foor treyz ov çiiz PEYstriiz for BREKfıst tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'four trays of cheese pastries' (dört tepsi peynirli börek) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The young cook have baked four trays of cheese pastries for breakfast today.",
        pron: "dı yang kuk hev beykt foor treyz ov çiiz PEYstriiz for BREKfıst tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young cook' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young cook is baking four trays of cheese pastries for breakfast today.",
        pron: "dı yang kuk iz BEYking foor treyz ov çiiz PEYstriiz for BREKfıst tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Pişirme tamamlanmış ve net bir adet ('dört tepsi börek') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The young cook has bake four trays of cheese pastries for breakfast today.",
        pron: "dı yang kuk hez beyk foor treyz ov çiiz PEYstriiz for BREKfıst tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('bake') değil 3. hali ('baked') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('four trays of cheese pastries') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (baked)' kullanılır.",
    expEN: "When an exact completed number ('four trays of cheese pastries') is stated, focus on the result using 'has + V3 (baked)'.",
    expUA: "Коли вказано точну завершену кількість ('four trays of cheese pastries'), акцент робиться на результаті, тому вживається 'has + V3 (baked)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Kütüphanede Eski Gazeteleri İnceleme (Perfect Continuous)",
    tr: "İki tarih öğrencisi saat ikiden beri okuma salonunda eski gazeteleri okuyor.",
    ua: "Дво́є студе́нтів-істо́риків чита́ють старі́ газе́ти в чита́льній за́лі з друго́ї годи́ни.",
    uaPron: "DVOye stuDENtiv-isTOrıkiv çıTAyut staRİ haZEtı v çıTALniy ZAli z DRUhoyi hoDInı",
    correctIndex: 2,
    options: [
      {
        en: "Two history students are reading old newspapers in the reading room since two o'clock.",
        pron: "tuu HİStri STUUdınts aar Rİİding ould NYUUSpeypırz in dı Rİİding ruum sins tuu ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since two o'clock' (saat ikiden beri) başlangıç noktası verildiğinde 'are reading' değil 'have been reading' kullanılır."
      },
      {
        en: "Two history students have reading old newspapers in the reading room since two o'clock.",
        pron: "tuu HİStri STUUdınts hev Rİİding ould NYUUSpeypırz in dı Rİİding ruum sins tuu ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Two history students have been reading old newspapers in the reading room since two o'clock.",
        pron: "tuu HİStri STUUdınts hev biin Rİİding ould NYUUSpeypırz in dı Rİİding ruum sins tuu ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Two history students has been reading old newspapers in the reading room since two o'clock.",
        pron: "tuu HİStri STUUdınts hez biin Rİİding ould NYUUSpeypırz in dı Rİİding ruum sins tuu ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Two history students' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Two history students have read old newspapers in the reading room since two o'clock.",
        pron: "tuu HİStri STUUdınts hev red ould NYUUSpeypırz in dı Rİİding ruum sins tuu ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen salonda devam eden okuma sürecini vurgularken Perfect Continuous ('have been reading') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since two o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since two o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since two o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Bahçe Kulübesinde Fidan Dikimi (Perfect Simple Wh-)",
    tr: "Bahçıvan bugün arka bahçedeki uzun duvarın yanına kaç tane genç zeytin ağacı dikti?",
    ua: "Скі́льки молоди́х оли́вкових дере́в садівни́к посади́в бі́ля довгої стіни́ на за́дньому дворі́ сього́дні?",
    uaPron: "SKİLkı moloDIH oLIVkovıh deREV sadivNIK posaDIV Bİlya DOVhoyi stiNI na ZADnyomu dvoRİ syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many young olive trees has the gardener been planting next to the long wall today?",
        pron: "hau MEni yang Alıv triiz hez dı GAARdınır biin PLENting nekst tu dı long vool tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has the gardener planted') kullanılır."
      },
      {
        en: "How many young olive trees has the gardener planted next to the long wall today?",
        pron: "hau MEni yang Alıv triiz hez dı GAARdınır PLENtıd nekst tu dı long vool tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long young olive trees has the gardener planted next to the long wall today?",
        pron: "hau long yang Alıv triiz hez dı GAARdınır PLENtıd nekst tu dı long vool tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('young olive trees') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many young olive trees the gardener has planted next to the long wall today?",
        pron: "hau MEni yang Alıv triiz dı GAARdınır hez PLENtıd nekst tu dı long vool tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('the gardener') önce gelmelidir."
      },
      {
        en: "How many young olive trees have the gardener planted next to the long wall today?",
        pron: "hau MEni yang Alıv triiz hev dı GAARdınır PLENtıd nekst tu dı long vool tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the gardener' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfakta Taze Meyve Doğrama (Perfect Continuous)",
    tr: "Büyükannem yirmi dakikadır beyaz tabağa tatlı kırmızı çilekleri doğruyor.",
    ua: "Моя́ бабу́ся наріза́є соло́дку черво́ну полуни́цю на бі́лу тарі́лку вже два́дцять хвили́н.",
    uaPron: "moYA baBUsya nariZAye soLODku çerVOnu poluNItsyu na Bİlu taRİLku vje DVADtsyat hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "My grandmother is slicing the sweet red strawberries onto the white plate for twenty minutes.",
        pron: "may GRENDmadır iz SLAYsing dı sviit red STROOberiiz ONtu dı vayt pleyt for TVENti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for twenty minutes' (yirmi dakikadır) süre ifadesi varken 'is slicing' değil 'has been slicing' kullanılır."
      },
      {
        en: "My grandmother has slicing the sweet red strawberries onto the white plate for twenty minutes.",
        pron: "may GRENDmadır hez SLAYsing dı sviit red STROOberiiz ONtu dı vayt pleyt for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "My grandmother have been slicing the sweet red strawberries onto the white plate for twenty minutes.",
        pron: "may GRENDmadır hev biin SLAYsing dı sviit red STROOberiiz ONtu dı vayt pleyt for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My grandmother' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My grandmother has sliced the sweet red strawberries onto the white plate for twenty minutes.",
        pron: "may GRENDmadır hez slayst dı sviit red STROOberiiz ONtu dı vayt pleyt for TVENti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen mutfakta devam eden dilimleme sürecini vurgularken Perfect Continuous ('has been slicing') tercih edilir."
      },
      {
        en: "My grandmother has been slicing the sweet red strawberries onto the white plate for twenty minutes.",
        pron: "may GRENDmadır hez biin SLAYsing dı sviit red STROOberiiz ONtu dı vayt pleyt for TVENti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for twenty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for twenty minutes') of an action.",
    expUA: "Для підкреслення тривалості дії ('for twenty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Müzik Aleti Sahipliği (Stative Verb 'own')",
    tr: "Müzik öğretmenim 2014 yılından beri evinde bu eski kahverengi çelloya sahip.",
    ua: "Мій вчи́тель му́зики володі́є ціє́ю старо́ю кори́чневою віолонче́ллю вдо́ма з дві ти́сячі чотирна́дцятого ро́ку.",
    uaPron: "miy VÇItel MUzıkı voloDİye tsiYEyu staROyu koRIÇnevoyu violonÇELlyu VDOma z dvi TIsyaçi çotırNADtsyatoho ROku",
    correctIndex: 0,
    options: [
      {
        en: "My music teacher has owned this old brown cello at home since 2014.",
        pron: "may MYUUzik Tİİçır hez ound dis ould braun ÇElou et houm sins tuu TAUzınd foorTİİN",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "My music teacher has been owning this old brown cello at home since 2014.",
        pron: "may MYUUzik Tİİçır hez biin OUning dis ould braun ÇElou et houm sins tuu TAUzınd foorTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'own' (sahip olmak) bir durum fiilidir; cümlede 'since 2014' olsa bile '-ing' takısı almaz."
      },
      {
        en: "My music teacher is owning this old brown cello at home since 2014.",
        pron: "may MYUUzik Tİİçır iz OUning dis ould braun ÇElou et houm sins tuu TAUzınd foorTİİN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since 2014' ile Şimdiki Zaman kullanılmaz hem de 'own' fiiline '-ing' eklenmez."
      },
      {
        en: "My music teacher have owned this old brown cello at home since 2014.",
        pron: "may MYUUzik Tİİçır hev ound dis ould braun ÇElou et houm sins tuu TAUzınd foorTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My music teacher' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "My music teacher owns this old brown cello at home since 2014.",
        pron: "may MYUUzik Tİİçır ounz dis ould braun ÇElou et houm sins tuu TAUzınd foorTİİN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan sahiplik süresi ('since 2014') Geniş Zamanla ('owns') değil, Present Perfect ('has owned') ile anlatılır."
      }
    ],
    expTR: "'Own' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren sahiplik tekil öznelerde 'has + V3 (owned)' ile kurulur.",
    expEN: "'Own' is a stative verb and cannot take '-ing'; express ongoing ownership with 'since' using 'has + V3 (owned)'.",
    expUA: "'Own' є дієсловом стану і не приймає '-ing'; володіння, що триває від минулого дотепер зі словом 'since', в однині виражається через 'has + V3 (owned)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Sahil Yürüyüş Yolu Temizliği Süresi (Perfect Continuous Wh-)",
    tr: "Park görevlileri sabah altından beri taş yürüyüş yolunu ne zamandır süpürüyorlar?",
    ua: "Як до́вго праці́вники па́рку підміта́ють ка́м'яну пішохі́дну дорі́жку з шо́стої ра́нку?",
    uaPron: "yak DOVho praTSİVnıkı PARku pidmiTAyut KAMyanu pişoHİDnu doRİJku z ŞOStoyi RANku",
    correctIndex: 3,
    options: [
      {
        en: "How long are the park workers sweeping the stone walking path since six in the morning?",
        pron: "hau long aar dı paark VÖRkırz SVİİping dı stoun VOOking peθ sins siks in dı MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... sweeping' değil 'have ... been sweeping' kullanılır."
      },
      {
        en: "How long have the park workers sweeping the stone walking path since six in the morning?",
        pron: "hau long hev dı paark VÖRkırz SVİİping dı stoun VOOking peθ sins siks in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the park workers been sweeping')."
      },
      {
        en: "How long has the park workers been sweeping the stone walking path since six in the morning?",
        pron: "hau long hez dı paark VÖRkırz biin SVİİping dı stoun VOOking peθ sins siks in dı MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the park workers' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How long have the park workers been sweeping the stone walking path since six in the morning?",
        pron: "hau long hev dı paark VÖRkırz biin SVİİping dı stoun VOOking peθ sins siks in dı MOORning",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many have the park workers swept the stone walking path since six in the morning?",
        pron: "hau MEni hev dı paark VÖRkırz svept dı stoun VOOking peθ sins siks in dı MOORning",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Temizlik süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Okul Kantininde Sandviç Satışı (Perfect Simple)",
    tr: "Kantin görevlisi bugün öğle arasında öğrencilere dokuz sıcak tost sattı.",
    ua: "Працівни́к їда́льні сього́дні під час обі́дньої пере́рви прода́в у́чням де́в'ять гаря́чих то́стів.",
    uaPron: "pratsivNIK yiDALni syoHODni pid ças oBİDnoyi peRERvı proDAV UÇnyam DEvyat haRYAçıh TOStiv",
    correctIndex: 2,
    options: [
      {
        en: "The canteen worker has been selling nine hot toasts to students during the lunch break today.",
        pron: "dı kenTİİN VÖRkır hez biin SEling nayn hat tousts tu STUUdınts DYUring dı lanç breyk tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'nine hot toasts' (dokuz sıcak tost) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The canteen worker have sold nine hot toasts to students during the lunch break today.",
        pron: "dı kenTİİN VÖRkır hev sould nayn hat tousts tu STUUdınts DYUring dı lanç breyk tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The canteen worker' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The canteen worker has sold nine hot toasts to students during the lunch break today.",
        pron: "dı kenTİİN VÖRkır hez sould nayn hat tousts tu STUUdınts DYUring dı lanç breyk tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The canteen worker is selling nine hot toasts to students during the lunch break today.",
        pron: "dı kenTİİN VÖRkır iz SEling nayn hat tousts tu STUUdınts DYUring dı lanç breyk tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Satış tamamlanmış ve net bir adet ('dokuz sıcak tost') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The canteen worker has sell nine hot toasts to students during the lunch break today.",
        pron: "dı kenTİİN VÖRkır hez sel nayn hat tousts tu STUUdınts DYUring dı lanç breyk tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('sell') değil 3. hali ('sold') gelmelidir (sell - sold - sold)."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('nine hot toasts') bildirildiğinde eylemin sonucu vurgulanır ve 'sell' fiilinin 3. hali olan 'has sold' kullanılır.",
    expEN: "When an exact completed number ('nine hot toasts') is stated, focus on the result using 'has sold' (V3 of 'sell').",
    expUA: "Коли вказано точну завершену кількість ('nine hot toasts'), акцент робиться на результаті, тому вживається третя форма дієслова 'has sold'."
  },
/* ==========================================================================
     A1 PART 19 (SORULAR: 167 - 176) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Cam Sera İçinde Fide Dikimi (Perfect Continuous)",
    tr: "Genç bahçıvan kırk dakikadır güneşli bahçede küçük fesleğen fideleri dikiyor.",
    ua: "Молоди́й садівни́к са́дить мале́ньку розса́ду бази́ліку в со́нячному саду́ вже со́рок хвили́н.",
    uaPron: "moloDIY sadivNIK SAdıt maLENku rozSAdu baZİliku v SOnyaçnomu saDU vje SOrok hvıLIN",
    correctIndex: 1,
    options: [
      {
        en: "The young gardener is planting small basil seedlings in the sunny garden for forty minutes.",
        pron: "dı yang GAARdınır iz PLENting smool BEYzıl SİİDlingz in dı SAni GAArdın for FOORti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for forty minutes' (kırk dakikadır) süre ifadesi varken 'is planting' değil 'has been planting' kullanılır."
      },
      {
        en: "The young gardener has been planting small basil seedlings in the sunny garden for forty minutes.",
        pron: "dı yang GAARdınır hez biin PLENting smool BEYzıl SİİDlingz in dı SAni GAArdın for FOORti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young gardener has planting small basil seedlings in the sunny garden for forty minutes.",
        pron: "dı yang GAARdınır hez PLENting smool BEYzıl SİİDlingz in dı SAni GAArdın for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "The young gardener have been planting small basil seedlings in the sunny garden for forty minutes.",
        pron: "dı yang GAARdınır hev biin PLENting smool BEYzıl SİİDlingz in dı SAni GAArdın for FOORti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young gardener' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young gardener has planted small basil seedlings in the sunny garden for forty minutes.",
        pron: "dı yang GAARdınır hez PLENtıd smool BEYzıl SİİDlingz in dı SAni GAArdın for FOORti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen bahçede devam eden dikim sürecini vurgulamak için Perfect Continuous ('has been planting') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for forty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for forty minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for forty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım ve Kulüp Bağlılığı (Stative Verb 'belong to')",
    tr: "Arthur ve kuzeni geçen kıştan beri şehir bisiklet kulübüne üyeler (aitler).",
    ua: "А́ртур і його́ двою́рідний брат нале́жать до місько́го велоклу́бу з мину́лої зими́.",
    uaPron: "ARtur i yoHO dvoYURidnıy brat naLEjat do misKOho veloKLUbu z mıNUloyi zıMI",
    correctIndex: 4,
    options: [
      {
        en: "Arthur and his cousin have been belonging to the city cycling club since last winter.",
        pron: "AARθır end hiz KAzın hev biin biLONging tu dı Sİti SAYkling klab sins lest VİNtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'belong to' (ait olmak / üye olmak) bir durum fiilidir; cümlede 'since last winter' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Arthur and his cousin are belonging to the city cycling club since last winter.",
        pron: "AARθır end hiz KAzın aar biLONging tu dı Sİti SAYkling klab sins lest VİNtır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since last winter' ile Şimdiki Zaman kullanılmaz hem de 'belong' fiiline '-ing' eklenmez."
      },
      {
        en: "Arthur and his cousin has belonged to the city cycling club since last winter.",
        pron: "AARθır end hiz KAzın hez biLONGD tu dı Sİti SAYkling klab sins lest VİNtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Arthur and his cousin' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Arthur and his cousin belong to the city cycling club since last winter.",
        pron: "AARθır end hiz KAzın biLONG tu dı Sİti SAYkling klab sins lest VİNtır",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan üyelik süresi ('since last winter') Geniş Zamanla ('belong') değil, Present Perfect ('have belonged') ile anlatılır."
      },
      {
        en: "Arthur and his cousin have belonged to the city cycling club since last winter.",
        pron: "AARθır end hiz KAzın hev biLONGD tu dı Sİti SAYkling klab sins lest VİNtır",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      }
    ],
    expTR: "'Belong to' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren kulüp üyeliği çoğul öznelerde 'have + V3 (belonged)' ile kurulur.",
    expEN: "'Belong to' is a stative verb and cannot take '-ing'; express ongoing club membership with 'since' using 'have + V3 (belonged)'.",
    expUA: "'Belong to' є дієсловом стану і не приймає '-ing'; членство в клубі зі словом 'since' у множині виражається через 'have + V3 (belonged)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Gemi Güvertesinde Balık Tutma Süresi (Perfect Continuous Wh-)",
    tr: "İki arkadaş ahşap köprüde ne zamandır küçük gümüş balıkları yakalamaya çalışıyor?",
    ua: "Як до́вго дво́є дру́зів намага́ються впійма́ти мале́ньких срі́бних ри́бок на дерев'я́ному мосту́?",
    uaPron: "yak DOVho DVOye DRUziv namaHAyutsya vpiyMAtı maLENkıh SRİBnıh RIbok na derevYAnomu moSTU",
    correctIndex: 0,
    options: [
      {
        en: "How long have the two friends been trying to catch small silver fish on the wooden bridge?",
        pron: "hau long hev dı tuu frendz biin TRAYing tu keç smool SİLvır fiş on dı VUdın bric",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long are the two friends trying to catch small silver fish on the wooden bridge?",
        pron: "hau long aar dı tuu frendz TRAYing tu keç smool SİLvır fiş on dı VUdın bric",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... trying' değil 'have ... been trying' kullanılır."
      },
      {
        en: "How long have the two friends trying to catch small silver fish on the wooden bridge?",
        pron: "hau long hev dı tuu frendz TRAYing tu keç smool SİLvır fiş on dı VUdın bric",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the two friends been trying')."
      },
      {
        en: "How long has the two friends been trying to catch small silver fish on the wooden bridge?",
        pron: "hau long hez dı tuu frendz biin TRAYing tu keç smool SİLvır fiş on dı VUdın bric",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the two friends' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How many have the two friends tried to catch small silver fish on the wooden bridge?",
        pron: "hau MEni hev dı tuu frendz trayd tu keç smool SİLvır fiş on dı VUdın bric",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Devam eden eylem süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Pastanede Muffin Süsleme (Perfect Simple)",
    tr: "Genç pastacı bugün sabah saatlerinde altı vanilyalı keki taze yaban mersiniyle süsledi.",
    ua: "Молода́ конди́терка сього́дні вра́нці прикра́сила шість вані́льних кексів сві́жою чорни́цею.",
    uaPron: "moloDA konDIterka syoHODni VRANtsi prıKRAsıla şist vaNİLnıh KEKsiv SVİjoyu çorNItseyu",
    correctIndex: 3,
    options: [
      {
        en: "The young baker has been decorating six vanilla muffins with fresh blueberries this morning.",
        pron: "dı yang BEYkır hez biin DEkıreyting siks vıNİlı MAfınz vid freş BLUUberiiz dis MOORning",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'six vanilla muffins' (altı vanilyalı kek) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The young baker have decorated six vanilla muffins with fresh blueberries this morning.",
        pron: "dı yang BEYkır hev DEkıreytıd siks vıNİlı MAfınz vid freş BLUUberiiz dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young baker' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young baker is decorating six vanilla muffins with fresh blueberries this morning.",
        pron: "dı yang BEYkır iz DEkıreyting siks vıNİlı MAfınz vid freş BLUUberiiz dis MOORning",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Süsleme tamamlanmış ve net bir adet ('altı kek') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The young baker has decorated six vanilla muffins with fresh blueberries this morning.",
        pron: "dı yang BEYkır hez DEkıreytıd siks vıNİlı MAfınz vid freş BLUUberiiz dis MOORning",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The young baker has decorate six vanilla muffins with fresh blueberries this morning.",
        pron: "dı yang BEYkır hez DEkıreyt siks vıNİlı MAfınz vid freş BLUUberiiz dis MOORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('decorate') değil 3. hali ('decorated') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('six vanilla muffins') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (decorated)' kullanılır.",
    expEN: "When an exact completed number ('six vanilla muffins') is stated, focus on the result using 'has + V3 (decorated)'.",
    expUA: "Коли вказано точну завершену кількість ('six vanilla muffins'), акцент робиться на результаті, тому вживається 'has + V3 (decorated)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Kütüphanede Çizim Defteri Boyama (Perfect Continuous)",
    tr: "İki sanat öğrencisi saat birden beri geniş masada suluboya resim yapıyor.",
    ua: "Дво́є студе́нтів-худо́жників малю́ють акваре́ллю за широ́ким столо́м з пе́ршої годи́ни.",
    uaPron: "DVOye stuDENtiv-huDOJnıkiv maLYUyut akvaRELlyu za şıROkım stoLOM z PERşoyi hoDInı",
    correctIndex: 2,
    options: [
      {
        en: "Two art students are painting with watercolors at the wide table since one o'clock.",
        pron: "tuu aart STUUdınts aar PEYNting vid VOtırkalırz et dı vayd TEYbıl sins van ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since one o'clock' (saat birden beri) başlangıç noktası verildiğinde 'are painting' değil 'have been painting' kullanılır."
      },
      {
        en: "Two art students have painting with watercolors at the wide table since one o'clock.",
        pron: "tuu aart STUUdınts hev PEYNting vid VOtırkalırz et dı vayd TEYbıl sins van ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "Two art students have been painting with watercolors at the wide table since one o'clock.",
        pron: "tuu aart STUUdınts hev biin PEYNting vid VOtırkalırz et dı vayd TEYbıl sins van ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "Two art students has been painting with watercolors at the wide table since one o'clock.",
        pron: "tuu aart STUUdınts hez biin PEYNting vid VOtırkalırz et dı vayd TEYbıl sins van ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Two art students' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Two art students have painted with watercolors at the wide table since one o'clock.",
        pron: "tuu aart STUUdınts hev PEYNtıd vid VOtırkalırz et dı vayd TEYbıl sins van ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen masada devam eden boyama sürecini vurgularken Perfect Continuous ('have been painting') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since one o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since one o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since one o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Postanede Mektup Pulu Satın Alma (Perfect Simple Wh-)",
    tr: "Ruby bugün şehir postanesinden kaç tane hatıra pulu satın aldı?",
    ua: "Скі́льки сувені́рних ма́рок Ру́бі купи́ла на місько́му пошта́мті сього́дні?",
    uaPron: "SKİLkı suveNİRnıh MArok RUbi kuPIla na misKOmu poşTAMti syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many souvenir stamps has Ruby been buying at the city post office today?",
        pron: "hau MEni suuvıNİİR stemps hez RUUbi biin BAYing et dı Sİti poust Ofis tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has Ruby bought') kullanılır."
      },
      {
        en: "How many souvenir stamps has Ruby bought at the city post office today?",
        pron: "hau MEni suuvıNİİR stemps hez RUUbi boot et dı Sİti poust Ofis tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long souvenir stamps has Ruby bought at the city post office today?",
        pron: "hau long suuvıNİİR stemps hez RUUbi boot et dı Sİti poust Ofis tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('souvenir stamps') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many souvenir stamps Ruby has bought at the city post office today?",
        pron: "hau MEni suuvıNİİR stemps RUUbi hez boot et dı Sİti poust Ofis tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('Ruby') önce gelmelidir."
      },
      {
        en: "How many souvenir stamps have Ruby bought at the city post office today?",
        pron: "hau MEni suuvıNİİR stemps hev RUUbi boot et dı Sİti poust Ofis tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Ruby' tekil özne ('she') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Mutfakta Limon Dilimleme (Perfect Continuous)",
    tr: "Genç garson yirmi dakikadır tezgahın arkasında taze sarı limonları dilimliyor.",
    ua: "Молоди́й офіціа́нт наріза́є сві́жі жо́вті лимо́ни за сті́йкою вже два́дцять хвили́н.",
    uaPron: "moloDIY ofitsiANT nariZAye SVİji JOVti lıMOnı za STİYkoyu vje DVADtsyat hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "The young waiter is slicing fresh yellow lemons behind the counter for twenty minutes.",
        pron: "dı yang VEYtır iz SLAYsing freş YElou LEmınz biHAYND dı KAUNtır for TVENti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for twenty minutes' (yirmi dakikadır) süre ifadesi varken 'is slicing' değil 'has been slicing' kullanılır."
      },
      {
        en: "The young waiter has slicing fresh yellow lemons behind the counter for twenty minutes.",
        pron: "dı yang VEYtır hez SLAYsing freş YElou LEmınz biHAYND dı KAUNtır for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The young waiter have been slicing fresh yellow lemons behind the counter for twenty minutes.",
        pron: "dı yang VEYtır hev biin SLAYsing freş YElou LEmınz biHAYND dı KAUNtır for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young waiter' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young waiter has sliced fresh yellow lemons behind the counter for twenty minutes.",
        pron: "dı yang VEYtır hez slayst freş YElou LEmınz biHAYND dı KAUNtır for TVENti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen tezgah arkasında devam eden dilimleme sürecini vurgularken Perfect Continuous ('has been slicing') tercih edilir."
      },
      {
        en: "The young waiter has been slicing fresh yellow lemons behind the counter for twenty minutes.",
        pron: "dı yang VEYtır hez biin SLAYsing freş YElou LEmınz biHAYND dı KAUNtır for TVENti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for twenty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for twenty minutes') of an action.",
    expUA: "Для підкреслення тривалості дії ('for twenty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Ev ve Bahçe İsteği (Stative Verb 'want')",
    tr: "Amcam ve teyzem geçen sonbahardan beri göl kenarında küçük ahşap bir kulübe istiyorlar.",
    ua: "Мій дя́дько та ті́тка хо́чуть мале́ньку дерев'я́ну хати́нку бі́ля о́зера з мину́лої о́сені.",
    uaPron: "miy DYADko ta TİTka HOçut maLENku derevYAnu haTINku Bİlya Ozera z mıNUloyi Oseni",
    correctIndex: 0,
    options: [
      {
        en: "My uncle and aunt have wanted a small wooden cabin by the lake since last autumn.",
        pron: "may ANkıl end ent hev VANtıd ı smool VUdın KEbın bay dı leyk sins lest OOtım",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "My uncle and aunt have been wanting a small wooden cabin by the lake since last autumn.",
        pron: "may ANkıl end ent hev biin VANting ı smool VUdın KEbın bay dı leyk sins lest OOtım",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'want' (istemek) bir durum fiilidir; cümlede 'since last autumn' olsa bile '-ing' takısı almaz."
      },
      {
        en: "My uncle and aunt are wanting a small wooden cabin by the lake since last autumn.",
        pron: "may ANkıl end ent aar VANting ı smool VUdın KEbın bay dı leyk sins lest OOtım",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since last autumn' ile Şimdiki Zaman kullanılmaz hem de 'want' fiiline '-ing' eklenmez."
      },
      {
        en: "My uncle and aunt has wanted a small wooden cabin by the lake since last autumn.",
        pron: "may ANkıl end ent hez VANtıd ı smool VUdın KEbın bay dı leyk sins lest OOtım",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'My uncle and aunt' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "My uncle and aunt want a small wooden cabin by the lake since last autumn.",
        pron: "may ANkıl end ent vant ı smool VUdın KEbın bay dı leyk sins lest OOtım",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan istek süresi ('since last autumn') Geniş Zamanla ('want') değil, Present Perfect ('have wanted') ile anlatılır."
      }
    ],
    expTR: "'Want' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren istekler çoğul öznelerde 'have + V3 (wanted)' ile kurulur.",
    expEN: "'Want' is a stative verb and cannot take '-ing'; express ongoing wishes with 'since' using 'have + V3 (wanted)' for plural subjects.",
    expUA: "'Want' є дієсловом стану і не приймає '-ing'; бажання, що тривають від минулого дотепер зі словом 'since', у множині виражаються через 'have + V3 (wanted)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Parkta Kayak Pisti Hazırlığı Süresi (Perfect Continuous Wh-)",
    tr: "Bakım ekibi dağ yamacında ne zamandır yeni kayak pistini düzeltiyor?",
    ua: "Як до́вго обслуго́вуюча брига́да вирівню́є нову́ ли́жну тра́су на гірсько́му схи́лі?",
    uaPron: "yak DOVho obsluHOvuyuça brıHAda vıRİVnyuye noVU LIJnu TRAsu na hirsKOmu SHıli",
    correctIndex: 3,
    options: [
      {
        en: "How long is the maintenance crew smoothing the new ski slope on the mountain side?",
        pron: "hau long iz dı MEYNtınıns kruu SMUUding dı nyuu skii sloup on dı MAUNtın sayd",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'is ... smoothing' değil 'has ... been smoothing' kullanılır."
      },
      {
        en: "How long has the maintenance crew smoothing the new ski slope on the mountain side?",
        pron: "hau long hez dı MEYNtınıns kruu SMUUding dı nyuu skii sloup on dı MAUNtın sayd",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('has the maintenance crew been smoothing')."
      },
      {
        en: "How long have the maintenance crew been smoothing the new ski slope on the mountain side?",
        pron: "hau long hev dı MEYNtınıns kruu biin SMUUding dı nyuu skii sloup on dı MAUNtın sayd",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the maintenance crew' tekil bir topluluk öznesi ('it') olarak çekimlendiğinde 'have' değil 'has' kullanılır."
      },
      {
        en: "How long has the maintenance crew been smoothing the new ski slope on the mountain side?",
        pron: "hau long hez dı MEYNtınıns kruu biin SMUUding dı nyuu skii sloup on dı MAUNtın sayd",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many has the maintenance crew smoothed the new ski slope on the mountain side?",
        pron: "hau MEni hez dı MEYNtınıns kruu smuuvd dı nyuu skii sloup on dı MAUNtın sayd",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Çalışma süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve tekil topluluk öznelerinde 'How long + has + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + has + subject + been + V-ing?' with singular collective subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для однини будується за схемою 'How long + has + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Spor Mağazasında Raket Satışı (Perfect Simple)",
    tr: "Mağaza satıcısı bugün sabah vardiyasında müşterilere sekiz hafif tenis raketi sattı.",
    ua: "Продаве́ць магази́ну сього́дні під час ра́нкової змі́ни прода́в покупця́м ві́сім ле́гких те́нісних раке́ток.",
    uaPron: "prodaVETS mahaZInu syoHODni pid ças RANkovoyi ZMİnı proDAV pokupTSYAM Vİsim LEHkıh TEnisnıh raKEtok",
    correctIndex: 2,
    options: [
      {
        en: "The shop assistant has been selling eight light tennis rackets to customers during the morning shift today.",
        pron: "dı şap ıSİStınt hez biin SEling eyt layt TEnıs REkıts tu KAStımırz DYUUring dı MOORning şift tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'eight light tennis rackets' (sekiz hafif tenis raketi) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The shop assistant have sold eight light tennis rackets to customers during the morning shift today.",
        pron: "dı şap ıSİStınt hev sould eyt layt TEnıs REkıts tu KAStımırz DYUUring dı MOORning şift tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The shop assistant' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The shop assistant has sold eight light tennis rackets to customers during the morning shift today.",
        pron: "dı şap ıSİStınt hez sould eyt layt TEnıs REkıts tu KAStımırz DYUUring dı MOORning şift tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The shop assistant is selling eight light tennis rackets to customers during the morning shift today.",
        pron: "dı şap ıSİStınt iz SEling eyt layt TEnıs REkıts tu KAStımırz DYUUring dı MOORning şift tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Satış tamamlanmış ve net bir adet ('sekiz tenis raketi') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The shop assistant has sell eight light tennis rackets to customers during the morning shift today.",
        pron: "dı şap ıSİStınt hez sel eyt layt TEnıs REkıts tu KAStımırz DYUUring dı MOORning şift tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('sell') değil 3. hali ('sold') gelmelidir (sell - sold - sold)."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('eight light tennis rackets') bildirildiğinde eylemin sonucu vurgulanır ve 'sell' fiilinin 3. hali olan 'has sold' kullanılır.",
    expEN: "When an exact completed number ('eight light tennis rackets') is stated, focus on the result using 'has sold' (V3 of 'sell').",
    expUA: "Коли вказано точну завершену кількість ('eight light tennis rackets'), акцент робиться на результаті, тому вживається третя форма дієслова 'has sold'."
  },
/* ==========================================================================
     A1 PART 20 (SORULAR: 177 - 186) — 06-present-perfect-continuous-vs-simple-questions.js
     ========================================================================== */
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Cam Atölyesinde Şekillendirme ve Süre (Perfect Continuous)",
    tr: "Genç çömlekçi kırk beş dakikadır ahşap tezgahta ıslak kil kaseleri şekillendiriyor.",
    ua: "Молоди́й гонча́р форму́є мо́крі гли́няні ми́ски на дерев'я́ному верста́ті вже со́рок п'ять хвили́н.",
    uaPron: "moloDIY honÇAR forMUye MOkri HLInyani MIskı na derevYAnomu verSTAti vje SOrok pyat hvıLIN",
    correctIndex: 1,
    options: [
      {
        en: "The young potter is shaping the wet clay bowls on the wooden wheel for forty-five minutes.",
        pron: "dı yang PAtır iz ŞEYping dı vet kley boulz on dı VUdın viil for FOORti fayv Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for forty-five minutes' (kırk beş dakikadır) süre ifadesi varken 'is shaping' değil 'has been shaping' kullanılır."
      },
      {
        en: "The young potter has been shaping the wet clay bowls on the wooden wheel for forty-five minutes.",
        pron: "dı yang PAtır hez biin ŞEYping dı vet kley boulz on dı VUdın viil for FOORti fayv Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young potter has shaping the wet clay bowls on the wooden wheel for forty-five minutes.",
        pron: "dı yang PAtır hez ŞEYping dı vet kley boulz on dı VUdın viil for FOORti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına mutlaka 'been' getirilmelidir."
      },
      {
        en: "The young potter have been shaping the wet clay bowls on the wooden wheel for forty-five minutes.",
        pron: "dı yang PAtır hev biin ŞEYping dı vet kley boulz on dı VUdın viil for FOORti fayv Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young potter' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young potter has shaped the wet clay bowls on the wooden wheel for forty-five minutes.",
        pron: "dı yang PAtır hez şeypt dı vet kley boulz on dı VUdın viil for FOORti fayv Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen atölyede devam eden şekillendirme sürecini vurgulamak için Perfect Continuous ('has been shaping') tercih edilir."
      }
    ],
    expTR: "Geçmişte başlayıp konuşma anında da süren eylemlerin süresini ('for forty-five minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to express the duration ('for forty-five minutes') of an ongoing action.",
    expUA: "Для вираження тривалості дії ('for forty-five minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım ve Kulüp Bağlılığı (Stative Verb 'belong to')",
    tr: "Daniel ve kuzeni geçen bahardan beri şehir okçuluk kulübüne üyeler (aitler).",
    ua: "Да́ніель і його́ двою́рідний брат нале́жать до місько́го клу́бу стрільби́ з лу́ка з мину́лої весни́.",
    uaPron: "daNİEL i yoHO dvoYURidnıy brat naLEjat do misKOho KLUbu strilBI z LUka z mıNUloyi vesNI",
    correctIndex: 4,
    options: [
      {
        en: "Daniel and his cousin have been belonging to the city archery club since last spring.",
        pron: "DENyıl end hiz KAzın hev biin biLONging tu dı Sİti AARçeri klab sins lest spring",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'belong to' (ait olmak / üye olmak) bir durum fiilidir; cümlede 'since last spring' olsa bile '-ing' takısı almaz."
      },
      {
        en: "Daniel and his cousin are belonging to the city archery club since last spring.",
        pron: "DENyıl end hiz KAzın aar biLONging tu dı Sİti AARçeri klab sins lest spring",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman ve Durum Fiili Tuzağı: Hem 'since last spring' ile Şimdiki Zaman kullanılmaz hem de 'belong' fiiline '-ing' eklenmez."
      },
      {
        en: "Daniel and his cousin has belonged to the city archery club since last spring.",
        pron: "DENyıl end hiz KAzın hez biLONGD tu dı Sİti AARçeri klab sins lest spring",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'Daniel and his cousin' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "Daniel and his cousin belong to the city archery club since last spring.",
        pron: "DENyıl end hiz KAzın biLONG tu dı Sİti AARçeri klab sins lest spring",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Geçmişten bugüne uzanan üyelik süresi ('since last spring') Geniş Zamanla ('belong') değil, Present Perfect ('have belonged') ile anlatılır."
      },
      {
        en: "Daniel and his cousin have belonged to the city archery club since last spring.",
        pron: "DENyıl end hiz KAzın hev biLONGD tu dı Sİti AARçeri klab sins lest spring",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      }
    ],
    expTR: "'Belong to' durum fiili olduğu için '-ing' almaz; 'since' ile geçmişten bugüne süren kulüp üyeliği çoğul öznelerde 'have + V3 (belonged)' ile kurulur.",
    expEN: "'Belong to' is a stative verb and cannot take '-ing'; express ongoing club membership with 'since' using 'have + V3 (belonged)'.",
    expUA: "'Belong to' є дієсловом стану і не приймає '-ing'; членство в клубі зі словом 'since' у множині виражається через 'have + V3 (belonged)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Gemi Güvertesinde Dürbünle Bakma Süresi (Perfect Continuous Wh-)",
    tr: "İki denizci ön güvertede ne zamandır uzak adalara bakıyor?",
    ua: "Як до́вго дво́є морякі́в ди́вляться на дале́кі острови́ на пере́дній па́лубі?",
    uaPron: "yak DOVho DVOye moryaKİV DIVlyatsya na daLEki ostroVI na peREDniy PAlubi",
    correctIndex: 0,
    options: [
      {
        en: "How long have the two sailors been looking at the distant islands on the front deck?",
        pron: "hau long hev dı tuu SEYlörz biin LUKing et dı DİStınt AYlındz on dı frant dek",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How long are the two sailors looking at the distant islands on the front deck?",
        pron: "hau long aar dı tuu SEYlörz LUKing et dı DİStınt AYlındz on dı frant dek",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... looking' değil 'have ... been looking' kullanılır."
      },
      {
        en: "How long have the two sailors looking at the distant islands on the front deck?",
        pron: "hau long hev dı tuu SEYlörz LUKing et dı DİStınt AYlındz on dı frant dek",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the two sailors been looking')."
      },
      {
        en: "How long has the two sailors been looking at the distant islands on the front deck?",
        pron: "hau long hez dı tuu SEYlörz biin LUKing et dı DİStınt AYlındz on dı frant dek",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the two sailors' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How many have the two sailors looked at the distant islands on the front deck?",
        pron: "hau MEni hev dı tuu SEYlörz lukt et dı DİStınt AYlındz on dı frant dek",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Devam eden gözlem süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Pastanede Elmalı Turta Dilimleme (Perfect Simple)",
    tr: "Genç aşçı bugün öğle yemeği için tezgahın üzerinde dört sıcak elmalı turta dilimledi.",
    ua: "Молоди́й ку́хар сього́дні на обі́д нарі́зав чоти́ри те́плі я́блучні пироги́ на прила́вку.",
    uaPron: "moloDIY KUhar syoHODni na oBİD naRİzav çoTIrı TEPli YAbluçni pıroHI na prıLAVku",
    correctIndex: 3,
    options: [
      {
        en: "The young cook has been slicing four warm apple pies on the counter for lunch today.",
        pron: "dı yang kuk hez biin SLAYsing foor voorm Epıl payz on dı KAUNtır for lanç tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'four warm apple pies' (dört sıcak elmalı turta) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The young cook have sliced four warm apple pies on the counter for lunch today.",
        pron: "dı yang kuk hev slayst foor voorm Epıl payz on dı KAUNtır for lanç tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young cook' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The young cook is slicing four warm apple pies on the counter for lunch today.",
        pron: "dı yang kuk iz SLAYsing foor voorm Epıl payz on dı KAUNtır for lanç tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Dilimleme tamamlanmış ve net bir adet ('dört turta') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The young cook has sliced four warm apple pies on the counter for lunch today.",
        pron: "dı yang kuk hez slayst foor voorm Epıl payz on dı KAUNtır for lanç tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The young cook has slice four warm apple pies on the counter for lunch today.",
        pron: "dı yang kuk hez slays foor voorm Epıl payz on dı KAUNtır for lanç tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('slice') değil 3. hali ('sliced') gelmelidir."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('four warm apple pies') bildirildiğinde eylemin sonucu vurgulanır ve 'has + V3 (sliced)' kullanılır.",
    expEN: "When an exact completed number ('four warm apple pies') is stated, focus on the result using 'has + V3 (sliced)'.",
    expUA: "Коли вказано точну завершену кількість ('four warm apple pies'), акцент робиться на результаті, тому вживається 'has + V3 (sliced)'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Spor Salonunda Halter Kaldırma Antrenmanı (Perfect Continuous)",
    tr: "Genç halterciler saat beşten beri spor salonunda ağır demir barları kaldırıyorlar.",
    ua: "Молоді́ важкоатле́ти підніма́ють важкі́ залі́зні шта́нги у спортза́лі з п'я́тої годи́ни.",
    uaPron: "moloDİ vajkoatLEtı pidniMAyut vajKİ zaLİZni ŞTANhı u sportZAli z PYAtoyi hoDInı",
    correctIndex: 2,
    options: [
      {
        en: "The young weightlifters are lifting heavy iron bars in the gym since five o'clock.",
        pron: "dı yang VEYTliftırz aar LİFting HEvi AYırn baarz in dı cim sins fayv ıKLAK",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since five o'clock' (saat beşten beri) başlangıç noktası verildiğinde 'are lifting' değil 'have been lifting' kullanılır."
      },
      {
        en: "The young weightlifters have lifting heavy iron bars in the gym since five o'clock.",
        pron: "dı yang VEYTliftırz hev LİFting HEvi AYırn baarz in dı cim sins fayv ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'have' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The young weightlifters have been lifting heavy iron bars in the gym since five o'clock.",
        pron: "dı yang VEYTliftırz hev biin LİFting HEvi AYırn baarz in dı cim sins fayv ıKLAK",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "The young weightlifters has been lifting heavy iron bars in the gym since five o'clock.",
        pron: "dı yang VEYTliftırz hez biin LİFting HEvi AYırn baarz in dı cim sins fayv ıKLAK",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The young weightlifters' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "The young weightlifters have lifted heavy iron bars in the gym since five o'clock.",
        pron: "dı yang VEYTliftırz hev LİFtıd HEvi AYırn baarz in dı cim sins fayv ıKLAK",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen salonda süren antrenman sürecini vurgularken Perfect Continuous ('have been lifting') tercih edilir."
      }
    ],
    expTR: "'Since + başlangıç zamanı' ('since five o'clock') ile geçmişte başlayıp konuşma anında da süren eylemler çoğul öznelerde 'have been + V-ing' ile kurulur.",
    expEN: "Ongoing actions paired with 'since + starting time' ('since five o'clock') use 'have been + V-ing' with plural subjects.",
    expUA: "Тривалі дії зі словом 'since + початковий час' ('since five o'clock') у множині утворюються за формулою 'have been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Wh- Sorusu - Postanede Zarflara Damga Basma Miktarı (Perfect Simple Wh-)",
    tr: "Posta memuru bugün gişede kaç tane büyük kahverengi zarfa damga bastı?",
    ua: "Скі́льки вели́ких кори́чневих конве́ртів пошто́вий службо́вець проштампува́в у віко́нці сього́дні?",
    uaPron: "SKİLkı veLIkıh koRIÇnevıh konVERtiv poşTOvıy slujBOvets proştampuVAV u viKONtsi syoHODni",
    correctIndex: 1,
    options: [
      {
        en: "How many large brown envelopes has the postal clerk been stamping at the window today?",
        pron: "hau MEni laarc braun ENvıloups hez dı POUstıl klörk biin STEMping et dı VİNdou tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'How many...?' (Kaç tane?) sorusu bitmiş miktarı ölçtüğü için Continuous yerine Perfect Simple ('has the postal clerk stamped') kullanılır."
      },
      {
        en: "How many large brown envelopes has the postal clerk stamped at the window today?",
        pron: "hau MEni laarc braun ENvıloups hez dı POUstıl klörk stempt et dı VİNdou tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "How long large brown envelopes has the postal clerk stamped at the window today?",
        pron: "hau long laarc braun ENvıloups hez dı POUstıl klörk stempt et dı VİNdou tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Sayılabilir miktar ('large brown envelopes') sorulurken 'How long' değil 'How many' kullanılır."
      },
      {
        en: "How many large brown envelopes the postal clerk has stamped at the window today?",
        pron: "hau MEni laarc braun ENvıloups dı POUstıl klörk hez stempt et dı VİNdou tıDEY",
        tag: "Soru Hali",
        tagClass: "kt-trap",
        whyNotTR: "Soru cümlesinde 'has' yardımcı fiili özneden ('the postal clerk') önce gelmelidir."
      },
      {
        en: "How many large brown envelopes have the postal clerk stamped at the window today?",
        pron: "hau MEni laarc braun ENvıloups hev dı POUstıl klörk stempt et dı VİNdou tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the postal clerk' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "'How many...?' (Kaç tane?) sorularında tamamlanmış miktar sorulduğu için tekil öznelerde 'How many + isim + has + özne + V3?' kalıbı kullanılır.",
    expEN: "'How many...?' questions ask about completed quantity and use 'How many + noun + has + subject + V3?' for singular subjects.",
    expUA: "У питаннях 'How many...?' запитується про завершену кількість, тому для однини використовується 'How many + іменник + has + підмет + V3?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Süren Eylem - Bahçede Yaprak Toplama (Perfect Continuous)",
    tr: "Bahçıvan yirmi dakikadır taş yolun üzerindeki sarı yaprakları tırmıkla topluyor.",
    ua: "Садівни́к згріба́є жо́вте ли́стя з ка́м'яної дорі́жки вже два́дцять хвили́н.",
    uaPron: "sadivNIK zhriBAye JOVte LIStya z KAMyanoyi doRİJkı vje DVADtsyat hvıLIN",
    correctIndex: 4,
    options: [
      {
        en: "The gardener is raking the yellow leaves on the stone path for twenty minutes.",
        pron: "dı GAARdınır iz REYking dı YElou liivz on dı stoun peθ for TVENti Mİnıts",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'for twenty minutes' (yirmi dakikadır) süre ifadesi varken 'is raking' değil 'has been raking' kullanılır."
      },
      {
        en: "The gardener has raking the yellow leaves on the stone path for twenty minutes.",
        pron: "dı GAARdınır hez REYking dı YElou liivz on dı stoun peθ for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Present Perfect Continuous yapısında 'has' ile '-ing' arasına 'been' eklenmelidir."
      },
      {
        en: "The gardener have been raking the yellow leaves on the stone path for twenty minutes.",
        pron: "dı GAARdınır hev biin REYking dı YElou liivz on dı stoun peθ for TVENti Mİnıts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The gardener' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The gardener has raked the yellow leaves on the stone path for twenty minutes.",
        pron: "dı GAARdınır hez reykt dı YElou liivz on dı stoun peθ for TVENti Mİnıts",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Zıt Yapı Çeldiricisi: Halen bahçede devam eden tırmıklama sürecini vurgularken Perfect Continuous ('has been raking') tercih edilir."
      },
      {
        en: "The gardener has been raking the yellow leaves on the stone path for twenty minutes.",
        pron: "dı GAARdınır hez biin REYking dı YElou liivz on dı stoun peθ for TVENti Mİnıts",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte başlayıp hala devam eden eylemlerin süresini ('for twenty minutes') anlatırken tekil öznelerle 'has been + V-ing' kullanılır.",
    expEN: "Use 'has been + V-ing' with singular subjects to emphasize the ongoing duration ('for twenty minutes') of an action.",
    expUA: "Для підкреслення тривалості дії ('for twenty minutes'), що триває досі, в однині вживається 'has been + V-ing'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Durum Fiili - Takım Çantası ve Pusula Sahipliği (Stative Verb 'have')",
    tr: "Dağ rehberi 2015 yılından beri sırt çantasında bu eski pirinç pusulaya sahip.",
    ua: "Гірськи́й провідни́к ма́є цей стари́й лату́нний ко́мпас у своє́му рюкзаку́ з дві ти́сячі п'ятна́дцятого ро́ку.",
    uaPron: "hirsKIY providNIK MAye tsey staRIY laTUNnıy KOMpas u svoYEmu ryukzaKU z dvi TIsyaçi pyatNADtsyatoho ROku",
    correctIndex: 0,
    options: [
      {
        en: "The mountain guide has had this old brass compass in his backpack since 2015.",
        pron: "dı MAUNtın gayd hez hed dis ould bres KAMpıs in hiz BEKpek sins tuu TAUzınd fifTİİN",
        tag: "Simple & Stative",
        tagClass: "kt-stative",
        whyNotTR: ""
      },
      {
        en: "The mountain guide has been having this old brass compass in his backpack since 2015.",
        pron: "dı MAUNtın gayd hez biin HEving dis ould bres KAMpıs in hiz BEKpek sins tuu TAUzınd fifTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Durum Fiili Tuzağı: 'have' fiili 'sahip olmak' anlamında durum fiilidir; 'since 2015' olsa bile '-ing' takısı almaz."
      },
      {
        en: "The mountain guide is having this old brass compass in his backpack since 2015.",
        pron: "dı MAUNtın gayd iz HEving dis ould bres KAMpıs in hiz BEKpek sins tuu TAUzınd fifTİİN",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'since 2015' (2015'ten beri) ifadesiyle Şimdiki Zaman ('is having') kullanılmaz."
      },
      {
        en: "The mountain guide have had this old brass compass in his backpack since 2015.",
        pron: "dı MAUNtın gayd hev hed dis ould bres KAMpıs in hiz BEKpek sins tuu TAUzınd fifTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The mountain guide' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The mountain guide has have this old brass compass in his backpack since 2015.",
        pron: "dı MAUNtın gayd hez hev dis ould bres KAMpıs in hiz BEKpek sins tuu TAUzınd fifTİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin 3. hali olan 'had' gelmelidir ('has had')."
      }
    ],
    expTR: "'Have' fiili sahiplik bildirdiğinde durum fiilidir ve '-ing' almaz. Tekil öznelerle Perfect Simple kalıbında 'has had' şeklinde kullanılır.",
    expEN: "When 'have' means possession, it is a stative verb and cannot take '-ing'. Use 'has had' with singular subjects.",
    expUA: "Коли 'have' означає володіння, це дієслово стану без '-ing'. Для однини у Perfect Simple вживається форма 'has had'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_CONT",
    category: "Wh- Sorusu - Göl Kenarında Kuş Evi Boyama Süresi (Perfect Continuous Wh-)",
    tr: "İki genç marangoz arka bahçede ne zamandır küçük ahşap kuş evlerini boyuyor?",
    ua: "Як до́вго дво́є молоди́х сто́лярів фарбу́ють мале́нькі дерев'я́ні шпакі́вні на за́дньому дворі́?",
    uaPron: "yak DOVho DVOye moloDIH stoLYAriv farBUyut maLENki derevYAni şpaKİVni na ZADnyomu dvoRİ",
    correctIndex: 3,
    options: [
      {
        en: "How long are the two young carpenters painting the small wooden birdhouses in the backyard?",
        pron: "hau long aar dı tuu yang KAARpıntırz PEYNting dı smool VUdın BÖRDhauzız in dı BEKyaard",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: 'How long...?' (Ne zamandır?) soru kalıbıyla birlikte 'are ... painting' değil 'have ... been painting' kullanılır."
      },
      {
        en: "How long have the two young carpenters painting the small wooden birdhouses in the backyard?",
        pron: "hau long hev dı tuu yang KAARpıntırz PEYNting dı smool VUdın BÖRDhauzız in dı BEKyaard",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Yardımcı Fiil Eksikliği: Yapıda 'been' kelimesi unutulmuştur ('have the two young carpenters been painting')."
      },
      {
        en: "How long has the two young carpenters been painting the small wooden birdhouses in the backyard?",
        pron: "hau long hez dı tuu yang KAARpıntırz biin PEYNting dı smool VUdın BÖRDhauzız in dı BEKyaard",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'the two young carpenters' çoğul özne ('they') olduğu için 'has' değil 'have' kullanılır."
      },
      {
        en: "How long have the two young carpenters been painting the small wooden birdhouses in the backyard?",
        pron: "hau long hev dı tuu yang KAARpıntırz biin PEYNting dı smool VUdın BÖRDhauzız in dı BEKyaard",
        tag: "Continuous (Süren Eylem)",
        tagClass: "kt-pcont",
        whyNotTR: ""
      },
      {
        en: "How many have the two young carpenters painted the small wooden birdhouses in the backyard?",
        pron: "hau MEni hev dı tuu yang KAARpıntırz PEYNtıd dı smool VUdın BÖRDhauzız in dı BEKyaard",
        tag: "Zıt Yapı (Simple)",
        tagClass: "kt-psimple",
        whyNotTR: "Süreç vs. Miktar Tuzağı: Boyama süresini sormak için 'How many' (Kaç tane) değil 'How long' (Ne kadar süredir) kullanılır."
      }
    ],
    expTR: "'How long...?' sorusu devam eden bir eylemin süresini ölçer ve çoğul öznelerde 'How long + have + özne + been + V-ing?' kalıbıyla kurulur.",
    expEN: "'How long...?' asks about ongoing duration and uses 'How long + have + subject + been + V-ing?' with plural subjects.",
    expUA: "Питання 'How long...?' запитує про тривалість дії і для множини будується за схемою 'How long + have + підмет + been + V-ing?'."
  },
  {
    level: "A1",
    sentenceType: "PERFECT_SIMPLE",
    category: "Tamamlanmış Miktar - Spor Salonunda Su Şişesi Dağıtımı (Perfect Simple)",
    tr: "Antrenör bugün sabah antrenmanından sonra sporculara dokuz soğuk su şişesi verdi.",
    ua: "Тре́нер сього́дні пі́сля ра́нкового тренува́ння вида́в спортсме́нам де́в'ять пляшо́к холо́дної води́.",
    uaPron: "TREner syoHODni PİSlya RANkovoho trenuVANnya VIdav sportsMEnam DEvyat plyaŞOK hoLODnoyi voDI",
    correctIndex: 2,
    options: [
      {
        en: "The coach has been giving nine cold water bottles to the athletes after morning practice today.",
        pron: "dı kouç hez biin Gİving nayn kould VOtır BAtılz tu di Eθliits AFtır MOORning PREKtıs tıDEY",
        tag: "Zıt Yapı (Continuous)",
        tagClass: "kt-pcont",
        whyNotTR: "Süreç vs. Miktar Tuzağı: 'nine cold water bottles' (dokuz soğuk su şişesi) tamamlanmış net bir adet belirttiği için Continuous yerine Perfect Simple kullanılır."
      },
      {
        en: "The coach have given nine cold water bottles to the athletes after morning practice today.",
        pron: "dı kouç hev Gİvın nayn kould VOtır BAtılz tu di Eθliits AFtır MOORning PREKtıs tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özneye Göre Yardımcı Fiil Hatası: 'The coach' tekil özne ('he/she') olduğu için 'have' değil 'has' kullanılır."
      },
      {
        en: "The coach has given nine cold water bottles to the athletes after morning practice today.",
        pron: "dı kouç hez Gİvın nayn kould VOtır BAtılz tu di Eθliits AFtır MOORning PREKtıs tıDEY",
        tag: "Simple & Stative",
        tagClass: "kt-psimple",
        whyNotTR: ""
      },
      {
        en: "The coach is giving nine cold water bottles to the athletes after morning practice today.",
        pron: "dı kouç iz Gİving nayn kould VOtır BAtılz tu di Eθliits AFtır MOORning PREKtıs tıDEY",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Şimdiki Zaman Tuzağı: Dağıtım tamamlanmış ve net bir adet ('dokuz su şişesi') ortaya çıkmış olduğu için Şimdiki Zaman kullanılmaz."
      },
      {
        en: "The coach has gave nine cold water bottles to the athletes after morning practice today.",
        pron: "dı kouç hez geyv nayn kould VOtır BAtılz tu di Eθliits AFtır MOORning PREKtıs tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'has' yardımcı fiilinden sonra fiilin 2. hali ('gave') değil 3. hali ('given') gelmelidir (give - gave - given)."
      }
    ],
    expTR: "Tamamlanmış net bir adet ('nine cold water bottles') bildirildiğinde eylemin sonucu vurgulanır ve 'give' fiilinin 3. hali olan 'has given' kullanılır.",
    expEN: "When an exact completed number ('nine cold water bottles') is stated, focus on the result using 'has given' (V3 of 'give').",
    expUA: "Коли вказано точну завершену кількість ('nine cold water bottles'), акцент робиться на результаті, тому вживається третя форма дієслова 'has given'."
  }
  ];
