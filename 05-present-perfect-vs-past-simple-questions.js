  const PPPS_QUESTION_BANK = [
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu (Present Perfect - ever)",
      tr: "Hiç feribotla başka bir adaya yolculuk yaptın mı?",
      ua: "Ти коли́-не́будь подорожува́в на і́нший о́стрів поро́мом?",
      uaPron: "tı koLI NEbud podorojuVAV na İNşıy OStriv poROmom",
      correctIndex: 0,
      options: [
        {
          en: "Have you ever traveled to another island by ferry?",
          pron: "hev yuu Evır TREvıld tu ıNAdır AYlınd bay FEri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Did you ever traveled to another island by ferry?",
          pron: "did yuu Evır TREvıld tu ıNAdır AYlınd bay FEri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra fiil 2. veya 3. halde ('traveled') değil yalın halde kullanılır; ayrıca hayat deneyimleri 'Have you ever + V3' ile sorulur."
        },
        {
          en: "You traveled to another island by ferry yesterday.",
          pron: "yuu TREvıld tu ıNAdır AYlınd bay FEri YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dün gerçekleşmiş bitmiş bir olayı anlatan Past Simple düz cümlesidir; verilen soru genel hayat deneyimini soruyor."
        },
        {
          en: "Do you ever traveled to another island by ferry?",
          pron: "duu yuu Evır TREvıld tu ıNAdır AYlınd bay FEri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Deneyim sorularında 'Do' yerine 'Have / Has' yardımcı fiili kullanılır."
        },
        {
          en: "Have you never traveled to another island by ferry?",
          pron: "hev yuu NEvır TREvıld tu ıNAdır AYlınd bay FEri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' kullanılır."
        }
      ],
      expTR: "Hayat boyunca edinilen deneyimleri sorarken zaman belirtilmez ve 'Have / Has + özne + ever + V3' kalıbı kullanılır.",
      expEN: "To ask about life experiences without a specific time, use 'Have / Has + subject + ever + V3'.",
      expUA: "Щоб запитати про життєвий досвід без вказівки точного часу, використовується конструкція 'Have / Has + підмет + ever + V3'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç (Present Perfect - just)",
      tr: "Tren istasyonuna az önce vardık, şimdi peronda bekliyoruz.",
      ua: "Ми що́йно прибули́ на залізни́чний вокза́л, за́раз чека́ємо на перо́ні.",
      uaPron: "mı ŞÇOYno prıbuLI na zalizNIÇnıy vokZAL, ZAraz çeKAyemo na peROni",
      correctIndex: 1,
      options: [
        {
          en: "We have just arrived at the train station yesterday.",
          pron: "vii hev cast ıRAYVD et dı treyn STEYşın YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin bir geçmiş zaman zarfıdır; 'have + V3' (Present Perfect) ile aynı cümlede kullanılamaz."
        },
        {
          en: "We have just arrived at the train station, and we are waiting on the platform now.",
          pron: "vii hev cast ıRAYVD et dı treyn STEYşın, end vii aar VEYting on dı PLETform nau",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "We arrived at the train station two hours ago.",
          pron: "vii ıRAYVD et dı treyn STEYşın tuu AUrZ ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek iki saat önce gerçekleşmiş bir olayı bildiren Past Simple cümlesidir; 'az önce' anlamı vermez."
        },
        {
          en: "We has just arrived at the train station now.",
          pron: "vii hez cast ıRAYVD et dı treyn STEYşın nau",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'We' öznesiyle 'has' değil 'have' yardımcı fiili kullanılır."
        },
        {
          en: "We are just arrive at the train station now.",
          pron: "vii aar cast ıRAYV et dı treyn STEYşın nau",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Present Perfect yapısı 'am/is/are' ile değil 'have/has + V3' ile kurulur."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını ve sonucunun şu an geçerli olduğunu vurgulamak için 'have / has + just + V3' kullanılır.",
      expEN: "Use 'have / has + just + V3' to emphasize that an action finished a short time ago with a present result.",
      expUA: "Конструкція 'have / has + just + V3' підкреслює, що дія завершилася щойно і її результат актуальний зараз."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem (Present Perfect - yet)",
      tr: "Uçağımız henüz iniş yapmadı, kapıda heyecanla bekliyoruz.",
      ua: "Наш рейс ще не приземли́вся, ми схвильо́вано чека́ємо бі́ля ви́ходу.",
      uaPron: "naş reys şçe ne prızemLIVsya, mı shvıLYOvano çeKAyemo Bİlya VIhodu",
      correctIndex: 2,
      options: [
        {
          en: "Our flight didn't landed yet, so we are waiting at the gate.",
          pron: "aur flayt Dİdınt LENdıd yet, sou vii aar VEYting et dı geyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' (henüz) ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Our flight has already landed yet at the airport.",
          pron: "aur flayt hez oolREdi LENdıd yet et dı ERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' (çoktan) olumlu cümlelerde, 'yet' (henüz) ise olumsuz ve soru cümlelerinin sonunda kullanılır; ikisi birlikte kullanılmaz."
        },
        {
          en: "Our flight hasn't landed yet, so we are waiting excitedly at the gate.",
          pron: "aur flayt HEzınt LENdıd yet, sou vii aar VEYting ikSAYtıdli et dı geyt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our flight landed at the airport ten minutes ago.",
          pron: "aur flayt LENdıd et dı ERport ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu cümle uçağın on dakika önce indiğini belirten kurallı bir Past Simple cümlesidir; olumsuz değildir."
        },
        {
          en: "Our flight haven't landed yet at the gate.",
          pron: "aur flayt HEvınt LENdıd yet et dı geyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our flight' tekil özne (it) olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "'Yet' (henüz) zarfı olumsuz Present Perfect cümlelerinin sonunda yer alır ve tekil öznelerle 'hasn't + V3' kullanılır.",
      expEN: "'Yet' goes at the end of negative Present Perfect sentences, using 'hasn't + V3' for singular subjects.",
      expUA: "Слово 'yet' (ще) ставиться в кінці заперечних речень Present Perfect, а для однини вживається 'hasn't + V3'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem (Present Perfect - already)",
      tr: "Yolcular biniş kartlarını çoktan görevliye gösterdiler.",
      ua: "Пасажи́ри вже показа́ли свої́ посадко́ві тало́ни працівнику́.",
      uaPron: "pasaJIrı vje pokaZAlı svoYİ posadKOvi taLOnı pratsıvnıKU",
      correctIndex: 3,
      options: [
        {
          en: "The passengers already show their boarding passes to the staff.",
          pron: "dı PEsıncırz oolREdi şou deır BOORding PEsız tu dı stef",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir sonucu anlatmak için Geniş Zaman ('show') değil 'have already shown' kullanılmalıdır."
        },
        {
          en: "The passengers have already showed their boarding passes yesterday.",
          pron: "dı PEsıncırz hev oolREdi şoud deır BOORding PEsız YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' kesin geçmiş zaman zarfı olduğu için 'have + V3' ile kullanılamaz."
        },
        {
          en: "The passengers showed their boarding passes at the gate an hour ago.",
          pron: "dı PEsıncırz şoud deır BOORding PEsız et dı geyt en AUr ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek bir saat önce gerçekleşmiş olayı bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The passengers have already shown their boarding passes to the staff.",
          pron: "dı PEsıncırz hev oolREdi şoun deır BOORding PEsız tu dı stef",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The passengers have shown their boarding passes yet.",
          pron: "dı PEsıncırz hev şoun deır BOORding PEsız yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        }
      ],
      expTR: "'Already' (çoktan) olumlu Present Perfect cümlelerinde yardımcı fiil ile fiilin 3. hali ('have already shown') arasında yer alır.",
      expEN: "'Already' is used in positive Present Perfect sentences between 'have/has' and the past participle ('have already shown').",
      expUA: "'Already' (вже) вживається у стверджувальних реченнях Present Perfect між 'have/has' та дієприкметником ('have already shown')."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Hiç Yapılmamış Deneyim (Present Perfect - never)",
      tr: "Kardeşim hayatında hiç deniz kenarındaki bu kafeyi ziyaret etmedi.",
      ua: "Мій брат ніко́ли в житті́ не відві́дував це кафе́ бі́ля мо́ря.",
      uaPron: "miy brat niKOlı v jıtTİ ne vidVİduvav tse kaFE Bİlya MOrya",
      correctIndex: 4,
      options: [
        {
          en: "My brother hasn't never visited this seaside cafe in his life.",
          pron: "may BRAdır HEzınt NEvır Vİzıtıd dis Sİİsayd kaFEY in hiz layf",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'never' zaten olumsuz anlam taşır; 'hasn't' ile birlikte çift olumsuzluk oluşturmaz ('has never visited' olmalıdır)."
        },
        {
          en: "My brother never visits this seaside cafe last year.",
          pron: "may BRAdır NEvır Vİzıts dis Sİİsayd kaFEY last yiır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hem Geniş Zaman fiili ('visits') hem de geçmiş zaman zarfı ('last year') bir arada kullanılamaz."
        },
        {
          en: "My brother visited this seaside cafe with his friends last weekend.",
          pron: "may BRAdır Vİzıtıd dis Sİİsayd kaFEY vid hiz frendz last Vİİkend",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu cümle geçen hafta sonu gerçekleşmiş olumlu bir ziyareti anlatan Past Simple cümlesidir."
        },
        {
          en: "My brother have never visited this seaside cafe in his life.",
          pron: "may BRAdır hev NEvır Vİzıtıd dis Sİİsayd kaFEY in hiz layf",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My brother' tekil özne (he) olduğu için 'have' yerine 'has' kullanılmalıdır."
        },
        {
          en: "My brother has never visited this seaside cafe in his life.",
          pron: "may BRAdır hez NEvır Vİzıtıd dis Sİİsayd kaFEY in hiz layf",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Hayat boyu hiç yapılmamış deneyimleri anlatırken 'have / has + never + V3' kullanılır ve cümlede ayrıca 'not' kullanılmaz.",
      expEN: "To talk about experiences never had in life, use 'have / has + never + V3' without 'not'.",
      expUA: "Щоб розповісти про досвід, якого ніколи не було в житті, вживається 'have / has + never + V3' без частки 'not'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Yıl/Süre (Present Perfect - for)",
      tr: "En yakın arkadaşımla birbirimizi on iki yıldır tanıyoruz.",
      ua: "Ми з найкра́щим дру́гом зна́ємо одне́ о́дного двана́дцять ро́ків.",
      uaPron: "mı z nayKRAşçım DRUhom ZNAyemo odNE ODnoho dvaNADtsyat ROkiv",
      correctIndex: 0,
      options: [
        {
          en: "My best friend and I have known each other for twelve years.",
          pron: "may best frend end ay hev noun iiç Adır for tvelv yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My best friend and I know each other for twelve years.",
          pron: "may best frend end ay nou iiç Adır for tvelv yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte başlayıp hala devam eden süreçlerde ('for twelve years') Geniş Zaman ('know') değil Present Perfect ('have known') kullanılır."
        },
        {
          en: "My best friend and I have knew each other for twelve years.",
          pron: "may best frend end ay hev nyuu iiç Adır for tvelv yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' yardımcı fiilinden sonra fiilin 2. hali ('knew') değil 3. hali ('known') kullanılmalıdır."
        },
        {
          en: "My best friend and I met each other at university twelve years ago.",
          pron: "may best frend end ay met iiç Adır et yuuniVÖRsıti tvelv yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek tanışma anının on iki yıl önce bittiğini bildiren Past Simple cümlesidir; devam eden süreci vurgulamaz."
        },
        {
          en: "My best friend and I have known each other since twelve years.",
          pron: "may best frend end ay hev noun iiç Adır sins tvelv yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'twelve years' bir başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for twelve years') ifade ederken 'have / has + V3' kullanılır.",
      expEN: "Use 'have / has + V3' with 'for + period of time' ('for twelve years') for states continuing into the present.",
      expUA: "Для станів, що почалися в минулому й тривають досі, з періодом часу ('for twelve years') вживається 'have / has + V3'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Sorusu (Present Perfect - How long)",
      tr: "Bu spor salonunda ne zamandır düzenli antrenman yapıyorsun?",
      ua: "Як до́вго ти регуля́рно трену́єшся в цьо́му спортза́лі?",
      uaPron: "yak DOVho tı rehuLYARno treNUyeşsya v TSYOmu sportZAli",
      correctIndex: 1,
      options: [
        {
          en: "How long do you train regularly at this gym?",
          pron: "hau long duu yuu treyn REGyulırli et dis cim",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do you train') kullanılmaz."
        },
        {
          en: "How long have you trained regularly at this gym?",
          pron: "hau long hev yuu treynd REGyulırli et dis cim",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long did you trained regularly at this gym?",
          pron: "hau long did yuu treynd REGyulırli et dis cim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' sonrası fiil '-ed' almaz; ayrıca halen devam eden bir sürecin başlangıcından beri geçen süreyi sormak için 'have you + V3' gerekir."
        },
        {
          en: "When did you join this sports club?",
          pron: "ven did yuu coyn dis sports klab",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu cümle spor kulübüne ne zaman katıldığını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has you trained regularly at this gym?",
          pron: "hau long hez yuu treynd REGyulırli et dis cim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesiyle 'has' değil 'have' yardımcı fiili kullanılır."
        }
      ],
      expTR: "Geçmişte başlayıp hala süren bir eylemin ne zamandır devam ettiğini sormak için 'How long + have / has + özne + V3' kalıbı kullanılır.",
      expEN: "Use 'How long + have / has + subject + V3' to ask about the duration of an action continuing up to now.",
      expUA: "Щоб запитати про тривалість дії, яка почалася в минулому й триває досі, вживається 'How long + have / has + підмет + V3'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Noktası Bildirme (Present Perfect - since)",
      tr: "Ekibimiz sabah saat dokuzdan beri havaalanı terminalinde bekliyor.",
      ua: "На́ша кома́нда чека́є в терміна́лі аеропо́рту з дев'я́тої годи́ни ра́нку.",
      uaPron: "NAşa koMANda çeKAye v termiNAli aeroPORtu z deVYAtoyi hoDInı RANku",
      correctIndex: 2,
      options: [
        {
          en: "Our team is waiting at the airport terminal since nine o'clock.",
          pron: "aur tiim iz VEYting et dı ERport TÖRminıl sins nayn ıKLAK",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since' (den beri) belirli bir başlangıç noktasından şu ana kadarki süreci anlatır; Şimdiki Zaman ('is waiting') yerine Present Perfect kullanılır."
        },
        {
          en: "Our team have waited at the airport terminal since nine o'clock.",
          pron: "aur tiim hev VEYtıd et dı ERport TÖRminıl sins nayn ıKLAK",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our team' tekil bir topluluk ismi ('it') olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Our team has waited at the airport terminal since nine o'clock.",
          pron: "aur tiim hez VEYtıd et dı ERport TÖRminıl sins nayn ıKLAK",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our team arrived at the airport terminal at nine o'clock this morning.",
          pron: "aur tiim ıRAYVD et dı ERport TÖRminıl et nayn ıKLAK dis MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek varış anının saat dokuzda gerçekleştiğini bildiren Past Simple cümlesidir; bekleme sürecini vermez."
        },
        {
          en: "Our team has waited at the airport terminal for nine o'clock.",
          pron: "aur tiim hez VEYtıd et dı ERport TÖRminıl for nayn ıKLAK",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'nine o'clock' belirli bir başlangıç saatidir; 'for' yerine 'since' kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı kesin saati veya tarihi ('since nine o'clock') belirtirken 'have / has + V3 + since' yapısı kullanılır.",
      expEN: "Use 'have / has + V3 + since' when stating the exact starting point of an ongoing action ('since nine o'clock').",
      expUA: "Коли вказується точний момент початку тривалої дії ('since nine o'clock'), вживається 'have / has + V3 + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Hafta/Ay (Present Perfect - for)",
      tr: "Onlar üç haftadır yeni şehirdeki bu küçük restoranda çalışıyorlar.",
      ua: "Вони́ працю́ють у цьо́му мале́нькому рестора́ні в ново́му мі́сті три ти́жні.",
      uaPron: "voNI praTSYUyut u TSYOmu maLENkomu restoRAni v noVOmu MİSti trı TIjni",
      correctIndex: 3,
      options: [
        {
          en: "They work at this small restaurant in the new city for three weeks.",
          pron: "dey vörk et dis smool REStırant in dı nyuu Sİti for trii viiks",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for three weeks' (üç haftadır) devam eden bir süreci gösterir; Geniş Zaman ('work') yerine Present Perfect kullanılmalıdır."
        },
        {
          en: "They has worked at this small restaurant for three weeks.",
          pron: "dey hez vörkt et dis smool REStırant for trii viiks",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'They' çoğul özne olduğu için 'has' yerine 'have' kullanılır."
        },
        {
          en: "They started working at this small restaurant three weeks ago.",
          pron: "dey STAARtıd VÖRking et dis smool REStırant trii viiks ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu cümle işe başlama eyleminin üç hafta önce gerçekleştiğini belirten kurallı bir Past Simple cümlesidir."
        },
        {
          en: "They have worked at this small restaurant in the new city for three weeks.",
          pron: "dey hev vörkt et dis smool REStırant in dı nyuu Sİti for trii viiks",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "They have worked at this small restaurant since three weeks.",
          pron: "dey hev vörkt et dis smool REStırant sins trii viiks",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'three weeks' toplam süreyi belirttiği için 'since' değil 'for' kullanılmalıdır."
        }
      ],
      expTR: "Toplam süreyi belirten 'for three weeks' (üç haftadır) ifadesiyle 'have / has + V3' kullanılır.",
      expEN: "Use 'have / has + V3' with 'for three weeks' to express a duration continuing into the present.",
      expUA: "З виразом тривалості 'for three weeks' (три тижні) вживається конструкція 'have / has + V3'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Yılı Bildirme (Present Perfect - since)",
      tr: "Yolcular 2022'den beri bu hızlı feribot hattını kullanıyorlar.",
      ua: "Пасажи́ри користу́ються ціє́ю швидкісно́ю поро́мною лі́нією з 2022 ро́ку.",
      uaPron: "pasaJIrı korısTUyutsya tsiYEyu şvıdkısNOyu poROMnoyu Lİniyeyu z 2022 ROku",
      correctIndex: 4,
      options: [
        {
          en: "Passengers use this fast ferry line since 2022.",
          pron: "PEsıncırz yuuz dis fest FEri layn sins tventi tventi tuu",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since 2022' (2022'den beri) geçmişten bugüne uzanan süreci anlatır; Geniş Zaman ('use') kullanılmaz."
        },
        {
          en: "Passengers have used this fast ferry line for 2022.",
          pron: "PEsıncırz hev yuuzd dis fest FEri layn for tventi tventi tuu",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "2022 bir başlangıç yılıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "The company opened this fast ferry line in 2022.",
          pron: "dı KAMpıni OUpınd dis fest FEri layn in tventi tventi tuu",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu cümle hattın 2022 yılında açıldığını bildiren bitmiş bir Past Simple eylemidir."
        },
        {
          en: "Passengers has used this fast ferry line since 2022.",
          pron: "PEsıncırz hez yuuzd dis fest FEri layn sins tventi tventi tuu",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Passengers' çoğul özne olduğu için 'has' yerine 'have' kullanılır."
        },
        {
          en: "Passengers have used this fast ferry line since 2022.",
          pron: "PEsıncırz hev yuuzd dis fest FEri layn sins tventi tventi tuu",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Belirli bir yıldan ('since 2022') günümüze kadar devam eden kullanımları anlatırken 'have / has + V3 + since' kullanılır.",
      expEN: "Use 'have / has + V3 + since' for actions continuing from a specific year ('since 2022') up to now.",
      expUA: "Для дій, що тривають від певного року ('since 2022') дотепер, використовується 'have / has + V3 + since'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem (Past Simple - last summer)",
      tr: "Geçen yaz arkadaşlarımızla birlikte Varşova'yı ziyaret ettik.",
      ua: "Мину́лого лі́та ми ра́зом із дру́зями відві́дали Варша́ву.",
      uaPron: "mıNUloho Lİta mı RAzom iz DRUzyamı vidVİdalı varŞAvu",
      correctIndex: 0,
      options: [
        {
          en: "We visited Warsaw together with our friends last summer.",
          pron: "vii Vİzıtıd VOORsoo tıGEdır vid aur frendz last SAmır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We have visited Warsaw together with our friends last summer.",
          pron: "vii hev Vİzıtıd VOORsoo tıGEdır vid aur frendz last SAmır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Cümlede 'last summer' (geçen yaz) gibi net bir geçmiş zaman zarfı varsa 'have + V3' kullanılamaz; fiil V2 ('visited') olmalıdır."
        },
        {
          en: "We have visited Warsaw twice with our friends.",
          pron: "vii hev Vİzıtıd VOORsoo tvays vid aur frendz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu cümle zaman belirtmeden Varşova'yı iki kez ziyaret etme deneyimini anlatan Present Perfect cümlesidir; 'geçen yaz' bilgisini vermez."
        },
        {
          en: "We did visited Warsaw together with our friends last summer.",
          pron: "vii did Vİzıtıd VOORsoo tıGEdır vid aur frendz last SAmır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('visited') kullanılır."
        },
        {
          en: "We visit Warsaw together with our friends last summer.",
          pron: "vii Vİzıt VOORsoo tıGEdır vid aur frendz last SAmır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last summer' geçmiş zamanı gösterdiği için fiil yalın halde ('visit') değil 2. halde ('visited') olmalıdır."
        }
      ],
      expTR: "'Last summer' (geçen yaz) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: visited) kullanılır.",
      expEN: "Always use the Past Simple (V2: visited) with specific past time expressions like 'last summer'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last summer', завжди використовується Past Simple (V2: visited)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu (Past Simple - When did...?)",
      tr: "Dün akşam havaalanından otele taksiyle saat kaçta vardınız?",
      ua: "О ко́трій годи́ні ви вчо́ра вве́чері прибули́ на таксі́ з аеропо́рту в готе́ль?",
      uaPron: "o KOTriy hoDİni vı VÇOra VVEçeri prıbuLI na takSİ z aeroPORtu v hoTEL",
      correctIndex: 1,
      options: [
        {
          en: "What time have you arrived at the hotel from the airport last night?",
          pron: "vat taym hev yuu ıRAYVD et dı houTEL from dı ERport last nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'What time' ve 'last night' kesin geçmiş zamanı sorar; 'have + V3' yerine 'did + yalın fiil' kullanılmalıdır."
        },
        {
          en: "What time did you arrive at the hotel from the airport last night?",
          pron: "vat taym did yuu ıRAYV et dı houTEL from dı ERport last nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Have you already arrived at the hotel from the airport?",
          pron: "hev yuu oolREdi ıRAYVD et dı houTEL from dı ERport",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek otele varıp varmadığınızı soran Present Perfect sorusudur; dün akşamki saati sormaz."
        },
        {
          en: "What time did you arrived at the hotel from the airport last night?",
          pron: "vat taym did yuu ıRAYVD et dı houTEL from dı ERport last nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili kullanıldığında ana fiil '-ed' almaz, yalın halde ('arrive') kalır."
        },
        {
          en: "What time you arrived at the hotel from the airport last night?",
          pron: "vat taym yuu ıRAYVD et dı houTEL from dı ERport last nayt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Gramer kurallarına uygun geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "Geçmişteki kesin saati veya zamanı sorarken ('What time... last night?') 'did + özne + yalın fiil' kullanılır.",
      expEN: "Use 'did + subject + base verb' when asking about a specific time in the past ('What time... last night?').",
      expUA: "Коли запитується про точний час у минулому ('What time... last night?'), використовується 'did + підмет + початкове дієслово'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Belirsiz Geçmiş Sonuç (Present Perfect - V3)",
      tr: "Yolcu tren biletini kaybetti, bu yüzden şimdi gişede yenisini alıyor.",
      ua: "Пасажи́р загуби́в свій квито́к на по́їзд, тому́ за́раз купу́є нови́й у ка́сі.",
      uaPron: "pasaJIR zahuBIV sviy kvıTOK na POyizd, toMU ZAraz kuPUye noVIY u KAsi",
      correctIndex: 2,
      options: [
        {
          en: "The passenger lost his train ticket yesterday morning.",
          pron: "dı PEsıncır lost hiz treyn Tİkıt YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek biletin dün sabah kaybolduğunu bildiren Past Simple cümlesidir; şu anki sonuca vurgu yapmaz."
        },
        {
          en: "The passenger has lose his train ticket, so he is buying a new one now.",
          pron: "dı PEsıncır hez luuz hiz treyn Tİkıt, sou hii iz BAYing ı nyuu van nau",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('lose') değil 3. hali ('lost') kullanılmalıdır."
        },
        {
          en: "The passenger has lost his train ticket, so he is buying a new one at the counter now.",
          pron: "dı PEsıncır hez lost hiz treyn Tİkıt, sou hii iz BAYing ı nyuu van et dı KAUNtır nau",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The passenger have lost his train ticket, so he is buying a new one now.",
          pron: "dı PEsıncır hev lost hiz treyn Tİkıt, sou hii iz BAYing ı nyuu van nau",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passenger' tekil özne olduğu için 'have' yerine 'has' kullanılmalıdır."
        },
        {
          en: "The passenger has lost his train ticket two days ago.",
          pron: "dı PEsıncır hez lost hiz treyn Tİkıt tuu deyz ıGOU",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'two days ago' (iki gün önce) kesin geçmiş zaman zarfıdır; 'has lost' ile kullanılamaz."
        }
      ],
      expTR: "Geçmişte ne zaman olduğu belirtilmeyen ama etkisi tam şu an devam eden durumlarda ('so he is buying a new one now') Present Perfect kullanılır.",
      expEN: "Use the Present Perfect when the exact time is not stated and the result affects the present moment.",
      expUA: "Present Perfect вживається, коли точний час дії не вказано, але її результат безпосередньо впливає на теперішній момент."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V2 vs. V3 (Past Simple - yesterday)",
      tr: "Dün sabah parkta beş kilometre koştuk ve ardından kafede kahve içtik.",
      ua: "Вчо́ра вранці́ ми пробі́гли п'ять кіломе́трів у па́рку, а по́тім ви́пили ка́ви в кафе́.",
      uaPron: "VÇOra vranTSİ mı proBİhlı pyat kiloMETriv u PARku, a POtim VIpılı KAvı v kaFE",
      correctIndex: 3,
      options: [
        {
          en: "We have run five kilometers in the park yesterday morning.",
          pron: "vii hev ran fayv kiLAmıtırz in dı paark YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için 'have run' kullanılamaz; fiil V2 ('ran') olmalıdır."
        },
        {
          en: "We have already run five kilometers in the park today.",
          pron: "vii hev oolREdi ran fayv kiLAmıtırz in dı paark tıDEY",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek bugün çoktan beş kilometre koşulduğunu bildiren Present Perfect cümlesidir; 'dün sabah' anlamını vermez."
        },
        {
          en: "We runned five kilometers in the park and drank coffee yesterday morning.",
          pron: "vii rand fayv kiLAmıtırz in dı paark end drenk KAfi YEStırdey MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'run' düzensiz bir fiildir; 2. hali '-ed' alarak 'runned' değil 'ran' olur."
        },
        {
          en: "We ran five kilometers in the park and drank coffee at the cafe yesterday morning.",
          pron: "vii ren fayv kiLAmıtırz in dı paark end drenk KAfi et dı kaFEY YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We run five kilometers in the park and drink coffee yesterday morning.",
          pron: "vii ran fayv kiLAmıtırz in dı paark end drink KAfi YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' geçmiş zamanı gösterdiği için fiiller yalın halde değil 2. halde ('ran', 'drank') olmalıdır."
        }
      ],
      expTR: "'Yesterday morning' ile bitmiş geçmiş eylemler anlatılırken düzensiz fiillerin 2. halleri ('ran', 'drank') kullanılır.",
      expEN: "With 'yesterday morning', use the Past Simple (V2) forms of irregular verbs ('ran', 'drank') for finished actions.",
      expUA: "З виразом 'yesterday morning' для завершених дій вживаються форми Past Simple (V2) неправильних дієслів ('ran', 'drank')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 (Present Perfect - written/seen)",
      tr: "Arkadaşım az önce bana yeni seyahat planını mesajla yazdı.",
      ua: "Мій друг що́йно написа́в мені́ у повідомле́нні свій нови́й план по́дорожі.",
      uaPron: "miy druh ŞÇOYno napıSAV meNİ u povidomLENni sviy noVIY plan POdoroji",
      correctIndex: 4,
      options: [
        {
          en: "My friend has just wrote his new travel plan to me in a message.",
          pron: "may frend hez cast rout hiz nyuu TREvıl plen tu mii in ı MEsıc",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiilin 2. hali ('wrote') değil 3. hali ('written') kullanılmalıdır."
        },
        {
          en: "My friend wrote his new travel plan to me in a message last night.",
          pron: "may frend rout hiz nyuu TREvıl plen tu mii in ı MEsıc last nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dün gece gerçekleşmiş bitmiş bir olayı anlatan Past Simple cümlesidir; 'az önce' anlamı vermez."
        },
        {
          en: "My friend has just written his new travel plan to me two hours ago.",
          pron: "may frend hez cast Rİtın hiz nyuu TREvıl plen tu mii tuu AUrZ ıGOU",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'two hours ago' (iki saat önce) kesin geçmiş zaman zarfı olduğu için 'has written' ile kullanılamaz."
        },
        {
          en: "My friend have just written his new travel plan to me in a message.",
          pron: "may frend hev cast Rİtın hiz nyuu TREvıl plen tu mii in ı MEsıc",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My friend' tekil özne olduğu için 'have' yerine 'has' kullanılmalıdır."
        },
        {
          en: "My friend has just written his new travel plan to me in a message.",
          pron: "may frend hez cast Rİtın hiz nyuu TREvıl plen tu mii in ı MEsıc",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken her zaman fiilin 3. hali (write - wrote - written) kullanılır.",
      expEN: "Always use the past participle (V3: write - wrote - written) when forming the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів завжди використовується третя форма (write - wrote - written)."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 2 (SORULAR: 16 - 26)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Sanat ve Müze (Present Perfect - ever)",
      tr: "Kuzenin hiç yerel müzedeki eski tabloları gördü mü?",
      ua: "Твій двою́рідний брат коли́-не́будь ба́чив старі́ карти́ни в місце́вому музе́ї?",
      uaPron: "tviy dvoYUridnıy brat koLI NEbud BAçıv staRİ karTInı v misTSEvomu muZEyi",
      correctIndex: 2,
      options: [
        {
          en: "Did your cousin ever seen the old paintings at the museum?",
          pron: "did yor KAzın Evır siin dı ould PEYNtingz et dı myuuZİİım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra fiilin 3. hali ('seen') kullanılmaz; ayrıca hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Your cousin saw the old paintings at the museum last Sunday.",
          pron: "yor KAzın soo dı ould PEYNtingz et dı myuuZİİım last SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen pazar gerçekleşmiş bitmiş bir ziyareti anlatan Past Simple cümlesidir; genel hayat deneyimini sormaz."
        },
        {
          en: "Has your cousin ever seen the old paintings at the museum?",
          pron: "hez yor KAzın Evır siin dı ould PEYNtingz et dı myuuZİİım",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has your cousin ever saw the old paintings at the museum?",
          pron: "hez yor KAzın Evır soo dı ould PEYNtingz et dı myuuZİİım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('saw') değil 3. hali ('seen') kullanılmalıdır."
        },
        {
          en: "Have your cousin ever seen the old paintings at the museum?",
          pron: "hev yor KAzın Evır siin dı ould PEYNtingz et dı myuuZİİım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'your cousin' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyunca edinilen deneyimleri sorarken 'Has + özne + ever + V3 (seen)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (seen)' to ask about life experiences.",
      expUA: "Для запитань про життєвий досвід з підметом в однині використовується 'Has + підмет + ever + V3 (seen)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Fırın (Present Perfect - just)",
      tr: "Fırıncı az önce sıcak elmalı turtaları fırından çıkardı.",
      ua: "Пе́кар що́йно ви́йняв гаря́чі я́блучні пироги́ з пе́чі.",
      uaPron: "PEkar ŞÇOYno VIYnyav haRYAçi YAbluçni pıroHI z PEçi",
      correctIndex: 0,
      options: [
        {
          en: "The baker has just taken the hot apple pies out.",
          pron: "dı BEYkır hez cast TEYkın dı hat Epıl payz aut",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The baker has just took the hot apple pies out.",
          pron: "dı BEYkır hez cast tuk dı hat Epıl payz aut",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiilin 2. hali ('took') değil 3. hali ('taken') kullanılmalıdır."
        },
        {
          en: "The baker took the hot apple pies out ten minutes ago.",
          pron: "dı BEYkır tuk dı hat Epıl payz aut ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek eylemin on dakika önce bittiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The baker has just taken the hot apple pies yesterday.",
          pron: "dı BEYkır hez cast TEYkın dı hat Epıl payz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile kullanılamaz."
        },
        {
          en: "The baker have just taken the hot apple pies out.",
          pron: "dı BEYkır hev cast TEYkın dı hat Epıl payz aut",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The baker' tekil özne olduğu için 'have' yerine 'has' kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için 'has + just + V3 (taken)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (taken)' to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, вживається 'has + just + V3 (taken)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Kütüphane (Present Perfect - already)",
      tr: "Öğrenciler bugün yeni tarih kitaplarını çoktan ödünç aldılar.",
      ua: "Студе́нти сього́дні вже пози́чили нові́ книжки́ з істо́рії.",
      uaPron: "stuDENtı syoHODni vje poZIçılı noVİ knıjKI z isTOriyi",
      correctIndex: 4,
      options: [
        {
          en: "The students already borrow the new history books this morning.",
          pron: "dı STUUdınts oolREdi BArou dı nyuu HİStıri buks dis MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir eylemi anlatmak için Geniş Zaman ('borrow') değil Present Perfect ('have already borrowed') kullanılmalıdır."
        },
        {
          en: "The students have borrowed the new history books yet.",
          pron: "dı STUUdınts hev BAroud dı nyuu HİStıri buks yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The students borrowed the new history books from the library yesterday.",
          pron: "dı STUUdınts BAroud dı nyuu HİStıri buks fram dı LAYbreri YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dün gerçekleşmiş bitmiş bir işlemi bildiren Past Simple cümlesidir; 'bugün çoktan' anlamını vermez."
        },
        {
          en: "The students has already borrowed the new history books today.",
          pron: "dı STUUdınts hez oolREdi BAroud dı nyuu HİStıri buks tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The students' çoğul özne olduğu için 'has' yerine 'have' kullanılmalıdır."
        },
        {
          en: "The students have already borrowed the new history books today.",
          pron: "dı STUUdınts hev oolREdi BAroud dı nyuu HİStıri buks tıDEY",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Çoğul öznelerle olumlu cümlede 'have already + V3 (borrowed)' yapısı kullanılır.",
      expEN: "With plural subjects in positive sentences, use 'have already + V3 (borrowed)'.",
      expUA: "З підметом у множині у стверджувальних реченнях вживається 'have already + V3 (borrowed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Bisiklet (Present Perfect - yet)",
      tr: "Emma henüz yeni bisiklet kaskını açmadı.",
      ua: "Е́мма ще не відкри́ла свій нови́й велосипе́дний шоло́м.",
      uaPron: "EMma şçe ne vidKRIla sviy noVIY velosıPEDnıy şoLOM",
      correctIndex: 1,
      options: [
        {
          en: "Emma didn't opened her new bicycle helmet yet.",
          pron: "EMı Dİdınt OUpınd hör nyuu BAYsıkıl HELmıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Emma hasn't opened her new bicycle helmet yet.",
          pron: "EMı HEzınt OUpınd hör nyuu BAYsıkıl HELmıt yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Emma hasn't already opened her new bicycle helmet yet.",
          pron: "EMı HEzınt oolREdi OUpınd hör nyuu BAYsıkıl HELmıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Emma opened her new bicycle helmet box last night.",
          pron: "EMı OUpınd hör nyuu BAYsıkıl HELmıt baks last nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu cümle dün gece kutunun açıldığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Emma haven't opened her new bicycle helmet yet.",
          pron: "EMı HEvınt OUpınd hör nyuu BAYsıkıl HELmıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Emma' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemler için tekil öznelerle 'hasn't + V3 + yet' kalıbı kullanılır.",
      expEN: "For actions that have not happened yet, use 'hasn't + V3 + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися, з підметом в однині вживається 'hasn't + V3 + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Mahalle ve Yaşam (Present Perfect - for)",
      tr: "Komşularımız altı yıldır bu sessiz mahallede yaşıyorlar.",
      ua: "На́ші сусі́ди живу́ть у цьо́му ти́хому райо́ні шість ро́ків.",
      uaPron: "NAşi suSİdı jıVUT u TSYOmu TIhomu raYOni şist ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "Our neighbors live in this quiet neighborhood for six years.",
          pron: "aur NEYbırz liv in dis KVAYıt NEYbırhud for siks yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for six years' (altı yıldır) geçmişten bugüne süren bir durumu anlatır; Geniş Zaman ('live') kullanılmaz."
        },
        {
          en: "Our neighbors have lived in this quiet neighborhood since six years.",
          pron: "aur NEYbırz hev livd in dis KVAYıt NEYbırhud sins siks yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'six years' başlangıç tarihi değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "Our neighbors moved to this quiet neighborhood six years ago.",
          pron: "aur NEYbırz muuvd tuu dis KVAYıt NEYbırhud siks yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek taşınma eyleminin altı yıl önce bittiğini bildiren Past Simple cümlesidir."
        },
        {
          en: "Our neighbors have lived in this quiet neighborhood for six years.",
          pron: "aur NEYbırz hev livd in dis KVAYıt NEYbırhud for siks yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our neighbors has lived in this quiet neighborhood for six years.",
          pron: "aur NEYbırz hez livd in dis KVAYıt NEYbırhud for siks yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our neighbors' çoğul özne olduğu için 'has' yerine 'have' kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp hala devam eden ikamet sürelerini ('for six years') ifade ederken 'have / has + V3' kullanılır.",
      expEN: "Use 'have / has + V3' with 'for six years' for living situations continuing up to now.",
      expUA: "Для тривалого проживання, що почалося в минулому й триває досі ('for six years'), вживається 'have / has + V3'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Günü Bildirme - Müzik Okulu (Present Perfect - since)",
      tr: "Liam pazartesiden beri bu müzik okulunda gitar çalıyor.",
      ua: "Ліа́м гра́є на гіта́рі в цій музи́чній шко́лі з понеді́лка.",
      uaPron: "liAM HRAye na hiTAri v tsiy muZIÇniy ŞKOli z poneDİLka",
      correctIndex: 0,
      options: [
        {
          en: "Liam has played the guitar at this music school since Monday.",
          pron: "Lİİım hez pleyd dı giTAAR et dis MYUUzik skuul sins MANdey",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Liam plays the guitar at this music school since Monday.",
          pron: "Lİİım pleyz dı giTAAR et dis MYUUzik skuul sins MANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since Monday' (pazartesiden beri) belirli bir başlangıç gününden bugüne uzanan süreci bildirir; Geniş Zaman ('plays') kullanılmaz."
        },
        {
          en: "Liam has played the guitar at this music school for Monday.",
          pron: "Lİİım hez pleyd dı giTAAR et dis MYUUzik skuul for MANdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Monday' bir başlangıç günüdür; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Liam played the guitar at the school concert last Monday.",
          pron: "Lİİım pleyd dı giTAAR et dı skuul KAnsırt last MANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen pazartesi konserde gitar çalındığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Liam have played the guitar at this music school since Monday.",
          pron: "Lİİım hev pleyd dı giTAAR et dis MYUUzik skuul sins MANdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Liam' tekil özne olduğu için 'have' yerine 'has' kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı günü ('since Monday') belirtirken 'has + V3 + since' kalıbı kullanılır.",
      expEN: "Use 'has + V3 + since' when stating the exact day an ongoing action began ('since Monday').",
      expUA: "Коли вказується конкретний день початку тривалої дії ('since Monday'), вживається 'has + V3 + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Yüzme Kulübü (Present Perfect - How long)",
      tr: "Chloe ve Maya ne zamandır aynı kulüpte yüzüyorlar?",
      ua: "Як до́вго Хло́я та Ма́йя пла́вають в одно́му клу́бі?",
      uaPron: "yak DOVho HLOya ta MAYya PLAvayut v odNOmu KLUbi",
      correctIndex: 2,
      options: [
        {
          en: "How long do Chloe and Maya swim at the same club?",
          pron: "hau long duu KLOUi end MAYı svim et dı seym klab",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır sürdüğünü soran 'How long' sorularında Geniş Zaman ('do ... swim') kullanılmaz."
        },
        {
          en: "How long have Chloe and Maya swam at the same club?",
          pron: "hau long hev KLOUi end MAYı svem et dı seym klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'swim' düzensiz bir fiildir (swim - swam - swum); 'have' sonrasında 3. hali olan 'swum' kullanılmalıdır."
        },
        {
          en: "How long have Chloe and Maya swum at the same club?",
          pron: "hau long hev KLOUi end MAYı svam et dı seym klab",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "When did Chloe and Maya join the local swimming club?",
          pron: "ven did KLOUi end MAYı coyn dı LOUkıl SVİming klab",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulübe ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Chloe and Maya swum at the same club?",
          pron: "hau long hez KLOUi end MAYı svam et dı seym klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Chloe and Maya' çoğul özne olduğu için 'has' yerine 'have' kullanılmalıdır."
        }
      ],
      expTR: "Devam eden sürecin uzunluğunu sorarken 'How long + have + çoğul özne + V3 (swum)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (swum)' to ask about an ongoing duration.",
      expUA: "Щоб запитати про тривалість дії з підметом у множині, використовується 'How long + have + підмет + V3 (swum)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Tiyatro (Past Simple - yesterday afternoon)",
      tr: "Dün öğleden sonra şehir tiyatrosunda harika bir oyun izledik.",
      ua: "Вчо́ра вдень ми подиви́лися чудо́ву виста́ву в місько́му теа́трі.",
      uaPron: "VÇOra vden mı podıVIlısya çuDOvu vısTAvu v misKOmu teATri",
      correctIndex: 4,
      options: [
        {
          en: "We have watched a wonderful play at the city theater yesterday.",
          pron: "vii hev vaçt ı VANdırfıl pley et dı Sİti Tİİıtır YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have watched' kullanılamaz; fiil V2 ('watched') olmalıdır."
        },
        {
          en: "We have watched three wonderful plays at the city theater recently.",
          pron: "vii hev vaçt trii VANdırfıl pleyz et dı Sİti Tİİıtır Rİİsıntli",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek son zamanlarda üç oyun izlendiğini bildiren Present Perfect cümlesidir; 'dün öğleden sonra' bilgisini vermez."
        },
        {
          en: "We did watched a wonderful play at the city theater yesterday.",
          pron: "vii did vaçt ı VANdırfıl pley et dı Sİti Tİİıtır YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('watched') kullanılır."
        },
        {
          en: "We watch a wonderful play at the city theater yesterday afternoon.",
          pron: "vii vaç ı VANdırfıl pley et dı Sİti Tİİıtır YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' geçmiş zamanı gösterdiği için fiil yalın halde ('watch') değil 2. halde ('watched') olmalıdır."
        },
        {
          en: "We watched a wonderful play at the city theater yesterday afternoon.",
          pron: "vii vaçt ı VANdırfıl pley et dı Sİti Tİİıtır YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday afternoon' gibi net geçmiş zaman ifadeleriyle her zaman Past Simple (V2: watched) kullanılır.",
      expEN: "Always use the Past Simple (V2: watched) with specific past time expressions like 'yesterday afternoon'.",
      expUA: "З конкретними вказівниками минулого часу, такими як 'yesterday afternoon', завжди вживається Past Simple (V2: watched)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Posta ve Teslimat (Past Simple - When did...?)",
      tr: "Postacı ağır hediye paketini ne zaman teslim etti?",
      ua: "Коли́ листоно́ша доста́вив важку́ подарунко́ву поси́лку?",
      uaPron: "koLI lıstoNOşa dosTAvıv vajKU podarunKOvu poSILku",
      correctIndex: 1,
      options: [
        {
          en: "When has the mail carrier delivered the heavy gift package?",
          pron: "ven hez dı meyl KEriır diLİvırd dı HEvi gift PEkıc",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... delivered') kullanılmaz."
        },
        {
          en: "When did the mail carrier deliver the heavy gift package?",
          pron: "ven did dı meyl KEriır diLİvır dı HEvi gift PEkıc",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did the mail carrier delivered the heavy gift package?",
          pron: "ven did dı meyl KEriır diLİvırd dı HEvi gift PEkıc",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('deliver') kalır."
        },
        {
          en: "The mail carrier has just delivered the heavy gift package.",
          pron: "dı meyl KEriır hez cast diLİvırd dı HEvi gift PEkıc",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek paketin az önce teslim edildiğini bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When the mail carrier delivered the heavy gift package?",
          pron: "ven dı meyl KEriır diLİvırd dı HEvi gift PEkıc",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin zaman sorulurken 'When + did + özne + yalın fiil (deliver)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (deliver)' when asking about a specific past time.",
      expUA: "Для запитань із 'When' про точний час у минулому вживається 'When + did + підмет + початкове дієслово (deliver)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Alışveriş ve Hediye (Present Perfect - chosen)",
      tr: "Noah az önce arkadaşı için güzel bir doğum günü kartı seçti.",
      ua: "Но́а що́йно обра́в га́рну листі́вку до дня наро́дження для свого́ дру́га.",
      uaPron: "NOa ŞÇOYno obRAV HARnu lısTİVku do dnya naRODjennya dlya svoHO DRUha",
      correctIndex: 3,
      options: [
        {
          en: "Noah has just chose a nice birthday card for his friend.",
          pron: "NOuı hez cast çouz ı nays BÖRΘdey kaard for hiz frend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiilin 2. hali ('chose') değil 3. hali ('chosen') kullanılmalıdır."
        },
        {
          en: "Noah chose a nice birthday card at the shop yesterday.",
          pron: "NOuı çouz ı nays BÖRΘdey kaard et dı şap YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dün dükkanda kart seçildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Noah has just chosen a nice birthday card two hours ago.",
          pron: "NOuı hez cast ÇOUzın ı nays BÖRΘdey kaard tuu AUrZ ıGOU",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'two hours ago' (iki saat önce) kesin geçmiş zaman zarfı olduğu için 'has chosen' ile kullanılamaz."
        },
        {
          en: "Noah has just chosen a nice birthday card for his friend.",
          pron: "NOuı hez cast ÇOUzın ı nays BÖRΘdey kaard for hiz frend",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Noah have just chosen a nice birthday card for his friend.",
          pron: "NOuı hev cast ÇOUzın ı nays BÖRΘdey kaard for hiz frend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Noah' tekil özne olduğu için 'have' yerine 'has' kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken her zaman fiilin 3. hali (choose - chose - chosen) kullanılır.",
      expEN: "Always use the past participle (V3: choose - chose - chosen) in Present Perfect sentences.",
      expUA: "При утворенні Present Perfect для неправильних дієслів завжди використовується третя форма (choose - chose - chosen)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V2 - Pazar Alışverişi (Past Simple - last weekend)",
      tr: "Geçen hafta sonu çiftçi pazarından taze sebzeler satın aldık.",
      ua: "Мину́лих вихідни́х ми купи́ли сві́жі о́вочі на фе́рмерському ри́нку.",
      uaPron: "mıNUluh vıhidNIH mı kuPIlı SVİji Ovoçi na FERmerskomu RINku",
      correctIndex: 0,
      options: [
        {
          en: "We bought fresh vegetables at the farmers market last weekend.",
          pron: "vii boot freş VECtıbılz et dı FAARmırz MAARkıt last VİİKend",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We have bought fresh vegetables at the farmers market last weekend.",
          pron: "vii hev boot freş VECtıbılz et dı FAARmırz MAARkıt last VİİKend",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last weekend' (geçen hafta sonu) kesin geçmiş zaman zarfı olduğu için 'have bought' kullanılamaz; doğrudan V2 ('bought') gerekir."
        },
        {
          en: "We have already bought fresh vegetables for tonight's dinner.",
          pron: "vii hev oolREdi boot freş VECtıbılz for tıNAYTS Dİnır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek bu akşamki yemek için çoktan sebze alındığını bildiren Present Perfect cümlesidir; 'geçen hafta sonu' anlamını vermez."
        },
        {
          en: "We buyed fresh vegetables at the farmers market last weekend.",
          pron: "vii bayd freş VECtıbılz et dı FAARmırz MAARkıt last VİİKend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'buy' düzensiz bir fiildir; 2. hali '-ed' alarak 'buyed' değil 'bought' olur."
        },
        {
          en: "We buy fresh vegetables at the farmers market last weekend.",
          pron: "vii bay freş VECtıbılz et dı FAARmırz MAARkıt last VİİKend",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last weekend' geçmiş zamanı gösterdiği için fiil yalın halde ('buy') değil 2. halde ('bought') olmalıdır."
        }
      ],
      expTR: "'Last weekend' (geçen hafta sonu) ile bitmiş eylemler anlatılırken düzensiz fiilin 2. hali ('bought') kullanılır.",
      expEN: "With 'last weekend', use the Past Simple (V2: bought) for completed past actions.",
      expUA: "З виразом 'last weekend' для завершених у минулому дій використовується друга форма неправильного дієслова ('bought')."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 3 (SORULAR: 27 - 36)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Ev Yapımı Pizza (Present Perfect - ever)",
      tr: "Oliver hiç arkadaşları için ev yapımı pizza pişirdi mi?",
      ua: "Оліве́р коли́-не́будь пік дома́шню пі́цу для свої́х дру́зів?",
      uaPron: "oliVER koLI NEbud pik doMAŞnyu Pİtsu dlya svoYİH DRUziv",
      correctIndex: 1,
      options: [
        {
          en: "Did Oliver ever baked homemade pizza for his friends?",
          pron: "did ALıvır Evır beykt HOUMmeyd Pİİtsı for hiz frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Has Oliver ever baked homemade pizza for his friends?",
          pron: "hez ALıvır Evır beykt HOUMmeyd Pİİtsı for hiz frendz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Oliver baked homemade pizza for his friends last Friday.",
          pron: "ALıvır beykt HOUMmeyd Pİİtsı for hiz frendz last FRAYdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen cuma gerçekleşmiş bitmiş bir olayı anlatan Past Simple düz cümlesidir; hayat deneyimi sormaz."
        },
        {
          en: "Have Oliver ever baked homemade pizza for his friends?",
          pron: "hev ALıvır Evır beykt HOUMmeyd Pİİtsı for hiz frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Oliver' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Oliver never baked homemade pizza for his friends?",
          pron: "hez ALıvır NEvır beykt HOUMmeyd Pİİtsı for hiz frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (baked)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (baked)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (baked)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Gün Batımı Fotoğrafı (Present Perfect - just)",
      tr: "Sophia az önce parlak bir gün batımı fotoğrafı çekti.",
      ua: "Софі́я що́йно зроби́ла яскра́ве фо́то за́ходу со́нця.",
      uaPron: "soFİya ŞÇOYno zroBIla yasKRAve FOto ZAhoDu SONtsya",
      correctIndex: 3,
      options: [
        {
          en: "Sophia has just capture a bright sunset photo.",
          pron: "souFİİı hez cast KEPçır ı brayt SANset FOUtou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('capture') değil 3. hali ('captured') kullanılmalıdır."
        },
        {
          en: "Sophia captured a bright sunset photo ten minutes ago.",
          pron: "souFİİı KEPçırd ı brayt SANset FOUtou ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek eylemin on dakika önce bittiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Sophia has just captured a bright sunset photo yesterday.",
          pron: "souFİİı hez cast KEPçırd ı brayt SANset FOUtou YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "Sophia has just captured a bright sunset photo.",
          pron: "souFİİı hez cast KEPçırd ı brayt SANset FOUtou",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Sophia have just captured a bright sunset photo.",
          pron: "souFİİı hev cast KEPçırd ı brayt SANset FOUtou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Sophia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (captured)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (captured)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (captured)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Macera Romanı (Present Perfect - yet)",
      tr: "Lucas henüz yeni macera romanını bitirmedi.",
      ua: "Лу́кас ще не дочита́в свій нови́й приго́дницький рома́н.",
      uaPron: "LUkas şçe ne doçıTAV sviy noVIY prıHODnıtskıy roMAN",
      correctIndex: 0,
      options: [
        {
          en: "Lucas hasn't finished his new adventure novel yet.",
          pron: "LUUkıs HEzınt Fİnişt hiz nyuu ıdVENçır NAvıl yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Lucas didn't finished his new adventure novel yet.",
          pron: "LUUkıs Dİdınt Fİnişt hiz nyuu ıdVENçır NAvıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Lucas finished his thrilling adventure novel two days ago.",
          pron: "LUUkıs Fİnişt hiz ΘRİling ıdVENçır NAvıl tuu deyz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu cümle kitabın iki gün önce bittiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Lucas hasn't already finished his new adventure novel yet.",
          pron: "LUUkıs HEzınt oolREdi Fİnişt hiz nyuu ıdVENçır NAvıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Lucas haven't finished his new adventure novel yet.",
          pron: "LUUkıs HEvınt Fİnişt hiz nyuu ıdVENçır NAvıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Lucas' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 + yet' with singular subjects.",
      expUA: "Для дій, які ще не завершилися дотепер, з підметом в однині вживається 'hasn't + V3 + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Tenis Antrenmanı (Present Perfect - for)",
      tr: "Mia sekiz aydır antrenörüyle tenis çalışıyor.",
      ua: "Мі́а трену́ється з те́нісу зі свої́м тре́нером ві́сім мі́сяців.",
      uaPron: "Mİa treNUyetsya z TEnisu zi svoYİM TREnerom Vİsim Mİsyatsiv",
      correctIndex: 4,
      options: [
        {
          en: "Mia practices tennis with her coach for eight months.",
          pron: "Mİİı PREKtısız TEnıs vid hör kouç for eyt manθs",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for eight months' (sekiz aydır) geçmişten bugüne süren bir durumu anlatır; Geniş Zaman ('practices') kullanılmaz."
        },
        {
          en: "Mia has practiced tennis with her coach since eight months.",
          pron: "Mİİı hez PREKtıst TEnıs vid hör kouç sins eyt manθs",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eight months' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "Mia started tennis lessons with her coach eight months ago.",
          pron: "Mİİı STAARtıd TEnıs LEsınz vid hör kouç eyt manθs ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek derslerin sekiz ay önce başladığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Mia have practiced tennis with her coach for eight months.",
          pron: "Mİİı hev PREKtıst TEnıs vid hör kouç for eyt manθs",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Mia has practiced tennis with her coach for eight months.",
          pron: "Mİİı hez PREKtıst TEnıs vid hör kouç for eyt manθs",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for eight months') ifade ederken 'has + V3' kullanılır.",
      expEN: "Use 'has + V3' with 'for eight months' to express an activity continuing up to the present.",
      expUA: "Для діяльності, що почалася в минулому й триває дотепер ('for eight months'), вживається 'has + V3'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Zamanı Bildirme - Sokak Portreleri (Present Perfect - since)",
      tr: "Leo geçen bahardan beri renkli sokak portreleri çiziyor.",
      ua: "Ле́о малю́є яскра́ві ву́личні портре́ти з мину́лої весни́.",
      uaPron: "LEo maLYUye yasKRAvi VUlıçni porTREtı z mıNUloyi vesNI",
      correctIndex: 2,
      options: [
        {
          en: "Leo draws colorful street portraits since last spring.",
          pron: "Lİİou drooz KAlırfıl striit POORtrıts sins lest spring",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since last spring' (geçen bahardan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('draws') kullanılmaz."
        },
        {
          en: "Leo has drew colorful street portraits since last spring.",
          pron: "Lİİou hez druu KAlırfıl striit POORtrıts sins lest spring",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('drew') değil 3. hali ('drawn') kullanılmalıdır."
        },
        {
          en: "Leo has drawn colorful street portraits since last spring.",
          pron: "Lİİou hez droon KAlırfıl striit POORtrıts sins lest spring",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Leo drew colorful street portraits at the festival last spring.",
          pron: "Lİİou druu KAlırfıl striit POORtrıts et dı FEStıvıl lest spring",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen bahar festivalde çizim yapıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Leo has drawn colorful street portraits for last spring.",
          pron: "Lİİou hez droon KAlırfıl striit POORtrıts for lest spring",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'last spring' belirli bir başlangıç dönemidir; 'for' yerine 'since' kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı dönemi ('since last spring') belirtirken 'has + V3 (drawn) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (drawn) + since' when stating the starting point of an ongoing activity ('since last spring').",
      expUA: "Коли вказується початковий момент тривалої дії ('since last spring'), вживається 'has + V3 (drawn) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Orman Yürüyüşü (Present Perfect - How long)",
      tr: "Clara ve Zoe ne zamandır orman patikalarında yürüyüş yapıyorlar?",
      ua: "Як до́вго Кла́ра та Зо́ї хо́дять у по́ходи лісови́ми стежка́ми?",
      uaPron: "yak DOVho KLAra ta ZOyi HOdyat u POhodı lisoVImı stejKAmı",
      correctIndex: 1,
      options: [
        {
          en: "How long do Clara and Zoe hike on forest trails?",
          pron: "hau long duu KLErı end ZOUi hayk on FOrıst treylz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... hike') kullanılmaz."
        },
        {
          en: "How long have Clara and Zoe hiked on forest trails?",
          pron: "hau long hev KLErı end ZOUi haykt on FOrıst treylz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long did Clara and Zoe hiked on forest trails?",
          pron: "hau long did KLErı end ZOUi haykt on FOrıst treylz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Clara and Zoe explore that mountain trail together?",
          pron: "ven did KLErı end ZOUi iksPLOOR det MAUNtın treyl tıGEdır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek patikayı ne zaman keşfettiklerini soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Clara and Zoe hiked on forest trails?",
          pron: "hau long hez KLErı end ZOUi haykt on FOrıst treylz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara and Zoe' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden sürecin uzunluğunu sorarken çoğul öznelerle 'How long + have + özne + V3 (hiked)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (hiked)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість дії з підметом у множині, використовується 'How long + have + підмет + V3 (hiked)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Akvaryum Gezisi (Past Simple - yesterday)",
      tr: "Çocuklar dün akvaryumda oyuncu yunusları izlediler.",
      ua: "Ді́ти вчо́ра спостеріга́ли за грайли́вими дельфі́нами в аква́ріумі.",
      uaPron: "Dİtı VÇOra sposteriHAlı za hrayLIvımı delFİnamı v akVAriumi",
      correctIndex: 3,
      options: [
        {
          en: "The children have watched playful dolphins at the aquarium yesterday.",
          pron: "dı ÇİLdrın hev vaçt PLEYfıl DALfınz et di ıKVEriyım YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have watched' kullanılamaz; fiil V2 ('watched') olmalıdır."
        },
        {
          en: "The children have seen playful dolphins at the aquarium twice.",
          pron: "dı ÇİLdrın hev siin PLEYfıl DALfınz et di ıKVEriyım tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden iki kez yunus görme deneyimini anlatan Present Perfect cümlesidir; 'dün' bilgisini vermez."
        },
        {
          en: "The children did watched playful dolphins at the aquarium yesterday.",
          pron: "dı ÇİLdrın did vaçt PLEYfıl DALfınz et di ıKVEriyım YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('watched') kullanılır."
        },
        {
          en: "The children watched playful dolphins at the aquarium yesterday.",
          pron: "dı ÇİLdrın vaçt PLEYfıl DALfınz et di ıKVEriyım YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "The children watch playful dolphins at the aquarium yesterday.",
          pron: "dı ÇİLdrın vaç PLEYfıl DALfınz et di ıKVEriyım YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' geçmiş zamanı gösterdiği için fiil yalın halde ('watch') değil 2. halde ('watched') olmalıdır."
        }
      ],
      expTR: "'Yesterday' (dün) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: watched) kullanılır.",
      expEN: "Always use the Past Simple (V2: watched) with specific past time words like 'yesterday'.",
      expUA: "З точними вказівниками минулого часу, такими як 'yesterday', завжди вживається Past Simple (V2: watched)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Konser Biletleri (Past Simple - When did...?)",
      tr: "Ethan ön sıra konser biletlerini ne zaman satın aldı?",
      ua: "Коли́ І́тан купи́в квитки́ на конце́рт у пе́рший ряд?",
      uaPron: "koLI İtan kuPIV kvıtKI na konTSERT u PERşıy ryad",
      correctIndex: 0,
      options: [
        {
          en: "When did Ethan buy the front row concert tickets?",
          pron: "ven did İİθın bay dı frant rou KAnsırt Tİkıts",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When has Ethan bought the front row concert tickets?",
          pron: "ven hez İİθın boot dı frant rou KAnsırt Tİkıts",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "When did Ethan bought the front row concert tickets?",
          pron: "ven did İİθın boot dı frant rou KAnsırt Tİkıts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Ethan has already bought the front row concert tickets.",
          pron: "İİθın hez oolREdi boot dı frant rou KAnsırt Tİkıts",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek biletlerin çoktan alındığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Ethan bought the front row concert tickets?",
          pron: "ven İİθın boot dı frant rou KAnsırt Tİkıts",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin zaman sorulurken 'When + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (buy)' when asking about a specific past time.",
      expUA: "Для запитань із 'When' про точний час у минулому вживається 'When + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Çoktan Tamamlanan Hazırlık - Seyahat Bavulu (Present Perfect - already)",
      tr: "Nora Madrid seyahati için kırmızı bavulunu çoktan hazırladı.",
      ua: "Но́ра вже спакува́ла свою́ черво́ну валі́зу для по́їздки в Мадри́д.",
      uaPron: "NOra vje spakuVAla svoYU çerVOnu vaLİzu dlya POyizdkı v madRID",
      correctIndex: 2,
      options: [
        {
          en: "Nora already packs her red suitcase for Madrid today.",
          pron: "NOOrı oolREdi peks hör red SUUTkeys for mıDRİD tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir hazırlık sonucunu anlatmak için Geniş Zaman ('packs') değil Present Perfect ('has already packed') kullanılmalıdır."
        },
        {
          en: "Nora packed her red suitcase for Madrid last night.",
          pron: "NOOrı pekt hör red SUUTkeys for mıDRİD last nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek bavulun dün gece hazırlandığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "Nora has already packed her red suitcase for Madrid.",
          pron: "NOOrı hez oolREdi pekt hör red SUUTkeys for mıDRİD",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Nora has packed her red suitcase for Madrid yet.",
          pron: "NOOrı hez pekt hör red SUUTkeys for mıDRİD yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Nora have already packed her red suitcase for Madrid.",
          pron: "NOOrı hev oolREdi pekt hör red SUUTkeys for mıDRİD",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nora' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için 'has already + V3 (packed)' kullanılır.",
      expEN: "In positive sentences, use 'has already + V3 (packed)' to show an action was completed earlier than expected.",
      expUA: "У стверджувальних реченнях, щоб показати, що дія вже завершилася, вживається 'has already + V3 (packed)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V2 - Sahil ve Deniz Kabukları (Past Simple - yesterday)",
      tr: "Jack dün kumsalda beş tane parlak deniz kabuğu buldu.",
      ua: "Джек учо́ра знайшо́в на піща́ному пля́жі п'ять блиску́чих му́шель.",
      uaPron: "djek uÇOra znayŞOV na pişÇAnomu PLYAji pyat blısKUçıh MUşel",
      correctIndex: 4,
      options: [
        {
          en: "Jack has found five shiny seashells on the beach yesterday.",
          pron: "cek hez faund fayv ŞAYni Sİİşelz on dı biiç YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has found' kullanılamaz; doğrudan V2 ('found') olmalıdır."
        },
        {
          en: "Jack has just found five shiny seashells on the sand.",
          pron: "cek hez cast faund fayv ŞAYni Sİİşelz on dı send",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek kabukların az önce bulunduğunu bildiren Present Perfect cümlesidir; 'dün' anlamını vermez."
        },
        {
          en: "Jack finded five shiny seashells on the sandy beach yesterday.",
          pron: "cek FAYNdıd fayv ŞAYni Sİİşelz on dı SENdi biiç YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'find' düzensiz bir fiildir; 2. hali '-ed' alarak 'finded' değil 'found' olur."
        },
        {
          en: "Jack find five shiny seashells on the sandy beach yesterday.",
          pron: "cek faynd fayv ŞAYni Sİİşelz on dı SENdi biiç YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' geçmiş zamanı gösterdiği için fiil yalın halde ('find') değil 2. halde ('found') olmalıdır."
        },
        {
          en: "Jack found five shiny seashells on the sandy beach yesterday.",
          pron: "cek faund fayv ŞAYni Sİİşelz on dı SENdi biiç YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday' (dün) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'find' fiilinin 2. hali ('found') kullanılır.",
      expEN: "With 'yesterday', use the Past Simple (V2: found) of the irregular verb 'find' for completed actions.",
      expUA: "Зі словом 'yesterday' для завершених у минулому дій вживається друга форма неправильного дієслова 'find' ('found')."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 4 (SORULAR: 37 - 46 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Kayak ve Kış Sporları (Present Perfect - ever)",
      tr: "Hannah hiç yüksek bir dağda kayak yapmayı denedi mi?",
      ua: "Ха́нна коли́-не́будь про́бувала ката́тися на ли́жах на висо́кій горі́?",
      uaPron: "HANna koLI NEbud PRObuvala kaTAtısya na LIjah na vıSOkiy hoRİ",
      correctIndex: 3,
      options: [
        {
          en: "Did Hannah ever tried skiing on a high mountain?",
          pron: "did HEnı Evır trayd SKİİing on ı hay MAUNtın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Hannah tried skiing on a snowy hill last winter.",
          pron: "HEnı trayd SKİİing on ı SNOUi hil last VİNtır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen kış gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Hannah ever tried skiing on a high mountain?",
          pron: "hev HEnı Evır trayd SKİİing on ı hay MAUNtın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Hannah' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Hannah ever tried skiing on a high mountain?",
          pron: "hez HEnı Evır trayd SKİİing on ı hay MAUNtın",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has Hannah never tried skiing on a high mountain?",
          pron: "hez HEnı NEvır trayd SKİİing on ı hay MAUNtın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (tried)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (tried)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (tried)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe ve İçecek (Present Perfect - just)",
      tr: "Garson az önce masamıza iki fincan sıcak kakao getirdi.",
      ua: "Офіціа́нт що́йно прині́с дві ча́шки гаря́чого кака́о до на́шого сто́лу.",
      uaPron: "ofitsiANT ŞÇOYno prıNİS dvi ÇAŞkı haRYAçoho kaKAo do NAşoho STOlu",
      correctIndex: 1,
      options: [
        {
          en: "The waiter has just bring two cups of hot cocoa.",
          pron: "dı VEYtır hez cast bring tuu kaps av hat KOUkou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('bring') değil 3. hali ('brought') kullanılmalıdır."
        },
        {
          en: "The waiter has just brought two cups of hot cocoa.",
          pron: "dı VEYtır hez cast broot tuu kaps av hat KOUkou",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The waiter brought two cups of hot cocoa ten minutes ago.",
          pron: "dı VEYtır broot tuu kaps av hat KOUkou ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek içeceklerin on dakika önce geldiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The waiter has just brought two cups of hot cocoa yesterday.",
          pron: "dı VEYtır hez cast broot tuu kaps av hat KOUkou YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The waiter have just brought two cups of hot cocoa.",
          pron: "dı VEYtır hev cast broot tuu kaps av hat KOUkou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The waiter' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (brought)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (brought)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (brought)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Yurt Dışı Seyahat (Present Perfect - already)",
      tr: "Daniel bugün pasaportunu ve uçak biletlerini çoktan kontrol etti.",
      ua: "Даніе́ль сього́дні вже переві́рив свій па́спорт та авіаквитки́.",
      uaPron: "daniEL syoHODni vje pereVİrıv sviy PASport ta aviakvıtKI",
      correctIndex: 4,
      options: [
        {
          en: "Daniel already checks his passport and flight tickets today.",
          pron: "DENyıl oolREdi çeks hiz PESpoort end flayt Tİkıts tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir kontrol sonucunu anlatmak için Geniş Zaman ('checks') değil Present Perfect ('has already checked') kullanılmalıdır."
        },
        {
          en: "Daniel checked his passport and flight tickets last night.",
          pron: "DENyıl çekt hiz PESpoort end flayt Tİkıts last nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kontrolün dün gece yapıldığını bildiren Past Simple cümlesidir; 'bugün çoktan' anlamını vermez."
        },
        {
          en: "Daniel has checked his passport and flight tickets yet.",
          pron: "DENyıl hez çekt hiz PESpoort end flayt Tİkıts yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Daniel have already checked his passport and flight tickets today.",
          pron: "DENyıl hev oolREdi çekt hiz PESpoort end flayt Tİkıts tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Daniel' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Daniel has already checked his passport and flight tickets today.",
          pron: "DENyıl hez oolREdi çekt hiz PESpoort end flayt Tİkıts tıDEY",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için 'has already + V3 (checked)' kullanılır.",
      expEN: "In positive sentences, use 'has already + V3 (checked)' to show an action was completed earlier than expected.",
      expUA: "У стверджувальних реченнях, щоб показати, що дія вже завершилася, вживається 'has already + V3 (checked)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Fotoğrafçılık Kulübü (Present Perfect - for)",
      tr: "Grace beş aydır şehir fotoğrafçılık kulübüne üye.",
      ua: "Грейс є уча́сницею місько́го фотоклу́бу вже п'ять мі́сяців.",
      uaPron: "hreys ye uÇASnıtseyu misKOho fotoKLUbu vje pyat Mİsyatsiv",
      correctIndex: 0,
      options: [
        {
          en: "Grace has been a member of the photo club for five months.",
          pron: "greys hez biin ı MEMbır av dı FOUtou klab for fayv manθs",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Grace is a member of the photo club for five months.",
          pron: "greys iz ı MEMbır av dı FOUtou klab for fayv manθs",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for five months' (beş aydır) geçmişten bugüne süren bir durumu anlatır; Geniş Zaman ('is') kullanılmaz."
        },
        {
          en: "Grace has been a member of the photo club since five months.",
          pron: "greys hez biin ı MEMbır av dı FOUtou klab sins fayv manθs",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'five months' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "Grace joined the city photography club five months ago.",
          pron: "greys coynd dı Sİti fıTAGrıfi klab fayv manθs ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulübe katılma anının beş ay önce bittiğini bildiren Past Simple cümlesidir."
        },
        {
          en: "Grace have been a member of the photo club for five months.",
          pron: "greys hev biin ı MEMbır av dı FOUtou klab for fayv manθs",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Grace' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden durum sürelerini ('for five months') ifade ederken 'has been + for' kullanılır.",
      expEN: "Use 'has been + for' with a period of time ('for five months') for states continuing up to now.",
      expUA: "Для станів, що почалися в минулому й тривають дотепер ('for five months'), вживається 'has been + for'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Gönüllü Çalışma (Present Perfect - since)",
      tr: "Samuel ocak ayından beri hayvan barınağında gönüllü yardım ediyor.",
      ua: "Самуе́ль доброві́льно допомага́є в приту́лку для твари́н із сі́чня.",
      uaPron: "samuEL dobroVİLno dopomaHAye v prıTULku dlya tvaRIN iz SİÇnya",
      correctIndex: 2,
      options: [
        {
          en: "Samuel volunteers at the animal shelter since January.",
          pron: "SEMyuıl valınTİİRz et di Enımıl ŞELtır sins CENyueri",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since January' (ocaktan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('volunteers') kullanılmaz."
        },
        {
          en: "Samuel has volunteered at the animal shelter for January.",
          pron: "SEMyuıl hez valınTİİRD et di Enımıl ŞELtır for CENyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'January' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Samuel has volunteered at the animal shelter since January.",
          pron: "SEMyuıl hez valınTİİRD et di Enımıl ŞELtır sins CENyueri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Samuel helped at the local animal shelter last January.",
          pron: "SEMyuıl helpt et dı LOUkıl Enımıl ŞELtır lest CENyueri",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen ocak ayında yardım edildiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Samuel have volunteered at the animal shelter since January.",
          pron: "SEMyuıl hev valınTİİRD et di Enımıl ŞELtır sins CENyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Samuel' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since January') belirtirken 'has + V3 (volunteered) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (volunteered) + since' when stating the starting month of an ongoing activity ('since January').",
      expUA: "Коли вказується місяць початку тривалої дії ('since January'), вживається 'has + V3 (volunteered) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - İspanyolca Kursu (Present Perfect - How long)",
      tr: "Henry ve Alice ne zamandır akşam kursunda İspanyolca öğreniyorlar?",
      ua: "Як до́вго Ге́нрі та А́ліса вивча́ють іспа́нську мо́ву на вечі́рніх ку́рсах?",
      uaPron: "yak DOVho HENri ta Alisa vıvÇAyut isPANsku MOvu na veÇİRnih KURsah",
      correctIndex: 4,
      options: [
        {
          en: "How long do Henry and Alice learn Spanish in evening classes?",
          pron: "hau long duu HENri end Elıs lörn SPEniş in İİVning KLESız",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... learn') kullanılmaz."
        },
        {
          en: "How long did Henry and Alice learned Spanish in evening classes?",
          pron: "hau long did HENri end Elıs lörnd SPEniş in İİVning KLESız",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Henry and Alice start their evening Spanish course?",
          pron: "ven did HENri end Elıs staart deır İİVning SPEniş koors",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kursa ne zaman başladıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Henry and Alice learned Spanish in evening classes?",
          pron: "hau long hez HENri end Elıs lörnd SPEniş in İİVning KLESız",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Henry and Alice' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "How long have Henry and Alice learned Spanish in evening classes?",
          pron: "hau long hev HENri end Elıs lörnd SPEniş in İİVning KLESız",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Devam eden bir öğrenme sürecinin uzunluğunu sorarken çoğul öznelerle 'How long + have + özne + V3 (learned)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (learned)' to ask about the duration of an ongoing course.",
      expUA: "Щоб запитати про тривалість навчання з підметом у множині, вживається 'How long + have + підмет + V3 (learned)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Tekne Turu (Past Simple - last Sunday)",
      tr: "Ailemiz geçen pazar günü sakin gölde küçük bir tekne kiraladı.",
      ua: "На́ша сім'я́ мину́лої неді́лі орендува́ла мале́нький чо́вен на спокі́йному о́зері.",
      uaPron: "NAşa simYA mıNUloyi neDİli orenduVAla maLENkıy ÇOven na spoKİynomu Ozeri",
      correctIndex: 1,
      options: [
        {
          en: "Our family has rented a small boat on the lake last Sunday.",
          pron: "aur FEMıli hez RENtıd ı smool bout on dı leyk last SANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Sunday' (geçen pazar) kesin geçmiş zaman zarfı olduğu için 'has rented' kullanılamaz; fiil V2 ('rented') olmalıdır."
        },
        {
          en: "Our family rented a small boat on the calm lake last Sunday.",
          pron: "aur FEMıli RENtıd ı smool bout on dı kaam leyk last SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Our family has rented a small boat on this lake twice.",
          pron: "aur FEMıli hez RENtıd ı smool bout on dis leyk tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden gölde iki kez tekne kiralama deneyimini anlatan Present Perfect cümlesidir; 'geçen pazar' bilgisini vermez."
        },
        {
          en: "Our family did rented a small boat on the lake last Sunday.",
          pron: "aur FEMıli did RENtıd ı smool bout on dı leyk last SANdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('rented') kullanılır."
        },
        {
          en: "Our family rents a small boat on the calm lake last Sunday.",
          pron: "aur FEMıli rents ı smool bout on dı kaam leyk last SANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Sunday' geçmiş zamanı gösterdiği için fiil Geniş Zamanda ('rents') değil 2. halde ('rented') olmalıdır."
        }
      ],
      expTR: "'Last Sunday' (geçen pazar) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: rented) kullanılır.",
      expEN: "Always use the Past Simple (V2: rented) with specific past time phrases like 'last Sunday'.",
      expUA: "З конкретними виразами минулого часу, такими як 'last Sunday', завжди вживається Past Simple (V2: rented)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Doğum Günü Hediyesi (Past Simple - Where did...?)",
      tr: "Lily dün annesi için renkli ipek eşarbı nereden satın aldı?",
      ua: "Де Лі́лі вчо́ра купи́ла яскра́вий шовко́вий шарф для своє́ї ма́ми?",
      uaPron: "de Lİli VÇOra kuPIla yasKRAvıy şovKOvıy şarf dlya svoYEyi MAmı",
      correctIndex: 3,
      options: [
        {
          en: "Where has Lily bought the colorful silk scarf yesterday?",
          pron: "veır hez Lİli boot dı KAlırfıl silk skaarf YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Where did Lily bought the colorful silk scarf yesterday?",
          pron: "veır did Lİli boot dı KAlırfıl silk skaarf YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Lily has just bought a colorful silk scarf for her mother.",
          pron: "Lİli hez cast boot ı KAlırfıl silk skaarf for hör MAdır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek eşarbın az önce alındığını bildiren düz bir Present Perfect cümlesidir; yer ve zaman sorusu değildir."
        },
        {
          en: "Where did Lily buy the colorful silk scarf yesterday?",
          pron: "veır did Lİli bay dı KAlırfıl silk skaarf YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where Lily bought the colorful silk scarf yesterday?",
          pron: "veır Lİli boot dı KAlırfıl silk skaarf YEStırdey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "Geçmişteki bitmiş bir olayın yerini sorarken ('Where ... yesterday?') 'Where + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (buy)' when asking about a finished past action ('yesterday').",
      expUA: "Для запитань із 'Where' про завершену дію в минулому ('yesterday') вживається 'Where + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Henüz Tamamlanmamış Hazırlık - Kamp Gezisi (Present Perfect - yet)",
      tr: "İzciler henüz nehir kıyısındaki büyük çadırlarını kurmadılar.",
      ua: "Ска́ути ще не поста́вили свій вели́кий наме́т на бе́резі рі́чки.",
      uaPron: "SKAUtı şçe ne posTAvılı sviy veLIkıy naMET na BErezi RİÇkı",
      correctIndex: 0,
      options: [
        {
          en: "The scouts haven't set up their large tent yet.",
          pron: "dı skauts HEvınt set ap deır laarc tent yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The scouts didn't set up their large tent yet.",
          pron: "dı skauts Dİdınt set ap deır laarc tent yet",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yet' (henüz) eylemin şu ana kadar gerçekleşmediğini gösterir; Past Simple ('didn't') yerine 'haven't + V3' kullanılır."
        },
        {
          en: "The scouts set up their large tent by the river yesterday.",
          pron: "dı skauts set ap deır laarc tent bay dı Rİvır YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek çadırın dün kurulduğunu bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "The scouts hasn't set up their large tent yet.",
          pron: "dı skauts HEzınt set ap deır laarc tent yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The scouts' çoğul özne olduğu için 'hasn't' yerine 'haven't' kullanılmalıdır."
        },
        {
          en: "The scouts haven't already set up their large tent yet.",
          pron: "dı skauts HEvınt oolREdi set ap deır laarc tent yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        }
      ],
      expTR: "Çoğul öznelerle henüz tamamlanmamış eylemleri ifade ederken 'haven't + V3 (set up) + yet' kalıbı kullanılır.",
      expEN: "With plural subjects, use 'haven't + V3 (set up) + yet' for actions not yet completed.",
      expUA: "З підметом у множині для дій, які ще не завершилися, вживається 'haven't + V3 (set up) + yet'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V2 - Mektup ve Haberleşme (Past Simple - two days ago)",
      tr: "Clara iki gün önce Kanada'daki büyükbabasına uzun bir mektup gönderdi.",
      ua: "Кла́ра два дні тому́ надісла́ла до́вгого листа́ своє́му дідусе́ві в Кана́ду.",
      uaPron: "KLAra dva dni toMU nadısLAla DOVhoho lısTA svoYEmu diduSEvi v kaNAdu",
      correctIndex: 2,
      options: [
        {
          en: "Clara has sent a long letter to her grandfather two days ago.",
          pron: "KLErı hez sent ı long LEtır tuu hör GRENDfaadır tuu deyz ıGOU",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'two days ago' (iki gün önce) kesin geçmiş zaman zarfı olduğu için 'has sent' kullanılamaz; doğrudan V2 ('sent') olmalıdır."
        },
        {
          en: "Clara has just sent a long letter to her grandfather in Canada.",
          pron: "KLErı hez cast sent ı long LEtır tuu hör GRENDfaadır in KEnıdı",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek mektubun az önce gönderildiğini bildiren Present Perfect cümlesidir; 'iki gün önce' anlamını vermez."
        },
        {
          en: "Clara sent a long letter to her grandfather two days ago.",
          pron: "KLErı sent ı long LEtır tuu hör GRENDfaadır tuu deyz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Clara sended a long letter to her grandfather two days ago.",
          pron: "KLErı SENdıd ı long LEtır tuu hör GRENDfaadır tuu deyz ıGOU",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'send' düzensiz bir fiildir; 2. hali '-ed' alarak 'sended' değil 'sent' olur."
        },
        {
          en: "Clara sends a long letter to her grandfather two days ago.",
          pron: "KLErı sendz ı long LEtır tuu hör GRENDfaadır tuu deyz ıGOU",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'two days ago' geçmiş zamanı gösterdiği için fiil Geniş Zamanda ('sends') değil 2. halde ('sent') olmalıdır."
        }
      ],
      expTR: "'Two days ago' (iki gün önce) gibi '... ago' içeren tüm geçmiş zaman ifadeleriyle her zaman Past Simple (V2: sent) kullanılır.",
      expEN: "Always use the Past Simple (V2: sent) with past time expressions containing 'ago' ('two days ago').",
      expUA: "З виразами минулого часу зі словом 'ago' ('two days ago') завжди вживається Past Simple (V2: sent)."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 5 (SORULAR: 47 - 56 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Hiç Yapılmamış Deneyim - El Sanatları (Present Perfect - never)",
      tr: "Owen hayatında hiç el yapımı çömlek yapmadı.",
      ua: "О́уен ніко́ли в житті́ не роби́в кера́міку ручно́ї робо́ти.",
      uaPron: "OUen niKOlı v jıtTİ ne roBIV keRAmiku ruçNOyi roBOtı",
      correctIndex: 2,
      options: [
        {
          en: "Owen hasn't never made handmade pottery in his life.",
          pron: "OUın HEzınt NEvır meyd HENDmeyd PAtıri in hiz layf",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'never' zaten olumsuz anlam taşır; 'hasn't' ile birlikte çift olumsuzluk oluşturmaz ('has never made' olmalıdır)."
        },
        {
          en: "Owen made handmade pottery at the art studio last month.",
          pron: "OUın meyd HENDmeyd PAtıri et di aart STUUdiou lest manθ",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen ay sanat atölyesinde çömlek yapıldığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Owen has never made handmade pottery in his life.",
          pron: "OUın hez NEvır meyd HENDmeyd PAtıri in hiz layf",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Owen have never made handmade pottery in his life.",
          pron: "OUın hev NEvır meyd HENDmeyd PAtıri in hiz layf",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Owen' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Owen has never maked handmade pottery in his life.",
          pron: "OUın hez NEvır meyd HENDmeyd PAtıri in hiz layf",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'make' düzensiz bir fiildir; 3. hali '-ed' alarak 'maked' değil 'made' olur."
        }
      ],
      expTR: "Hayat boyunca hiç yapılmamış deneyimleri anlatırken tekil öznelerle 'has + never + V3 (made)' kalıbı kullanılır.",
      expEN: "Use 'has + never + V3 (made)' with singular subjects to describe experiences never had in life.",
      expUA: "Для опису досвіду, якого ніколи не було в житті, з підметом в однині вживається 'has + never + V3 (made)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Bahçe İşleri (Present Perfect - yet)",
      tr: "Amelia henüz yeni bahçe sandalyelerini boyamadı.",
      ua: "Аме́лія ще не пофарбува́ла свої́ нові́ садо́ві стільці́.",
      uaPron: "aMEliya şçe ne pofarbuVAla svoYİ noVİ saDOvi stilTSİ",
      correctIndex: 0,
      options: [
        {
          en: "Amelia hasn't painted her new garden chairs yet.",
          pron: "ıMİİlyı HEzınt PEYNtıd hör nyuu GAARdın çeırz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Amelia didn't painted her new garden chairs yet.",
          pron: "ıMİİlyı Dİdınt PEYNtıd hör nyuu GAARdın çeırz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Amelia painted her old wooden garden chairs last Saturday.",
          pron: "ıMİİlyı PEYNtıd hör ould VUdın GAARdın çeırz lest SEtırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu cümle geçen cumartesi sandalyelerin boyandığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Amelia hasn't already painted her new garden chairs yet.",
          pron: "ıMİİlyı HEzınt oolREdi PEYNtıd hör nyuu GAARdın çeırz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Amelia haven't painted her new garden chairs yet.",
          pron: "ıMİİlyı HEvınt PEYNtıd hör nyuu GAARdın çeırz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Amelia' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (painted) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed yet, use 'hasn't + V3 (painted) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися, з підметом в однині вживається 'hasn't + V3 (painted) + yet'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Ev Düzeni (Present Perfect - already)",
      tr: "İkizler bugün oyun odalarını çoktan temizlediler.",
      ua: "Близнюки́ сього́дні вже прибра́ли свою́ ігрову́ кімна́ту.",
      uaPron: "blıznyuKI syoHODni vje prıbRAlı svoYU ihroVU kimNAtu",
      correctIndex: 4,
      options: [
        {
          en: "The twins already clean their playroom this morning.",
          pron: "dı tvinz oolREdi kliin deır PLEYruum dis MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir temizlik sonucunu anlatmak için Geniş Zaman ('clean') değil Present Perfect ('have already cleaned') kullanılmalıdır."
        },
        {
          en: "The twins cleaned their messy playroom yesterday evening.",
          pron: "dı tvinz kliind deır MEsi PLEYruum YEStırdey İİVning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dün akşam gerçekleşmiş bitmiş bir olayı bildiren Past Simple cümlesidir; 'bugün çoktan' anlamını vermez."
        },
        {
          en: "The twins have cleaned their playroom yet.",
          pron: "dı tvinz hev kliind deır PLEYruum yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The twins has already cleaned their playroom today.",
          pron: "dı tvinz hez oolREdi kliind deır PLEYruum tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The twins' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The twins have already cleaned their playroom today.",
          pron: "dı tvinz hev oolREdi kliind deır PLEYruum tıDEY",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Çoğul öznelerle eylemin beklenenden önce tamamlandığını göstermek için 'have already + V3 (cleaned)' kalıbı kullanılır.",
      expEN: "With plural subjects, use 'have already + V3 (cleaned)' to show an action is already finished.",
      expUA: "З підметом у множині, щоб показати, що дія вже завершена, вживається 'have already + V3 (cleaned)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Saat Tamiri ve Zanaat (Present Perfect - for)",
      tr: "Büyükbabam kırk yıldır eski saatleri onarıyor.",
      ua: "Мій діду́сь ремонту́є старі́ годи́нники вже со́рок ро́ків.",
      uaPron: "miy diDUS remonTUye staRİ hoDINnıkı vje SOrok ROkiv",
      correctIndex: 1,
      options: [
        {
          en: "My grandfather repairs old clocks for forty years.",
          pron: "may GRENDfaadır riPEIRZ ould klaks for FOORti yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for forty years' (kırk yıldır) geçmişten bugüne süren bir işi anlatır; Geniş Zaman ('repairs') kullanılmaz."
        },
        {
          en: "My grandfather has repaired old clocks for forty years.",
          pron: "may GRENDfaadır hez riPEIRD ould klaks for FOORti yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My grandfather has repaired old clocks since forty years.",
          pron: "may GRENDfaadır hez riPEIRD ould klaks sins FOORti yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'forty years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My grandfather repaired my antique wall clock last week.",
          pron: "may GRENDfaadır riPEIRD may enTİİK vool klak lest viik",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen hafta gerçekleşmiş bitmiş bir onarımı bildiren Past Simple cümlesidir."
        },
        {
          en: "My grandfather have repaired old clocks for forty years.",
          pron: "may GRENDfaadır hev riPEIRD ould klaks for FOORti yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My grandfather' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for forty years') ifade ederken 'has + V3' kullanılır.",
      expEN: "Use 'has + V3' with 'for forty years' to describe an activity continuing from the past into the present.",
      expUA: "Для діяльності, що почалася в минулому й триває досі ('for forty years'), вживається 'has + V3'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Günü Bildirme - Çiçekçi Dükkanı (Present Perfect - since)",
      tr: "Caleb salı gününden beri bu çiçekçi dükkanında çalışıyor.",
      ua: "Ка́леб працю́є в цьо́му квітко́вому магази́ні з вівто́рка.",
      uaPron: "KAleb praTSYUye v TSYOmu kvitKOvomu mahaZIni z vivTORka",
      correctIndex: 3,
      options: [
        {
          en: "Caleb works at this flower shop since Tuesday.",
          pron: "KEYlıb vörks et dis FLAUır şap sins TUZdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since Tuesday' (salıdan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('works') kullanılmaz."
        },
        {
          en: "Caleb has worked at this flower shop for Tuesday.",
          pron: "KEYlıb hez vörkt et dis FLAUır şap for TUZdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Tuesday' belirli bir başlangıç günüdür; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Caleb worked at the neighborhood flower shop last Tuesday.",
          pron: "KEYlıb vörkt et dı NEYbırhud FLAUır şap lest TUZdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen salı günü çalışıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Caleb has worked at this flower shop since Tuesday.",
          pron: "KEYlıb hez vörkt et dis FLAUır şap sins TUZdey",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Caleb have worked at this flower shop since Tuesday.",
          pron: "KEYlıb hev vörkt et dis FLAUır şap sins TUZdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Caleb' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı günü ('since Tuesday') belirtirken 'has + V3 (worked) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (worked) + since' when stating the exact day an ongoing job began ('since Tuesday').",
      expUA: "Коли вказується конкретний день початку тривалої роботи ('since Tuesday'), вживається 'has + V3 (worked) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Satranç Kulübü (Present Perfect - How long)",
      tr: "Zoe ve Max ne zamandır okul satranç kulübündeler?",
      ua: "Як до́вго Зо́ї та Макс у шкільно́му ша́ховому клу́бі?",
      uaPron: "yak DOVho ZOyi ta maks u şkilNOmu ŞAhovomu KLUbi",
      correctIndex: 0,
      options: [
        {
          en: "How long have Zoe and Max been in the chess club?",
          pron: "hau long hev ZOUi end meks biin in dı çes klab",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long are Zoe and Max in the chess club?",
          pron: "hau long aar ZOUi end meks in dı çes klab",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Durumun ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('are') kullanılmaz."
        },
        {
          en: "How long did Zoe and Max be in the chess club?",
          pron: "hau long did ZOUi end meks bii in dı çes klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Halen devam eden bir üyeliğin süresini sorarken 'did ... be' yerine 'have ... been' kullanılır."
        },
        {
          en: "When did Zoe and Max join the school chess club?",
          pron: "ven did ZOUi end meks coyn dı skuul çes klab",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulübe ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Zoe and Max been in the chess club?",
          pron: "hau long hez ZOUi end meks biin in dı çes klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Zoe and Max' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir durumun süresini sorarken çoğul öznelerle 'How long + have + özne + been' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + been' to ask about the duration of an ongoing state.",
      expUA: "Щоб запитати про тривалість стану з підметом у множині, використовується 'How long + have + підмет + been'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Hayvanat Bahçesi (Past Simple - last month)",
      tr: "Geçen ay yerel hayvanat bahçesinde sevimli pandalar gördük.",
      ua: "Мину́лого мі́сяця ми ба́чили ми́лих панд у місце́вому зоопа́рку.",
      uaPron: "mıNUloho Mİsyatsya mı BAçılı Mılıh pand u misTSEvomu zooPARku",
      correctIndex: 2,
      options: [
        {
          en: "We have seen cute pandas at the local zoo last month.",
          pron: "vii hev siin kyuut PENdız et dı LOUkıl zuu lest manθ",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last month' (geçen ay) kesin geçmiş zaman zarfı olduğu için 'have seen' kullanılamaz; fiil V2 ('saw') olmalıdır."
        },
        {
          en: "We have seen cute pandas at the city zoo three times.",
          pron: "vii hev siin kyuut PENdız et dı Sİti zuu θrii taymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden üç kez panda görme deneyimini anlatan Present Perfect cümlesidir; 'geçen ay' bilgisini vermez."
        },
        {
          en: "We saw cute pandas at the local zoo last month.",
          pron: "vii soo kyuut PENdız et dı LOUkıl zuu lest manθ",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We seed cute pandas at the local zoo last month.",
          pron: "vii siid kyuut PENdız et dı LOUkıl zuu lest manθ",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'see' düzensiz bir fiildir; 2. hali '-ed' alarak 'seed' değil 'saw' olur."
        },
        {
          en: "We see cute pandas at the local zoo last month.",
          pron: "vii sii kyuut PENdız et dı LOUkıl zuu lest manθ",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last month' geçmiş zamanı gösterdiği için fiil yalın halde ('see') değil 2. halde ('saw') olmalıdır."
        }
      ],
      expTR: "'Last month' (geçen ay) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: saw) kullanılır.",
      expEN: "Always use the Past Simple (V2: saw) with specific past time expressions like 'last month'.",
      expUA: "З конкретними виразами минулого часу, такими як 'last month', завжди вживається Past Simple (V2: saw)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Akşam Yemeği Hazırlığı (Past Simple - What did...?)",
      tr: "Nora dün akşam misafirleri için ne pişirdi?",
      ua: "Що Но́ра приготува́ла для свої́х госте́й учо́ра вве́чері?",
      uaPron: "şço NOra prıhotuVAla dlya svoYİH hosTEY uÇOra VVEçeri",
      correctIndex: 4,
      options: [
        {
          en: "What has Nora cooked for her guests last night?",
          pron: "vat hez NOOrı kukt for hör gests lest nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last night' (dün gece) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... cooked') kullanılmaz."
        },
        {
          en: "What did Nora cooked for her guests last night?",
          pron: "vat did NOOrı kukt for hör gests lest nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('cook') kalır."
        },
        {
          en: "Nora has just cooked delicious pasta for her guests.",
          pron: "NOOrı hez cast kukt diLİşıs PAStı for hör gests",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek yemeğin az önce pişirildiğini bildiren düz bir Present Perfect cümlesidir; dün akşamı soran bir soru değildir."
        },
        {
          en: "What Nora cooked for her guests last night?",
          pron: "vat NOOrı kukt for hör gests lest nayt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "What did Nora cook for her guests last night?",
          pron: "vat did NOOrı kuk for hör gests lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "Geçmişteki bitmiş bir olayın içeriğini sorarken ('What ... last night?') 'What + did + özne + yalın fiil (cook)' yapısı kullanılır.",
      expEN: "Use 'What + did + subject + base verb (cook)' when asking about a finished past action ('last night').",
      expUA: "Для запитань із 'What' про завершену дію в минулому ('last night') вживається 'What + did + підмет + початкове дієслово (cook)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Kazara Kırılma (Present Perfect - broken)",
      tr: "Leo az önce mutfak penceresini yanlışlıkla kırdı.",
      ua: "Ле́о що́йно випадко́во розби́в ку́хонне вікно́.",
      uaPron: "LEo ŞÇOYno vıpadKOvo rozBIV KUhonne vikNO",
      correctIndex: 1,
      options: [
        {
          en: "Leo has just broke the kitchen window by accident.",
          pron: "Lİİou hez cast brouk dı Kİçın VİNdou bay EKsidınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiilin 2. hali ('broke') değil 3. hali ('broken') kullanılmalıdır."
        },
        {
          en: "Leo has just broken the kitchen window by accident.",
          pron: "Lİİou hez cast BROUkın dı Kİçın VİNdou bay EKsidınt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Leo broke the kitchen window with a ball yesterday.",
          pron: "Lİİou brouk dı Kİçın VİNdou vid ı bool YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek camın dün kırıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Leo has just broken the kitchen window yesterday.",
          pron: "Lİİou hez cast BROUkın dı Kİçın VİNdou YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has broken' ile kullanılamaz."
        },
        {
          en: "Leo have just broken the kitchen window by accident.",
          pron: "Lİİou hev cast BROUkın dı Kİçın VİNdou bay EKsidınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Leo' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken her zaman fiilin 3. hali (break - broke - broken) kullanılır.",
      expEN: "Always use the past participle (V3: break - broke - broken) when forming the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів завжди використовується третя форма (break - broke - broken)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Bahçecilik (Past Simple - three days ago)",
      tr: "Halam üç gün önce bahçeye sarı laleler dikti.",
      ua: "Моя́ ті́тка три дні тому́ посади́ла жо́вті тюльпа́ни на подві́р'ї.",
      uaPron: "moYA TİTka trı dni toMU posaDIla JOVti tyulPAnı na podVİRyi",
      correctIndex: 3,
      options: [
        {
          en: "My aunt has planted yellow tulips in the yard three days ago.",
          pron: "may ent hez PLENtıd YElou TUUlips in dı yaard θrii deyz ıGOU",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'three days ago' (üç gün önce) kesin geçmiş zaman zarfı olduğu için 'has planted' kullanılamaz; doğrudan V2 ('planted') olmalıdır."
        },
        {
          en: "My aunt has already planted yellow tulips in the yard.",
          pron: "may ent hez oolREdi PLENtıd YElou TUUlips in dı yaard",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek lalelerin çoktan dikildiğini bildiren Present Perfect cümlesidir; 'üç gün önce' bilgisini vermez."
        },
        {
          en: "My aunt plants yellow tulips in the yard three days ago.",
          pron: "may ent plents YElou TUUlips in dı yaard θrii deyz ıGOU",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'three days ago' geçmiş zamanı gösterdiği için fiil Geniş Zamanda ('plants') değil 2. halde ('planted') olmalıdır."
        },
        {
          en: "My aunt planted yellow tulips in the yard three days ago.",
          pron: "may ent PLENtıd YElou TUUlips in dı yaard θrii deyz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "My aunt did planted yellow tulips in the yard three days ago.",
          pron: "may ent did PLENtıd YElou TUUlips in dı yaard θrii deyz ıGOU",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('planted') kullanılır."
        }
      ],
      expTR: "'Three days ago' (üç gün önce) gibi '... ago' içeren tüm geçmiş zaman ifadeleriyle her zaman Past Simple (V2: planted) kullanılır.",
      expEN: "Always use the Past Simple (V2: planted) with past time expressions containing 'ago' ('three days ago').",
      expUA: "З виразами минулого часу зі словом 'ago' ('three days ago') завжди вживається Past Simple (V2: planted)."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 6 (SORULAR: 57 - 66 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Buz Pateni (Present Perfect - ever)",
      tr: "Clara hiç şehir pistinde buz pateni yapmayı denedi mi?",
      ua: "Кла́ра коли́-не́будь про́бувала ката́тися на ковзана́х на міські́й ковза́нці?",
      uaPron: "KLAra koLI NEbud PRObuvala kaTAtısya na kovzaNAH na misKİY kovZANtsi",
      correctIndex: 2,
      options: [
        {
          en: "Did Clara ever tried ice skating at the city rink?",
          pron: "did KLErı Evır trayd ays SKEYting et dı Sİti ringk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Clara tried ice skating at the city rink last winter.",
          pron: "KLErı trayd ays SKEYting et dı Sİti ringk last VİNtır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen kış gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has Clara ever tried ice skating at the city rink?",
          pron: "hez KLErı Evır trayd ays SKEYting et dı Sİti ringk",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Have Clara ever tried ice skating at the city rink?",
          pron: "hev KLErı Evır trayd ays SKEYting et dı Sİti ringk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Clara never tried ice skating at the city rink?",
          pron: "hez KLErı NEvır trayd ays SKEYting et dı Sİti ringk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (tried)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (tried)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (tried)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Evcil Hayvan Sahiplenme (Present Perfect - just)",
      tr: "Komşularımız az önce oyuncu bir altın sarısı yavru köpek sahiplendi.",
      ua: "На́ші сусі́ди що́йно взя́ли до се́бе грайли́ве золоти́сте цуценя́.",
      uaPron: "NAşi suSİdı ŞÇOYno VZYAlı do SEbe hrayLIve zoloTIste tsutseNYA",
      correctIndex: 0,
      options: [
        {
          en: "Our neighbors have just adopted a playful golden puppy.",
          pron: "aur NEYbırz hev cast ıDAPtıd ı PLEYfıl GOULdın PApi",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our neighbors has just adopted a playful golden puppy.",
          pron: "aur NEYbırz hez cast ıDAPtıd ı PLEYfıl GOULdın PApi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our neighbors' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Our neighbors adopted a playful golden puppy last month.",
          pron: "aur NEYbırz ıDAPtıd ı PLEYfıl GOULdın PApi last manθ",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek eylemin geçen ay gerçekleştiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Our neighbors have just adopted a golden puppy yesterday.",
          pron: "aur NEYbırz hev cast ıDAPtıd ı GOULdın PApi YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "Our neighbors have just adopt a playful golden puppy.",
          pron: "aur NEYbırz hev cast ıDAPT ı PLEYfıl GOULdın PApi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' yardımcı fiilinden sonra ana fiilin yalın hali ('adopt') değil 3. hali ('adopted') kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için çoğul öznelerle 'have + just + V3 (adopted)' kalıbı kullanılır.",
      expEN: "Use 'have + just + V3 (adopted)' with plural subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом у множині вживається 'have + just + V3 (adopted)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Kayıp Anahtarlar (Present Perfect - yet)",
      tr: "Julian henüz kayıp daire anahtarlarını bulamadı.",
      ua: "Джу́ліан ще не знайшо́в свої́ загу́блені ключі́ від кварти́ри.",
      uaPron: "DJUlian şçe ne znayŞOV svoYİ zaHUbleni klyuÇİ vid kvarTIrı",
      correctIndex: 4,
      options: [
        {
          en: "Julian didn't found his lost apartment keys yet.",
          pron: "CUUliın Dİdınt faund hiz lost ıPAARTmınt kiiz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' yardımcı fiilinden sonra fiilin 2. hali ('found') değil yalın hali ('find') kullanılır; ayrıca 'yet' ile 'hasn't + V3' gerekir."
        },
        {
          en: "Julian found his lost apartment keys under the sofa yesterday.",
          pron: "CUUliın faund hiz lost ıPAARTmınt kiiz ANdır dı SOUfı YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek anahtarların dün koltuğun altında bulunduğunu bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Julian hasn't already found his lost apartment keys yet.",
          pron: "CUUliın HEzınt oolREdi faund hiz lost ıPAARTmınt kiiz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Julian haven't found his lost apartment keys yet.",
          pron: "CUUliın HEvınt faund hiz lost ıPAARTmınt kiiz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Julian' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        },
        {
          en: "Julian hasn't found his lost apartment keys yet.",
          pron: "CUUliın HEzınt faund hiz lost ıPAARTmınt kiiz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (found) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (found) + yet' with singular subjects.",
      expUA: "Для дій, які ще не завершилися дотепер, з підметом в однині вживається 'hasn't + V3 (found) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Kartpostal Koleksiyonu (Present Perfect - for)",
      tr: "Elena yedi yıldır renkli nostaljik kartpostallar biriktiriyor.",
      ua: "Оле́на колекціону́є яскра́ві вінта́жні листі́вки вже сім ро́ків.",
      uaPron: "oLEna kolektsioNUye yasKRAvi vinTAjni lısTİVkı vje sim ROkiv",
      correctIndex: 1,
      options: [
        {
          en: "Elena collects colorful vintage postcards for seven years.",
          pron: "eLEnı kıLEKTS KAlırfıl VİNtıc POUSTkaardz for SEvın yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for seven years' (yedi yıldır) geçmişten bugüne süren bir hobiyi anlatır; Geniş Zaman ('collects') kullanılmaz."
        },
        {
          en: "Elena has collected colorful vintage postcards for seven years.",
          pron: "eLEnı hez kıLEKtıd KAlırfıl VİNtıc POUSTkaardz for SEvın yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Elena has collected colorful vintage postcards since seven years.",
          pron: "eLEnı hez kıLEKtıd KAlırfıl VİNtıc POUSTkaardz sins SEvın yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'seven years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "Elena bought twenty vintage postcards in Rome last summer.",
          pron: "eLEnı boot TVENti VİNtıc POUSTkaardz in roum last SAmır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen yaz Roma'da kartpostal alındığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Elena have collected colorful vintage postcards for seven years.",
          pron: "eLEnı hev kıLEKtıd KAlırfıl VİNtıc POUSTkaardz for SEvın yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Elena' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for seven years') ifade ederken 'has + V3 (collected)' kullanılır.",
      expEN: "Use 'has + V3 (collected)' with 'for seven years' to express an ongoing hobby continuing up to now.",
      expUA: "Для хобі, що почалося в минулому й триває дотепер ('for seven years'), вживається 'has + V3 (collected)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Bilim Müzesi (Present Perfect - since)",
      tr: "Yeni bilim müzesi nisan ayından beri ziyaretçileri ağırlıyor.",
      ua: "Нови́й науко́вий музе́й прийма́є відві́дувачів із кві́тня.",
      uaPron: "noVIY nauKOvıy muZEY prıyMAye vidVİduvaçiv iz KVİTnya",
      correctIndex: 3,
      options: [
        {
          en: "The new science museum welcomes visitors since April.",
          pron: "dı nyuu SAYıns myuuZİİım VELkımz Vİzıtırz sins EYprıl",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since April' (nisandan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('welcomes') kullanılmaz."
        },
        {
          en: "The new science museum has welcomed visitors for April.",
          pron: "dı nyuu SAYıns myuuZİİım hez VELkımd Vİzıtırz for EYprıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'April' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "The new science museum opened its doors last April.",
          pron: "dı nyuu SAYıns myuuZİİım OUpınd its doorz last EYprıl",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek müzenin geçen nisan ayında açıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "The new science museum has welcomed visitors since April.",
          pron: "dı nyuu SAYıns myuuZİİım hez VELkımd Vİzıtırz sins EYprıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The new science museum have welcomed visitors since April.",
          pron: "dı nyuu SAYıns myuuZİİım hev VELkımd Vİzıtırz sins EYprıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The new science museum' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since April') belirtirken tekil öznelerle 'has + V3 (welcomed) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (welcomed) + since' with singular subjects when stating the starting month ('since April').",
      expUA: "Коли вказується місяць початку тривалої дії ('since April'), в однині вживається 'has + V3 (welcomed) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Elektrikli Skuter (Present Perfect - How long)",
      tr: "David bu mavi elektrikli skutera ne zamandır sahip?",
      ua: "Як до́вго Де́від володі́є цим си́нім електросамока́том?",
      uaPron: "yak DOVho DEvid voloDİye tsım SInim elektrosamoKAtom",
      correctIndex: 0,
      options: [
        {
          en: "How long has David owned this blue electric scooter?",
          pron: "hau long hez DEYvıd ound dis bluu iLEKtrik SKUUdır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long does David own this blue electric scooter?",
          pron: "hau long daz DEYvıd oun dis bluu iLEKtrik SKUUdır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Sahiplik süresini soran 'How long' sorularında Geniş Zaman ('does ... own') kullanılmaz."
        },
        {
          en: "How long did David owned this blue electric scooter?",
          pron: "hau long did DEYvıd ound dis bluu iLEKtrik SKUUdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca devam eden sahiplik süresi 'has + özne + V3' ile sorulur."
        },
        {
          en: "When did David buy his blue electric scooter?",
          pron: "ven did DEYvıd bay hiz bluu iLEKtrik SKUUdır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek skuterin ne zaman satın alındığını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have David owned this blue electric scooter?",
          pron: "hau long hev DEYvıd ound dis bluu iLEKtrik SKUUdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'David' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir sahipliğin süresini sorarken tekil öznelerle 'How long + has + özne + V3 (owned)' kalıbı kullanılır.",
      expEN: "Use 'How long + has + singular subject + V3 (owned)' to ask about the duration of current ownership.",
      expUA: "Щоб запитати про тривалість володіння з підметом в однині, використовується 'How long + has + підмет + V3 (owned)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Yıldız Gözlemi (Past Simple - last night)",
      tr: "Dün gece teleskopla parlak yıldızları izledik.",
      ua: "Мину́лої но́чі ми спостеріга́ли за яскра́вими зірка́ми че́рез телеско́п.",
      uaPron: "mıNUloyi NOçi mı sposteriHAlı za yasKRAvımı zirKAmı ÇErez teleSKOP",
      correctIndex: 2,
      options: [
        {
          en: "We have watched bright stars through a telescope last night.",
          pron: "vii hev vaçt brayt staarz θruu ı TELıskoup last nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last night' (dün gece) kesin geçmiş zaman zarfı olduğu için 'have watched' kullanılamaz; fiil V2 ('watched') olmalıdır."
        },
        {
          en: "We have watched bright stars through a telescope several times.",
          pron: "vii hev vaçt brayt staarz θruu ı TELıskoup SEvrıl taymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden birkaç kez yıldız izleme deneyimini anlatan Present Perfect cümlesidir; 'dün gece' bilgisini vermez."
        },
        {
          en: "We watched bright stars through a telescope last night.",
          pron: "vii vaçt brayt staarz θruu ı TELıskoup last nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We did watched bright stars through a telescope last night.",
          pron: "vii did vaçt brayt staarz θruu ı TELıskoup last nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('watched') kullanılır."
        },
        {
          en: "We watch bright stars through a telescope last night.",
          pron: "vii vaç brayt staarz θruu ı TELıskoup last nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last night' geçmiş zamanı gösterdiği için fiil yalın halde ('watch') değil 2. halde ('watched') olmalıdır."
        }
      ],
      expTR: "'Last night' (dün gece) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: watched) kullanılır.",
      expEN: "Always use the Past Simple (V2: watched) with specific past time expressions like 'last night'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last night', завжди вживається Past Simple (V2: watched)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Kışlık Eldivenler (Past Simple - Where did...?)",
      tr: "Maya dün o sıcak tutan kışlık eldivenleri nereden satın aldı?",
      ua: "Де Ма́йя вчо́ра купи́ла ті те́плі зимо́ві рука́виці?",
      uaPron: "de MAYya VÇOra kuPIla ti TEPli zıMOvi rukaVItsi",
      correctIndex: 4,
      options: [
        {
          en: "Where has Maya bought those warm winter mittens yesterday?",
          pron: "veır hez MAYı boot douz voorm VİNtır Mİtınz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Where did Maya bought those warm winter mittens yesterday?",
          pron: "veır did MAYı boot douz voorm VİNtır Mİtınz YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Maya has just bought warm winter mittens at the mall.",
          pron: "MAYı hez cast boot voorm VİNtır Mİtınz et dı mool",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek eldivenlerin az önce alındığını bildiren düz bir Present Perfect cümlesidir; dünle ilgili yer sorusu değildir."
        },
        {
          en: "Where Maya bought those warm winter mittens yesterday?",
          pron: "veır MAYı boot douz voorm VİNtır Mİtınz YEStırdey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Where did Maya buy those warm winter mittens yesterday?",
          pron: "veır did MAYı bay douz voorm VİNtır Mİtınz YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "Geçmişteki bitmiş bir alışverişin yerini sorarken ('Where ... yesterday?') 'Where + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (buy)' when asking about a completed purchase yesterday.",
      expUA: "Для запитань із 'Where' про завершену покупку вчора ('yesterday') вживається 'Where + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Çoktan Tamamlanan Düzenleme - Sınıf Kitaplığı (Present Perfect - already)",
      tr: "Öğrenciler bugün sınıf kitaplıklarını çoktan düzenlediler.",
      ua: "У́чні сього́дні вже впорядкува́ли кла́сні книжко́ві поли́ці.",
      uaPron: "UÇni syoHODni vje vporyadkuVAlı KLASni knıjKOvi poLItsi",
      correctIndex: 1,
      options: [
        {
          en: "The students already organize the classroom bookshelves today.",
          pron: "dı STUUdınts oolREdi OORgınayz dı KLESruum BUKşelvz tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir düzenleme sonucunu anlatmak için Geniş Zaman ('organize') değil Present Perfect ('have already organized') kullanılmalıdır."
        },
        {
          en: "The students have already organized the classroom bookshelves today.",
          pron: "dı STUUdınts hev oolREdi OORgınayzd dı KLESruum BUKşelvz tıDEY",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The students organized the classroom bookshelves last Friday afternoon.",
          pron: "dı STUUdınts OORgınayzd dı KLESruum BUKşelvz last FRAYdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kitaplıkların geçen cuma öğleden sonra düzenlendiğini bildiren Past Simple cümlesidir; 'bugün çoktan' anlamını vermez."
        },
        {
          en: "The students have organized the classroom bookshelves yet.",
          pron: "dı STUUdınts hev OORgınayzd dı KLESruum BUKşelvz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The students has already organized the classroom bookshelves today.",
          pron: "dı STUUdınts hez oolREdi OORgınayzd dı KLESruum BUKşelvz tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The students' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (organized)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (organized)' to show an action is already done.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (organized)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V2 - Meyveli İçecek (Past Simple - yesterday)",
      tr: "Arthur dün kuzenleriyle birlikte taze çilekli smoothie içti.",
      ua: "А́ртур учо́ра ви́пив сві́жий полуни́чний сму́зі зі свої́ми двою́рідними брата́ми.",
      uaPron: "ARtur uÇOra VIpıv SVİjıy poluNIÇnıy SMUzi zi svoYİmı dvoYUridnımı braTAmı",
      correctIndex: 3,
      options: [
        {
          en: "Arthur has drunk fresh strawberry smoothies with his cousins yesterday.",
          pron: "AARθır hez drangk freş STROOberi SMUUdiz vid hiz KAzınz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has drunk' kullanılamaz; doğrudan V2 ('drank') olmalıdır."
        },
        {
          en: "Arthur has just drunk a fresh strawberry smoothie after jogging.",
          pron: "AARθır hez cast drangk ı freş STROOberi SMUUdi AFtır CAGing",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek içeceğin az önce içildiğini bildiren Present Perfect cümlesidir; 'dün' anlamını vermez."
        },
        {
          en: "Arthur drinked fresh strawberry smoothies with his cousins yesterday.",
          pron: "AARθır dringkt freş STROOberi SMUUdiz vid hiz KAzınz YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'drink' düzensiz bir fiildir; 2. hali '-ed' alarak 'drinked' değil 'drank' olur."
        },
        {
          en: "Arthur drank fresh strawberry smoothies with his cousins yesterday.",
          pron: "AARθır drengk freş STROOberi SMUUdiz vid hiz KAzınz YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Arthur drinks fresh strawberry smoothies with his cousins yesterday.",
          pron: "AARθır dringks freş STROOberi SMUUdiz vid hiz KAzınz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' geçmiş zamanı gösterdiği için fiil Geniş Zamanda ('drinks') değil 2. halde ('drank') olmalıdır."
        }
      ],
      expTR: "'Yesterday' (dün) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'drink' fiilinin 2. hali ('drank') kullanılır.",
      expEN: "With 'yesterday', use the Past Simple (V2: drank) of the irregular verb 'drink' for completed past actions.",
      expUA: "Зі словом 'yesterday' для завершених у минулому дій вживається друга форма неправильного дієслова 'drink' ('drank')."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 7 (SORULAR: 67 - 76 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Doğa ve Manzara (Present Perfect - ever)",
      tr: "Hiç bir tepe noktasından gün doğumunu izledin mi?",
      ua: "Ти коли́-не́будь спостеріга́в за світа́нком із верши́ни па́горба?",
      uaPron: "tı koLI NEbud sposteriHAV za sviTANkom iz verŞInı PAhorba",
      correctIndex: 1,
      options: [
        {
          en: "Did you ever watched the sunrise from a hilltop?",
          pron: "did yuu Evır vaçt dı SANrayz fram ı HİLtap",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Have + özne + ever + V3' ile sorulur."
        },
        {
          en: "Have you ever watched the sunrise from a hilltop?",
          pron: "hev yuu Evır vaçt dı SANrayz fram ı HİLtap",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "We watched the bright sunrise from a hilltop last Sunday.",
          pron: "vii vaçt dı brayt SANrayz fram ı HİLtap lest SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen pazar gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has you ever watched the sunrise from a hilltop?",
          pron: "hez yuu Evır vaçt dı SANrayz fram ı HİLtap",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesiyle 'Has' değil 'Have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Have you never watched the sunrise from a hilltop?",
          pron: "hev yuu NEvır vaçt dı SANrayz fram ı HİLtap",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Have + you + ever + V3 (watched)' kalıbı kullanılır.",
      expEN: "Use 'Have + you + ever + V3 (watched)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід без точного часу, використовується 'Have + you + ever + V3 (watched)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe ve İkram (Present Perfect - just)",
      tr: "Barista az önce iki tane sıcak tarçınlı çörek servis etti.",
      ua: "Бари́ста що́йно пода́в дві те́плі бу́лочки з кори́цею.",
      uaPron: "baRISta ŞÇOYno poDAV dvi TEPli BUloçkı z koRItseyu",
      correctIndex: 3,
      options: [
        {
          en: "The barista has just serve two warm cinnamon rolls.",
          pron: "dı bıRİİstı hez cast sörv tuu voorm Sİnımun roulz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiilin yalın hali ('serve') değil 3. hali ('served') kullanılmalıdır."
        },
        {
          en: "The barista served two warm cinnamon rolls ten minutes ago.",
          pron: "dı bıRİİstı sörvd tuu voorm Sİnımun roulz ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek çöreklerin on dakika önce servis edildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The barista has just served two warm cinnamon rolls yesterday.",
          pron: "dı bıRİİstı hez cast sörvd tuu voorm Sİnımun roulz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The barista has just served two warm cinnamon rolls.",
          pron: "dı bıRİİstı hez cast sörvd tuu voorm Sİnımun roulz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The barista have just served two warm cinnamon rolls.",
          pron: "dı bıRİİstı hev cast sörvd tuu voorm Sİnımun roulz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The barista' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (served)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (served)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (served)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Voleybol Maçı (Present Perfect - already)",
      tr: "Takımımız şimdiden üç dostluk voleybol maçı kazandı.",
      ua: "На́ша кома́нда вже ви́грала три това́риські ма́тчі з волейбо́лу.",
      uaPron: "NAşa koMANda vje VIhrala trı toVAryski MATçi z voleyBOlu",
      correctIndex: 0,
      options: [
        {
          en: "Our team has already won three friendly volleyball games.",
          pron: "aur tiim hez oolREdi van θrii FRENDli VAlibool geymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our team already wins three friendly volleyball games.",
          pron: "aur tiim oolREdi vinz θrii FRENDli VAlibool geymz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir başarı sonucunu anlatmak için Geniş Zaman ('wins') değil Present Perfect ('has already won') kullanılmalıdır."
        },
        {
          en: "Our team won a friendly volleyball game last Saturday.",
          pron: "aur tiim van ı FRENDli VAlibool geym lest SEtırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen cumartesi tek bir maç kazanıldığını bildiren Past Simple cümlesidir."
        },
        {
          en: "Our team has won three friendly volleyball games yet.",
          pron: "aur tiim hez van θrii FRENDli VAlibool geymz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Our team has already winned three friendly volleyball games.",
          pron: "aur tiim hez oolREdi vind θrii FRENDli VAlibool geymz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'win' düzensiz bir fiildir; 3. hali '-ed' alarak 'winned' değil 'won' olur."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için 'has already + V3 (won)' kullanılır.",
      expEN: "In positive sentences, use 'has already + V3 (won)' to show an action is already completed.",
      expUA: "У стверджувальних реченнях, щоб показати, що дія вже завершилася, вживається 'has already + V3 (won)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Yürüyüş Botları (Present Perfect - yet)",
      tr: "Liam henüz çamurlu yürüyüş botlarını yıkamadı.",
      ua: "Ліа́м ще не поми́в свої́ брудні́ тури́стичні череви́ки.",
      uaPron: "liAM şçe ne poMIV svoYİ brudNİ tuRIStıçni çereVIkı",
      correctIndex: 4,
      options: [
        {
          en: "Liam didn't washed his muddy hiking boots yet.",
          pron: "Lİİım Dİdınt vaşt hiz MAdi HAYking buuts yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Liam washed his muddy hiking boots after the trip yesterday.",
          pron: "Lİİım vaşt hiz MAdi HAYking buuts EFtır dı trip YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek botların dün geziden sonra yıkandığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Liam hasn't already washed his muddy hiking boots yet.",
          pron: "Lİİım HEzınt oolREdi vaşt hiz MAdi HAYking buuts yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Liam haven't washed his muddy hiking boots yet.",
          pron: "Lİİım HEvınt vaşt hiz MAdi HAYking buuts yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Liam' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        },
        {
          en: "Liam hasn't washed his muddy hiking boots yet.",
          pron: "Lİİım HEzınt vaşt hiz MAdi HAYking buuts yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (washed) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (washed) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (washed) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Müzik Öğretmenliği (Present Perfect - for)",
      tr: "Bayan Taylor dokuz yıldır okulumuzda müzik dersi veriyor.",
      ua: "Па́ні Те́йлор виклада́є му́зику в на́шій шко́лі вже де́в'ять ро́ків.",
      uaPron: "PAni TEYlor vıklaDAye MUzıku v NAşiy ŞKOli vje DEvyat ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "Mrs. Taylor teaches music at our school for nine years.",
          pron: "Mİsız TEYlır Tİİçız MYUUzik et aur skuul for nayn yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for nine years' (dokuz yıldır) geçmişten bugüne süren bir görevi anlatır; Geniş Zaman ('teaches') kullanılmaz."
        },
        {
          en: "Mrs. Taylor has taught music at our school since nine years.",
          pron: "Mİsız TEYlır hez toot MYUUzik et aur skuul sins nayn yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'nine years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "Mrs. Taylor has taught music at our school for nine years.",
          pron: "Mİsız TEYlır hez toot MYUUzik et aur skuul for nayn yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Mrs. Taylor taught a special piano lesson last Friday.",
          pron: "Mİsız TEYlır toot ı SPEşıl piEnou LEsın lest FRAYdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen cuma tek bir ders verildiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Mrs. Taylor have taught music at our school for nine years.",
          pron: "Mİsız TEYlır hev toot MYUUzik et aur skuul for nayn yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mrs. Taylor' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for nine years') ifade ederken 'has + V3 (taught)' kullanılır.",
      expEN: "Use 'has + V3 (taught)' with 'for nine years' to describe a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for nine years'), вживається 'has + V3 (taught)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Dağ Bisikleti (Present Perfect - since)",
      tr: "Lucas ekim ayından beri yeşil dağ bisikletine biniyor.",
      ua: "Лу́кас ката́ється на своє́му зеле́ному гірсько́му велосипе́ді з жо́втня.",
      uaPron: "LUkas kaTAyetsya na svoYEmu zeLEnomu hirsKOmu velosıPEdi z JOVtnya",
      correctIndex: 0,
      options: [
        {
          en: "Lucas has ridden his green mountain bike since October.",
          pron: "LUUkıs hez Rİdın hiz griin MAUNtın bayk sins akTOUbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Lucas rides his green mountain bike since October.",
          pron: "LUUkıs raydz hiz griin MAUNtın bayk sins akTOUbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since October' (ekimden beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('rides') kullanılmaz."
        },
        {
          en: "Lucas has rode his green mountain bike since October.",
          pron: "LUUkıs hez roud hiz griin MAUNtın bayk sins akTOUbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('rode') değil 3. hali ('ridden') kullanılmalıdır."
        },
        {
          en: "Lucas rode his green mountain bike in the park yesterday.",
          pron: "LUUkıs roud hiz griin MAUNtın bayk in dı paark YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dün parkta bisiklete binildiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Lucas has ridden his green mountain bike for October.",
          pron: "LUUkıs hez Rİdın hiz griin MAUNtın bayk for akTOUbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'October' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since October') belirtirken tekil öznelerle 'has + V3 (ridden) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (ridden) + since' with singular subjects when stating the starting month ('since October').",
      expUA: "Коли вказується місяць початку тривалої дії ('since October'), в однині вживається 'has + V3 (ridden) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Dil Merkezi (Present Perfect - How long)",
      tr: "Dil merkezinde ne zamandır Fransızca çalışıyorsun?",
      ua: "Як до́вго ти вивча́єш францу́зьку мо́ву в мо́вному це́нтрі?",
      uaPron: "yak DOVho tı vıvÇAyeş franTSUZku MOvu v MOVnomu TSENtri",
      correctIndex: 3,
      options: [
        {
          en: "How long do you study French at the language center?",
          pron: "hau long duu yuu STAdi frenç et dı LENGvıc SENtır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do you study') kullanılmaz."
        },
        {
          en: "How long did you studied French at the language center?",
          pron: "hau long did yuu STAdid frenç et dı LENGvıc SENtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden eğitimin süresi 'have you + V3' ile sorulur."
        },
        {
          en: "When did you start your French class at the center?",
          pron: "ven did yuu staart yor frenç kles et dı SENtır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek derse ne zaman başladığını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have you studied French at the language center?",
          pron: "hau long hev yuu STAdid frenç et dı LENGvıc SENtır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has you studied French at the language center?",
          pron: "hau long hez yuu STAdid frenç et dı LENGvıc SENtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir eğitimin süresini sorarken 'How long + have + you + V3 (studied)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + you + V3 (studied)' to ask about the duration of ongoing studies.",
      expUA: "Щоб запитати про тривалість навчання, яке триває досі, використовується 'How long + have + you + V3 (studied)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Liman Restoranı (Past Simple - yesterday)",
      tr: "Dün liman kenarında lezzetli ızgara balık yedik.",
      ua: "Вчо́ра ми ї́ли смачну́ ри́бу на гри́лі бі́ля га́вані.",
      uaPron: "VÇOra mı Yİlı smaçNU RIbu na HRIli Bİlya HAvani",
      correctIndex: 4,
      options: [
        {
          en: "We have eaten delicious grilled fish by the harbor yesterday.",
          pron: "vii hev İİtın diLİşıs grild fiş bay dı HAARbır YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have eaten' kullanılamaz; doğrudan V2 ('ate') olmalıdır."
        },
        {
          en: "We have eaten fresh grilled fish at this harbor twice.",
          pron: "vii hev İİtın freş grild fiş et dis HAARbır tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden limanda iki kez balık yeme deneyimini anlatan Present Perfect cümlesidir; 'dün' bilgisini vermez."
        },
        {
          en: "We eated delicious grilled fish by the harbor yesterday.",
          pron: "vii İİtıd diLİşıs grild fiş bay dı HAARbır YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eat' düzensiz bir fiildir; 2. hali '-ed' alarak 'eated' değil 'ate' olur."
        },
        {
          en: "We eat delicious grilled fish by the harbor yesterday.",
          pron: "vii iit diLİşıs grild fiş bay dı HAARbır YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' geçmiş zamanı gösterdiği için fiil yalın halde ('eat') değil 2. halde ('ate') olmalıdır."
        },
        {
          en: "We ate delicious grilled fish by the harbor yesterday.",
          pron: "vii eyt diLİşıs grild fiş bay dı HAARbır YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday' (dün) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'eat' fiilinin 2. hali ('ate') kullanılır.",
      expEN: "With 'yesterday', use the Past Simple (V2: ate) of the irregular verb 'eat' for completed past actions.",
      expUA: "Зі словом 'yesterday' для завершених у минулому дій вживається друга форма неправильного дієслова 'eat' ('ate')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Tren Seferi (Past Simple - When did...?)",
      tr: "Ekspres tren merkez istasyondan ne zaman ayrıldı?",
      ua: "Коли́ експре́с-по́їзд відпра́вився з центра́льного вокза́лу?",
      uaPron: "koLI eksPRES POyizd vidPRAvıvsya z tsentRALnoho vokZAlu",
      correctIndex: 1,
      options: [
        {
          en: "When has the express train left the central station?",
          pron: "ven hez di iksPRES treyn left dı SENtrıl STEYşın",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... left') kullanılmaz."
        },
        {
          en: "When did the express train leave the central station?",
          pron: "ven did di iksPRES treyn liiv dı SENtrıl STEYşın",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did the express train left the central station?",
          pron: "ven did di iksPRES treyn left dı SENtrıl STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('left') değil yalın halde ('leave') kalır."
        },
        {
          en: "The express train has just left the central station.",
          pron: "di iksPRES treyn hez cast left dı SENtrıl STEYşın",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek trenin az önce ayrıldığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When the express train left the central station?",
          pron: "ven di iksPRES treyn left dı SENtrıl STEYşın",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin hareket zamanı sorulurken 'When + did + özne + yalın fiil (leave)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (leave)' when asking about a specific departure time in the past.",
      expUA: "Для запитань із 'When' про точний час відправлення в минулому вживається 'When + did + підмет + початкове дієслово (leave)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Sabah Otobüsü (Present Perfect - forgotten)",
      tr: "Olivia mavi şemsiyesini sabah otobüsünde unuttu.",
      ua: "Олі́вія забу́ла свою́ си́ню парасо́льку в ра́нковому авто́бусі.",
      uaPron: "oLİviya zaBUla svoYU SInyu paraSOLku v RANkovomu avTObusi",
      correctIndex: 2,
      options: [
        {
          en: "Olivia has forgot her blue umbrella on the morning bus.",
          pron: "ıLİviı hez fırGAT hör bluu amBRElı on dı MOORning bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra fiilin 2. hali ('forgot') değil 3. hali ('forgotten') kullanılmalıdır."
        },
        {
          en: "Olivia forgot her blue umbrella at the cafe yesterday.",
          pron: "ıLİviı fırGAT hör bluu amBRElı et dı kaFEY YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek şemsiyenin dün kafede unutulduğunu bildiren Past Simple cümlesidir; bugünkü durumu vurgulamaz."
        },
        {
          en: "Olivia has forgotten her blue umbrella on the morning bus.",
          pron: "ıLİviı hez fırGAtın hör bluu amBRElı on dı MOORning bas",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Olivia has forgotten her blue umbrella on the bus yesterday.",
          pron: "ıLİviı hez fırGAtın hör bluu amBRElı on dı bas YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has forgotten' ile kullanılamaz."
        },
        {
          en: "Olivia have forgotten her blue umbrella on the morning bus.",
          pron: "ıLİviı hev fırGAtın hör bluu amBRElı on dı MOORning bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Olivia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken her zaman fiilin 3. hali (forget - forgot - forgotten) kullanılır.",
      expEN: "Always use the past participle (V3: forget - forgot - forgotten) when forming the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів завжди використовується третя форма (forget - forgot - forgotten)."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 8 (SORULAR: 77 - 86 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Doğa ve Şelale (Present Perfect - ever)",
      tr: "Shasha ve kız kardeşi hiç büyük bir şelale gördüler mi?",
      ua: "Чи ба́чили коли́-не́будь Ме́йсон та його́ сестра́ вели́кий водоспа́д?",
      uaPron: "çı BAçılı koLI NEbud MEYson ta yoHO sestRA veLIkıy vodoSPAD",
      correctIndex: 2,
      options: [
        {
          en: "Did Shasha and his sister ever seen a big waterfall?",
          pron: "did MEYsın end hiz SİStır Evır siin ı big VOtırfool",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiilin 3. hali ('seen') kullanılmaz; ayrıca hayat deneyimleri 'Have + özne + ever + V3' ile sorulur."
        },
        {
          en: "Shasha and his sister saw a big waterfall last July.",
          pron: "MEYsın end hiz SİStır soo ı big VOtırfool lest cuLAY",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen temmuzda gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Shasha and his sister ever seen a big waterfall?",
          pron: "hev MEYsın end hiz SİStır Evır siin ı big VOtırfool",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has Shasha and his sister ever seen a big waterfall?",
          pron: "hez MEYsın end hiz SİStır Evır siin ı big VOtırfool",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Shasha and his sister' çoğul özne olduğu için 'Has' yerine 'Have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Have Shasha and his sister never seen a big waterfall?",
          pron: "hev MEYsın end hiz SİStır NEvır siin ı big VOtırfool",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Çoğul öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Have + özne + ever + V3 (seen)' kalıbı kullanılır.",
      expEN: "Use 'Have + plural subject + ever + V3 (seen)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом у множині без точного часу, використовується 'Have + підмет + ever + V3 (seen)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kütüphane ve Masa (Present Perfect - just)",
      tr: "Kütüphaneci az önce çalışma masasına yeni dergiler koydu.",
      ua: "Бібліоте́кар що́йно покла́в нові́ журна́ли на робо́чий стіл.",
      uaPron: "biblioTEkar ŞÇOYno poKLAV noVİ jurNAlı na roBOçıy stil",
      correctIndex: 0,
      options: [
        {
          en: "The librarian has just placed new magazines on the desk.",
          pron: "dı layBREriın hez cast pleyst nyuu MEgıziinz on dı desk",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The librarian has just place new magazines on the desk.",
          pron: "dı layBREriın hez cast pleys nyuu MEgıziinz on dı desk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('place') değil 3. hali ('placed') kullanılmalıdır."
        },
        {
          en: "The librarian placed new magazines on the desk yesterday morning.",
          pron: "dı layBREriın pleyst nyuu MEgıziinz on dı desk YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dergilerin dün sabah masaya konulduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The librarian has just placed new magazines on the desk yesterday.",
          pron: "dı layBREriın hez cast pleyst nyuu MEgıziinz on dı desk YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The librarian have just placed new magazines on the desk.",
          pron: "dı layBREriın hev cast pleyst nyuu MEgıziinz on dı desk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The librarian' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (placed)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (placed)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (placed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Hediye Paketleme (Present Perfect - already)",
      tr: "Ella doğum günü hediyesini renkli kağıtla çoktan paketledi.",
      ua: "Е́лла вже загорну́ла сві́й подару́нок на день наро́дження в яскра́вий папі́р.",
      uaPron: "ELla vje zahorNUla sviy podaRUnok na den naRODjennya v yasKRAvıy paPİR",
      correctIndex: 4,
      options: [
        {
          en: "Ella already wraps her birthday gift in colorful paper.",
          pron: "ELı oolREdi reps hör BÖRΘdey gift in KAlırfıl PEYpır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir paketleme sonucunu anlatmak için Geniş Zaman ('wraps') değil Present Perfect ('has already wrapped') kullanılmalıdır."
        },
        {
          en: "Ella wrapped her birthday gift in colorful paper last night.",
          pron: "ELı rept hör BÖRΘdey gift in KAlırfıl PEYpır lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek hediyenin dün gece paketlendiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "Ella has wrapped her birthday gift in colorful paper yet.",
          pron: "ELı hez rept hör BÖRΘdey gift in KAlırfıl PEYpır yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Ella have already wrapped her birthday gift in colorful paper.",
          pron: "ELı hev oolREdi rept hör BÖRΘdey gift in KAlırfıl PEYpır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ella' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Ella has already wrapped her birthday gift in colorful paper.",
          pron: "ELı hez oolREdi rept hör BÖRΘdey gift in KAlırfıl PEYpır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için tekil öznelerle 'has already + V3 (wrapped)' kullanılır.",
      expEN: "In positive sentences with singular subjects, use 'has already + V3 (wrapped)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом в однині для завершеної дії вживається 'has already + V3 (wrapped)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Otobüs Kartı (Present Perfect - yet)",
      tr: "Yolcular henüz yeni mavi otobüs kartlarını doldurmadılar.",
      ua: "Пасажи́ри ще не попо́внили свої́ нові́ си́ні проїзні́ ка́ртки.",
      uaPron: "pasaJIrı şçe ne poPOVnılı svoYİ noVİ Sİni proyizNİ KARTkı",
      correctIndex: 1,
      options: [
        {
          en: "The passengers didn't refilled their new blue bus cards yet.",
          pron: "dı PEsıncırz Dİdınt riiFİLD deır nyuu bluu bas kaardz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'haven't + V3' kullanılır."
        },
        {
          en: "The passengers haven't refilled their new blue bus cards yet.",
          pron: "dı PEsıncırz HEvınt riiFİLD deır nyuu bluu bas kaardz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The passengers refilled their blue bus cards at the kiosk yesterday.",
          pron: "dı PEsıncırz riiFİLD deır bluu bas kaardz et dı Kİİask YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kartların dün gişede doldurulduğunu bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "The passengers hasn't refilled their new blue bus cards yet.",
          pron: "dı PEsıncırz HEzınt riiFİLD deır nyuu bluu bas kaardz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul özne olduğu için 'hasn't' yerine 'haven't' kullanılmalıdır."
        },
        {
          en: "The passengers haven't already refilled their new blue bus cards yet.",
          pron: "dı PEsıncırz HEvınt oolREdi riiFİLD deır nyuu bluu bas kaardz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken çoğul öznelerle 'haven't + V3 (refilled) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'haven't + V3 (refilled) + yet' with plural subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом у множині вживається 'haven't + V3 (refilled) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Mahalle Fırını (Present Perfect - for)",
      tr: "Bu aile fırını yirmi yıldır taze çavdar ekmeği satıyor.",
      ua: "Ця сіме́йна пека́рня продає́ сві́жий жи́тній хліб уже́ два́дцять ро́ків.",
      uaPron: "tsya siMEYna peKARnya prodaYE SVİjıy JITniy hlib uJE DVADtsyat ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "This family bakery sells fresh rye bread for twenty years.",
          pron: "dis FEmıli BEYkıri selz freş ray bred for TVENti yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for twenty years' (yirmi yıldır) geçmişten bugüne süren bir durumu anlatır; Geniş Zaman ('sells') kullanılmaz."
        },
        {
          en: "This family bakery has sold fresh rye bread since twenty years.",
          pron: "dis FEmıli BEYkıri hez sould freş ray bred sins TVENti yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'twenty years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "This family bakery sold fifty loaves of rye bread yesterday morning.",
          pron: "dis FEmıli BEYkıri sould FİFti louvz av ray bred YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dün sabah ekmek satıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "This family bakery has sold fresh rye bread for twenty years.",
          pron: "dis FEmıli BEYkıri hez sould freş ray bred for TVENti yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "This family bakery have sold fresh rye bread for twenty years.",
          pron: "dis FEmıli BEYkıri hev sould freş ray bred for TVENti yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'This family bakery' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for twenty years') ifade ederken 'has + V3 (sold)' kullanılır.",
      expEN: "Use 'has + V3 (sold)' with 'for twenty years' to describe an activity continuing from the past into the present.",
      expUA: "Для діяльності, що почалася в минулому й триває дотепер ('for twenty years'), вживається 'has + V3 (sold)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Günü Bildirme - Basketbol Takımı (Present Perfect - since)",
      tr: "Kuzey çarşamba gününden beri okul basketbol takımıyla antrenman yapıyor.",
      ua: "Кузе́й трену́ється зі шкільно́ю баскетбо́льною кома́ндою із середи́.",
      uaPron: "kuZEY treNUyetsya zi şkilNOyu basketBOLnoyu koMANdoyu iz sereDI",
      correctIndex: 0,
      options: [
        {
          en: "Kuzey has practiced with the school basketball team since Wednesday.",
          pron: "kuZEY hez PREKtıst vid dı skuul BESkıtbool tiim sins VENZdey",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Kuzey practices with the school basketball team since Wednesday.",
          pron: "kuZEY PREKtısız vid dı skuul BESkıtbool tiim sins VENZdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since Wednesday' (çarşambadan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('practices') kullanılmaz."
        },
        {
          en: "Kuzey has practiced with the school basketball team for Wednesday.",
          pron: "kuZEY hez PREKtıst vid dı skuul BESkıtbool tiim for VENZdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Wednesday' belirli bir başlangıç günüdür; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Kuzey joined the school basketball team last Wednesday afternoon.",
          pron: "kuZEY coynd dı skuul BESkıtbool tiim lest VENZdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen çarşamba takıma katıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Kuzey have practiced with the school basketball team since Wednesday.",
          pron: "kuZEY hev PREKtıst vid dı skuul BESkıtbool tiim sins VENZdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Kuzey' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı günü ('since Wednesday') belirtirken tekil öznelerle 'has + V3 (practiced) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (practiced) + since' with singular subjects when stating the starting day ('since Wednesday').",
      expUA: "Коли вказується день початку тривалої дії ('since Wednesday'), в однині вживається 'has + V3 (practiced) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Gönüllü Ekip (Present Perfect - How long)",
      tr: "Gönüllüler ne zamandır plajdaki plastik şişeleri topluyorlar?",
      ua: "Як до́вго волонте́ри збира́ють пла́стикові пля́шки на пля́жі?",
      uaPron: "yak DOVho volonTErı zbıRAyut PLAStıkovi PLYAŞkı na PLYAji",
      correctIndex: 3,
      options: [
        {
          en: "How long do the volunteers collect plastic bottles on the beach?",
          pron: "hau long duu dı valınTİİRZ kıLEKT PLEStik BAtılz on dı biiç",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... collect') kullanılmaz."
        },
        {
          en: "How long did the volunteers collected plastic bottles on the beach?",
          pron: "hau long did dı valınTİİRZ kıLEKtıd PLEStik BAtılz on dı biiç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did the volunteers start cleaning the sandy beach today?",
          pron: "ven did dı valınTİİRZ staart KLİİning dı SENdi biiç tıDEY",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek temizliğe ne zaman başladıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have the volunteers collected plastic bottles on the beach?",
          pron: "hau long hev dı valınTİİRZ kıLEKtıd PLEStik BAtılz on dı biiç",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has the volunteers collected plastic bottles on the beach?",
          pron: "hau long hez dı valınTİİRZ kıLEKtıd PLEStik BAtılz on dı biiç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'the volunteers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir faaliyetin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (collected)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (collected)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість дії з підметом у множині, використовується 'How long + have + підмет + V3 (collected)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Vapur ve Martılar (Past Simple - yesterday)",
      tr: "Dün öğleden sonra vapurda aç martılara simit attık.",
      ua: "Вчо́ра вдень ми кида́ли бу́блики голо́дним ча́йкам із поро́ма.",
      uaPron: "VÇOra vden mı kıDAlı BUblıkı hoLODnım ÇAYkam iz poROma",
      correctIndex: 4,
      options: [
        {
          en: "We have thrown bagels to hungry seagulls from the ferry yesterday.",
          pron: "vii hev θroun BEYgılz tu HANGgri Sİİgalz fram dı FEri YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have thrown' kullanılamaz; doğrudan V2 ('threw') olmalıdır."
        },
        {
          en: "We have fed hungry seagulls on this ferry many times.",
          pron: "vii hev fed HANGgri Sİİgalz on dis FEri MEni taymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden birçok kez martı besleme deneyimini anlatan Present Perfect cümlesidir; 'dün' bilgisini vermez."
        },
        {
          en: "We throwed bagels to hungry seagulls from the ferry yesterday.",
          pron: "vii θroud BEYgılz tu HANGgri Sİİgalz fram dı FEri YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'throw' düzensiz bir fiildir; 2. hali '-ed' alarak 'throwed' değil 'threw' olur."
        },
        {
          en: "We throw bagels to hungry seagulls from the ferry yesterday.",
          pron: "vii θrou BEYgılz tu HANGgri Sİİgalz fram dı FEri YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' geçmiş zamanı gösterdiği için fiil yalın halde ('throw') değil 2. halde ('threw') olmalıdır."
        },
        {
          en: "We threw bagels to hungry seagulls from the ferry yesterday.",
          pron: "vii θruu BEYgılz tu HANGgri Sİİgalz fram dı FEri YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday' (dün) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'throw' fiilinin 2. hali ('threw') kullanılır.",
      expEN: "With 'yesterday', use the Past Simple (V2: threw) of the irregular verb 'throw' for completed past actions.",
      expUA: "Зі словом 'yesterday' для завершених у минулому дій вживається друга форма неправильного дієслова 'throw' ('threw')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Uçuş ve Bagaj Teslimi (Past Simple - When did...?)",
      tr: "Yolcular mavi bavullarını bagaj bandından ne zaman aldılar?",
      ua: "Коли́ пасажи́ри забра́ли свої́ си́ні валі́зи з бага́жної стрі́чки?",
      uaPron: "koLI pasaJIrı zabRAlı svoYİ Sİni vaLİzı z baHAJnoyi STRİÇkı",
      correctIndex: 1,
      options: [
        {
          en: "When have the passengers picked up their blue suitcases?",
          pron: "ven hev dı PEsıncırz pikt ap deır bluu SUUTkeysız",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('have ... picked up') kullanılmaz."
        },
        {
          en: "When did the passengers pick up their blue suitcases?",
          pron: "ven did dı PEsıncırz pik ap deır bluu SUUTkeysız",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did the passengers picked up their blue suitcases?",
          pron: "ven did dı PEsıncırz pikt ap deır bluu SUUTkeysız",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('pick up') kalır."
        },
        {
          en: "The passengers have already picked up their blue suitcases.",
          pron: "dı PEsıncırz hev oolREdi pikt ap deır bluu SUUTkeysız",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek bavulların çoktan alındığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When the passengers picked up their blue suitcases?",
          pron: "ven dı PEsıncırz pikt ap deır bluu SUUTkeysız",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin teslim alma zamanı sorulurken 'When + did + özne + yalın fiil (pick up)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (pick up)' when asking about a specific past time.",
      expUA: "Для запитань із 'When' про точний час у минулому вживається 'When + did + підмет + початкове дієслово (pick up)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Spor Salonu ve Havlu (Present Perfect - brought)",
      tr: "Chloe bugün spor salonuna temiz bir spor havlusu getirdi.",
      ua: "Хло́я сього́дні принесла́ чи́стий спорти́вний рушни́к до спортза́лу.",
      uaPron: "HLOya syoHODni prınesLA ÇIStıy sporTIVnıy ruşNIK do sportZAlu",
      correctIndex: 2,
      options: [
        {
          en: "Chloe has bringed a clean gym towel to the club today.",
          pron: "KLOUi hez bringd ı kliin cim TAUıl tu dı klab tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'bring' düzensiz bir fiildir; 3. hali '-ed' alarak 'bringed' değil 'brought' olur."
        },
        {
          en: "Chloe brought a clean gym towel to the club yesterday.",
          pron: "KLOUi broot ı kliin cim TAUıl tu dı klab YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek havlunun dün getirildiğini bildiren Past Simple cümlesidir; 'bugün' anlamını vermez."
        },
        {
          en: "Chloe has brought a clean gym towel to the club today.",
          pron: "KLOUi hez broot ı kliin cim TAUıl tu dı klab tıDEY",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Chloe has brought a clean gym towel to the club yesterday.",
          pron: "KLOUi hez broot ı kliin cim TAUıl tu dı klab YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has brought' ile kullanılamaz."
        },
        {
          en: "Chloe have brought a clean gym towel to the club today.",
          pron: "KLOUi hev broot ı kliin cim TAUıl tu dı klab tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Chloe' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Henüz bitmemiş 'today' zaman diliminde gerçekleşen eylemlerde 'has + V3 (brought)' kullanılır.",
      expEN: "Use 'has + V3 (brought)' for actions completed within an unfinished time period like 'today'.",
      expUA: "Для дій, що відбулися в незавершений період часу ('today'), вживається 'has + V3 (brought)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 9 (SORULAR: 87 - 96 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Sıcak Hava Balonu (Present Perfect - ever)",
      tr: "Nathan hiç sıcak hava balonuna bindi mi?",
      ua: "На́тан коли́-не́будь літа́в на пові́тряній ку́лі?",
      uaPron: "NAtan koLI NEbud liTAV na poVİTryaniy KUli",
      correctIndex: 0,
      options: [
        {
          en: "Has Nathan ever ridden in a hot air balloon?",
          pron: "hez NEYθın Evır Rİdın in ı hat eır bıLUUN",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Did Nathan ever ridden in a hot air balloon?",
          pron: "did NEYθın Evır Rİdın in ı hat eır bıLUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiilin 3. hali ('ridden') kullanılmaz; ayrıca hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Nathan rode in a hot air balloon last August.",
          pron: "NEYθın roud in ı hat eır bıLUUN lest OOgıst",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen ağustosta gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Nathan ever ridden in a hot air balloon?",
          pron: "hev NEYθın Evır Rİdın in ı hat eır bıLUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nathan' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Nathan never ridden in a hot air balloon?",
          pron: "hez NEYθın NEvır Rİdın in ı hat eır bıLUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (ridden)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (ridden)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (ridden)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Posta ve Teslimat (Present Perfect - just)",
      tr: "Postacı az önce dışarıya küçük bir kutu bıraktı.",
      ua: "Листоно́ша що́йно залиши́в мале́ньку коро́бку на ґа́нку.",
      uaPron: "lıstoNOşa ŞÇOYno zalıŞIV maLENku koROBku na GANku",
      correctIndex: 2,
      options: [
        {
          en: "The mailman has just leave a small box outside.",
          pron: "dı MEYLmen hez cast liiv ı smool baks autSAYD",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('leave') değil 3. hali ('left') kullanılmalıdır."
        },
        {
          en: "The mailman left a small box outside ten minutes ago.",
          pron: "dı MEYLmen left ı smool baks autSAYD ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kutunun on dakika önce bırakıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The mailman has just left a small box outside.",
          pron: "dı MEYLmen hez cast left ı smool baks autSAYD",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The mailman has just left a small box yesterday.",
          pron: "dı MEYLmen hez cast left ı smool baks YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The mailman have just left a small box outside.",
          pron: "dı MEYLmen hev cast left ı smool baks autSAYD",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The mailman' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (left)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (left)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (left)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Mutfak ve Çorba (Present Perfect - already)",
      tr: "Aşçı taze domates çorbasını çoktan hazırladı.",
      ua: "Шеф-ку́хар вже приготува́в сві́жий тома́тний суп.",
      uaPron: "şef-KUhar vje prıhotuVAV SVİjıy toMATnıy sup",
      correctIndex: 4,
      options: [
        {
          en: "The chef already prepares the fresh tomato soup today.",
          pron: "dı şef oolREdi priPEIRZ dı freş tıMEYtou suup tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir hazırlık sonucunu anlatmak için Geniş Zaman ('prepares') değil Present Perfect ('has already prepared') kullanılmalıdır."
        },
        {
          en: "The chef prepared the fresh tomato soup yesterday afternoon.",
          pron: "dı şef priPEIRD dı freş tıMEYtou suup YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek çorbanın dün öğleden sonra hazırlandığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The chef has prepared the fresh tomato soup yet.",
          pron: "dı şef hez priPEIRD dı freş tıMEYtou suup yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The chef have already prepared the fresh tomato soup.",
          pron: "dı şef hev oolREdi priPEIRD dı freş tıMEYtou suup",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The chef' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The chef has already prepared the fresh tomato soup.",
          pron: "dı şef hez oolREdi priPEIRD dı freş tıMEYtou suup",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için tekil öznelerle 'has already + V3 (prepared)' kullanılır.",
      expEN: "In positive sentences with singular subjects, use 'has already + V3 (prepared)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом в однині для завершеної дії вживається 'has already + V3 (prepared)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Ev Dekorasyonu (Present Perfect - yet)",
      tr: "Kız kardeşler henüz yeni yatak odası perdelerini asmadılar.",
      ua: "Се́стри ще не пові́сили свої́ нові́ штори́ у спа́льні.",
      uaPron: "SEStrı şçe ne poVİsılı svoYİ noVİ ŞTOrı u SPALni",
      correctIndex: 1,
      options: [
        {
          en: "The sisters didn't hung their new bedroom curtains yet.",
          pron: "dı SİStırz Dİdınt hang deır nyuu BEDruum KÖRtınz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil 2. veya 3. halde ('hung') değil yalın halde ('hang') kullanılır; ayrıca 'yet' ile 'haven't + V3' gerekir."
        },
        {
          en: "The sisters haven't hung their new bedroom curtains yet.",
          pron: "dı SİStırz HEvınt hang deır nyuu BEDruum KÖRtınz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The sisters hung their new bedroom curtains last weekend.",
          pron: "dı SİStırz hang deır nyuu BEDruum KÖRtınz lest VİİKend",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek perdelerin geçen hafta sonu asıldığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "The sisters hasn't hung their new bedroom curtains yet.",
          pron: "dı SİStırz HEzınt hang deır nyuu BEDruum KÖRtınz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The sisters' çoğul özne olduğu için 'hasn't' yerine 'haven't' kullanılmalıdır."
        },
        {
          en: "The sisters haven't already hung their new bedroom curtains yet.",
          pron: "dı SİStırz HEvınt oolREdi hang deır nyuu BEDruum KÖRtınz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken çoğul öznelerle 'haven't + V3 (hung) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'haven't + V3 (hung) + yet' with plural subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом у множині вживається 'haven't + V3 (hung) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Küçük Kitapçı (Present Perfect - for)",
      tr: "Amcam on beş yıldır küçük bir kitapçı işletiyor.",
      ua: "Мій дя́дько керу́є мале́нькою книгарне́ю вже п'ятна́дцять ро́ків.",
      uaPron: "miy DYADko keRUye maLENkoyu knıHARneyu vje pyatNADtsyat ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "My uncle runs a small bookstore for fifteen years.",
          pron: "may ANkıl ranz ı smool BUKstoor for fifTİİN yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for fifteen years' (on beş yıldır) geçmişten bugüne süren bir işi anlatır; Geniş Zaman ('runs') kullanılmaz."
        },
        {
          en: "My uncle has run a small bookstore since fifteen years.",
          pron: "may ANkıl hez ran ı smool BUKstoor sins fifTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'fifteen years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My uncle opened a small bookstore downtown fifteen years ago.",
          pron: "may ANkıl OUpınd ı smool BUKstoor daunTAUN fifTİİN yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dükkanın on beş yıl önce açıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My uncle has run a small bookstore for fifteen years.",
          pron: "may ANkıl hez ran ı smool BUKstoor for fifTİİN yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My uncle have run a small bookstore for fifteen years.",
          pron: "may ANkıl hev ran ı smool BUKstoor for fifTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My uncle' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for fifteen years') ifade ederken 'has + V3 (run)' kullanılır.",
      expEN: "Use 'has + V3 (run)' with 'for fifteen years' to describe a business continuing from the past into the present.",
      expUA: "Для діяльності, що почалася в минулому й триває дотепер ('for fifteen years'), вживається 'has + V3 (run)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Örgü ve El İşi (Present Perfect - since)",
      tr: "Büyükannem eylül ayından beri renkli yün atkılar örüyor.",
      ua: "Моя́ бабу́ся в'я́же яскра́ві вовняні́ ша́рфи з ве́ресня.",
      uaPron: "moYA baBUsya VYAje yasKRAvi vovnyaNİ ŞARfı z VEresnya",
      correctIndex: 0,
      options: [
        {
          en: "My grandmother has knitted colorful wool scarves since September.",
          pron: "may GRENDmadır hez Nİtıd KAlırfıl vul skaarvz sins sepTEMbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My grandmother knits colorful wool scarves since September.",
          pron: "may GRENDmadır nits KAlırfıl vul skaarvz sins sepTEMbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since September' (eylülden beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('knits') kullanılmaz."
        },
        {
          en: "My grandmother has knitted colorful wool scarves for September.",
          pron: "may GRENDmadır hez Nİtıd KAlırfıl vul skaarvz for sepTEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'September' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "My grandmother knitted two warm wool scarves last winter.",
          pron: "may GRENDmadır Nİtıd tuu voorm vul skaarvz lest VİNtır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen kış iki atkı örüldüğünü bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My grandmother have knitted colorful wool scarves since September.",
          pron: "may GRENDmadır hev Nİtıd KAlırfıl vul skaarvz sins sepTEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My grandmother' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since September') belirtirken tekil öznelerle 'has + V3 (knitted) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (knitted) + since' with singular subjects when stating the starting month ('since September').",
      expUA: "Коли вказується місяць початку тривалої дії ('since September'), в однині вживається 'has + V3 (knitted) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Spor Takımı (Present Perfect - How long)",
      tr: "Liam ve Noah ne zamandır bu takımda oynuyorlar?",
      ua: "Як до́вго Ліа́м та Но́а гра́ють у цій кома́нді?",
      uaPron: "yak DOVho liAM ta NOa HRAyut u tsiy koMANdi",
      correctIndex: 2,
      options: [
        {
          en: "How long do Liam and Noah play on this team?",
          pron: "hau long duu Lİİım end NOuı pley on dis tiim",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... play') kullanılmaz."
        },
        {
          en: "How long did Liam and Noah played on this team?",
          pron: "hau long did Lİİım end NOuı pleyd on dis tiim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "How long have Liam and Noah played on this team?",
          pron: "hau long hev Lİİım end NOuı pleyd on dis tiim",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "When did Liam and Noah join this basketball team?",
          pron: "ven did Lİİım end NOuı coyn dis BESkıtbool tiim",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek takıma ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Liam and Noah played on this team?",
          pron: "hau long hez Lİİım end NOuı pleyd on dis tiim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Liam and Noah' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir faaliyetin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (played)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (played)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість дії з підметом у множині, використовується 'How long + have + підмет + V3 (played)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Botanik Bahçesi (Past Simple - last week)",
      tr: "Geçen hafta bahçede nadir orkide çiçekleri fotoğrafladık.",
      ua: "Мину́лого ти́жня ми сфотографува́ли рі́дкісні орхіде́ї в са́ду.",
      uaPron: "mıNUloho TIJnya mı sfotohrafuVAlı RİDkisni orhiDEyi v SAdu",
      correctIndex: 4,
      options: [
        {
          en: "We have photographed rare orchid flowers there last week.",
          pron: "vii hev FOUtıgreft reır OORkıd FLAUırz deır lest viik",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last week' (geçen hafta) kesin geçmiş zaman zarfı olduğu için 'have photographed' kullanılamaz; fiil V2 ('photographed') olmalıdır."
        },
        {
          en: "We have photographed many rare orchid flowers this spring.",
          pron: "vii hev FOUtıgreft MEni reır OORkıd FLAUırz dis spring",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek bu bahar birçok orkide fotoğraflandığını bildiren Present Perfect cümlesidir; 'geçen hafta' bilgisini vermez."
        },
        {
          en: "We did photographed rare orchid flowers there last week.",
          pron: "vii did FOUtıgreft reır OORkıd FLAUırz deır lest viik",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('photographed') kullanılır."
        },
        {
          en: "We photograph rare orchid flowers at the garden last week.",
          pron: "vii FOUtıgref reır OORkıd FLAUırz et dı GAARdın lest viik",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last week' geçmiş zamanı gösterdiği için fiil yalın halde ('photograph') değil 2. halde ('photographed') olmalıdır."
        },
        {
          en: "We photographed rare orchid flowers at the garden last week.",
          pron: "vii FOUtıgreft reır OORkıd FLAUırz et dı GAARdın lest viik",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Last week' (geçen hafta) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: photographed) kullanılır.",
      expEN: "Always use the Past Simple (V2: photographed) with specific past time expressions like 'last week'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last week', завжди вживається Past Simple (V2: photographed)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Seramik Kupa (Past Simple - Where did...?)",
      tr: "Maya dün o güzel seramik kupayı nereden satın aldı?",
      ua: "Де Ма́йя вчо́ра купи́ла ту га́рну керамі́чну ча́шку?",
      uaPron: "de MAYya VÇOra kuPIla tu HARnu keraMİÇnu ÇAŞku",
      correctIndex: 1,
      options: [
        {
          en: "Where has Maya bought that lovely ceramic mug yesterday?",
          pron: "veır hez MAYı boot det LAVli sıREmik mag YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Where did Maya buy that lovely ceramic mug yesterday?",
          pron: "veır did MAYı bay det LAVli sıREmik mag YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where did Maya bought that lovely ceramic mug yesterday?",
          pron: "veır did MAYı boot det LAVli sıREmik mag YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Maya has just bought a lovely ceramic mug downtown.",
          pron: "MAYı hez cast boot ı LAVli sıREmik mag daunTAUN",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek kupanın az önce alındığını bildiren düz bir Present Perfect cümlesidir; dünle ilgili yer sorusu değildir."
        },
        {
          en: "Where Maya bought that lovely ceramic mug yesterday?",
          pron: "veır MAYı boot det LAVli sıREmik mag YEStırdey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "Geçmişteki bitmiş bir alışverişin yerini sorarken ('Where ... yesterday?') 'Where + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (buy)' when asking about a completed purchase yesterday.",
      expUA: "Для запитань із 'Where' про завершену покупку вчора ('yesterday') вживається 'Where + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul Müdürüyle Görüşme (Present Perfect - spoken)",
      tr: "Bayan Clark az önce okul müdürüyle konuştu.",
      ua: "Па́ні Кларк що́йно поговори́ла з дире́ктором шко́ли.",
      uaPron: "PAni klark ŞÇOYno pohovoRIla z dıREKtorom ŞKOlI",
      correctIndex: 3,
      options: [
        {
          en: "Mrs. Clark has just spoke to the school principal.",
          pron: "Mİsız klaark hez cast spouk tu dı skuul PRİNsıpıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('spoke') değil 3. hali ('spoken') kullanılmalıdır."
        },
        {
          en: "Mrs. Clark spoke to the school principal yesterday morning.",
          pron: "Mİsız klaark spouk tu dı skuul PRİNsıpıl YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek görüşmenin dün sabah gerçekleştiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Mrs. Clark has just spoken to the principal yesterday.",
          pron: "Mİsız klaark hez cast SPOUkın tu dı PRİNsıpıl YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has spoken' ile kullanılamaz."
        },
        {
          en: "Mrs. Clark has just spoken to the school principal.",
          pron: "Mİsız klaark hez cast SPOUkın tu dı skuul PRİNsıpıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Mrs. Clark have just spoken to the school principal.",
          pron: "Mİsız klaark hev cast SPOUkın tu dı skuul PRİNsıpıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mrs. Clark' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken her zaman fiilin 3. hali (speak - spoke - spoken) kullanılır.",
      expEN: "Always use the past participle (V3: speak - spoke - spoken) when forming the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів завжди використовується третя форма (speak - spoke - spoken)."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 10 (SORULAR: 97 - 106 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Nehir Sporları (Present Perfect - ever)",
      tr: "Caleb hiç sakin bir nehirde kano yaptı mı?",
      ua: "Ка́леб коли́-не́будь пла́вав на ка́ное по спокі́йній рі́чці?",
      uaPron: "KAleb koLI NEbud PLAvav na KAnoe po spoKİyniy RİÇtsi",
      correctIndex: 1,
      options: [
        {
          en: "Did Caleb ever kayaked on a calm river?",
          pron: "did KEYlıb Evır KAYekt on ı kaam Rİvır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Has Caleb ever kayaked on a calm river?",
          pron: "hez KEYlıb Evır KAYekt on ı kaam Rİvır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Caleb kayaked on a calm river last Saturday.",
          pron: "KEYlıb KAYekt on ı kaam Rİvır lest SEtırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen cumartesi gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Caleb ever kayaked on a calm river?",
          pron: "hev KEYlıb Evır KAYekt on ı kaam Rİvır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Caleb' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Caleb never kayaked on a calm river?",
          pron: "hez KEYlıb NEvır KAYekt on ı kaam Rİvır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (kayaked)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (kayaked)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (kayaked)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Çiçek Aranjmanı (Present Perfect - just)",
      tr: "Çiçekçi az önce taze beyaz zambakları vazoya düzenledi.",
      ua: "Флори́ст що́йно розста́вив сві́жі бі́лі лі́лії у ва́зі.",
      uaPron: "floRIST ŞÇOYno rozSTAvıv SVİji Bİli Lİliyi u VAzi",
      correctIndex: 3,
      options: [
        {
          en: "The florist has just arrange fresh white lilies.",
          pron: "dı FLOrist hez cast ıREYNC freş vayt Lİliz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('arrange') değil 3. hali ('arranged') kullanılmalıdır."
        },
        {
          en: "The florist arranged fresh white lilies ten minutes ago.",
          pron: "dı FLOrist ıREYNCD freş vayt Lİliz ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek çiçeklerin on dakika önce düzenlendiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The florist has just arranged fresh white lilies yesterday.",
          pron: "dı FLOrist hez cast ıREYNCD freş vayt Lİliz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The florist has just arranged fresh white lilies.",
          pron: "dı FLOrist hez cast ıREYNCD freş vayt Lİliz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The florist have just arranged fresh white lilies.",
          pron: "dı FLOrist hev cast ıREYNCD freş vayt Lİliz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The florist' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (arranged)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (arranged)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (arranged)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Yardım Koşusu (Present Perfect - already)",
      tr: "Koşucular sabahki yardım koşusunu çoktan tamamladılar.",
      ua: "Бігуни́ вже заве́ршили ра́нковий благоді́йний забі́г.",
      uaPron: "bihuNI vje zaVERşılı RANkovıy blahoDİYnıy zaBİH",
      correctIndex: 0,
      options: [
        {
          en: "The runners have already finished the morning charity race.",
          pron: "dı RAnırz hev oolREdi Fİnişt dı MOORning ÇErıti reys",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The runners already finish the morning charity race.",
          pron: "dı RAnırz oolREdi Fİniş dı MOORning ÇErıti reys",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir koşu sonucunu anlatmak için Geniş Zaman ('finish') değil Present Perfect ('have already finished') kullanılmalıdır."
        },
        {
          en: "The runners finished the morning charity race last Sunday.",
          pron: "dı RAnırz Fİnişt dı MOORning ÇErıti reys lest SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek koşunun geçen pazar tamamlandığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The runners have finished the morning charity race yet.",
          pron: "dı RAnırz hev Fİnişt dı MOORning ÇErıti reys yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The runners has already finished the morning charity race.",
          pron: "dı RAnırz hez oolREdi Fİnişt dı MOORning ÇErıti reys",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The runners' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (finished)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (finished)' to show an action is already done.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (finished)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Günlük Hazırlık (Present Perfect - yet)",
      tr: "Mia henüz temiz beyaz gömleğini ütülemedi.",
      ua: "Мі́а ще не попрасува́ла свою́ чи́сту бі́лу соро́чку.",
      uaPron: "Mİa şçe ne poprasuVAla svoYU ÇIStu Bİlu soROÇku",
      correctIndex: 4,
      options: [
        {
          en: "Mia didn't ironed her clean white shirt yet.",
          pron: "Mİİı Dİdınt AYırnd hör kliin vayt şört yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Mia ironed her clean white shirt yesterday evening.",
          pron: "Mİİı AYırnd hör kliin vayt şört YEStırdey İİVning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek gömleğin dün akşam ütülendiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Mia hasn't already ironed her clean white shirt yet.",
          pron: "Mİİı HEzınt oolREdi AYırnd hör kliin vayt şört yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Mia haven't ironed her clean white shirt yet.",
          pron: "Mİİı HEvınt AYırnd hör kliin vayt şört yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mia' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        },
        {
          en: "Mia hasn't ironed her clean white shirt yet.",
          pron: "Mİİı HEzınt AYırnd hör kliin vayt şört yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (ironed) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (ironed) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (ironed) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Hobi ve Koleksiyon (Present Perfect - for)",
      tr: "Kız kardeşim sekiz yıldır ahşap satranç taşları biriktiriyor.",
      ua: "Моя́ сестра́ колекціону́є дерев'я́ні ша́хові фігу́ри вже ві́сім ро́ків.",
      uaPron: "moYA sesTRA kolektsioNUye dereVYAni ŞAhovi fiHUrı vje Vİsim ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My sister collects wooden chess pieces for eight years.",
          pron: "may SİStır kıLEKTS VUdın çes Pİİsız for eyt yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for eight years' (sekiz yıldır) geçmişten bugüne süren bir hobiyi anlatır; Geniş Zaman ('collects') kullanılmaz."
        },
        {
          en: "My sister has collected wooden chess pieces since eight years.",
          pron: "may SİStır hez kıLEKtıd VUdın çes Pİİsız sins eyt yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eight years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My sister has collected wooden chess pieces for eight years.",
          pron: "may SİStır hez kıLEKtıd VUdın çes Pİİsız for eyt yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My sister bought a wooden chess set eight years ago.",
          pron: "may SİStır boot ı VUdın çes set eyt yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek satranç takımının sekiz yıl önce alındığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My sister have collected wooden chess pieces for eight years.",
          pron: "may SİStır hev kıLEKtıd VUdın çes Pİİsız for eyt yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My sister' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for eight years') ifade ederken 'has + V3 (collected)' kullanılır.",
      expEN: "Use 'has + V3 (collected)' with 'for eight years' to express an ongoing hobby continuing into the present.",
      expUA: "Для хобі, що почалося в минулому й триває дотепер ('for eight years'), вживається 'has + V3 (collected)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Saati Bildirme - Kasaba Fırını (Present Perfect - since)",
      tr: "Kasaba fırını sabah saat altıdan beri açık.",
      ua: "Міська́ пека́рня відчи́нена з шо́стої годи́ни ра́нку.",
      uaPron: "misKA peKARnya vidÇInena z ŞOStoyi hoDInı RANku",
      correctIndex: 1,
      options: [
        {
          en: "The town bakery is open since six o'clock.",
          pron: "dı taun BEYkıri iz OUpın sins siks ıKLAK",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since six o'clock' (saat altıdan beri) geçmişten bugüne uzanan durumu bildirir; 'is' yerine 'has been' kullanılmalıdır."
        },
        {
          en: "The town bakery has been open since six o'clock.",
          pron: "dı taun BEYkıri hez biin OUpın sins siks ıKLAK",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The town bakery has been open for six o'clock.",
          pron: "dı taun BEYkıri hez biin OUpın for siks ıKLAK",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'six o'clock' belirli bir başlangıç saatidir; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "The town bakery opened at six o'clock this morning.",
          pron: "dı taun BEYkıri OUpınd et siks ıKLAK dis MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek fırının sabah saat altıda açıldığını bildiren bitmiş bir Past Simple cümlesidir; açık kalma sürecini vermez."
        },
        {
          en: "The town bakery have been open since six o'clock.",
          pron: "dı taun BEYkıri hev biin OUpın sins siks ıKLAK",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The town bakery' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte belirli bir saatte başlayıp hala süren durumları ('since six o'clock') ifade ederken 'has been + sıfat + since' kalıbı kullanılır.",
      expEN: "Use 'has been + adjective + since' for states that started at a specific time ('since six o'clock') and continue now.",
      expUA: "Для станів, що почалися в конкретний час ('since six o'clock') і тривають досі, вживається 'has been + прикметник + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Ev Arkadaşlığı (Present Perfect - How long)",
      tr: "Oliver ve Jack bu şirin daireyi ne zamandır paylaşıyorlar?",
      ua: "Як до́вго Оліве́р та Джек ді́лять цю за́тишну кварти́ру?",
      uaPron: "yak DOVho oliVER ta djek Dİlyat tsyu ZAtışnu kvarTIru",
      correctIndex: 3,
      options: [
        {
          en: "How long do Oliver and Jack share this cozy apartment?",
          pron: "hau long duu ALıvır end cek şeır dis KOUzi ıPAARTmınt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... share') kullanılmaz."
        },
        {
          en: "How long did Oliver and Jack shared this cozy apartment?",
          pron: "hau long did ALıvır end cek şeırd dis KOUzi ıPAARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Oliver and Jack rent this cozy apartment?",
          pron: "ven did ALıvır end cek rent dis KOUzi ıPAARTmınt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek daireyi ne zaman kiraladıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Oliver and Jack shared this cozy apartment?",
          pron: "hau long hev ALıvır end cek şeırd dis KOUzi ıPAARTmınt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Oliver and Jack shared this cozy apartment?",
          pron: "hau long hez ALıvır end cek şeırd dis KOUzi ıPAARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Oliver and Jack' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir yaşam düzeninin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (shared)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (shared)' to ask about the duration of an ongoing living arrangement.",
      expUA: "Щоб запитати про тривалість спільного проживання з підметом у множині, вживається 'How long + have + підмет + V3 (shared)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Şehir Meydanı (Past Simple - last night)",
      tr: "Dün gece şehir meydanında renkli havai fişekler izledik.",
      ua: "Мину́лої но́чі ми диви́лися яскра́ві феєрве́рки на міські́й пло́щі.",
      uaPron: "mıNUloyi NOçi mı dıVIlısya yasKRAvi feyerVERkı na misKİY PLOşçi",
      correctIndex: 0,
      options: [
        {
          en: "We watched colorful fireworks in the city square last night.",
          pron: "vii vaçt KAlırfıl FAYırvörks in dı Sİti skveır lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We have watched colorful fireworks in the city square last night.",
          pron: "vii hev vaçt KAlırfıl FAYırvörks in dı Sİti skveır lest nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last night' (dün gece) kesin geçmiş zaman zarfı olduğu için 'have watched' kullanılamaz; fiil V2 ('watched') olmalıdır."
        },
        {
          en: "We have watched colorful fireworks in the city square twice.",
          pron: "vii hev vaçt KAlırfıl FAYırvörks in dı Sİti skveır tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden iki kez havai fişek izleme deneyimini anlatan Present Perfect cümlesidir; 'dün gece' bilgisini vermez."
        },
        {
          en: "We did watched colorful fireworks in the city square last night.",
          pron: "vii did vaçt KAlırfıl FAYırvörks in dı Sİti skveır lest nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('watched') kullanılır."
        },
        {
          en: "We watch colorful fireworks in the city square last night.",
          pron: "vii vaç KAlırfıl FAYırvörks in dı Sİti skveır lest nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last night' geçmiş zamanı gösterdiği için fiil yalın halde ('watch') değil 2. halde ('watched') olmalıdır."
        }
      ],
      expTR: "'Last night' (dün gece) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: watched) kullanılır.",
      expEN: "Always use the Past Simple (V2: watched) with specific past time expressions like 'last night'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last night', завжди вживається Past Simple (V2: watched)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Ödünç Sözlük (Past Simple - When did...?)",
      tr: "Nora ödünç aldığı sözlüğü ne zaman geri verdi?",
      ua: "Коли́ Но́ра поверну́ла пози́чений словни́к?",
      uaPron: "koLI NOra poverNUla poZIçenıy slovNIK",
      correctIndex: 4,
      options: [
        {
          en: "When has Nora returned the borrowed dictionary?",
          pron: "ven hez NOOrı riTÖRND dı BAroud DİKşıneri",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... returned') kullanılmaz."
        },
        {
          en: "When did Nora returned the borrowed dictionary?",
          pron: "ven did NOOrı riTÖRND dı BAroud DİKşıneri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('return') kalır."
        },
        {
          en: "Nora has already returned the borrowed dictionary.",
          pron: "NOOrı hez oolREdi riTÖRND dı BAroud DİKşıneri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek sözlüğün çoktan geri verildiğini bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Nora returned the borrowed dictionary?",
          pron: "ven NOOrı riTÖRND dı BAroud DİKşıneri",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "When did Nora return the borrowed dictionary?",
          pron: "ven did NOOrı riTÖRN dı BAroud DİKşıneri",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'When' ile geçmişteki kesin iade zamanı sorulurken 'When + did + özne + yalın fiil (return)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (return)' when asking about a specific return time in the past.",
      expUA: "Для запитань із 'When' про точний час повернення в минулому вживається 'When + did + підмет + початкове дієслово (return)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Ödül Töreni (Present Perfect - given)",
      tr: "Antrenör az önce kazananlara gümüş madalyalarını verdi.",
      ua: "Тре́нер що́йно вручи́в срі́бні меда́лі перемо́жцям.",
      uaPron: "TREner ŞÇOYno vruÇIV SRİBni meDAli pereMOJtsyam",
      correctIndex: 2,
      options: [
        {
          en: "The coach has just gave silver medals to the winners.",
          pron: "dı kouç hez cast geyv SİLvır MEdılz tu dı Vİnırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('gave') değil 3. hali ('given') kullanılmalıdır."
        },
        {
          en: "The coach gave silver medals to the winners yesterday.",
          pron: "dı kouç geyv SİLvır MEdılz tu dı Vİnırz YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek madalyaların dün verildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The coach has just given silver medals to the winners.",
          pron: "dı kouç hez cast Gİvın SİLvır MEdılz tu dı Vİnırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The coach has just given silver medals yesterday.",
          pron: "dı kouç hez cast Gİvın SİLvır MEdılz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has given' ile kullanılamaz."
        },
        {
          en: "The coach have just given silver medals to the winners.",
          pron: "dı kouç hev cast Gİvın SİLvır MEdılz tu dı Vİnırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The coach' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken her zaman fiilin 3. hali (give - gave - given) kullanılır.",
      expEN: "Always use the past participle (V3: give - gave - given) when forming the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів завжди використовується третя форма (give - gave - given)."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 11 (SORULAR: 107 - 116 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Yelkenli Tekne (Present Perfect - ever)",
      tr: "Ethan hiç küçük bir yelkenli teknede uyudu mu?",
      ua: "І́тан коли́-не́будь спав на мале́нькому вітри́льнику?",
      uaPron: "İtan koLI NEbud spav na maLENkomu vitRILnıku",
      correctIndex: 3,
      options: [
        {
          en: "Did Ethan ever slept on a small sailboat?",
          pron: "did İİθın Evır slept on ı smool SEYLbout",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra düzensiz fiilin 2. veya 3. hali ('slept') kullanılmaz; ayrıca hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Ethan slept on a small sailboat last August.",
          pron: "İİθın slept on ı smool SEYLbout lest OOgıst",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen ağustosta gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Ethan ever slept on a small sailboat?",
          pron: "hev İİθın Evır slept on ı smool SEYLbout",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ethan' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Ethan ever slept on a small sailboat?",
          pron: "hez İİθın Evır slept on ı smool SEYLbout",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has Ethan never slept on a small sailboat?",
          pron: "hez İİθın NEvır slept on ı smool SEYLbout",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (slept)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (slept)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (slept)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Servisi (Present Perfect - just)",
      tr: "Garson az önce bardaklara taze portakal suyu doldurdu.",
      ua: "Офіціа́нт що́йно нали́в сві́жий апельси́новий сік у склянки́.",
      uaPron: "ofitsiANT ŞÇOYno naLIV SVİjıy apelSInovıy sik u sklyanKI",
      correctIndex: 1,
      options: [
        {
          en: "The server has just pour fresh orange juice.",
          pron: "dı SÖRvır hez cast poor freş ORınc cuus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('pour') değil 3. hali ('poured') kullanılmalıdır."
        },
        {
          en: "The server has just poured fresh orange juice.",
          pron: "dı SÖRvır hez cast poord freş ORınc cuus",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The server poured fresh orange juice five minutes ago.",
          pron: "dı SÖRvır poord freş ORınc cuus fayv Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek içeceğin beş dakika önce doldurulduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The server has just poured fresh orange juice yesterday.",
          pron: "dı SÖRvır hez cast poord freş ORınc cuus YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The server have just poured fresh orange juice.",
          pron: "dı SÖRvır hev cast poord freş ORınc cuus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The server' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (poured)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (poured)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (poured)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Sınıf Hazırlığı (Present Perfect - already)",
      tr: "Öğrenciler renkli sınıf posterlerini çoktan yazdırdılar.",
      ua: "У́чні вже роздрукува́ли свої́ яскра́ві кла́сні плака́ти.",
      uaPron: "UÇni vje rozdrukuVAlı svoYİ yasKRAvi KLASni plaKAtı",
      correctIndex: 4,
      options: [
        {
          en: "The students already print their colorful class posters today.",
          pron: "dı STUUdınts oolREdi print deır KAlırfıl kles POUstırz tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir baskı sonucunu anlatmak için Geniş Zaman ('print') değil Present Perfect ('have already printed') kullanılmalıdır."
        },
        {
          en: "The students printed their colorful class posters yesterday afternoon.",
          pron: "dı STUUdınts PRİNtıd deır KAlırfıl kles POUstırz YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek posterlerin dün öğleden sonra yazdırıldığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The students have printed their colorful class posters yet.",
          pron: "dı STUUdınts hev PRİNtıd deır KAlırfıl kles POUstırz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The students has already printed their colorful class posters.",
          pron: "dı STUUdınts hez oolREdi PRİNtıd deır KAlırfıl kles POUstırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The students' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The students have already printed their colorful class posters.",
          pron: "dı STUUdınts hev oolREdi PRİNtıd deır KAlırfıl kles POUstırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (printed)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (printed)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (printed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Kıyafet Düzeni (Present Perfect - yet)",
      tr: "Hannah henüz temiz kazaklarını katlamadı.",
      ua: "Ха́нна ще не скла́ла свої́ чи́сті светри́.",
      uaPron: "HANna şçe ne SKLAla svoYİ ÇISti svetRI",
      correctIndex: 0,
      options: [
        {
          en: "Hannah hasn't folded her clean sweaters yet.",
          pron: "HEnı HEzınt FOULdıd hör kliin SVEtırz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Hannah didn't folded her clean sweaters yet.",
          pron: "HEnı Dİdınt FOULdıd hör kliin SVEtırz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Hannah folded her clean winter sweaters last night.",
          pron: "HEnı FOULdıd hör kliin VİNtır SVEtırz lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kazakların dün gece katlandığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Hannah hasn't already folded her clean sweaters yet.",
          pron: "HEnı HEzınt oolREdi FOULdıd hör kliin SVEtırz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Hannah haven't folded her clean sweaters yet.",
          pron: "HEnı HEvınt FOULdıd hör kliin SVEtırz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Hannah' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (folded) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (folded) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (folded) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Sebze Bahçesi (Present Perfect - for)",
      tr: "Büyükbabam on yıldır burada sebze yetiştiriyor.",
      ua: "Мій діду́сь виро́щує тут о́вочі вже де́сять ро́ків.",
      uaPron: "miy diDUS vıROşçuye tut Ovoçi vje DEsyat ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My grandfather grows vegetables here for ten years.",
          pron: "may GRENDfaadır grouz VECtıbılz hiır for ten yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for ten years' (on yıldır) geçmişten bugüne süren bir uğraşı anlatır; Geniş Zaman ('grows') kullanılmaz."
        },
        {
          en: "My grandfather has grown vegetables here since ten years.",
          pron: "may GRENDfaadır hez groun VECtıbılz hiır sins ten yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'ten years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My grandfather has grown vegetables here for ten years.",
          pron: "may GRENDfaadır hez groun VECtıbılz hiır for ten yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My grandfather grew fresh tomatoes here last summer.",
          pron: "may GRENDfaadır gruu freş tıMEYtouz hiır lest SAmır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen yaz domates yetiştirildiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My grandfather have grown vegetables here for ten years.",
          pron: "may GRENDfaadır hev groun VECtıbılz hiır for ten yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My grandfather' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for ten years') ifade ederken düzensiz fiilin 3. haliyle 'has + V3 (grown)' kullanılır.",
      expEN: "Use 'has + V3 (grown)' with 'for ten years' to express an ongoing activity continuing from the past into the present.",
      expUA: "Для діяльності, що почалася в минулому й триває дотепер ('for ten years'), вживається 'has + V3 (grown)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Okul Orkestrası (Present Perfect - since)",
      tr: "Julian aralık ayından beri grupta bateri çalıyor.",
      ua: "Джу́ліан гра́є на бараба́нах у гу́рті з гру́дня.",
      uaPron: "DJUlian HRAye na baraBAnah u HURti z HRUDnya",
      correctIndex: 4,
      options: [
        {
          en: "Julian plays the drums in the band since December.",
          pron: "CUUliın pleyz dı dramz in dı bend sins diSEMbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since December' (aralıktan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('plays') kullanılmaz."
        },
        {
          en: "Julian has played the drums in the band for December.",
          pron: "CUUliın hez pleyd dı dramz in dı bend for diSEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'December' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Julian played the drums at the winter concert last December.",
          pron: "CUUliın pleyd dı dramz et dı VİNtır KAnsırt lest diSEMbır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen aralık ayında konserde çalındığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Julian have played the drums in the band since December.",
          pron: "CUUliın hev pleyd dı dramz in dı bend sins diSEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Julian' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Julian has played the drums in the band since December.",
          pron: "CUUliın hez pleyd dı dramz in dı bend sins diSEMbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Eylemin başladığı ayı ('since December') belirtirken tekil öznelerle 'has + V3 (played) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (played) + since' with singular subjects when stating the starting month ('since December').",
      expUA: "Коли вказується місяць початку тривалої дії ('since December'), в однині вживається 'has + V3 (played) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Dans Stüdyosu (Present Perfect - How long)",
      tr: "Elena ve Grace ne zamandır bu stüdyoda dans ediyorlar?",
      ua: "Як до́вго Оле́на та Грейс танцю́ють у цій сту́дії?",
      uaPron: "yak DOVho oLEna ta hreys tanTSYUyut u tsiy STUdiyi",
      correctIndex: 1,
      options: [
        {
          en: "How long do Elena and Grace dance at this studio?",
          pron: "hau long duu eLEnı end greys dens et dis STUUdiou",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... dance') kullanılmaz."
        },
        {
          en: "How long have Elena and Grace danced at this studio?",
          pron: "hau long hev eLEnı end greys denst et dis STUUdiou",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long did Elena and Grace danced at this studio?",
          pron: "hau long did eLEnı end greys denst et dis STUUdiou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Elena and Grace join this dance studio?",
          pron: "ven did eLEnı end greys coyn dis dens STUUdiou",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dans stüdyosuna ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Elena and Grace danced at this studio?",
          pron: "hau long hez eLEnı end greys denst et dis STUUdiou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Elena and Grace' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir faaliyetin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (danced)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (danced)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість дії з підметом у множині, використовується 'How long + have + підмет + V3 (danced)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Kamp Ateşi (Past Simple - last Friday)",
      tr: "Geçen cuma sahilde kamp ateşinin etrafında şarkılar söyledik.",
      ua: "Мину́лої п'я́тниці ми співа́ли пісні́ бі́ля бага́ття на пля́жі.",
      uaPron: "mıNUloyi PYATnıtsi mı spiVAlı pisNİ Bİlya baHATtya na PLYAji",
      correctIndex: 3,
      options: [
        {
          en: "We have sung songs around a campfire last Friday.",
          pron: "vii hev sang songz ıRAUND ı KEMPfaır lest FRAYdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Friday' (geçen cuma) kesin geçmiş zaman zarfı olduğu için 'have sung' kullanılamaz; doğrudan V2 ('sang') olmalıdır."
        },
        {
          en: "We have sung many folk songs around campfires together.",
          pron: "vii hev sang MEni fouk songz ıRAUND KEMPfaırz tıGEdır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden birlikte birçok kez şarkı söyleme deneyimini anlatan Present Perfect cümlesidir; 'geçen cuma' bilgisini vermez."
        },
        {
          en: "We singed songs around a campfire on the beach last Friday.",
          pron: "vii singd songz ıRAUND ı KEMPfaır on dı biiç lest FRAYdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'sing' düzensiz bir fiildir; 2. hali '-ed' alarak 'singed' değil 'sang' olur."
        },
        {
          en: "We sang songs around a campfire on the beach last Friday.",
          pron: "vii seng songz ıRAUND ı KEMPfaır on dı biiç lest FRAYdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We sing songs around a campfire on the beach last Friday.",
          pron: "vii sing songz ıRAUND ı KEMPfaır on dı biiç lest FRAYdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Friday' geçmiş zamanı gösterdiği için fiil yalın halde ('sing') değil 2. halde ('sang') olmalıdır."
        }
      ],
      expTR: "'Last Friday' (geçen cuma) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'sing' fiilinin 2. hali ('sang') kullanılır.",
      expEN: "With 'last Friday', use the Past Simple (V2: sang) of the irregular verb 'sing' for completed past actions.",
      expUA: "З виразом 'last Friday' для завершених у минулому дій вживається друга форма неправильного дієслова 'sing' ('sang')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Ansiklopedi Ödünç Alma (Past Simple - Where did...?)",
      tr: "Lucas dün o kalın tarih ansiklopedisini nereden ödünç aldı?",
      ua: "Де Лу́кас учо́ра пози́чив ту товсту́ істори́чну енциклопе́дію?",
      uaPron: "de LUkas uÇOra poZIçıv tu tovSTU ıstoRIÇnu entsıkloPEdiyu",
      correctIndex: 0,
      options: [
        {
          en: "Where did Lucas borrow that thick history encyclopedia yesterday?",
          pron: "veır did LUUkıs BArou det θik HİStıri inSAYklıPİİdiı YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where has Lucas borrowed that thick history encyclopedia yesterday?",
          pron: "veır hez LUUkıs BAroud det θik HİStıri inSAYklıPİİdiı YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... borrowed') kullanılmaz."
        },
        {
          en: "Where did Lucas borrowed that thick history encyclopedia yesterday?",
          pron: "veır did LUUkıs BAroud det θik HİStıri inSAYklıPİİdiı YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('borrow') kalır."
        },
        {
          en: "Lucas has just borrowed a thick history encyclopedia.",
          pron: "LUUkıs hez cast BAroud ı θik HİStıri inSAYklıPİİdiı",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek ansiklopedinin az önce ödünç alındığını bildiren düz bir Present Perfect cümlesidir; yer ve zaman sorusu değildir."
        },
        {
          en: "Where Lucas borrowed that thick history encyclopedia yesterday?",
          pron: "veır LUUkıs BAroud det θik HİStıri inSAYklıPİİdiı YEStırdey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "Geçmişteki bitmiş bir eylemin yerini sorarken ('Where ... yesterday?') 'Where + did + özne + yalın fiil (borrow)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (borrow)' when asking about a finished past action ('yesterday').",
      expUA: "Для запитань із 'Where' про завершену дію в минулому ('yesterday') вживається 'Where + did + підмет + початкове дієслово (borrow)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Sahil Oyunu (Present Perfect - built)",
      tr: "Çocuklar az önce kumsalda büyük bir kumdan kale yaptılar.",
      ua: "Ді́ти що́йно збудува́ли вели́кий піща́ний за́мок на пля́жі.",
      uaPron: "Dİtı ŞÇOYno zbuduVAlı veLIkıy pişÇAnıy ZAmok na PLYAji",
      correctIndex: 2,
      options: [
        {
          en: "The children have just build a big sandcastle on the beach.",
          pron: "dı ÇİLdrın hev cast bild ı big SENDkesıl on dı biiç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' yardımcı fiilinden sonra ana fiilin yalın hali ('build') değil 3. hali ('built') kullanılmalıdır."
        },
        {
          en: "The children built a big sandcastle on the beach yesterday.",
          pron: "dı ÇİLdrın bilt ı big SENDkesıl on dı biiç YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kumdan kalenin dün yapıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The children have just built a big sandcastle on the beach.",
          pron: "dı ÇİLdrın hev cast bilt ı big SENDkesıl on dı biiç",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The children have just built a big sandcastle yesterday.",
          pron: "dı ÇİLdrın hev cast bilt ı big SENDkesıl YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have built' ile kullanılamaz."
        },
        {
          en: "The children has just built a big sandcastle on the beach.",
          pron: "dı ÇİLdrın hez cast bilt ı big SENDkesıl on dı biiç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The children' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken çoğul öznelerle 'have + just + V3 (build - built - built)' kullanılır.",
      expEN: "Use 'have + just + V3 (build - built - built)' with plural subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом у множині вживається 'have + just + V3 (build - built - built)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 12 (SORULAR: 117 - 126 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Egzotik Meyveler (Present Perfect - ever)",
      tr: "Owen hiç tatlı ejder meyvesi tattı mı?",
      ua: "О́уен коли́-не́будь куштува́в соло́дку піта́ю?",
      uaPron: "OUen koLI NEbud kuştuVAV soLODku piTAyu",
      correctIndex: 2,
      options: [
        {
          en: "Did Owen ever tasted sweet dragon fruit?",
          pron: "did OUın Evır TEYStıd sviit DREGın fruut",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Owen tasted sweet dragon fruit in Thailand last summer.",
          pron: "OUın TEYStıd sviit DREGın fruut in TAYlend lest SAmır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen yaz gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has Owen ever tasted sweet dragon fruit?",
          pron: "hez OUın Evır TEYStıd sviit DREGın fruut",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Have Owen ever tasted sweet dragon fruit?",
          pron: "hev OUın Evır TEYStıd sviit DREGın fruut",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Owen' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Owen never tasted sweet dragon fruit?",
          pron: "hez OUın NEvır TEYStıd sviit DREGın fruut",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (tasted)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (tasted)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (tasted)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Spor Karşılaşması (Present Perfect - just)",
      tr: "Hakem az önce gümüş düdüğünü çaldı.",
      ua: "Суддя́ що́йно сви́снув у свій срі́бний свисто́к.",
      uaPron: "sudDYA ŞÇOYno SVISnuv u sviy SRİBnıy svısTOK",
      correctIndex: 0,
      options: [
        {
          en: "The referee has just blown the silver whistle.",
          pron: "dı refıRİİ hez cast bloun dı SİLvır Vİsıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The referee has just blew the silver whistle.",
          pron: "dı refıRİİ hez cast bluu dı SİLvır Vİsıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('blew') değil 3. hali ('blown') kullanılmalıdır."
        },
        {
          en: "The referee blew the silver whistle two minutes ago.",
          pron: "dı refıRİİ bluu dı SİLvır Vİsıl tuu Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek düdüğün iki dakika önce çalındığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The referee has just blown the silver whistle yesterday.",
          pron: "dı refıRİİ hez cast bloun dı SİLvır Vİsıl YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The referee have just blown the silver whistle.",
          pron: "dı refıRİİ hev cast bloun dı SİLvır Vİsıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The referee' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (blow - blew - blown)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (blow - blew - blown)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (blow - blew - blown)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Düğün Töreni (Present Perfect - already)",
      tr: "Misafirler düğün anı defterini çoktan imzaladılar.",
      ua: "Го́сті вже підписа́ли весі́льну кни́гу побажа́нь.",
      uaPron: "HOSti vje pidpıSAlı veSİLnu KNIhu pobaJAN",
      correctIndex: 4,
      options: [
        {
          en: "The guests already sign the wedding guest book.",
          pron: "dı gests oolREdi sayn dı VEDing gest buk",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir imza işlemini anlatmak için Geniş Zaman ('sign') değil Present Perfect ('have already signed') kullanılmalıdır."
        },
        {
          en: "The guests signed the wedding guest book yesterday afternoon.",
          pron: "dı gests saynd dı VEDing gest buk YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek defterin dün öğleden sonra imzalandığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The guests have signed the wedding guest book yet.",
          pron: "dı gests hev saynd dı VEDing gest buk yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The guests has already signed the wedding guest book.",
          pron: "dı gests hez oolREdi saynd dı VEDing gest buk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The guests' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The guests have already signed the wedding guest book.",
          pron: "dı gests hev oolREdi saynd dı VEDing gest buk",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (signed)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (signed)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (signed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Balkon Bitkileri (Present Perfect - yet)",
      tr: "Nora henüz yeşil balkon bitkilerini sulamadı.",
      ua: "Но́ра ще не полила́ зеле́ні росли́ни на балко́ні.",
      uaPron: "NOra şçe ne polıLA zeLEni rosLInı na balKOni",
      correctIndex: 1,
      options: [
        {
          en: "Nora didn't watered the green balcony plants yet.",
          pron: "NOOrı Dİdınt VOtırd dı griin BELkıni plents yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Nora hasn't watered the green balcony plants yet.",
          pron: "NOOrı HEzınt VOtırd dı griin BELkıni plents yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Nora watered the green balcony plants yesterday morning.",
          pron: "NOOrı VOtırd dı griin BELkıni plents YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek bitkilerin dün sabah sulandığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Nora hasn't already watered the green balcony plants yet.",
          pron: "NOOrı HEzınt oolREdi VOtırd dı griin BELkıni plents yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Nora haven't watered the green balcony plants yet.",
          pron: "NOOrı HEvınt VOtırd dı griin BELkıni plents yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nora' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (watered) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (watered) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (watered) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Şehir Yaşamı (Present Perfect - for)",
      tr: "Kuzenlerimiz dört yıldır Seattle şehrinde yaşıyorlar.",
      ua: "На́ші двою́рідні брати́ живу́ть у Сіе́тлі вже чоти́ри ро́ки.",
      uaPron: "NAşi dvoYUridni braTI jıVUT u siETli vje çoTIrı ROkı",
      correctIndex: 3,
      options: [
        {
          en: "Our cousins live in Seattle for four years.",
          pron: "aur KAzınz liv in siEtıl for foor yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for four years' (dört yıldır) geçmişten bugüne süren bir ikameti anlatır; Geniş Zaman ('live') kullanılmaz."
        },
        {
          en: "Our cousins have lived in Seattle since four years.",
          pron: "aur KAzınz hev livd in siEtıl sins foor yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'four years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "Our cousins moved to Seattle four years ago.",
          pron: "aur KAzınz muuvd tu siEtıl foor yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek taşınma eyleminin dört yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Our cousins have lived in Seattle for four years.",
          pron: "aur KAzınz hev livd in siEtıl for foor yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our cousins has lived in Seattle for four years.",
          pron: "aur KAzınz hez livd in siEtıl for foor yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our cousins' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam ikamet sürelerini ('for four years') ifade ederken çoğul öznelerle 'have + V3 (lived)' kullanılır.",
      expEN: "Use 'have + V3 (lived)' with plural subjects and 'for four years' for ongoing residence.",
      expUA: "Для тривалого проживання, що почалося в минулому й триває дотепер ('for four years'), у множині вживається 'have + V3 (lived)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Şehir Hastanesi (Present Perfect - since)",
      tr: "Henry mayıs ayından beri şehir hastanesinde çalışıyor.",
      ua: "Ге́нрі працю́є в міські́й ліка́рні з тра́вня.",
      uaPron: "HENri praTSYUye v misKİY liKARni z TRAVnya",
      correctIndex: 0,
      options: [
        {
          en: "Henry has worked at the city hospital since May.",
          pron: "HENri hez vörkt et dı Sİti HA Spitıl sins mey",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Henry works at the city hospital since May.",
          pron: "HENri vörks et dı Sİti HA Spitıl sins mey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since May' (mayıstan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('works') kullanılmaz."
        },
        {
          en: "Henry has worked at the city hospital for May.",
          pron: "HENri hez vörkt et dı Sİti HA Spitıl for mey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'May' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Henry started his new hospital job last May.",
          pron: "HENri STAARtıd hiz nyuu HA Spitıl cab lest mey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek işe başlama anının geçen mayıs ayında gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Henry have worked at the city hospital since May.",
          pron: "HENri hev vörkt et dı Sİti HA Spitıl sins mey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Henry' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since May') belirtirken tekil öznelerle 'has + V3 (worked) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (worked) + since' with singular subjects when stating the starting month ('since May').",
      expUA: "Коли вказується місяць початку тривалої роботи ('since May'), в однині вживається 'has + V3 (worked) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Aile Albümü (Present Perfect - How long)",
      tr: "Bu eski fotoğraf albümünü ne zamandır saklıyorsun?",
      ua: "Як до́вго ти зберіга́єш цей стари́й фотоальбо́м?",
      uaPron: "yak DOVho tı zberiHAyeş tsey staRIY fotoalBOM",
      correctIndex: 2,
      options: [
        {
          en: "How long do you keep this old photo album?",
          pron: "hau long duu yuu kiip dis ould FOUtou ELbım",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do you keep') kullanılmaz."
        },
        {
          en: "How long have you keeped this old photo album?",
          pron: "hau long hev yuu kiipt dis ould FOUtou ELbım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'keep' düzensiz bir fiildir; 3. hali '-ed' alarak 'keeped' değil 'kept' olur."
        },
        {
          en: "How long have you kept this old photo album?",
          pron: "hau long hev yuu kept dis ould FOUtou ELbım",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "When did you find this old family photo album?",
          pron: "ven did yuu faynd dis ould FEmıli FOUtou ELbım",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek albümü ne zaman bulduğunu soran kurallı bir Past Simple sorusudur; saklama süresini sormaz."
        },
        {
          en: "How long has you kept this old photo album?",
          pron: "hau long hez yuu kept dis ould FOUtou ELbım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir durumun süresini sorarken 'How long + have + you + V3 (keep - kept - kept)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + you + V3 (keep - kept - kept)' to ask about the duration of an ongoing state.",
      expUA: "Щоб запитати про тривалість стану, використовується 'How long + have + you + V3 (keep - kept - kept)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Şehirler Arası Yolculuk (Past Simple - yesterday)",
      tr: "Babam dün mavi kamyonetini Boston şehrine sürdü.",
      ua: "Мій та́то вчо́ра пої́хав свої́м си́нім піка́пом до Бо́стона.",
      uaPron: "miy TAto VÇOra poYİhav svoYİM Sİnim piKApom do BOStona",
      correctIndex: 4,
      options: [
        {
          en: "My father has driven his blue truck to Boston yesterday.",
          pron: "may FAadır hez DRİvın hiz bluu trak tu BOStın YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has driven' kullanılamaz; doğrudan V2 ('drove') olmalıdır."
        },
        {
          en: "My father has driven his blue truck to Boston twice.",
          pron: "may FAadır hez DRİvın hiz bluu trak tu BOStın tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden Boston'a iki kez araç sürme deneyimini anlatan Present Perfect cümlesidir; 'dün' bilgisini vermez."
        },
        {
          en: "My father drived his blue truck to Boston yesterday.",
          pron: "may FAadır drayvd hiz bluu trak tu BOStın YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'drive' düzensiz bir fiildir; 2. hali '-ed' alarak 'drived' değil 'drove' olur."
        },
        {
          en: "My father drives his blue truck to Boston yesterday.",
          pron: "may FAadır drayvz hiz bluu trak tu BOStın YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' geçmiş zamanı gösterdiği için fiil Geniş Zamanda ('drives') değil 2. halde ('drove') olmalıdır."
        },
        {
          en: "My father drove his blue truck to Boston yesterday.",
          pron: "may FAadır drouv hiz bluu trak tu BOStın YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday' (dün) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'drive' fiilinin 2. hali ('drove') kullanılır.",
      expEN: "With 'yesterday', use the Past Simple (V2: drove) of the irregular verb 'drive' for completed past actions.",
      expUA: "Зі словом 'yesterday' для завершених у минулому дій вживається друга форма неправильного дієслова 'drive' ('drove')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Bahçe Onarımı (Past Simple - When did...?)",
      tr: "Ethan kırık ahşap bahçe çitini ne zaman onardı?",
      ua: "Коли́ І́тан поремонтува́в злама́ний дерев'я́ний садо́вий паркан?",
      uaPron: "koLI İtan poremonTuVAV zlaMAnıy derevYAnıy saDOvıy parKAN",
      correctIndex: 1,
      options: [
        {
          en: "When has Ethan fixed the broken wooden garden fence?",
          pron: "ven hez İİθın fikst dı BROUkın VUdın GAARdın fens",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... fixed') kullanılmaz."
        },
        {
          en: "When did Ethan fix the broken wooden garden fence?",
          pron: "ven did İİθın fiks dı BROUkın VUdın GAARdın fens",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Ethan fixed the broken wooden garden fence?",
          pron: "ven did İİθın fikst dı BROUkın VUdın GAARdın fens",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('fix') kalır."
        },
        {
          en: "Ethan has already fixed the broken wooden garden fence.",
          pron: "İİθın hez oolREdi fikst dı BROUkın VUdın GAARdın fens",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek çitin çoktan onarıldığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Ethan fixed the broken wooden garden fence?",
          pron: "ven İİθın fikst dı BROUkın VUdın GAARdın fens",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin onarım zamanı sorulurken 'When + did + özne + yalın fiil (fix)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (fix)' when asking about a specific repair time in the past.",
      expUA: "Для запитань із 'When' про точний час ремонту в минулому вживається 'When + did + підмет + початкове дієслово (fix)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Müzik Dersi Tanışması (Present Perfect - met)",
      tr: "Sophia az önce yeni keman öğretmeniyle tanıştı.",
      ua: "Софі́я що́йно познайо́милася зі своєю́ ново́ю вчи́телькою скри́пки.",
      uaPron: "soFİya ŞÇOYno poznaYOmılasya zi svoYEyu noVOyu VÇItelkoyu SKRIPkı",
      correctIndex: 3,
      options: [
        {
          en: "Sophia has just meeted her new violin teacher.",
          pron: "souFİİı hez cast Mİİtıd hör nyuu vayılİN Tİİçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'meet' düzensiz bir fiildir; 3. hali '-ed' alarak 'meeted' değil 'met' olur."
        },
        {
          en: "Sophia met her new violin teacher yesterday afternoon.",
          pron: "souFİİı met hör nyuu vayılİN Tİİçır YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek tanışmanın dün öğleden sonra gerçekleştiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Sophia has just met her new violin teacher yesterday.",
          pron: "souFİİı hez cast met hör nyuu vayılİN Tİİçır YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has met' ile kullanılamaz."
        },
        {
          en: "Sophia has just met her new violin teacher.",
          pron: "souFİİı hez cast met hör nyuu vayılİN Tİİçır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Sophia have just met her new violin teacher.",
          pron: "souFİİı hev cast met hör nyuu vayılİN Tİİçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Sophia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (meet - met - met)' kullanılır.",
      expEN: "Use 'has + just + V3 (meet - met - met)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (meet - met - met)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 13 (SORULAR: 127 - 136 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Deniz Yaşamı (Present Perfect - ever)",
      tr: "Maya hiç mercan resifinin yakınında renkli balıklar gördü mü?",
      ua: "Ма́йя коли́-не́будь ба́чила різнокольоро́вих риб бі́ля кора́лового ри́фу?",
      uaPron: "MAYya koLI NEbud BAçıla riznokolyoROvıh rıb Bİlya koRAlovoho RIfu",
      correctIndex: 1,
      options: [
        {
          en: "Did Maya ever seen colorful fish near a coral reef?",
          pron: "did MAYı Evır siin KAlırfıl fiş niır ı KOrıl riif",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra düzensiz fiilin 3. hali ('seen') kullanılmaz; ayrıca hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Has Maya ever seen colorful fish near a coral reef?",
          pron: "hez MAYı Evır siin KAlırfıl fiş niır ı KOrıl riif",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Maya saw colorful fish near a coral reef last summer.",
          pron: "MAYı soo KAlırfıl fiş niır ı KOrıl riif lest SAmır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen yaz gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Maya ever seen colorful fish near a coral reef?",
          pron: "hev MAYı Evır siin KAlırfıl fiş niır ı KOrıl riif",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Maya' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Maya never seen colorful fish near a coral reef?",
          pron: "hez MAYı NEvır siin KAlırfıl fiş niır ı KOrıl riif",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (seen)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (seen)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (seen)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Sanat Galerisi (Present Perfect - just)",
      tr: "Ressam az önce parlak bir manzara tablosu astı.",
      ua: "Худо́жник що́йно пові́сив яскра́вий пейза́ж.",
      uaPron: "huDOJnık ŞÇOYno poVİsıv yasKRAvıy peyZAJ",
      correctIndex: 4,
      options: [
        {
          en: "The artist has just hang a bright landscape painting.",
          pron: "di AARtıst hez cast heng ı brayt LENDskeyp PEYNting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('hang') değil 3. hali ('hung') kullanılmalıdır."
        },
        {
          en: "The artist hung a bright landscape painting ten minutes ago.",
          pron: "di AARtıst hang ı brayt LENDskeyp PEYNting ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek tablonun on dakika önce asıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The artist has just hung a bright landscape painting yesterday.",
          pron: "di AARtıst hez cast hang ı brayt LENDskeyp PEYNting YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The artist have just hung a bright landscape painting.",
          pron: "di AARtıst hev cast hang ı brayt LENDskeyp PEYNting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The artist' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The artist has just hung a bright landscape painting.",
          pron: "di AARtıst hez cast hang ı brayt LENDskeyp PEYNting",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (hang - hung - hung)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (hang - hung - hung)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (hang - hung - hung)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Piknik Hazırlığı (Present Perfect - already)",
      tr: "Arkadaşlarımız piknik için taze sandviçleri çoktan paketlediler.",
      ua: "На́ші дру́зі вже запакува́ли сві́жі са́ндвічі для пікніка́.",
      uaPron: "NAşi DRUzi vje zapakuVAlı SVİji SANDviçi dlya pikniKA",
      correctIndex: 0,
      options: [
        {
          en: "Our friends have already packed fresh sandwiches for the picnic.",
          pron: "aur frendz hev oolREdi pekt freş SENDviçız for dı PİKnik",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our friends already pack fresh sandwiches for the picnic.",
          pron: "aur frendz oolREdi pek freş SENDviçız for dı PİKnik",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir hazırlık sonucunu anlatmak için Geniş Zaman ('pack') değil Present Perfect ('have already packed') kullanılmalıdır."
        },
        {
          en: "Our friends packed fresh sandwiches for the picnic yesterday morning.",
          pron: "aur frendz pekt freş SENDviçız for dı PİKnik YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek sandviçlerin dün sabah paketlendiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "Our friends have packed fresh sandwiches for the picnic yet.",
          pron: "aur frendz hev pekt freş SENDviçız for dı PİKnik yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Our friends has already packed fresh sandwiches for the picnic.",
          pron: "aur frendz hez oolREdi pekt freş SENDviçız for dı PİKnik",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our friends' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (packed)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (packed)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (packed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Doğa Yürüyüşü (Present Perfect - yet)",
      tr: "Caleb henüz sıcak su geçirmez ceketinin fermuarını çekmedi.",
      ua: "Ка́леб ще не застебну́в свою́ те́плу водонепроникну́ ку́ртку.",
      uaPron: "KAleb şçe ne zastebNUV svoYU TEPlu vodoneproNIKnu KURTku",
      correctIndex: 3,
      options: [
        {
          en: "Caleb didn't zipped his warm waterproof jacket yet.",
          pron: "KEYlıb Dİdınt zipt hiz voorm VOtırpruuf CEkıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Caleb zipped his warm waterproof jacket before the rain yesterday.",
          pron: "KEYlıb zipt hiz voorm VOtırpruuf CEkıt biFOOR dı reyn YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek ceketin dün yağmurdan önce kapatıldığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Caleb hasn't already zipped his warm waterproof jacket yet.",
          pron: "KEYlıb HEzınt oolREdi zipt hiz voorm VOtırpruuf CEkıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Caleb hasn't zipped his warm waterproof jacket yet.",
          pron: "KEYlıb HEzınt zipt hiz voorm VOtırpruuf CEkıt yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Caleb haven't zipped his warm waterproof jacket yet.",
          pron: "KEYlıb HEvınt zipt hiz voorm VOtırpruuf CEkıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Caleb' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (zipped) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (zipped) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (zipped) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Mahalle Bostanı (Present Perfect - for)",
      tr: "Olivia üç yıldır mahalle bostanında gönüllü yardım ediyor.",
      ua: "Олі́вія допомага́є в грома́дському саду́ вже три ро́ки.",
      uaPron: "oLİviya dopomaHAye v hroMADskomu saDU vje trı ROkı",
      correctIndex: 2,
      options: [
        {
          en: "Olivia helps at the community garden for three years.",
          pron: "ıLİviı helps et dı kıMYUUnıti GAARdın for θrii yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for three years' (üç yıldır) geçmişten bugüne süren bir gönüllülüğü anlatır; Geniş Zaman ('helps') kullanılmaz."
        },
        {
          en: "Olivia has helped at the community garden since three years.",
          pron: "ıLİviı hez helpt et dı kıMYUUnıti GAARdın sins θrii yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'three years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "Olivia has helped at the community garden for three years.",
          pron: "ıLİviı hez helpt et dı kıMYUUnıti GAARdın for θrii yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Olivia helped at the community garden last Sunday afternoon.",
          pron: "ıLİviı helpt et dı kıMYUUnıti GAARdın lest SANdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek yardımın geçen pazar öğleden sonra gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Olivia have helped at the community garden for three years.",
          pron: "ıLİviı hev helpt et dı kıMYUUnıti GAARdın for θrii yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Olivia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for three years') ifade ederken tekil öznelerle 'has + V3 (helped)' kullanılır.",
      expEN: "Use 'has + V3 (helped)' with singular subjects and 'for three years' for an activity continuing up to now.",
      expUA: "Для діяльності, що почалася в минулому й триває дотепер ('for three years'), в однині вживається 'has + V3 (helped)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Seramik Kursu (Present Perfect - since)",
      tr: "Daniel kasım ayından beri kültür merkezinde seramik dersleri alıyor.",
      ua: "Даніе́ль відві́дує заня́ття з кера́міки в це́нтрі з листопа́да.",
      uaPron: "daniEL vidVİduye zaNYATtya z keRAmikı v TSENtri z lıstoPAda",
      correctIndex: 0,
      options: [
        {
          en: "Daniel has taken pottery classes at the center since November.",
          pron: "DENyıl hez TEYkın PAtıri KLESız et dı SENtır sins nouVEMbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Daniel takes pottery classes at the center since November.",
          pron: "DENyıl teyks PAtıri KLESız et dı SENtır sins nouVEMbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since November' (kasımdan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('takes') kullanılmaz."
        },
        {
          en: "Daniel has took pottery classes at the center since November.",
          pron: "DENyıl hez tuk PAtıri KLESız et dı SENtır sins nouVEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('took') değil 3. hali ('taken') kullanılmalıdır."
        },
        {
          en: "Daniel took a pottery class at the center last November.",
          pron: "DENyıl tuk ı PAtıri kles et dı SENtır lest nouVEMbır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen kasım ayında tek bir derse katıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Daniel has taken pottery classes at the center for November.",
          pron: "DENyıl hez TEYkın PAtıri KLESız et dı SENtır for nouVEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'November' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since November') belirtirken tekil öznelerle 'has + V3 (take - took - taken) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (take - took - taken) + since' with singular subjects when stating the starting month ('since November').",
      expUA: "Коли вказується місяць початку тривалої дії ('since November'), в однині вживається 'has + V3 (take - took - taken) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Kulüp Üyeliği (Present Perfect - How long)",
      tr: "Mia ve Leo ne zamandır bu koşu kulübüne üyeler?",
      ua: "Як до́вго Мі́а та Ле́о нале́жать до цьо́го бігово́го клу́бу?",
      uaPron: "yak DOVho Mİa ta LEo naLEjat do TSYOho bihoVOho KLUbu",
      correctIndex: 4,
      options: [
        {
          en: "How long do Mia and Leo belong to this club?",
          pron: "hau long duu Mİİı end Lİİou biLONG tu dis klab",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Üyeliğin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... belong') kullanılmaz."
        },
        {
          en: "How long did Mia and Leo belonged to this club?",
          pron: "hau long did Mİİı end Lİİou biLONGD tu dis klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden üyeliğin süresi 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Mia and Leo join this running club?",
          pron: "ven did Mİİı end Lİİou coyn dis RAning klab",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulübe ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Mia and Leo belonged to this club?",
          pron: "hau long hez Mİİı end Lİİou biLONGD tu dis klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mia and Leo' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "How long have Mia and Leo belonged to this club?",
          pron: "hau long hev Mİİı end Lİİou biLONGD tu dis klab",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Devam eden bir üyeliğin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (belonged)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (belonged)' to ask about the duration of current membership.",
      expUA: "Щоб запитати про тривалість членства з підметом у множині, використовується 'How long + have + підмет + V3 (belonged)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Hayvanat Bahçesi (Past Simple - last Saturday)",
      tr: "Geçen cumartesi şehir hayvanat bahçesinde uzun zürafaları besledik.",
      ua: "Мину́лої субо́ти ми годува́ли висо́ких жира́фів у місько́му зоопа́рку.",
      uaPron: "mıNUloyi suBOtı mı hoduVAlı vıSOkıh jıRAfiv u misKOmu zooPARku",
      correctIndex: 1,
      options: [
        {
          en: "We have fed tall giraffes at the city zoo last Saturday.",
          pron: "vii hev fed tool cıREFS et dı Sİti zuu lest SEtırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Saturday' (geçen cumartesi) kesin geçmiş zaman zarfı olduğu için 'have fed' kullanılamaz; doğrudan V2 ('fed') olmalıdır."
        },
        {
          en: "We fed tall giraffes at the city zoo last Saturday.",
          pron: "vii fed tool cıREFS et dı Sİti zuu lest SEtırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We have fed tall giraffes at the city zoo twice.",
          pron: "vii hev fed tool cıREFS et dı Sİti zuu tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden iki kez zürafa besleme deneyimini anlatan Present Perfect cümlesidir; 'geçen cumartesi' bilgisini vermez."
        },
        {
          en: "We feeded tall giraffes at the city zoo last Saturday.",
          pron: "vii Fİİdıd tool cıREFS et dı Sİti zuu lest SEtırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'feed' düzensiz bir fiildir; 2. hali '-ed' alarak 'feeded' değil 'fed' olur."
        },
        {
          en: "We feed tall giraffes at the city zoo last Saturday.",
          pron: "vii fiid tool cıREFS et dı Sİti zuu lest SEtırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Saturday' geçmiş zamanı gösterdiği için fiil yalın halde ('feed') değil 2. halde ('fed') olmalıdır."
        }
      ],
      expTR: "'Last Saturday' (geçen cumartesi) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'feed' fiilinin 2. hali ('fed') kullanılır.",
      expEN: "With 'last Saturday', use the Past Simple (V2: fed) of the irregular verb 'feed' for completed past actions.",
      expUA: "З виразом 'last Saturday' для завершених у минулому дій вживається друга форма неправильного дієслова 'feed' ('fed')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Piyano Resitali (Past Simple - When did...?)",
      tr: "Genç piyanist solo performansını ne zaman bitirdi?",
      ua: "Коли́ молода́ піані́стка заве́ршила свій со́льний ви́ступ?",
      uaPron: "koLI moloDA piaNİSTka zaVERşıla sviy SOLnıy VIstup",
      correctIndex: 3,
      options: [
        {
          en: "When has the young pianist finished her solo performance?",
          pron: "ven hez dı yang piEnıst Fİnişt hör SOUlou pırFOORmıns",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... finished') kullanılmaz."
        },
        {
          en: "When did the young pianist finished her solo performance?",
          pron: "ven did dı yang piEnıst Fİnişt hör SOUlou pırFOORmıns",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('finish') kalır."
        },
        {
          en: "The young pianist has just finished her solo performance.",
          pron: "dı yang piEnıst hez cast Fİnişt hör SOUlou pırFOORmıns",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek performansın az önce bittiğini bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When did the young pianist finish her solo performance?",
          pron: "ven did dı yang piEnıst Fİniş hör SOUlou pırFOORmıns",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When the young pianist finished her solo performance?",
          pron: "ven dı yang piEnıst Fİnişt hör SOUlou pırFOORmıns",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin bitiş zamanı sorulurken 'When + did + özne + yalın fiil (finish)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (finish)' when asking about a specific completion time in the past.",
      expUA: "Для запитань із 'When' про точний час завершення в минулому вживається 'When + did + підмет + початкове дієслово (finish)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Kafe Hesabı (Present Perfect - paid)",
      tr: "Grace az önce sıcak bitki çaylarımızın hesabını ödedi.",
      ua: "Грейс що́йно заплати́ла за наш те́плий трав'яни́й чай.",
      uaPron: "hreys ŞÇOYno zaplaTIla za naş TEPlıy travyaNIY çay",
      correctIndex: 2,
      options: [
        {
          en: "Grace has just payed for our warm herbal tea.",
          pron: "greys hez cast peyd for aur voorm ÖRbıl tii",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'pay' düzensiz bir fiildir; 3. hali 'payed' şeklinde değil 'paid' şeklinde yazılır."
        },
        {
          en: "Grace paid for our warm herbal tea at the cafe yesterday.",
          pron: "greys peyd for aur voorm ÖRbıl tii et dı kaFEY YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek hesabın dün ödendiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Grace has just paid for our warm herbal tea.",
          pron: "greys hez cast peyd for aur voorm ÖRbıl tii",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Grace has just paid for our warm herbal tea yesterday.",
          pron: "greys hez cast peyd for aur voorm ÖRbıl tii YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has paid' ile kullanılamaz."
        },
        {
          en: "Grace have just paid for our warm herbal tea.",
          pron: "greys hev cast peyd for aur voorm ÖRbıl tii",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Grace' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (pay - paid - paid)' kullanılır.",
      expEN: "Use 'has + just + V3 (pay - paid - paid)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (pay - paid - paid)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 14 (SORULAR: 137 - 146 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Uzay ve Bilim (Present Perfect - ever)",
      tr: "Liam hiç planetaryumda parlak gezegenleri gözlemledi mi?",
      ua: "Ліа́м коли́-не́будь спостеріга́в за яскра́вими плане́тами в планета́рії?",
      uaPron: "liAM koLI NEbud sposteriHAV za yasKRAvımı plaNEtamı v planeTAriyi",
      correctIndex: 3,
      options: [
        {
          en: "Did Liam ever observed bright planets at the planetarium?",
          pron: "did Lİİım Evır ıbZÖRVD brayt PLAnıts et dı plenıTEriım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Liam observed bright planets at the planetarium last Friday.",
          pron: "Lİİım ıbZÖRVD brayt PLAnıts et dı plenıTEriım lest FRAYdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen cuma gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Liam ever observed bright planets at the planetarium?",
          pron: "hev Lİİım Evır ıbZÖRVD brayt PLAnıts et dı plenıTEriım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Liam' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Liam ever observed bright planets at the planetarium?",
          pron: "hez Lİİım Evır ıbZÖRVD brayt PLAnıts et dı plenıTEriım",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has Liam never observed bright planets at the planetarium?",
          pron: "hez Lİİım NEvır ıbZÖRVD brayt PLAnıts et dı plenıTEriım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (observed)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (observed)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (observed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Mutfağı (Present Perfect - just)",
      tr: "Fırıncı az önce tepsiye sıcak tarçınlı kurabiyeler dizdi.",
      ua: "Пе́кар що́йно ви́клав те́пле кори́чне пе́чиво на де́ко.",
      uaPron: "PEkar ŞÇOYno VIklav TEple koRIÇne PEçıvo na DEko",
      correctIndex: 0,
      options: [
        {
          en: "The baker has just placed warm cinnamon cookies on the tray.",
          pron: "dı BEYkır hez cast pleyst voorm Sİnımun KUkiz on dı trey",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The baker has just place warm cinnamon cookies on the tray.",
          pron: "dı BEYkır hez cast pleys voorm Sİnımun KUkiz on dı trey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('place') değil 3. hali ('placed') kullanılmalıdır."
        },
        {
          en: "The baker placed warm cinnamon cookies on the tray yesterday.",
          pron: "dı BEYkır pleyst voorm Sİnımun KUkiz on dı trey YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kurabiyelerin dün dizildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The baker has just placed warm cinnamon cookies yesterday.",
          pron: "dı BEYkır hez cast pleyst voorm Sİnımun KUkiz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The baker have just placed warm cinnamon cookies on the tray.",
          pron: "dı BEYkır hev cast pleyst voorm Sİnımun KUkiz on dı trey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The baker' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (placed)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (placed)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (placed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Müzik Provası (Present Perfect - already)",
      tr: "Müzisyenler akşamki konser için sahneyi çoktan hazırladılar.",
      ua: "Музика́нти вже підготува́ли сце́ну до вечі́рнього конце́рту.",
      uaPron: "muzıKANtı vje pidhotuVAlı STSEnu do veÇİRnoho konTSERtu",
      correctIndex: 4,
      options: [
        {
          en: "The musicians already prepare the stage for tonight's concert.",
          pron: "dı myuuZİşınz oolREdi priPEIR dı steyc for tıNAYTS KAnsırt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir sahne hazırlığını anlatmak için Geniş Zaman ('prepare') değil Present Perfect ('have already prepared') kullanılmalıdır."
        },
        {
          en: "The musicians prepared the stage for the concert last night.",
          pron: "dı myuuZİşınz priPEIRD dı steyc for dı KAnsırt lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek sahnenin dün gece hazırlandığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The musicians have prepared the stage for tonight's concert yet.",
          pron: "dı myuuZİşınz hev priPEIRD dı steyc for tıNAYTS KAnsırt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The musicians has already prepared the stage for tonight's concert.",
          pron: "dı myuuZİşınz hez oolREdi priPEIRD dı steyc for tıNAYTS KAnsırt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The musicians' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The musicians have already prepared the stage for tonight's concert.",
          pron: "dı myuuZİşınz hev oolREdi priPEIRD dı steyc for tıNAYTS KAnsırt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (prepared)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (prepared)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (prepared)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Kış Hazırlığı (Present Perfect - yet)",
      tr: "Clara henüz yeni yün beresini takmadı.",
      ua: "Кла́ра ще не одягла́ свою́ нову́ вовняну́ ша́пку.",
      uaPron: "KLAra şçe ne odyahLA svoYU noVU vovnyaNU ŞAPku",
      correctIndex: 1,
      options: [
        {
          en: "Clara didn't wore her new wool beanie yet.",
          pron: "KLErı Dİdınt voor hör nyuu vul Bİİni yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil 2. halde ('wore') değil yalın halde ('wear') kullanılır; ayrıca 'yet' ile 'hasn't + V3' gerekir."
        },
        {
          en: "Clara hasn't worn her new wool beanie yet.",
          pron: "KLErı HEzınt voorn hör nyuu vul Bİİni yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Clara wore her warm wool beanie in the snow yesterday.",
          pron: "KLErı voor hör voorm vul Bİİni in dı snou YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek berenin dün karda giyildiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Clara hasn't already worn her new wool beanie yet.",
          pron: "KLErı HEzınt oolREdi voorn hör nyuu vul Bİİni yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Clara haven't worn her new wool beanie yet.",
          pron: "KLErı HEvınt voorn hör nyuu vul Bİİni yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle düzensiz fiilin 3. haliyle 'hasn't + V3 (wear - wore - worn) + yet' kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (wear - wore - worn) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (wear - wore - worn) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Şehir İtfaiyesi (Present Perfect - for)",
      tr: "Amcam on dört yıldır cesur bir itfaiyeci olarak görev yapıyor.",
      ua: "Мій дя́дько слу́жить хоробри́м поже́жником уже́ чотирна́дцять ро́ків.",
      uaPron: "miy DYADko SLUjıt hoRObrım poJEJnıkom uJE çotırNADtsyat ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My uncle serves as a brave firefighter for fourteen years.",
          pron: "may ANkıl sörvz ez ı breyv FAYırfaytır for foorTİİN yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for fourteen years' (on dört yıldır) geçmişten bugüne süren bir mesleği anlatır; Geniş Zaman ('serves') kullanılmaz."
        },
        {
          en: "My uncle has served as a brave firefighter since fourteen years.",
          pron: "may ANkıl hez sörvd ez ı breyv FAYırfaytır sins foorTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'fourteen years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My uncle has served as a brave firefighter for fourteen years.",
          pron: "may ANkıl hez sörvd ez ı breyv FAYırfaytır for foorTİİN yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My uncle joined the city fire department fourteen years ago.",
          pron: "may ANkıl coynd dı Sİti fayır diPAARTmınt foorTİİN yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek göreve başlama anının on dört yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My uncle have served as a brave firefighter for fourteen years.",
          pron: "may ANkıl hev sörvd ez ı breyv FAYırfaytır for foorTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My uncle' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam görev sürelerini ('for fourteen years') ifade ederken tekil öznelerle 'has + V3 (served)' kullanılır.",
      expEN: "Use 'has + V3 (served)' with singular subjects and 'for fourteen years' for a career continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for fourteen years'), в однині вживається 'has + V3 (served)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Günü Bildirme - Halk Kütüphanesi (Present Perfect - since)",
      tr: "Halk kütüphanesi perşembe sabahından beri sessiz çalışma odaları sunuyor.",
      ua: "Публі́чна бібліоте́ка пропону́є ти́хі кімна́ти для навча́ння з ра́нку четве́рга.",
      uaPron: "pubLİÇna biblioTEka propoNUye TIhi kimNAtı dlya navÇANnya z RANku çetVERha",
      correctIndex: 0,
      options: [
        {
          en: "The public library has offered quiet study rooms since Thursday morning.",
          pron: "dı PABlik LAYbreri hez Ofırd KVAYıt STAdi ruumz sins ΘÖRZdey MOORning",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The public library offers quiet study rooms since Thursday morning.",
          pron: "dı PABlik LAYbreri Ofırz KVAYıt STAdi ruumz sins ΘÖRZdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since Thursday morning' (perşembe sabahından beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('offers') kullanılmaz."
        },
        {
          en: "The public library has offered quiet study rooms for Thursday morning.",
          pron: "dı PABlik LAYbreri hez Ofırd KVAYıt STAdi ruumz for ΘÖRZdey MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Thursday morning' belirli bir başlangıç anıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "The public library opened two new study rooms last Thursday.",
          pron: "dı PABlik LAYbreri OUpınd tuu nyuu STAdi ruumz lest ΘÖRZdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek odaların geçen perşembe açıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "The public library have offered quiet study rooms since Thursday morning.",
          pron: "dı PABlik LAYbreri hev Ofırd KVAYıt STAdi ruumz sins ΘÖRZdey MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The public library' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı anı ('since Thursday morning') belirtirken tekil öznelerle 'has + V3 (offered) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (offered) + since' with singular subjects when stating the exact starting time ('since Thursday morning').",
      expUA: "Коли вказується точний час початку тривалої дії ('since Thursday morning'), в однині вживається 'has + V3 (offered) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Gönüllü Ekip (Present Perfect - How long)",
      tr: "Oliver ve Emma ne zamandır bu yaşlı komşuya yardım ediyorlar?",
      ua: "Як до́вго Оліве́р та Е́мма допомага́ють цьо́му лі́тньому сусі́дові?",
      uaPron: "yak DOVho oliVER ta EMma dopomaHAyut TSYOmu LİTnomu suSİdovi",
      correctIndex: 3,
      options: [
        {
          en: "How long do Oliver and Emma help this elderly neighbor?",
          pron: "hau long duu ALıvır end EMı help dis ELdırli NEYbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Yardımın ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... help') kullanılmaz."
        },
        {
          en: "How long did Oliver and Emma helped this elderly neighbor?",
          pron: "hau long did ALıvır end EMı helpt dis ELdırli NEYbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden yardımın süresi 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Oliver and Emma carry groceries for their neighbor?",
          pron: "ven did ALıvır end EMı KEri GROUsıriz for deır NEYbır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek alışveriş poşetlerini ne zaman taşıdıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Oliver and Emma helped this elderly neighbor?",
          pron: "hau long hev ALıvır end EMı helpt dis ELdırli NEYbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Oliver and Emma helped this elderly neighbor?",
          pron: "hau long hez ALıvır end EMı helpt dis ELdırli NEYbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Oliver and Emma' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir desteğin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (helped)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (helped)' to ask about the duration of ongoing help.",
      expUA: "Щоб запитати про тривалість допомоги з підметом у множині, використовується 'How long + have + підмет + V3 (helped)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Tekne Gezisi (Past Simple - yesterday morning)",
      tr: "Dün sabah sakin gölde ördeklere taze ekmek kırıntıları attık.",
      ua: "Вчо́ра вра́нці ми кида́ли сві́жі хлі́бні кри́хти ка́чкам на спокі́йному о́зері.",
      uaPron: "VÇOra VRANtsi mı kıDAlı SVİji HLİBni KRIHtı KAÇkam na spoKİynomu Ozeri",
      correctIndex: 4,
      options: [
        {
          en: "We have fed fresh bread crumbs to ducks yesterday morning.",
          pron: "vii hev fed freş bred kramz tu daks YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için 'have fed' kullanılamaz; doğrudan V2 ('fed') olmalıdır."
        },
        {
          en: "We have fed friendly ducks at this calm lake twice.",
          pron: "vii hev fed FRENDli daks et dis kaam leyk tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden gölde iki kez ördek besleme deneyimini anlatan Present Perfect cümlesidir; 'dün sabah' bilgisini vermez."
        },
        {
          en: "We feeded fresh bread crumbs to ducks yesterday morning.",
          pron: "vii Fİİdıd freş bred kramz tu daks YEStırdey MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'feed' düzensiz bir fiildir; 2. hali '-ed' alarak 'feeded' değil 'fed' olur."
        },
        {
          en: "We feed fresh bread crumbs to ducks yesterday morning.",
          pron: "vii fiid freş bred kramz tu daks YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' geçmiş zamanı gösterdiği için fiil yalın halde ('feed') değil 2. halde ('fed') olmalıdır."
        },
        {
          en: "We fed fresh bread crumbs to ducks yesterday morning.",
          pron: "vii fed freş bred kramz tu daks YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday morning' (dün sabah) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'feed' fiilinin 2. hali ('fed') kullanılır.",
      expEN: "With 'yesterday morning', use the Past Simple (V2: fed) of the irregular verb 'feed' for completed past actions.",
      expUA: "З виразом 'yesterday morning' для завершених у минулому дій вживається друга форма неправильного дієслова 'feed' ('fed')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Doğa Fotoğrafçılığı (Past Simple - Where did...?)",
      tr: "Shasha dün sabah o renkli kelebeği nerede fotoğrafladı?",
      ua: "Де Ме́йсон учо́ра вра́нці сфотографува́в того́ яскра́вого мете́лика?",
      uaPron: "de MEYson uÇOra VRANtsi sfotohrafuVAV toHO yasKRAvoho meTElıka",
      correctIndex: 1,
      options: [
        {
          en: "Where has Shasha photographed that colorful butterfly yesterday morning?",
          pron: "veır hez MEYsın FOUtıgreft det KAlırfıl BAtırflay YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... photographed') kullanılmaz."
        },
        {
          en: "Where did Shasha photograph that colorful butterfly yesterday morning?",
          pron: "veır did MEYsın FOUtıgref det KAlırfıl BAtırflay YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where did Shasha photographed that colorful butterfly yesterday morning?",
          pron: "veır did MEYsın FOUtıgreft det KAlırfıl BAtırflay YEStırdey MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('photograph') kalır."
        },
        {
          en: "Shasha has just photographed a colorful butterfly in the park.",
          pron: "MEYsın hez cast FOUtıgreft ı KAlırfıl BAtırflay in dı paark",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek kelebeğin az önce fotoğraflandığını bildiren düz bir Present Perfect cümlesidir; dünle ilgili yer sorusu değildir."
        },
        {
          en: "Where Shasha photographed that colorful butterfly yesterday morning?",
          pron: "veır MEYsın FOUtıgreft det KAlırfıl BAtırflay YEStırdey MOORning",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "Geçmişteki bitmiş bir olayın yerini sorarken ('Where ... yesterday morning?') 'Where + did + özne + yalın fiil (photograph)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (photograph)' when asking about a finished past action ('yesterday morning').",
      expUA: "Для запитань із 'Where' про завершену дію в минулому ('yesterday morning') вживається 'Where + did + підмет + початкове дієслово (photograph)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul Gezisi (Present Perfect - chosen)",
      tr: "Öğrenciler az önce okul gezisi için bilim müzesini seçtiler.",
      ua: "У́чні що́йно обра́ли науко́вий музе́й для шкільно́ї екску́рсії.",
      uaPron: "UÇni ŞÇOYno obRAlı nauKOvıy muZEY dlya şkilNOyi eksKURsiyi",
      correctIndex: 2,
      options: [
        {
          en: "The students have just chose the science museum for their trip.",
          pron: "dı STUUdınts hev cast çouz dı SAYıns myuuZİİım for deır trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('chose') değil 3. hali ('chosen') kullanılmalıdır."
        },
        {
          en: "The students chose the science museum for their trip last week.",
          pron: "dı STUUdınts çouz dı SAYıns myuuZİİım for deır trip lest viik",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek müzenin geçen hafta seçildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The students have just chosen the science museum for their trip.",
          pron: "dı STUUdınts hev cast ÇOUzın dı SAYıns myuuZİİım for deır trip",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The students have just chosen the science museum yesterday.",
          pron: "dı STUUdınts hev cast ÇOUzın dı SAYıns myuuZİİım YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have chosen' ile kullanılamaz."
        },
        {
          en: "The students has just chosen the science museum for their trip.",
          pron: "dı STUUdınts hez cast ÇOUzın dı SAYıns myuuZİİım for deır trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The students' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken çoğul öznelerle 'have + just + V3 (choose - chose - chosen)' kullanılır.",
      expEN: "Use 'have + just + V3 (choose - chose - chosen)' with plural subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом у множині вживається 'have + just + V3 (choose - chose - chosen)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 15 (SORULAR: 147 - 156 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Doğa ve Macera (Present Perfect - ever)",
      tr: "Chloe hiç uzun bir ahşap asma köprüden geçti mi?",
      ua: "Хло́я коли́-не́будь перехо́дила до́вгий дерев'я́ний підвісни́й міст?",
      uaPron: "HLOya koLI NEbud pereHOdıla DOVhıy derevYAnıy pidvısNIY mist",
      correctIndex: 2,
      options: [
        {
          en: "Did Chloe ever crossed a long wooden suspension bridge?",
          pron: "did KLOUi Evır krost ı long VUdın sıSPENşın bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Chloe crossed a long wooden suspension bridge last summer.",
          pron: "KLOUi krost ı long VUdın sıSPENşın bric lest SAmır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen yaz gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has Chloe ever crossed a long wooden suspension bridge?",
          pron: "hez KLOUi Evır krost ı long VUdın sıSPENşın bric",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Have Chloe ever crossed a long wooden suspension bridge?",
          pron: "hev KLOUi Evır krost ı long VUdın sıSPENşın bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Chloe' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Chloe never crossed a long wooden suspension bridge?",
          pron: "hez KLOUi NEvır krost ı long VUdın sıSPENşın bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (crossed)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (crossed)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (crossed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Terzi Atölyesi (Present Perfect - just)",
      tr: "Terzi az önce koyu mavi yün paltomu kısalttı.",
      ua: "Краве́ць що́йно вкороти́в моє́ те́мно-си́нє вовняне́ пальто́.",
      uaPron: "kraVETS ŞÇOYno vkoroTIV moYE temno-Sİnye vovnyaNE palTO",
      correctIndex: 0,
      options: [
        {
          en: "The tailor has just shortened my dark blue wool coat.",
          pron: "dı TEYlır hez cast ŞOORtınd may daark bluu vul kout",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The tailor has just shorten my dark blue wool coat.",
          pron: "dı TEYlır hez cast ŞOORtın may daark bluu vul kout",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('shorten') değil 3. hali ('shortened') kullanılmalıdır."
        },
        {
          en: "The tailor shortened my dark blue wool coat last week.",
          pron: "dı TEYlır ŞOORtınd may daark bluu vul kout lest viik",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek paltonun geçen hafta kısaltıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The tailor has just shortened my wool coat yesterday.",
          pron: "dı TEYlır hez cast ŞOORtınd may vul kout YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The tailor have just shortened my dark blue wool coat.",
          pron: "dı TEYlır hev cast ŞOORtınd may daark bluu vul kout",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The tailor' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (shortened)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (shortened)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (shortened)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Yardım Kampanyası (Present Perfect - already)",
      tr: "Gönüllüler bağışlanan kışlık kıyafetleri çoktan ayırdılar.",
      ua: "Волонте́ри вже посортува́ли пожерту́ваний зимо́вий о́дяг.",
      uaPron: "volonTErı vje posortuVAlı pojerTUvanıy zıMOvıy Odyah",
      correctIndex: 4,
      options: [
        {
          en: "The volunteers already sort the donated winter clothes today.",
          pron: "dı valınTİİRZ oolREdi soort dı DOUneytıd VİNtır kloudz tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir ayırma sonucunu anlatmak için Geniş Zaman ('sort') değil Present Perfect ('have already sorted') kullanılmalıdır."
        },
        {
          en: "The volunteers sorted the donated winter clothes yesterday afternoon.",
          pron: "dı valınTİİRZ SOORtıd dı DOUneytıd VİNtır kloudz YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kıyafetlerin dün öğleden sonra ayrıldığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The volunteers have sorted the donated winter clothes yet.",
          pron: "dı valınTİİRZ hev SOORtıd dı DOUneytıd VİNtır kloudz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The volunteers has already sorted the donated winter clothes.",
          pron: "dı valınTİİRZ hez oolREdi SOORtıd dı DOUneytıd VİNtır kloudz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The volunteers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The volunteers have already sorted the donated winter clothes.",
          pron: "dı valınTİİRZ hev oolREdi SOORtıd dı DOUneytıd VİNtır kloudz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (sorted)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (sorted)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (sorted)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Elektronik Cihaz (Present Perfect - yet)",
      tr: "Noah henüz kablosuz kulaklığını şarj etmedi.",
      ua: "Но́а ще не заряди́в свої́ бездротові́ наву́шники.",
      uaPron: "NOa şçe ne zaryaDIV svoYİ bezdrotoVİ naVUŞnıkı",
      correctIndex: 1,
      options: [
        {
          en: "Noah didn't charged his wireless headphones yet.",
          pron: "NOuı Dİdınt çaarcd hiz VAYırlıs HEDfounz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Noah hasn't charged his wireless headphones yet.",
          pron: "NOuı HEzınt çaarcd hiz VAYırlıs HEDfounz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Noah charged his wireless headphones before the flight yesterday.",
          pron: "NOuı çaarcd hiz VAYırlıs HEDfounz biFOOR dı flayt YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulaklığın dün uçuştan önce şarj edildiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Noah hasn't already charged his wireless headphones yet.",
          pron: "NOuı HEzınt oolREdi çaarcd hiz VAYırlıs HEDfounz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Noah haven't charged his wireless headphones yet.",
          pron: "NOuı HEvınt çaarcd hiz VAYırlıs HEDfounz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Noah' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (charged) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (charged) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (charged) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Spor Antrenörlüğü (Present Perfect - for)",
      tr: "Halam on bir yıldır gençlere jimnastik antrenörlüğü yapıyor.",
      ua: "Моя́ ті́тка трену́є ю́них гімна́стів уже́ одина́дцять ро́ків.",
      uaPron: "moYA TİTka treNUye YUnıh himNAStiv uJE odıNADtsyat ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "My aunt coaches youth gymnastics for eleven years.",
          pron: "may ent KOUçız yuuθ cimNEStiks for iLEvın yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for eleven years' (on bir yıldır) geçmişten bugüne süren bir mesleği anlatır; Geniş Zaman ('coaches') kullanılmaz."
        },
        {
          en: "My aunt has coached youth gymnastics since eleven years.",
          pron: "may ent hez kouçt yuuθ cimNEStiks sins iLEvın yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eleven years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My aunt coached the regional gymnastics team eleven years ago.",
          pron: "may ent kouçt dı Rİİcınıl cimNEStiks tiim iLEvın yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek on bir yıl önce tamamlanmış bir antrenörlük dönemini bildiren Past Simple cümlesidir."
        },
        {
          en: "My aunt has coached youth gymnastics for eleven years.",
          pron: "may ent hez kouçt yuuθ cimNEStiks for iLEvın yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My aunt have coached youth gymnastics for eleven years.",
          pron: "may ent hev kouçt yuuθ cimNEStiks for iLEvın yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My aunt' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for eleven years') ifade ederken tekil öznelerle 'has + V3 (coached)' kullanılır.",
      expEN: "Use 'has + V3 (coached)' with singular subjects and 'for eleven years' for a career continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for eleven years'), в однині вживається 'has + V3 (coached)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Yılı Bildirme - Tarihi Deniz Feneri (Present Perfect - since)",
      tr: "Bu tarihi deniz feneri 1890'dan beri kayalıkta duruyor.",
      ua: "Цей істори́чний мая́к стої́ть на ске́лі з 1890 ро́ку.",
      uaPron: "tsey istoRIÇnıy maYAK stoYİT na SKEli z 1890 ROku",
      correctIndex: 0,
      options: [
        {
          en: "This historic lighthouse has stood on the cliff since 1890.",
          pron: "dis hiSTOrik LAYThaus hez stud on dı klif sins eyTİİN NAYNti",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "This historic lighthouse stands on the cliff since 1890.",
          pron: "dis hiSTOrik LAYThaus stendz on dı klif sins eyTİİN NAYNti",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since 1890' (1890'dan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('stands') kullanılmaz."
        },
        {
          en: "This historic lighthouse has standed on the cliff since 1890.",
          pron: "dis hiSTOrik LAYThaus hez STENdıd on dı klif sins eyTİİN NAYNti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'stand' düzensiz bir fiildir; 3. hali '-ed' alarak 'standed' değil 'stood' olur."
        },
        {
          en: "Workers built this historic stone lighthouse on the cliff in 1890.",
          pron: "VÖRkırz bilt dis hiSTOrik stoun LAYThaus on dı klif in eyTİİN NAYNti",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek fenerin 1890 yılında inşa edildiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "This historic lighthouse has stood on the cliff for 1890.",
          pron: "dis hiSTOrik LAYThaus hez stud on dı klif for eyTİİN NAYNti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'1890' belirli bir başlangıç yılıdır; 'for' yerine 'since' kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı yılı ('since 1890') belirtirken tekil öznelerle 'has + V3 (stand - stood - stood) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (stand - stood - stood) + since' with singular subjects when stating the starting year ('since 1890').",
      expUA: "Коли вказується рік початку тривалої дії ('since 1890'), в однині вживається 'has + V3 (stand - stood - stood) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Vintage Fotoğraf Makinesi (Present Perfect - How long)",
      tr: "Mia ve Jack bu nostaljik fotoğraf makinesine ne zamandır sahipler?",
      ua: "Як до́вго Мі́а та Джек володі́ють цим вінта́жним фотоапара́том?",
      uaPron: "yak DOVho Mİa ta djek voloDİyut tsım vinTAJnım fotoapaRAtom",
      correctIndex: 2,
      options: [
        {
          en: "How long do Mia and Jack own this vintage camera?",
          pron: "hau long duu Mİİı end cek oun dis VİNtıc KEMrı",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Sahipliğin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... own') kullanılmaz."
        },
        {
          en: "How long did Mia and Jack owned this vintage camera?",
          pron: "hau long did Mİİı end cek ound dis VİNtıc KEMrı",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sahiplik süresi 'have + özne + V3' ile sorulur."
        },
        {
          en: "How long have Mia and Jack owned this vintage camera?",
          pron: "hau long hev Mİİı end cek ound dis VİNtıc KEMrı",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "When did Mia and Jack buy this vintage film camera?",
          pron: "ven did Mİİı end cek bay dis VİNtıc film KEMrı",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek makineyi ne zaman satın aldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Mia and Jack owned this vintage camera?",
          pron: "hau long hez Mİİı end cek ound dis VİNtıc KEMrı",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mia and Jack' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir sahiplik süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (owned)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (owned)' to ask about the duration of current ownership.",
      expUA: "Щоб запитати про тривалість володіння з підметом у множині, використовується 'How long + have + підмет + V3 (owned)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Kış Etkinliği (Past Simple - last winter)",
      tr: "Geçen kış parkta uzun bir kardan adam yaptık.",
      ua: "Мину́лої зими́ ми зліпи́ли висо́кого сніговика́ в па́рку.",
      uaPron: "mıNUloyi zıMI mı zliPIlı vıSOkoho snihovıKA v PARku",
      correctIndex: 4,
      options: [
        {
          en: "We have built a tall snowman in the park last winter.",
          pron: "vii hev bilt ı tool SNOUmın in dı paark lest VİNtır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last winter' (geçen kış) kesin geçmiş zaman zarfı olduğu için 'have built' kullanılamaz; doğrudan V2 ('built') olmalıdır."
        },
        {
          en: "We have built three tall snowmen in this park before.",
          pron: "vii hev bilt θrii tool SNOUmen in dis paark biFOOR",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden daha önce üç kardan adam yapma deneyimini anlatan Present Perfect cümlesidir; 'geçen kış' bilgisini vermez."
        },
        {
          en: "We builded a tall snowman in the park last winter.",
          pron: "vii BİLdId ı tool SNOUmın in dı paark lest VİNtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'build' düzensiz bir fiildir; 2. hali '-ed' alarak 'builded' değil 'built' olur."
        },
        {
          en: "We build a tall snowman in the park last winter.",
          pron: "vii bild ı tool SNOUmın in dı paark lest VİNtır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last winter' geçmiş zamanı gösterdiği için fiil yalın halde ('build') değil 2. halde ('built') olmalıdır."
        },
        {
          en: "We built a tall snowman in the park last winter.",
          pron: "vii bilt ı tool SNOUmın in dı paark lest VİNtır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Last winter' (geçen kış) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'build' fiilinin 2. hali ('built') kullanılır.",
      expEN: "With 'last winter', use the Past Simple (V2: built) of the irregular verb 'build' for completed past actions.",
      expUA: "З виразом 'last winter' для завершених у минулому дій вживається друга форма неправильного дієслова 'build' ('built')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Satranç Turnuvası (Past Simple - When did...?)",
      tr: "Oliver yerel satranç turnuvasını ne zaman kazandı?",
      ua: "Коли́ Оліве́р ви́грав місце́вий ша́ховий турні́р?",
      uaPron: "koLI oliVER VIhrav misTSEvıy ŞAhovıy turNİR",
      correctIndex: 1,
      options: [
        {
          en: "When has Oliver won the local chess tournament?",
          pron: "ven hez ALıvır van dı LOUkıl çes TURnımınt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... won') kullanılmaz."
        },
        {
          en: "When did Oliver win the local chess tournament?",
          pron: "ven did ALıvır vin dı LOUkıl çes TURnımınt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Oliver won the local chess tournament?",
          pron: "ven did ALıvır van dı LOUkıl çes TURnımınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('won') değil yalın halde ('win') kalır."
        },
        {
          en: "Oliver has already won two local chess tournaments.",
          pron: "ALıvır hez oolREdi van tuu LOUkıl çes TURnımınts",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek turnuvaların çoktan kazanıldığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Oliver won the local chess tournament?",
          pron: "ven ALıvır van dı LOUkıl çes TURnımınt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin kazanma zamanı sorulurken 'When + did + özne + yalın fiil (win)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (win)' when asking about a specific past victory.",
      expUA: "Для запитань із 'When' про точний час перемоги в минулому вживається 'When + did + підмет + початкове дієслово (win)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul Dayanışması (Present Perfect - lent)",
      tr: "Sophia az önce bir sınıf arkadaşına şemsiyesini ödünç verdi.",
      ua: "Софі́я що́йно пози́чила свою́ парасо́льку однокла́снику.",
      uaPron: "soFİya ŞÇOYno poZIçıla svoYU paraSOLku odnoKLASnıku",
      correctIndex: 3,
      options: [
        {
          en: "Sophia has just lended her umbrella to a classmate.",
          pron: "souFİİı hez cast LENdıd hör amBRElı tu ı KLESmeyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'lend' düzensiz bir fiildir; 3. hali '-ed' alarak 'lended' değil 'lent' olur."
        },
        {
          en: "Sophia lent her umbrella to a classmate yesterday afternoon.",
          pron: "souFİİı lent hör amBRElı tu ı KLESmeyt YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek şemsiyenin dün öğleden sonra ödünç verildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Sophia has just lent her umbrella to a classmate yesterday.",
          pron: "souFİİı hez cast lent hör amBRElı tu ı KLESmeyt YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has lent' ile kullanılamaz."
        },
        {
          en: "Sophia has just lent her umbrella to a classmate.",
          pron: "souFİİı hez cast lent hör amBRElı tu ı KLESmeyt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Sophia have just lent her umbrella to a classmate.",
          pron: "souFİİı hev cast lent hör amBRElı tu ı KLESmeyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Sophia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (lend - lent - lent)' kullanılır.",
      expEN: "Use 'has + just + V3 (lend - lent - lent)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (lend - lent - lent)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 16 (SORULAR: 157 - 166 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Yerel Lezzetler (Present Perfect - ever)",
      tr: "Grace hiç yerel pazarda el yapımı peynir tattı mı?",
      ua: "Грейс коли́-не́будь куштува́ла дома́шній сир на місце́вому ри́нку?",
      uaPron: "hreys koLI NEbud kuştuVAla doMAŞniy sır na misTSEvomu RİNku",
      correctIndex: 1,
      options: [
        {
          en: "Did Grace ever tasted handmade cheese at the market?",
          pron: "did greys Evır TEYStıd HENDmeyd çiiz et dı MAARkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Has Grace ever tasted handmade cheese at the market?",
          pron: "hez greys Evır TEYStıd HENDmeyd çiiz et dı MAARkıt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Grace tasted handmade cheese at the market last Saturday.",
          pron: "greys TEYStıd HENDmeyd çiiz et dı MAARkıt lest SEtırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen cumartesi gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Grace ever tasted handmade cheese at the market?",
          pron: "hev greys Evır TEYStıd HENDmeyd çiiz et dı MAARkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Grace' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Grace never tasted handmade cheese at the market?",
          pron: "hez greys NEvır TEYStıd HENDmeyd çiiz et dı MAARkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (tasted)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (tasted)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (tasted)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kütüphane Rafları (Present Perfect - just)",
      tr: "Kütüphaneci az önce yeni seyahat rehberlerini raflara yerleştirdi.",
      ua: "Бібліоте́кар що́йно розста́вив нові́ путівники́ на поли́цях.",
      uaPron: "biblioTEkar ŞÇOYno rozSTAvıv noVİ putivnıKI na poLItsyah",
      correctIndex: 3,
      options: [
        {
          en: "The librarian has just place new guidebooks on shelves.",
          pron: "dı layBREriın hez cast pleys nyuu GAYDbuks on şelvz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('place') değil 3. hali ('placed') kullanılmalıdır."
        },
        {
          en: "The librarian placed new guidebooks on shelves ten minutes ago.",
          pron: "dı layBREriın pleyst nyuu GAYDbuks on şelvz ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kitapların on dakika önce yerleştirildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The librarian has just placed new guidebooks yesterday.",
          pron: "dı layBREriın hez cast pleyst nyuu GAYDbuks YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The librarian has just placed new guidebooks on shelves.",
          pron: "dı layBREriın hez cast pleyst nyuu GAYDbuks on şelvz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The librarian have just placed new guidebooks on shelves.",
          pron: "dı layBREriın hev cast pleyst nyuu GAYDbuks on şelvz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The librarian' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (placed)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (placed)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (placed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Kamp Hazırlığı (Present Perfect - already)",
      tr: "İzciler akşam yemeği için kamp ateşini çoktan yaktılar.",
      ua: "Ска́ути вже розпали́ли бага́ття для вече́рі.",
      uaPron: "SKAUtı vje rozpaLIlI baHATtya dlya veÇEri",
      correctIndex: 0,
      options: [
        {
          en: "The scouts have already lit the campfire for dinner.",
          pron: "dı skauts hev oolREdi lit dı KEMPfaır for Dİnır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The scouts already light the campfire for dinner.",
          pron: "dı skauts oolREdi layt dı KEMPfaır for Dİnır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir ateş yakma sonucunu anlatmak için Geniş Zaman ('light') değil Present Perfect ('have already lit') kullanılmalıdır."
        },
        {
          en: "The scouts lit the campfire for dinner last night.",
          pron: "dı skauts lit dı KEMPfaır for Dİnır lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek ateşin dün gece yakıldığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The scouts have lit the campfire for dinner yet.",
          pron: "dı skauts hev lit dı KEMPfaır for Dİnır yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The scouts has already lit the campfire for dinner.",
          pron: "dı skauts hez oolREdi lit dı KEMPfaır for Dİnır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The scouts' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle düzensiz fiilin 3. haliyle 'have already + V3 (light - lit - lit)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (light - lit - lit)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (light - lit - lit)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Koşu Hazırlığı (Present Perfect - yet)",
      tr: "Liam henüz yeni koşu ayakkabılarını bağlamadı.",
      ua: "Ліа́м ще не зав'яза́в свої́ нові́ бігові́ кросі́вки.",
      uaPron: "liAM şçe ne zavyaZAV svoYİ noVİ bihoVİ kroSİVkı",
      correctIndex: 4,
      options: [
        {
          en: "Liam didn't tied his new running shoes yet.",
          pron: "Lİİım Dİdınt tayd hiz nyuu RAning şuuz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Liam tied his new running shoes before breakfast yesterday.",
          pron: "Lİİım tayd hiz nyuu RAning şuuz biFOOR BREKfıst YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek ayakkabıların dün kahvaltıdan önce bağlandığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Liam hasn't already tied his new running shoes yet.",
          pron: "Lİİım HEzınt oolREdi tayd hiz nyuu RAning şuuz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Liam haven't tied his new running shoes yet.",
          pron: "Lİİım HEvınt tayd hiz nyuu RAning şuuz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Liam' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        },
        {
          en: "Liam hasn't tied his new running shoes yet.",
          pron: "Lİİım HEzınt tayd hiz nyuu RAning şuuz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (tied) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (tied) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (tied) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Kasaba Yaşamı (Present Perfect - for)",
      tr: "Büyükbabam on sekiz yıldır bu sakin kasabada yaşıyor.",
      ua: "Мій діду́сь живе́ в цьо́му ти́хому місте́чку вже вісімна́дцять ро́ків.",
      uaPron: "miy diDUS jıVE v TSYOmu TIhomu misTEÇku vje visimNADtsyat ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My grandfather lives in this quiet town for eighteen years.",
          pron: "may GRENDfaadır livz in dis KVAYıt taun for eyTİİN yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for eighteen years' (on sekiz yıldır) geçmişten bugüne süren bir ikameti anlatır; Geniş Zaman ('lives') kullanılmaz."
        },
        {
          en: "My grandfather has lived in this quiet town since eighteen years.",
          pron: "may GRENDfaadır hez livd in dis KVAYıt taun sins eyTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eighteen years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My grandfather has lived in this quiet town for eighteen years.",
          pron: "may GRENDfaadır hez livd in dis KVAYıt taun for eyTİİN yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My grandfather moved to this quiet town eighteen years ago.",
          pron: "may GRENDfaadır muuvd tu dis KVAYıt taun eyTİİN yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek taşınma eyleminin on sekiz yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My grandfather have lived in this quiet town for eighteen years.",
          pron: "may GRENDfaadır hev livd in dis KVAYıt taun for eyTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My grandfather' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam ikamet sürelerini ('for eighteen years') ifade ederken tekil öznelerle 'has + V3 (lived)' kullanılır.",
      expEN: "Use 'has + V3 (lived)' with singular subjects and 'for eighteen years' for ongoing residence.",
      expUA: "Для тривалого проживання, що почалося в минулому й триває дотепер ('for eighteen years'), в однині вживається 'has + V3 (lived)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Mahalle Fırını (Present Perfect - since)",
      tr: "Bayan Miller şubat ayından beri bu fırında ekmek pişiriyor.",
      ua: "Па́ні Мі́ллер пече́ хліб у цій пека́рні з лю́того.",
      uaPron: "PAni MİLler peÇE hlib u tsiy peKARni z LYUtoho",
      correctIndex: 0,
      options: [
        {
          en: "Mrs. Miller has baked bread at this bakery since February.",
          pron: "Mİsız Mİlır hez beykt bred et dis BEYkıri sins FEbyueri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Mrs. Miller bakes bread at this bakery since February.",
          pron: "Mİsız Mİlır beyks bred et dis BEYkıri sins FEbyueri",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since February' (şubattan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('bakes') kullanılmaz."
        },
        {
          en: "Mrs. Miller has baked bread at this bakery for February.",
          pron: "Mİsız Mİlır hez beykt bred et dis BEYkıri for FEbyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'February' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Mrs. Miller opened this small neighborhood bakery last February.",
          pron: "Mİsız Mİlır OUpınd dis smool NEYbırhud BEYkıri lest FEbyueri",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek fırının geçen şubat ayında açıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Mrs. Miller have baked bread at this bakery since February.",
          pron: "Mİsız Mİlır hev beykt bred et dis BEYkıri sins FEbyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mrs. Miller' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since February') belirtirken tekil öznelerle 'has + V3 (baked) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (baked) + since' with singular subjects when stating the starting month ('since February').",
      expUA: "Коли вказується місяць початку тривалої дії ('since February'), в однині вживається 'has + V3 (baked) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Spor Takımı (Present Perfect - How long)",
      tr: "Lucas ve Noah ne zamandır bu takımda oynuyorlar?",
      ua: "Як до́вго Лу́кас та Но́а гра́ють у тій кома́нді?",
      uaPron: "yak DOVho LUkas ta NOa HRAyut u tiy koMANdi",
      correctIndex: 3,
      options: [
        {
          en: "How long do Lucas and Noah play on that team?",
          pron: "hau long duu LUUkıs end NOuı pley on det tiim",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... play') kullanılmaz."
        },
        {
          en: "How long did Lucas and Noah played on that team?",
          pron: "hau long did LUUkıs end NOuı pleyd on det tiim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Lucas and Noah join that local sports team?",
          pron: "ven did LUUkıs end NOuı coyn det LOUkıl sports tiim",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek takıma ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Lucas and Noah played on that team?",
          pron: "hau long hev LUUkıs end NOuı pleyd on det tiim",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Lucas and Noah played on that team?",
          pron: "hau long hez LUUkıs end NOuı pleyd on det tiim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Lucas and Noah' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir faaliyetin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (played)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (played)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість дії з підметом у множині, використовується 'How long + have + підмет + V3 (played)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Açık Hava Etkinliği (Past Simple - yesterday afternoon)",
      tr: "Dün öğleden sonra nehir kıyısında renkli uçurtmalar uçurduk.",
      ua: "Вчо́ра вдень ми запуска́ли яскра́ві пові́тряні змі́ї бі́ля рі́чки.",
      uaPron: "VÇOra vden mı zapusKAlı yasKRAvi poVİTryani ZMİyi Bİlya RİÇkı",
      correctIndex: 4,
      options: [
        {
          en: "We have flown colorful kites by the river yesterday afternoon.",
          pron: "vii hev floun KAlırfıl kayts bay dı Rİvır YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' (dün öğleden sonra) kesin geçmiş zaman zarfı olduğu için 'have flown' kullanılamaz; doğrudan V2 ('flew') olmalıdır."
        },
        {
          en: "We have flown colorful kites by this river several times.",
          pron: "vii hev floun KAlırfıl kayts bay dis Rİvır SEvrıl taymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden birkaç kez uçurtma uçurma deneyimini anlatan Present Perfect cümlesidir; 'dün öğleden sonra' bilgisini vermez."
        },
        {
          en: "We flied colorful kites by the river yesterday afternoon.",
          pron: "vii flayd KAlırfıl kayts bay dı Rİvır YEStırdey eftırNUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'fly' düzensiz bir fiildir; 2. hali '-ed' alarak 'flied' değil 'flew' olur."
        },
        {
          en: "We fly colorful kites by the river yesterday afternoon.",
          pron: "vii flay KAlırfıl kayts bay dı Rİvır YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' geçmiş zamanı gösterdiği için fiil yalın halde ('fly') değil 2. halde ('flew') olmalıdır."
        },
        {
          en: "We flew colorful kites by the river yesterday afternoon.",
          pron: "vii fluu KAlırfıl kayts bay dı Rİvır YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday afternoon' (dün öğleden sonra) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'fly' fiilinin 2. hali ('flew') kullanılır.",
      expEN: "With 'yesterday afternoon', use the Past Simple (V2: flew) of the irregular verb 'fly' for completed past actions.",
      expUA: "З виразом 'yesterday afternoon' для завершених у минулому дій вживається друга форма неправильного дієслова 'fly' ('flew')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Takı ve Hediye (Past Simple - Where did...?)",
      tr: "Emma o güzel gümüş kolyeyi dün nereden satın aldı?",
      ua: "Де Е́мма вчо́ра купи́ла те га́рне срі́бне нами́сто?",
      uaPron: "de EMma VÇOra kuPIla te HARne SRİBne naMIsto",
      correctIndex: 1,
      options: [
        {
          en: "Where has Emma bought that pretty silver necklace yesterday?",
          pron: "veır hez EMı boot det PRİti SİLvır NEKlıs YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Where did Emma buy that pretty silver necklace yesterday?",
          pron: "veır did EMı bay det PRİti SİLvır NEKlıs YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where did Emma bought that pretty silver necklace yesterday?",
          pron: "veır did EMı boot det PRİti SİLvır NEKlıs YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Emma has just bought a pretty silver necklace downtown.",
          pron: "EMı hez cast boot ı PRİti SİLvır NEKlıs daunTAUN",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek kolyenin az önce alındığını bildiren düz bir Present Perfect cümlesidir; dünle ilgili yer sorusu değildir."
        },
        {
          en: "Where Emma bought that pretty silver necklace yesterday?",
          pron: "veır EMı boot det PRİti SİLvır NEKlıs YEStırdey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "Geçmişteki bitmiş bir alışverişin yerini sorarken ('Where ... yesterday?') 'Where + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (buy)' when asking about a completed purchase yesterday.",
      expUA: "Для запитань із 'Where' про завершену покупку вчора ('yesterday') вживається 'Where + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Seyahat Hatırası (Present Perfect - written)",
      tr: "Hannah az önce arkadaşı Mia'ya uzun bir kartpostal yazdı.",
      ua: "Ха́нна що́йно написа́ла до́вгу листі́вку свої́й подру́зі Мі́ї.",
      uaPron: "HANna ŞÇOYno napıSAla DOVhu lısTİVku svoYİY podRUzi Mİyi",
      correctIndex: 2,
      options: [
        {
          en: "Hannah has just wrote a long postcard to Mia.",
          pron: "HEnı hez cast rout ı long POUSTkaard tu Mİİı",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('wrote') değil 3. hali ('written') kullanılmalıdır."
        },
        {
          en: "Hannah wrote a long postcard to Mia yesterday morning.",
          pron: "HEnı rout ı long POUSTkaard tu Mİİı YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kartpostalın dün sabah yazıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Hannah has just written a long postcard to Mia.",
          pron: "HEnı hez cast Rİtın ı long POUSTkaard tu Mİİı",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Hannah has just written a long postcard yesterday.",
          pron: "HEnı hez cast Rİtın ı long POUSTkaard YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has written' ile kullanılamaz."
        },
        {
          en: "Hannah have just written a long postcard to Mia.",
          pron: "HEnı hev cast Rİtın ı long POUSTkaard tu Mİİı",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Hannah' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (write - wrote - written)' kullanılır.",
      expEN: "Use 'has + just + V3 (write - wrote - written)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (write - wrote - written)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 17 (SORULAR: 167 - 176 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Tarihi Gezi (Present Perfect - ever)",
      tr: "Olivia hiç eski bir kale kulesine tırmandı mı?",
      ua: "Олі́вія коли́-не́будь підніма́лася на стару́ за́мкову ве́жу?",
      uaPron: "oLİviya koLI NEbud pidniMAlasya na staRU ZAMkovu VEju",
      correctIndex: 3,
      options: [
        {
          en: "Did Olivia ever climbed an old castle tower?",
          pron: "did ıLİviı Evır klaymd en ould KEsıl TAUır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Olivia climbed an old castle tower last spring.",
          pron: "ıLİviı klaymd en ould KEsıl TAUır lest spring",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen bahar gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Olivia ever climbed an old castle tower?",
          pron: "hev ıLİviı Evır klaymd en ould KEsıl TAUır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Olivia' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Olivia ever climbed an old castle tower?",
          pron: "hez ıLİviı Evır klaymd en ould KEsıl TAUır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has Olivia never climbed an old castle tower?",
          pron: "hez ıLİviı NEvır klaymd en ould KEsıl TAUır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (climbed)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (climbed)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (climbed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Pastane Mutfağı (Present Perfect - just)",
      tr: "Şef az önce taze limonlu turtayı dilimledi.",
      ua: "Шеф-ку́хар що́йно нарі́зав сві́жий лимо́нний тарт.",
      uaPron: "şef-KUhar ŞÇOYno naRİzav SVİjıy lıMONnıy tart",
      correctIndex: 0,
      options: [
        {
          en: "The chef has just sliced the fresh lemon tart.",
          pron: "dı şef hez cast slayst dı freş LEmın taart",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The chef has just slice the fresh lemon tart.",
          pron: "dı şef hez cast slays dı freş LEmın taart",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('slice') değil 3. hali ('sliced') kullanılmalıdır."
        },
        {
          en: "The chef sliced the fresh lemon tart ten minutes ago.",
          pron: "dı şef slayst dı freş LEmın taart ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek turtanın on dakika önce dilimlendiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The chef has just sliced the fresh lemon tart yesterday.",
          pron: "dı şef hez cast slayst dı freş LEmın taart YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The chef have just sliced the fresh lemon tart.",
          pron: "dı şef hev cast slayst dı freş LEmın taart",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The chef' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (sliced)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (sliced)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (sliced)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Sergi Ziyareti (Present Perfect - already)",
      tr: "Ziyaretçiler sanat galerisi broşürlerini çoktan aldılar.",
      ua: "Відві́дувачі вже взя́ли брошу́ри худо́жньої галере́ї.",
      uaPron: "vidVİduvaçi vje VZYAlı broŞUrı huDOJnoyi haleREyi",
      correctIndex: 4,
      options: [
        {
          en: "The visitors already take the art gallery brochures.",
          pron: "dı Vİzıtırz oolREdi teyk di aart GElıri brouŞUURZ",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir eylemi anlatmak için Geniş Zaman ('take') değil Present Perfect ('have already taken') kullanılmalıdır."
        },
        {
          en: "The visitors took the art gallery brochures yesterday afternoon.",
          pron: "dı Vİzıtırz tuk di aart GElıri brouŞUURZ YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek broşürlerin dün öğleden sonra alındığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The visitors have taken the art gallery brochures yet.",
          pron: "dı Vİzıtırz hev TEYkın di aart GElıri brouŞUURZ yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The visitors has already taken the art gallery brochures.",
          pron: "dı Vİzıtırz hez oolREdi TEYkın di aart GElıri brouŞUURZ",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The visitors' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The visitors have already taken the art gallery brochures.",
          pron: "dı Vİzıtırz hev oolREdi TEYkın di aart GElıri brouŞUURZ",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle düzensiz fiilin 3. haliyle 'have already + V3 (take - took - taken)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (take - took - taken)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (take - took - taken)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Yolculuk Dönüşü (Present Perfect - yet)",
      tr: "Ethan henüz yeni mavi sırt çantasını boşaltmadı.",
      ua: "І́тан ще не розпакува́в свій нови́й си́ній рюкза́к.",
      uaPron: "İtan şçe ne rozpaKuVAV sviy noVIY Sİniy ryukZAK",
      correctIndex: 1,
      options: [
        {
          en: "Ethan didn't unpacked his new blue backpack yet.",
          pron: "İİθın Dİdınt anPEKT hiz nyuu bluu BEKpek yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Ethan hasn't unpacked his new blue backpack yet.",
          pron: "İİθın HEzınt anPEKT hiz nyuu bluu BEKpek yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Ethan unpacked his new blue backpack last night.",
          pron: "İİθın anPEKT hiz nyuu bluu BEKpek lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek sırt çantasının dün gece boşaltıldığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Ethan hasn't already unpacked his new blue backpack yet.",
          pron: "İİθın HEzınt oolREdi anPEKT hiz nyuu bluu BEKpek yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Ethan haven't unpacked his new blue backpack yet.",
          pron: "İİθın HEvınt anPEKT hiz nyuu bluu BEKpek yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ethan' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (unpacked) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (unpacked) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (unpacked) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Resim Öğretmenliği (Present Perfect - for)",
      tr: "Bayan Brooks yedi yıldır bu okulda resim öğretiyor.",
      ua: "Па́ні Брукс виклада́є образотво́рче мисте́цтво в цій шко́лі вже сім ро́ків.",
      uaPron: "PAni bruks vıklaDAye obrazoTVORçe mısTETStvo v tsiy ŞKOli vje sim ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "Mrs. Brooks teaches art at this school for seven years.",
          pron: "Mİsız bruks Tİİçız aart et dis skuul for SEvın yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for seven years' (yedi yıldır) geçmişten bugüne süren bir mesleği anlatır; Geniş Zaman ('teaches') kullanılmaz."
        },
        {
          en: "Mrs. Brooks has taught art at this school since seven years.",
          pron: "Mİsız bruks hez toot aart et dis skuul sins SEvın yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'seven years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "Mrs. Brooks has taught art at this school for seven years.",
          pron: "Mİsız bruks hez toot aart et dis skuul for SEvın yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Mrs. Brooks started teaching art here seven years ago.",
          pron: "Mİsız bruks STAARtıd Tİİçing aart hiır SEvın yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek öğretmenliğe yedi yıl önce başlandığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Mrs. Brooks have taught art at this school for seven years.",
          pron: "Mİsız bruks hev toot aart et dis skuul for SEvın yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mrs. Brooks' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for seven years') ifade ederken tekil öznelerle 'has + V3 (taught)' kullanılır.",
      expEN: "Use 'has + V3 (taught)' with singular subjects and 'for seven years' for a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for seven years'), в однині вживається 'has + V3 (taught)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Sağlıklı Alışkanlık (Present Perfect - since)",
      tr: "Leo ocak ayından beri her sabah soğuk duş alıyor.",
      ua: "Ле́о прийма́є холо́дний душ щора́нку із сі́чня.",
      uaPron: "LEo prıyMAye hoLODnıy duş şçoRANku iz SİÇnya",
      correctIndex: 0,
      options: [
        {
          en: "Leo has taken cold showers every morning since January.",
          pron: "Lİİou hez TEYkın kould ŞAUırz EVri MOORning sins CENyueri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Leo takes cold showers every morning since January.",
          pron: "Lİİou teyks kould ŞAUırz EVri MOORning sins CENyueri",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since January' (ocaktan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('takes') kullanılmaz."
        },
        {
          en: "Leo has took cold showers every morning since January.",
          pron: "Lİİou hez tuk kould ŞAUırz EVri MOORning sins CENyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('took') değil 3. hali ('taken') kullanılmalıdır."
        },
        {
          en: "Leo took a cold shower after running last January.",
          pron: "Lİİou tuk ı kould ŞAUır EFtır RAning lest CENyueri",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen ocak ayında tek bir duş alındığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Leo has taken cold showers every morning for January.",
          pron: "Lİİou hez TEYkın kould ŞAUırz EVri MOORning for CENyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'January' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since January') belirtirken tekil öznelerle 'has + V3 (take - took - taken) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (take - took - taken) + since' with singular subjects when stating the starting month ('since January').",
      expUA: "Коли вказується місяць початку тривалої дії ('since January'), в однині вживається 'has + V3 (take - took - taken) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Kitap Kulübü (Present Perfect - How long)",
      tr: "Mia ve Grace ne zamandır aynı kitap kulübündeler?",
      ua: "Як до́вго Мі́а та Грейс перебува́ють в одно́му книжко́вому клу́бі?",
      uaPron: "yak DOVho Mİa ta hreys perebuVAyut v odNOmu knıjKOvomu KLUbi",
      correctIndex: 3,
      options: [
        {
          en: "How long are Mia and Grace in the same book club?",
          pron: "hau long aar Mİİı end greys in dı seym buk klab",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Üyeliğin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('are') kullanılmaz."
        },
        {
          en: "How long did Mia and Grace be in the same book club?",
          pron: "hau long did Mİİı end greys bii in dı seym buk klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Halen devam eden bir üyeliğin süresi sorulurken 'did ... be' yerine 'have ... been' kullanılır."
        },
        {
          en: "When did Mia and Grace join the neighborhood book club?",
          pron: "ven did Mİİı end greys coyn dı NEYbırhud buk klab",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulübe ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Mia and Grace been in the same book club?",
          pron: "hau long hev Mİİı end greys biin in dı seym buk klab",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Mia and Grace been in the same book club?",
          pron: "hau long hez Mİİı end greys biin in dı seym buk klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mia and Grace' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir üyeliğin süresini sorarken çoğul öznelerle 'How long + have + özne + been' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + been' to ask about the duration of current membership.",
      expUA: "Щоб запитати про тривалість членства з підметом у множині, використовується 'How long + have + підмет + been'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Doğa Yürüyüşü (Past Simple - last Sunday)",
      tr: "Geçen pazar günü güneşli tepede rengarenk kır çiçekleri topladık.",
      ua: "Мину́лої неді́лі ми збира́ли різнокольоро́ві польові́ кві́ти на со́нячному па́горбі.",
      uaPron: "mıNUloyi neDİli mı zbıRAlı riznokolyoROvi polyoVİ KVİtı na SOnyaçnomu PAhorbi",
      correctIndex: 4,
      options: [
        {
          en: "We have picked colorful wildflowers on the sunny hill last Sunday.",
          pron: "vii hev pikt KAlırfıl VAYLDflauırz on dı SAni hil lest SANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Sunday' (geçen pazar) kesin geçmiş zaman zarfı olduğu için 'have picked' kullanılamaz; doğrudan V2 ('picked') olmalıdır."
        },
        {
          en: "We have picked colorful wildflowers on this hill many times.",
          pron: "vii hev pikt KAlırfıl VAYLDflauırz on dis hil MEni taymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden tepede birçok kez çiçek toplama deneyimini anlatan Present Perfect cümlesidir; 'geçen pazar' bilgisini vermez."
        },
        {
          en: "We did picked colorful wildflowers on the sunny hill last Sunday.",
          pron: "vii did pikt KAlırfıl VAYLDflauırz on dı SAni hil lest SANdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('picked') kullanılır."
        },
        {
          en: "We pick colorful wildflowers on the sunny hill last Sunday.",
          pron: "vii pik KAlırfıl VAYLDflauırz on dı SAni hil lest SANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Sunday' geçmiş zamanı gösterdiği için fiil yalın halde ('pick') değil 2. halde ('picked') olmalıdır."
        },
        {
          en: "We picked colorful wildflowers on the sunny hill last Sunday.",
          pron: "vii pikt KAlırfıl VAYLDflauırz on dı SAni hil lest SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Last Sunday' (geçen pazar) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: picked) kullanılır.",
      expEN: "Always use the Past Simple (V2: picked) with specific past time expressions like 'last Sunday'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last Sunday', завжди вживається Past Simple (V2: picked)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Yeni Daire Anahtarları (Past Simple - When did...?)",
      tr: "Daniel yeni daire anahtarlarını ev sahibinden ne zaman teslim aldı?",
      ua: "Коли́ Даніе́ль отри́мав ключі́ від ново́ї кварти́ри від госпо́даря?",
      uaPron: "koLI daniEL otRImav klyuÇİ vid noVOyi kvarTIrı vid hosPOdarya",
      correctIndex: 1,
      options: [
        {
          en: "When has Daniel received his new apartment keys from the landlord?",
          pron: "ven hez DENyıl riSİİVD hiz nyuu ıPAARTmınt kiiz fram dı LENDloord",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... received') kullanılmaz."
        },
        {
          en: "When did Daniel receive his new apartment keys from the landlord?",
          pron: "ven did DENyıl riSİİV hiz nyuu ıPAARTmınt kiiz fram dı LENDloord",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Daniel received his new apartment keys from the landlord?",
          pron: "ven did DENyıl riSİİVD hiz nyuu ıPAARTmınt kiiz fram dı LENDloord",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('receive') kalır."
        },
        {
          en: "Daniel has already received his new apartment keys from the landlord.",
          pron: "DENyıl hez oolREdi riSİİVD hiz nyuu ıPAARTmınt kiiz fram dı LENDloord",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek anahtarların çoktan teslim alındığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Daniel received his new apartment keys from the landlord?",
          pron: "ven DENyıl riSİİVD hiz nyuu ıPAARTmınt kiiz fram dı LENDloord",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin teslim alma zamanı sorulurken 'When + did + özne + yalın fiil (receive)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (receive)' when asking about a specific past time.",
      expUA: "Для запитань із 'When' про точний час у минулому вживається 'When + did + підмет + початкове дієслово (receive)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Kütüphane Eşyası (Present Perfect - lost)",
      tr: "Nora az önce kütüphanede gümüş kalemini kaybetti.",
      ua: "Но́ра що́йно загуби́ла свою́ срі́бну ру́чку в бібліоте́ці.",
      uaPron: "NOra ŞÇOYno zahuBIla svoYU SRİBnu RUÇku v biblioTEtsi",
      correctIndex: 2,
      options: [
        {
          en: "Nora has just losed her silver pen in the library.",
          pron: "NOOrı hez cast luuzd hör SİLvır pen in dı LAYbreri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'lose' düzensiz bir fiildir; 3. hali '-ed' alarak 'losed' değil 'lost' olur."
        },
        {
          en: "Nora lost her silver pen in the library yesterday afternoon.",
          pron: "NOOrı lost hör SİLvır pen in dı LAYbreri YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kalemin dün öğleden sonra kaybolduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Nora has just lost her silver pen in the library.",
          pron: "NOOrı hez cast lost hör SİLvır pen in dı LAYbreri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Nora has just lost her silver pen yesterday.",
          pron: "NOOrı hez cast lost hör SİLvır pen YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has lost' ile kullanılamaz."
        },
        {
          en: "Nora have just lost her silver pen in the library.",
          pron: "NOOrı hev cast lost hör SİLvır pen in dı LAYbreri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nora' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (lose - lost - lost)' kullanılır.",
      expEN: "Use 'has + just + V3 (lose - lost - lost)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (lose - lost - lost)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 18 (SORULAR: 177 - 186 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Botanik Bahçesi (Present Perfect - ever)",
      tr: "Julian hiç büyük bir botanik bahçesini ziyaret etti mi?",
      ua: "Джу́ліан коли́-не́будь відві́дував вели́кий ботані́чний сад?",
      uaPron: "DJUlian koLI NEbud vidVİduvav veLIkıy botaNİÇnıy sad",
      correctIndex: 0,
      options: [
        {
          en: "Has Julian ever visited a large botanical garden?",
          pron: "hez CUUliın Evır Vİzıtıd ı laarc bıTENikıl GAARdın",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Did Julian ever visited a large botanical garden?",
          pron: "did CUUliın Evır Vİzıtıd ı laarc bıTENikıl GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Julian visited a large botanical garden last May.",
          pron: "CUUliın Vİzıtıd ı laarc bıTENikıl GAARdın lest mey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen mayıs ayında gerçekleşmiş bitmiş bir ziyareti bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Julian ever visited a large botanical garden?",
          pron: "hev CUUliın Evır Vİzıtıd ı laarc bıTENikıl GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Julian' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Julian never visited a large botanical garden?",
          pron: "hez CUUliın NEvır Vİzıtıd ı laarc bıTENikıl GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (visited)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (visited)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (visited)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Çiçekçi Dükkanı (Present Perfect - just)",
      tr: "Çiçekçi az önce taze kırmızı gülleri suladı.",
      ua: "Флори́ст що́йно поли́в сві́жі черво́ні троя́нди.",
      uaPron: "floRIST ŞÇOYno poLIV SVİji çerVOni troYANdı",
      correctIndex: 2,
      options: [
        {
          en: "The florist has just water the fresh red roses.",
          pron: "dı FLOrist hez cast VOtır dı freş red ROUzız",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('water') değil 3. hali ('watered') kullanılmalıdır."
        },
        {
          en: "The florist watered the fresh red roses an hour ago.",
          pron: "dı FLOrist VOtırd dı freş red ROUzız en AUr ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek güllerin bir saat önce sulandığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The florist has just watered the fresh red roses.",
          pron: "dı FLOrist hez cast VOtırd dı freş red ROUzız",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The florist has just watered the red roses yesterday.",
          pron: "dı FLOrist hez cast VOtırd dı red ROUzız YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The florist have just watered the fresh red roses.",
          pron: "dı FLOrist hev cast VOtırd dı freş red ROUzız",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The florist' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (watered)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (watered)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (watered)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Bahçe Bakımı (Present Perfect - already)",
      tr: "Komşularımız ahşap bahçe kapılarını çoktan boyadılar.",
      ua: "На́ші сусі́ди вже пофарбува́ли свої́ дерев'я́ні садо́ві воро́та.",
      uaPron: "NAşi suSİdı vje pofarbuVAlı svoYİ derevYAni saDOvi voROta",
      correctIndex: 4,
      options: [
        {
          en: "Our neighbors already paint their wooden garden gate.",
          pron: "aur NEYbırz oolREdi peynt deır VUdın GAARdın geyt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir boyama sonucunu anlatmak için Geniş Zaman ('paint') değil Present Perfect ('have already painted') kullanılmalıdır."
        },
        {
          en: "Our neighbors painted their wooden garden gate last weekend.",
          pron: "aur NEYbırz PEYNtıd deır VUdın GAARdın geyt lest VİİKend",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kapının geçen hafta sonu boyandığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "Our neighbors have painted their wooden garden gate yet.",
          pron: "aur NEYbırz hev PEYNtıd deır VUdın GAARdın geyt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Our neighbors has already painted their wooden garden gate.",
          pron: "aur NEYbırz hez oolREdi PEYNtıd deır VUdın GAARdın geyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our neighbors' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Our neighbors have already painted their wooden garden gate.",
          pron: "aur NEYbırz hev oolREdi PEYNtıd deır VUdın GAARdın geyt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (painted)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (painted)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (painted)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Kış Hazırlığı (Present Perfect - yet)",
      tr: "Chloe henüz sıcak kışlık eldivenlerini bavula koymadı.",
      ua: "Хло́я ще не покла́ла свої́ те́плі зимо́ві рукави́чки.",
      uaPron: "HLOya şçe ne poKLAla svoYİ TEPli zıMOvi rukaVIÇkı",
      correctIndex: 1,
      options: [
        {
          en: "Chloe didn't packed her warm winter gloves yet.",
          pron: "KLOUi Dİdınt pekt hör voorm VİNtır glavz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Chloe hasn't packed her warm winter gloves yet.",
          pron: "KLOUi HEzınt pekt hör voorm VİNtır glavz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Chloe packed her warm winter gloves last night.",
          pron: "KLOUi pekt hör voorm VİNtır glavz lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek eldivenlerin dün gece yerleştirildiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Chloe hasn't already packed her warm winter gloves yet.",
          pron: "KLOUi HEzınt oolREdi pekt hör voorm VİNtır glavz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Chloe haven't packed her warm winter gloves yet.",
          pron: "KLOUi HEvınt pekt hör voorm VİNtır glavz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Chloe' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (packed) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (packed) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (packed) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Gençlik Futbol Takımı (Present Perfect - for)",
      tr: "David altı yıldır gençlik futbol takımına antrenörlük yapıyor.",
      ua: "Де́від трену́є юна́цьку футбо́льну кома́нду вже шість ро́ків.",
      uaPron: "DEvid treNUye yuNATsku futBOLnu koMANdu vje şist ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "David coaches the youth soccer team for six years.",
          pron: "DEYvıd KOUçız dı yuuθ SAkır tiim for siks yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for six years' (altı yıldır) geçmişten bugüne süren bir görevi anlatır; Geniş Zaman ('coaches') kullanılmaz."
        },
        {
          en: "David has coached the youth soccer team since six years.",
          pron: "DEYvıd hez kouçt dı yuuθ SAkır tiim sins siks yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'six years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "David joined the local soccer club six years ago.",
          pron: "DEYvıd coynd dı LOUkıl SAkır klab siks yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulübe altı yıl önce katıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "David has coached the youth soccer team for six years.",
          pron: "DEYvıd hez kouçt dı yuuθ SAkır tiim for siks yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "David have coached the youth soccer team for six years.",
          pron: "DEYvıd hev kouçt dı yuuθ SAkır tiim for siks yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'David' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for six years') ifade ederken tekil öznelerle 'has + V3 (coached)' kullanılır.",
      expEN: "Use 'has + V3 (coached)' with singular subjects and 'for six years' for a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for six years'), в однині вживається 'has + V3 (coached)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Şehir Kütüphanesi (Present Perfect - since)",
      tr: "Elena mart ayından beri şehir kütüphanesinde çalışıyor.",
      ua: "Оле́на працю́є в міські́й бібліоте́ці з бе́резня.",
      uaPron: "oLEna praTSYUye v misKİY biblioTEtsi z BEreznya",
      correctIndex: 0,
      options: [
        {
          en: "Elena has worked at the city library since March.",
          pron: "eLEnı hez vörkt et dı Sİti LAYbreri sins maarç",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Elena works at the city library since March.",
          pron: "eLEnı vörks et dı Sİti LAYbreri sins maarç",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since March' (marttan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('works') kullanılmaz."
        },
        {
          en: "Elena has worked at the city library for March.",
          pron: "eLEnı hez vörkt et dı Sİti LAYbreri for maarç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'March' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Elena started her library job last March.",
          pron: "eLEnı STAARtıd hör LAYbreri cab lest maarç",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kütüphane işine geçen mart ayında başladığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Elena have worked at the city library since March.",
          pron: "eLEnı hev vörkt et dı Sİti LAYbreri sins maarç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Elena' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since March') belirtirken tekil öznelerle 'has + V3 (worked) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (worked) + since' with singular subjects when stating the starting month ('since March').",
      expUA: "Коли вказується місяць початку тривалої роботи ('since March'), в однині вживається 'has + V3 (worked) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Kafe İşletmeciliği (Present Perfect - How long)",
      tr: "Mia ve Noah bu şirin kafeye ne zamandır sahipler?",
      ua: "Як до́вго Мі́а та Но́а володі́ють цим за́тишним кафе́?",
      uaPron: "yak DOVho Mİa ta NOa voloDİyut tsım ZAtışnım kaFE",
      correctIndex: 2,
      options: [
        {
          en: "How long do Mia and Noah own this cozy cafe?",
          pron: "hau long duu Mİİı end NOuı oun dis KOUzi kaFEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Sahipliğin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... own') kullanılmaz."
        },
        {
          en: "How long did Mia and Noah owned this cozy cafe?",
          pron: "hau long did Mİİı end NOuı ound dis KOUzi kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sahiplik süresi 'have + özne + V3' ile sorulur."
        },
        {
          en: "How long have Mia and Noah owned this cozy cafe?",
          pron: "hau long hev Mİİı end NOuı ound dis KOUzi kaFEY",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "When did Mia and Noah open this cozy cafe?",
          pron: "ven did Mİİı end NOuı OUpın dis KOUzi kaFEY",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kafeyi ne zaman açtıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Mia and Noah owned this cozy cafe?",
          pron: "hau long hez Mİİı end NOuı ound dis KOUzi kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mia and Noah' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir sahiplik süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (owned)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (owned)' to ask about the duration of current ownership.",
      expUA: "Щоб запитати про тривалість володіння з підметом у множині, використовується 'How long + have + підмет + V3 (owned)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Sabah Pazarı (Past Simple - yesterday morning)",
      tr: "Dün sabah pazardan taze çilekler satın aldık.",
      ua: "Вчо́ра вра́нці ми купи́ли сві́жу полуни́цю на ри́нку.",
      uaPron: "VÇOra VRANtsi mı kuPIlı SVİju poluNItsyu na RINku",
      correctIndex: 4,
      options: [
        {
          en: "We have bought fresh strawberries at the market yesterday morning.",
          pron: "vii hev boot freş STROOberiz et dı MAARkıt YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için 'have bought' kullanılamaz; doğrudan V2 ('bought') olmalıdır."
        },
        {
          en: "We have already bought fresh strawberries for the cake.",
          pron: "vii hev oolREdi boot freş STROOberiz for dı keyk",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek kek için çoktan çilek alındığını bildiren Present Perfect cümlesidir; 'dün sabah' bilgisini vermez."
        },
        {
          en: "We buyed fresh strawberries at the market yesterday morning.",
          pron: "vii bayd freş STROOberiz et dı MAARkıt YEStırdey MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'buy' düzensiz bir fiildir; 2. hali '-ed' alarak 'buyed' değil 'bought' olur."
        },
        {
          en: "We buy fresh strawberries at the market yesterday morning.",
          pron: "vii bay freş STROOberiz et dı MAARkıt YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' geçmiş zamanı gösterdiği için fiil yalın halde ('buy') değil 2. halde ('bought') olmalıdır."
        },
        {
          en: "We bought fresh strawberries at the market yesterday morning.",
          pron: "vii boot freş STROOberiz et dı MAARkıt YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday morning' (dün sabah) ile bitmiş geçmiş alışverişler anlatılırken düzensiz fiil olan 'buy' fiilinin 2. hali ('bought') kullanılır.",
      expEN: "With 'yesterday morning', use the Past Simple (V2: bought) of the irregular verb 'buy' for completed past purchases.",
      expUA: "З виразом 'yesterday morning' для завершених покупок у минулому вживається друга форма неправильного дієслова 'buy' ('bought')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Hobi ve Maket (Past Simple - When did...?)",
      tr: "Shasha mavi maket uçağını ne zaman bitirdi?",
      ua: "Коли́ Ме́йсон закінчи́в свій си́ній моде́льний літа́к?",
      uaPron: "koLI MEYson zakinÇIV sviy Sİniy moDELnıy liTAK",
      correctIndex: 1,
      options: [
        {
          en: "When has Shasha finished his blue model airplane?",
          pron: "ven hez MEYsın Fİnişt hiz bluu MAdıl EERpleyn",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... finished') kullanılmaz."
        },
        {
          en: "When did Shasha finish his blue model airplane?",
          pron: "ven did MEYsın Fİniş hiz bluu MAdıl EERpleyn",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Shasha finished his blue model airplane?",
          pron: "ven did MEYsın Fİnişt hiz bluu MAdıl EERpleyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('finish') kalır."
        },
        {
          en: "Shasha has just finished his blue model airplane.",
          pron: "MEYsın hez cast Fİnişt hiz bluu MAdıl EERpleyn",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek maketin az önce bittiğini bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Shasha finished his blue model airplane?",
          pron: "ven MEYsın Fİnişt hiz bluu MAdıl EERpleyn",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin bitiş zamanı sorulurken 'When + did + özne + yalın fiil (finish)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (finish)' when asking about a specific completion time in the past.",
      expUA: "Для запитань із 'When' про точний час завершення в минулому вживається 'When + did + підмет + початкове дієслово (finish)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Yeni Elektrikli Araba (Present Perfect - driven)",
      tr: "Amcam az önce yeni elektrikli arabasını sürdü.",
      ua: "Мій дя́дько що́йно прої́хався на своє́му ново́му електромобі́лі.",
      uaPron: "miy DYADko ŞÇOYno proYİhavsya na svoYEmu noVOmu elektromoBİli",
      correctIndex: 3,
      options: [
        {
          en: "My uncle has just drove his new electric car.",
          pron: "may ANkıl hez cast drouv hiz nyuu iLEKtrik kaar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('drove') değil 3. hali ('driven') kullanılmalıdır."
        },
        {
          en: "My uncle drove his new electric car yesterday afternoon.",
          pron: "may ANkıl drouv hiz nyuu iLEKtrik kaar YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek arabanın dün öğleden sonra sürüldüğünü bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "My uncle has just driven his electric car yesterday.",
          pron: "may ANkıl hez cast DRİvın hiz iLEKtrik kaar YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has driven' ile kullanılamaz."
        },
        {
          en: "My uncle has just driven his new electric car.",
          pron: "may ANkıl hez cast DRİvın hiz nyuu iLEKtrik kaar",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My uncle have just driven his new electric car.",
          pron: "may ANkıl hev cast DRİvın hiz nyuu iLEKtrik kaar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My uncle' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (drive - drove - driven)' kullanılır.",
      expEN: "Use 'has + just + V3 (drive - drove - driven)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (drive - drove - driven)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 19 (SORULAR: 187 - 196 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Yaz Kampı Etkinliği (Present Perfect - ever)",
      tr: "Lucas yaz kampında hiç okçuluk denedi mi?",
      ua: "Лу́кас коли́-не́будь про́бував стрільбу́ з лу́ка в лі́тньому та́борі?",
      uaPron: "LUkas koLI NEbud PRObuvav strilBU z LUka v LİTnyomu TAbori",
      correctIndex: 2,
      options: [
        {
          en: "Did Lucas ever tried archery at summer camp?",
          pron: "did LUUkıs Evır trayd AARçıri et SAmır kemp",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Lucas tried archery at summer camp last July.",
          pron: "LUUkıs trayd AARçıri et SAmır kemp lest cuLAY",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen temmuz ayında gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has Lucas ever tried archery at summer camp?",
          pron: "hez LUUkıs Evır trayd AARçıri et SAmır kemp",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Have Lucas ever tried archery at summer camp?",
          pron: "hev LUUkıs Evır trayd AARçıri et SAmır kemp",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Lucas' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Lucas never tried archery at summer camp?",
          pron: "hez LUUkıs NEvır trayd AARçıri et SAmır kemp",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (tried)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (tried)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (tried)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Pastane Mutfağı (Present Perfect - just)",
      tr: "Fırıncı az önce çikolatalı pastayı süsledi.",
      ua: "Пе́кар що́йно прикра́сив шокола́дний торт.",
      uaPron: "PEkar ŞÇOYno prıKRAsıv şokoLADnıy tort",
      correctIndex: 0,
      options: [
        {
          en: "The baker has just decorated the chocolate cake.",
          pron: "dı BEYkır hez cast DEkıreytıd dı ÇAKlıt keyk",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The baker has just decorate the chocolate cake.",
          pron: "dı BEYkır hez cast DEkıreyt dı ÇAKlıt keyk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('decorate') değil 3. hali ('decorated') kullanılmalıdır."
        },
        {
          en: "The baker decorated the chocolate cake an hour ago.",
          pron: "dı BEYkır DEkıreytıd dı ÇAKlıt keyk en AUr ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek pastanın bir saat önce süslendiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The baker has just decorated the chocolate cake yesterday.",
          pron: "dı BEYkır hez cast DEkıreytıd dı ÇAKlıt keyk YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The baker have just decorated the chocolate cake.",
          pron: "dı BEYkır hev cast DEkıreytıd dı ÇAKlıt keyk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The baker' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (decorated)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (decorated)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (decorated)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Okul Projesi (Present Perfect - already)",
      tr: "Öğrenciler fen posterlerini çoktan bitirdiler.",
      ua: "У́чні вже закінчи́ли свої́ науко́ві плака́ти.",
      uaPron: "UÇni vje zakinÇIlı svoYİ nauKOvi plaKAtı",
      correctIndex: 4,
      options: [
        {
          en: "The students already finish their science posters.",
          pron: "dı STUUdınts oolREdi Fİniş deır SAYıns POUstırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir çalışmayı anlatmak için Geniş Zaman ('finish') değil Present Perfect ('have already finished') kullanılmalıdır."
        },
        {
          en: "The students finished their science posters last Friday.",
          pron: "dı STUUdınts Fİnişt deır SAYıns POUstırz lest FRAYdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek posterlerin geçen cuma bitirildiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The students have finished their science posters yet.",
          pron: "dı STUUdınts hev Fİnişt deır SAYıns POUstırz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The students has already finished their science posters.",
          pron: "dı STUUdınts hez oolREdi Fİnişt deır SAYıns POUstırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The students' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The students have already finished their science posters.",
          pron: "dı STUUdınts hev oolREdi Fİnişt deır SAYıns POUstırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (finished)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (finished)' to show an action is already done.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (finished)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Havuz Hazırlığı (Present Perfect - yet)",
      tr: "Hannah henüz mavi yüzme gözlüğünü çantasına koymadı.",
      ua: "Ха́нна ще не покла́ла свої́ си́ні окуля́ри для пла́вання.",
      uaPron: "HANna şçe ne poKLAla svoYİ Sİni okuLYArı dlya PLAvannya",
      correctIndex: 1,
      options: [
        {
          en: "Hannah didn't packed her blue swimming goggles yet.",
          pron: "HEnı Dİdınt pekt hör bluu SVİming GAgılz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Hannah hasn't packed her blue swimming goggles yet.",
          pron: "HEnı HEzınt pekt hör bluu SVİming GAgılz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Hannah packed her blue swimming goggles last night.",
          pron: "HEnı pekt hör bluu SVİming GAgılz lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek gözlüğün dün gece yerleştirildiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Hannah hasn't already packed her blue swimming goggles yet.",
          pron: "HEnı HEzınt oolREdi pekt hör bluu SVİming GAgılz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Hannah haven't packed her blue swimming goggles yet.",
          pron: "HEnı HEvınt pekt hör bluu SVİming GAgılz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Hannah' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (packed) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (packed) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (packed) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Mahalle İşletmesi (Present Perfect - for)",
      tr: "Komşularımız on iki yıldır bu fırının sahipleri.",
      ua: "На́ші сусі́ди володі́ють ціє́ю пека́рнею вже двана́дцять ро́ків.",
      uaPron: "NAşi suSİdı voloDİyut tsiYEyu peKARneyu vje dvaNADtsyat ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "Our neighbors own this bakery for twelve years.",
          pron: "aur NEYbırz oun dis BEYkıri for tvelv yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for twelve years' (on iki yıldır) geçmişten bugüne süren bir sahipliği anlatır; Geniş Zaman ('own') kullanılmaz."
        },
        {
          en: "Our neighbors have owned this bakery since twelve years.",
          pron: "aur NEYbırz hev ound dis BEYkıri sins tvelv yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'twelve years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "Our neighbors bought this corner bakery twelve years ago.",
          pron: "aur NEYbırz boot dis KOORnır BEYkıri tvelv yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek fırının on iki yıl önce satın alındığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Our neighbors have owned this bakery for twelve years.",
          pron: "aur NEYbırz hev ound dis BEYkıri for tvelv yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our neighbors has owned this bakery for twelve years.",
          pron: "aur NEYbırz hez ound dis BEYkıri for tvelv yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our neighbors' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam sahiplik sürelerini ('for twelve years') ifade ederken çoğul öznelerle 'have + V3 (owned)' kullanılır.",
      expEN: "Use 'have + V3 (owned)' with plural subjects and 'for twelve years' for ownership continuing into the present.",
      expUA: "Для володіння, що почалося в минулому й триває дотепер ('for twelve years'), у множині вживається 'have + V3 (owned)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Müzik Çalışması (Present Perfect - since)",
      tr: "Liam geçen eylül ayından beri çello çalışıyor.",
      ua: "Ліа́м гра́є на віолонче́лі з мину́лого ве́ресня.",
      uaPron: "liAM HRAye na violonÇEli z mıNUloho VEresnya",
      correctIndex: 0,
      options: [
        {
          en: "Liam has practiced the cello since last September.",
          pron: "Lİİım hez PREKtıst dı ÇElou sins lest sepTEMbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Liam practices the cello since last September.",
          pron: "Lİİım PREKtısız dı ÇElou sins lest sepTEMbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since last September' (geçen eylülden beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('practices') kullanılmaz."
        },
        {
          en: "Liam has practiced the cello for last September.",
          pron: "Lİİım hez PREKtıst dı ÇElou for lest sepTEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'last September' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Liam started his cello lessons last September.",
          pron: "Lİİım STAARtıd hiz ÇElou LEsınz lest sepTEMbır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek derslerin geçen eylül ayında başladığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Liam have practiced the cello since last September.",
          pron: "Lİİım hev PREKtıst dı ÇElou sins lest sepTEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Liam' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since last September') belirtirken tekil öznelerle 'has + V3 (practiced) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (practiced) + since' with singular subjects when stating the starting month ('since last September').",
      expUA: "Коли вказується місяць початку тривалої дії ('since last September'), в однині вживається 'has + V3 (practiced) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Arkadaşlık Süresi (Present Perfect - How long)",
      tr: "Mia ve Ella birbirlerini ne zamandır tanıyorlar?",
      ua: "Як до́вго Мі́а та Е́лла зна́ють одна́ о́дну?",
      uaPron: "yak DOVho Mİa ta ELla ZNAyut odNA ODnu",
      correctIndex: 2,
      options: [
        {
          en: "How long do Mia and Ella know each other?",
          pron: "hau long duu Mİİı end ELı nou iiç Adır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tanışıklığın ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... know') kullanılmaz."
        },
        {
          en: "How long have Mia and Ella knew each other?",
          pron: "hau long hev Mİİı end ELı nyuu iiç Adır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('knew') değil 3. hali ('known') kullanılmalıdır."
        },
        {
          en: "How long have Mia and Ella known each other?",
          pron: "hau long hev Mİİı end ELı noun iiç Adır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "When did Mia and Ella first meet each other?",
          pron: "ven did Mİİı end ELı först miit iiç Adır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek ilk kez ne zaman tanıştıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Mia and Ella known each other?",
          pron: "hau long hez Mİİı end ELı noun iiç Adır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mia and Ella' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir tanışıklığın süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (know - knew - known)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (know - knew - known)' to ask about the duration of a friendship.",
      expUA: "Щоб запитати про тривалість знайомства з підметом у множині, використовується 'How long + have + підмет + V3 (know - knew - known)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Tiyatro ve Kukla Gösterisi (Past Simple - yesterday afternoon)",
      tr: "Dün öğleden sonra eğlenceli bir kukla gösterisi izledik.",
      ua: "Вчо́ра вдень ми подиви́лися весе́лу лялько́ву виста́ву.",
      uaPron: "VÇOra vden mı podıVIlısya veSElu lyalKOvu vısTAvu",
      correctIndex: 4,
      options: [
        {
          en: "We have watched a funny puppet show yesterday afternoon.",
          pron: "vii hev vaçt ı FAni PApıt şou YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' (dün öğleden sonra) kesin geçmiş zaman zarfı olduğu için 'have watched' kullanılamaz; doğrudan V2 ('watched') olmalıdır."
        },
        {
          en: "We have watched that funny puppet show twice.",
          pron: "vii hev vaçt det FAni PApıt şou tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden iki kez kukla gösterisi izleme deneyimini anlatan Present Perfect cümlesidir; 'dün öğleden sonra' bilgisini vermez."
        },
        {
          en: "We did watched a funny puppet show yesterday afternoon.",
          pron: "vii did vaçt ı FAni PApıt şou YEStırdey eftırNUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('watched') kullanılır."
        },
        {
          en: "We watch a funny puppet show yesterday afternoon.",
          pron: "vii vaç ı FAni PApıt şou YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' geçmiş zamanı gösterdiği için fiil yalın halde ('watch') değil 2. halde ('watched') olmalıdır."
        },
        {
          en: "We watched a funny puppet show yesterday afternoon.",
          pron: "vii vaçt ı FAni PApıt şou YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday afternoon' (dün öğleden sonra) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: watched) kullanılır.",
      expEN: "Always use the Past Simple (V2: watched) with specific past time expressions like 'yesterday afternoon'.",
      expUA: "З точними вказівниками минулого часу, такими як 'yesterday afternoon', завжди вживається Past Simple (V2: watched)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Kışlık Mont Alışverişi (Past Simple - When did...?)",
      tr: "Owen yeni kışlık montunu ne zaman satın aldı?",
      ua: "Коли́ О́уен купи́в свою́ нову́ зимо́ву ку́ртку?",
      uaPron: "koLI OUen kuPIV svoYU noVU zıMOvu KURTku",
      correctIndex: 1,
      options: [
        {
          en: "When has Owen bought his new winter jacket?",
          pron: "ven hez OUın boot hiz nyuu VİNtır CEkıt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "When did Owen buy his new winter jacket?",
          pron: "ven did OUın bay hiz nyuu VİNtır CEkıt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Owen bought his new winter jacket?",
          pron: "ven did OUın boot hiz nyuu VİNtır CEkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Owen has already bought a new winter jacket.",
          pron: "OUın hez oolREdi boot ı nyuu VİNtır CEkıt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek montun çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Owen bought his new winter jacket?",
          pron: "ven OUın boot hiz nyuu VİNtır CEkıt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin satın alma zamanı sorulurken 'When + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (buy)' when asking about a specific past purchase time.",
      expUA: "Для запитань із 'When' про точний час покупки в минулому вживається 'When + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Kayıp Bileklik (Present Perfect - found)",
      tr: "Nora az önce kayıp gümüş bilekliğini buldu.",
      ua: "Но́ра що́йно знайшла́ свій загу́блений срі́бний брасле́т.",
      uaPron: "NOra ŞÇOYno znayŞLA sviy zaHUblenıy SRİBnıy brasLET",
      correctIndex: 3,
      options: [
        {
          en: "Nora has just finded her lost silver bracelet.",
          pron: "NOOrı hez cast FAYNdıd hör lost SİLvır BRESlıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'find' düzensiz bir fiildir; 3. hali '-ed' alarak 'finded' değil 'found' olur."
        },
        {
          en: "Nora found her lost silver bracelet yesterday morning.",
          pron: "NOOrı faund hör lost SİLvır BRESlıt YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek bilekliğin dün sabah bulunduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Nora has just found her silver bracelet yesterday.",
          pron: "NOOrı hez cast faund hör SİLvır BRESlıt YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has found' ile kullanılamaz."
        },
        {
          en: "Nora has just found her lost silver bracelet.",
          pron: "NOOrı hez cast faund hör lost SİLvır BRESlıt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Nora have just found her lost silver bracelet.",
          pron: "NOOrı hev cast faund hör lost SİLvır BRESlıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nora' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (find - found - found)' kullanılır.",
      expEN: "Use 'has + just + V3 (find - found - found)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (find - found - found)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 20 (SORULAR: 197 - 206 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Nostaljik Yolculuk (Present Perfect - ever)",
      tr: "Ella hiç tarihi bir buharlı trene bindi mi?",
      ua: "Е́лла коли́-не́будь ї́здила на істори́чному парово́зі?",
      uaPron: "ELla koLI NEbud Yİzdıla na istoRIÇnomu paroVOzi",
      correctIndex: 4,
      options: [
        {
          en: "Did Ella ever ridden on a historic steam train?",
          pron: "did ELı Evır Rİdın on ı hiSTOrik stiim treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra düzensiz fiilin 3. hali ('ridden') kullanılmaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Ella rode on a historic steam train last autumn.",
          pron: "ELı roud on ı hiSTOrik stiim treyn lest OOtım",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen sonbaharda gerçekleşmiş bitmiş bir yolculuğu bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Ella ever ridden on a historic steam train?",
          pron: "hev ELı Evır Rİdın on ı hiSTOrik stiim treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ella' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Ella never ridden on a historic steam train?",
          pron: "hez ELı NEvır Rİdın on ı hiSTOrik stiim treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        },
        {
          en: "Has Ella ever ridden on a historic steam train?",
          pron: "hez ELı Evır Rİdın on ı hiSTOrik stiim treyn",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (ride - rode - ridden)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (ride - rode - ridden)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (ride - rode - ridden)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Liman ve Feribot (Present Perfect - just)",
      tr: "Kaptan az önce küçük ahşap feribotu iskeleye bağladı.",
      ua: "Капіта́н що́йно прив'яза́в мале́нький дерев'я́ний поро́м.",
      uaPron: "kapiTAN ŞÇOYno prıvyaZAV maLENkıy derevYAnıy poROM",
      correctIndex: 1,
      options: [
        {
          en: "The captain has just tie the small wooden ferry.",
          pron: "dı KEPtın hez cast tay dı smool VUdın FEri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('tie') değil 3. hali ('tied') kullanılmalıdır."
        },
        {
          en: "The captain has just tied the small wooden ferry.",
          pron: "dı KEPtın hez cast tayd dı smool VUdın FEri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The captain tied the small wooden ferry ten minutes ago.",
          pron: "dı KEPtın tayd dı smool VUdın FEri ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek feribotun on dakika önce bağlandığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The captain has just tied the wooden ferry yesterday.",
          pron: "dı KEPtın hez cast tayd dı VUdın FEri YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The captain have just tied the small wooden ferry.",
          pron: "dı KEPtın hev cast tayd dı smool VUdın FEri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The captain' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (tied)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (tied)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (tied)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Tren İstasyonu (Present Perfect - already)",
      tr: "Yolcular kağıt biletlerini turnikede çoktan okuttular.",
      ua: "Пасажи́ри вже відсканува́ли свої́ паперо́ві квитки́.",
      uaPron: "pasaJIrı vje vidskanuVAlı svoYİ papeROvi kvıtKI",
      correctIndex: 3,
      options: [
        {
          en: "The passengers already scan their paper tickets today.",
          pron: "dı PEsıncırz oolREdi sken deır PEYpır Tİkıts tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir tarama sonucunu anlatmak için Geniş Zaman ('scan') değil Present Perfect ('have already scanned') kullanılmalıdır."
        },
        {
          en: "The passengers scanned their paper tickets yesterday morning.",
          pron: "dı PEsıncırz skend deır PEYpır Tİkıts YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek biletlerin dün sabah okutulduğunu bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The passengers have scanned their paper tickets yet.",
          pron: "dı PEsıncırz hev skend deır PEYpır Tİkıts yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The passengers have already scanned their paper tickets.",
          pron: "dı PEsıncırz hev oolREdi skend deır PEYpır Tİkıts",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The passengers has already scanned their paper tickets.",
          pron: "dı PEsıncırz hez oolREdi skend deır PEYpır Tİkıts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (scanned)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (scanned)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (scanned)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Tenis Ekipmanı (Present Perfect - yet)",
      tr: "Julian henüz yeni tenis raketinin kılıfını açmadı.",
      ua: "Джу́ліан ще не відкри́в чохо́л своє́ї ново́ї те́нісної раке́тки.",
      uaPron: "DJUlian şçe ne vidKRIV çoHOL svoYEyi noVOyi TEnisnoyi raKETkı",
      correctIndex: 0,
      options: [
        {
          en: "Julian hasn't opened his new tennis racket cover yet.",
          pron: "CUUliın HEzınt OUpınd hiz nyuu TEnıs REkıt KAvır yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Julian didn't opened his new tennis racket cover yet.",
          pron: "CUUliın Dİdınt OUpınd hiz nyuu TEnıs REkıt KAvır yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Julian opened his new tennis racket cover last night.",
          pron: "CUUliın OUpınd hiz nyuu TEnıs REkıt KAvır lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kılıfın dün gece açıldığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Julian hasn't already opened his tennis racket cover yet.",
          pron: "CUUliın HEzınt oolREdi OUpınd hiz TEnıs REkıt KAvır yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Julian haven't opened his new tennis racket cover yet.",
          pron: "CUUliın HEvınt OUpınd hiz nyuu TEnıs REkıt KAvır yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Julian' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (opened) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (opened) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (opened) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Sörf Okulu (Present Perfect - for)",
      tr: "Kuzenimiz beş yıldır kıyı şehrinde bir sörf okulu işletiyor.",
      ua: "Наш двою́рідний брат керу́є шко́лою се́рфінгу вже п'ять ро́ків.",
      uaPron: "naş dvoYUridnıy brat keRUye ŞKOloyu SERfinhu vje pyat ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "Our cousin runs a surf school for five years.",
          pron: "aur KAzın ranz ı sörf skuul for fayv yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for five years' (beş yıldır) geçmişten bugüne süren bir işi anlatır; Geniş Zaman ('runs') kullanılmaz."
        },
        {
          en: "Our cousin has run a surf school since five years.",
          pron: "aur KAzın hez ran ı sörf skuul sins fayv yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'five years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "Our cousin has run a surf school for five years.",
          pron: "aur KAzın hez ran ı sörf skuul for fayv yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our cousin opened a surf school five years ago.",
          pron: "aur KAzın OUpınd ı sörf skuul fayv yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek okulun beş yıl önce açıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Our cousin have run a surf school for five years.",
          pron: "aur KAzın hev ran ı sörf skuul for fayv yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our cousin' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for five years') ifade ederken tekil öznelerle 'has + V3 (run - ran - run)' kullanılır.",
      expEN: "Use 'has + V3 (run - ran - run)' with singular subjects and 'for five years' for a business continuing into the present.",
      expUA: "Для справи, що почалася в минулому й триває дотепер ('for five years'), в однині вживається 'has + V3 (run - ran - run)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Yoga Dersleri (Present Perfect - since)",
      tr: "Bayan Carter nisan ayından beri toplum merkezinde yoga öğretiyor.",
      ua: "Па́ні Ка́ртер виклада́є йо́гу в це́нтрі з кві́тня.",
      uaPron: "PAni KARter vıklaDAye YOhy v TSENtri z KVİTnya",
      correctIndex: 4,
      options: [
        {
          en: "Mrs. Carter teaches yoga at the center since April.",
          pron: "Mİsız KAARtır Tİİçız YOUgı et dı SENtır sins EYprıl",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since April' (nisandan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('teaches') kullanılmaz."
        },
        {
          en: "Mrs. Carter has taught yoga at the center for April.",
          pron: "Mİsız KAARtır hez toot YOUgı et dı SENtır for EYprıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'April' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Mrs. Carter started her morning yoga class last April.",
          pron: "Mİsız KAARtır STAARtıd hör MOORning YOUgı kles lest EYprıl",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek derslerin geçen nisan ayında başladığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Mrs. Carter have taught yoga at the center since April.",
          pron: "Mİsız KAARtır hev toot YOUgı et dı SENtır sins EYprıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mrs. Carter' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Mrs. Carter has taught yoga at the center since April.",
          pron: "Mİsız KAARtır hez toot YOUgı et dı SENtır sins EYprıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Eylemin başladığı ayı ('since April') belirtirken tekil öznelerle 'has + V3 (teach - taught - taught) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (teach - taught - taught) + since' with singular subjects when stating the starting month ('since April').",
      expUA: "Коли вказується місяць початку тривалої дії ('since April'), в однині вживається 'has + V3 (teach - taught - taught) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Kürek Kulübü (Present Perfect - How long)",
      tr: "Grace ve Daniel bu nehir kulübünde ne zamandır kürek çekiyorlar?",
      ua: "Як до́вго Грейс та Даніе́ль веслу́ють у цьо́му річково́му клу́бі?",
      uaPron: "yak DOVho hreys ta daniEL vesLUyut u TSYOmu riçkoVOmu KLUbi",
      correctIndex: 1,
      options: [
        {
          en: "How long do Grace and Daniel row at this club?",
          pron: "hau long duu greys end DENyıl rou et dis klab",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... row') kullanılmaz."
        },
        {
          en: "How long have Grace and Daniel rowed at this club?",
          pron: "hau long hev greys end DENyıl roud et dis klab",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long did Grace and Daniel rowed at this club?",
          pron: "hau long did greys end DENyıl roud et dis klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Grace and Daniel join this river rowing club?",
          pron: "ven did greys end DENyıl coyn dis Rİvır ROUing klab",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulübe ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Grace and Daniel rowed at this club?",
          pron: "hau long hez greys end DENyıl roud et dis klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Grace and Daniel' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir spor faaliyetinin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (rowed)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (rowed)' to ask about the duration of an ongoing sport activity.",
      expUA: "Щоб запитати про тривалість занять спортом з підметом у множині, використовується 'How long + have + підмет + V3 (rowed)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Göl Kenarı Kahvaltısı (Past Simple - yesterday)",
      tr: "Dün göl kıyısında sıcak kahve içtik ve taze kruvasan yedik.",
      ua: "Вчо́ра ми пили́ гаря́чу ка́ву та ї́ли круаса́ни бі́ля о́зера.",
      uaPron: "VÇOra mı pıLI haRYAçu KAvu ta Yİlı kruaSAnı Bİlya Ozera",
      correctIndex: 3,
      options: [
        {
          en: "We have had warm coffee and croissants there yesterday.",
          pron: "vii hev hed voorm KAfi end krıSANTS deır YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have had' kullanılamaz; doğrudan V2 ('had') olmalıdır."
        },
        {
          en: "We have had warm coffee by this calm lake twice.",
          pron: "vii hev hed voorm KAfi bay dis kaam leyk tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden göl kıyısında iki kez kahve içme deneyimini anlatan Present Perfect cümlesidir; 'dün' bilgisini vermez."
        },
        {
          en: "We haved warm coffee and croissants by the lake yesterday.",
          pron: "vii hevd voorm KAfi end krıSANTS bay dı leyk YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' düzensiz bir fiildir; 2. hali '-ed' alarak 'haved' değil 'had' olur."
        },
        {
          en: "We had warm coffee and croissants by the lake yesterday.",
          pron: "vii hed voorm KAfi end krıSANTS bay dı leyk YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We have warm coffee and croissants by the lake yesterday.",
          pron: "vii hev voorm KAfi end krıSANTS bay dı leyk YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' geçmiş zamanı gösterdiği için fiil yalın halde ('have') değil 2. halde ('had') olmalıdır."
        }
      ],
      expTR: "'Yesterday' (dün) ile bitmiş geçmiş eylemler anlatılırken düzensiz fiil olan 'have' fiilinin 2. hali ('had') kullanılır.",
      expEN: "With 'yesterday', use the Past Simple (V2: had) of the irregular verb 'have' for completed past actions.",
      expUA: "Зі словом 'yesterday' для завершених у минулому дій вживається друга форма неправильного дієслова 'have' ('had')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Sarı Yağmurluk Alışverişi (Past Simple - Which... did...?)",
      tr: "Elena yeni sarı yağmurluğunu dün hangi mağazadan satın aldı?",
      ua: "У яко́му магази́ні Оле́на вчо́ра купи́ла сві́й жо́втий дощови́к?",
      uaPron: "u yaKOmu mahaZIni oLEna VÇOra kuPIla sviy JOVtıy doşçoVIK",
      correctIndex: 0,
      options: [
        {
          en: "Which store did Elena buy her yellow raincoat from yesterday?",
          pron: "viç stoor did eLEnı bay hör YElou REYNkout fram YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Which store has Elena bought her yellow raincoat from yesterday?",
          pron: "viç stoor hez eLEnı boot hör YElou REYNkout fram YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Which store did Elena bought her yellow raincoat from yesterday?",
          pron: "viç stoor did eLEnı boot hör YElou REYNkout fram YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Elena has just bought a bright yellow raincoat downtown.",
          pron: "eLEnı hez cast boot ı brayt YElou REYNkout daunTAUN",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek yağmurluğun az önce satın alındığını bildiren düz bir Present Perfect cümlesidir; mağaza sorusu değildir."
        },
        {
          en: "Which store Elena bought her yellow raincoat from yesterday?",
          pron: "viç stoor eLEnı boot hör YElou REYNkout fram YEStırdey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "Geçmişteki bitmiş bir alışverişin yerini sorarken ('Which store ... yesterday?') 'Which store + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Which store + did + subject + base verb (buy)' when asking about a completed purchase yesterday.",
      expUA: "Для запитань із 'Which store' про завершену покупку вчора ('yesterday') вживається 'Which store + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Doğum Günü Hediyesi (Present Perfect - sent)",
      tr: "Caleb az önce en yakın arkadaşına doğum günü hediyesi gönderdi.",
      ua: "Ка́леб що́йно надісла́в подару́нок на день наро́дження своє́му дру́гові.",
      uaPron: "KAleb ŞÇOYno nadısLAV podaRUnok na den naRODjennya svoYEmu DRUhovi",
      correctIndex: 2,
      options: [
        {
          en: "Caleb has just sended a birthday gift to his friend.",
          pron: "KEYlıb hez cast SENdıd ı BÖRΘdey gift tu hiz frend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'send' düzensiz bir fiildir; 3. hali '-ed' alarak 'sended' değil 'sent' olur."
        },
        {
          en: "Caleb sent a birthday gift to his friend last week.",
          pron: "KEYlıb sent ı BÖRΘdey gift tu hiz frend lest viik",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek hediyenin geçen hafta gönderildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Caleb has just sent a birthday gift to his friend.",
          pron: "KEYlıb hez cast sent ı BÖRΘdey gift tu hiz frend",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Caleb has just sent a birthday gift yesterday.",
          pron: "KEYlıb hez cast sent ı BÖRΘdey gift YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has sent' ile kullanılamaz."
        },
        {
          en: "Caleb have just sent a birthday gift to his friend.",
          pron: "KEYlıb hev cast sent ı BÖRΘdey gift tu hiz frend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Caleb' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (send - sent - sent)' kullanılır.",
      expEN: "Use 'has + just + V3 (send - sent - sent)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (send - sent - sent)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 21 (SORULAR: 207 - 216 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Açık Hava Kampı (Present Perfect - ever)",
      tr: "Shasha hiç açık havada yıldızların altında uyudu mu?",
      ua: "Ме́йсон коли́-не́будь спав під відкри́тим не́бом під зірка́ми?",
      uaPron: "MEYson koLI NEbud spav pid vidKRItım NEbom pid zirKAmı",
      correctIndex: 1,
      options: [
        {
          en: "Did Shasha ever slept under the stars outdoors?",
          pron: "did MEYsın Evır slept ANdır dı staarz autDOORZ",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra düzensiz fiilin 3. hali ('slept') kullanılmaz; ayrıca hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Has Shasha ever slept under the stars outdoors?",
          pron: "hez MEYsın Evır slept ANdır dı staarz autDOORZ",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Shasha slept under the stars at camp last August.",
          pron: "MEYsın slept ANdır dı staarz et kemp lest OOgıst",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen ağustosta gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Shasha ever slept under the stars outdoors?",
          pron: "hev MEYsın Evır slept ANdır dı staarz autDOORZ",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Shasha' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Shasha never slept under the stars outdoors?",
          pron: "hez MEYsın NEvır slept ANdır dı staarz autDOORZ",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (sleep - slept - slept)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (sleep - slept - slept)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (sleep - slept - slept)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Hazırlığı (Present Perfect - just)",
      tr: "Barista az önce iki fincan taze kahve demledi.",
      ua: "Бари́ста що́йно завари́в дві ча́шки сві́жої ка́ви.",
      uaPron: "baRISta ŞÇOYno zavaRIV dvi ÇAŞkı SVİjoyi KAvı",
      correctIndex: 3,
      options: [
        {
          en: "The barista has just brew two cups of fresh coffee.",
          pron: "dı bıRİİstı hez cast bruu tuu kaps ov freş KAfi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('brew') değil 3. hali ('brewed') kullanılmalıdır."
        },
        {
          en: "The barista brewed two cups of fresh coffee ten minutes ago.",
          pron: "dı bıRİİstı bruud tuu kaps ov freş KAfi ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kahvenin on dakika önce demlendiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The barista has just brewed fresh coffee yesterday morning.",
          pron: "dı bıRİİstı hez cast bruud freş KAfi YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The barista has just brewed two cups of fresh coffee.",
          pron: "dı bıRİİstı hez cast bruud tuu kaps ov freş KAfi",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The barista have just brewed two cups of fresh coffee.",
          pron: "dı bıRİİstı hev cast bruud tuu kaps ov freş KAfi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The barista' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (brewed)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (brewed)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (brewed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Tatil Yolculuğu (Present Perfect - already)",
      tr: "Komşularımız bavullarını arabaya çoktan yüklediler.",
      ua: "На́ші сусі́ди вже заванта́жили свої́ валі́зи в маши́ну.",
      uaPron: "NAşi suSİdı vje zavanTAjılı svoYİ vaLİzı v maŞInu",
      correctIndex: 0,
      options: [
        {
          en: "Our neighbors have already loaded their suitcases into the car.",
          pron: "aur NEYbırz hev oolREdi LOUdıd deır SUUTkeysız İNtu dı kaar",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our neighbors already load their suitcases into the car today.",
          pron: "aur NEYbırz oolREdi loud deır SUUTkeysız İNtu dı kaar tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir yükleme sonucunu anlatmak için Geniş Zaman ('load') değil Present Perfect ('have already loaded') kullanılmalıdır."
        },
        {
          en: "Our neighbors loaded their suitcases into the car last night.",
          pron: "aur NEYbırz LOUdıd deır SUUTkeysız İNtu dı kaar lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek bavulların dün gece yüklendiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "Our neighbors have loaded their suitcases into the car yet.",
          pron: "aur NEYbırz hev LOUdıd deır SUUTkeysız İNtu dı kaar yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Our neighbors has already loaded their suitcases into the car.",
          pron: "aur NEYbırz hez oolREdi LOUdıd deır SUUTkeysız İNtu dı kaar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our neighbors' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (loaded)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (loaded)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (loaded)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Bisiklet Güvenliği (Present Perfect - yet)",
      tr: "Olivia henüz yeni kırmızı bisiklet kaskını denemedi.",
      ua: "Олі́вія ще не примі́ряла свій нови́й черво́ний велосипе́дний шоло́м.",
      uaPron: "oLİviya şçe ne prıMİryala sviy noVIY çerVOnıy velosıPEDnıy şoLOM",
      correctIndex: 4,
      options: [
        {
          en: "Olivia didn't tried her new red bike helmet yet.",
          pron: "ıLİviı Dİdınt trayd hör nyuu red bayk HELmıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Olivia tried her new red bike helmet at the shop yesterday.",
          pron: "ıLİviı trayd hör nyuu red bayk HELmıt et dı şap YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kaskın dün mağazada denendiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Olivia hasn't already tried her new red bike helmet yet.",
          pron: "ıLİviı HEzınt oolREdi trayd hör nyuu red bayk HELmıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Olivia haven't tried her new red bike helmet yet.",
          pron: "ıLİviı HEvınt trayd hör nyuu red bayk HELmıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Olivia' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        },
        {
          en: "Olivia hasn't tried her new red bike helmet yet.",
          pron: "ıLİviı HEzınt trayd hör nyuu red bayk HELmıt yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (tried) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (tried) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (tried) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Yüzme Sporu (Present Perfect - for)",
      tr: "Erkek kardeşim sekiz yıldır yerel kulüpte yüzüyor.",
      ua: "Мій брат пла́ває в місце́вому клу́бі вже ві́сім ро́ків.",
      uaPron: "miy brat PLAvaye v misTSEvomu KLUbi vje Vİsim ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My brother swims at the local club for eight years.",
          pron: "may BRAdır svimz et dı LOUkıl klab for eyt yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for eight years' (sekiz yıldır) geçmişten bugüne süren bir spor faaliyetini anlatır; Geniş Zaman ('swims') kullanılmaz."
        },
        {
          en: "My brother has swum at the local club since eight years.",
          pron: "may BRAdır hez svam et dı LOUkıl klab sins eyt yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eight years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My brother has swum at the local club for eight years.",
          pron: "may BRAdır hez svam et dı LOUkıl klab for eyt yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My brother joined the local swimming club eight years ago.",
          pron: "may BRAdır coynd dı LOUkıl SVİming klab eyt yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulübe katılma anının sekiz yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My brother have swum at the local club for eight years.",
          pron: "may BRAdır hev svam et dı LOUkıl klab for eyt yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My brother' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for eight years') ifade ederken düzensiz fiilin 3. haliyle 'has + V3 (swim - swam - swum)' kullanılır.",
      expEN: "Use 'has + V3 (swim - swam - swum)' with singular subjects and 'for eight years' for an ongoing activity.",
      expUA: "Для діяльності, що почалася в минулому й триває дотепер ('for eight years'), в однині вживається 'has + V3 (swim - swam - swum)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Saati Bildirme - Halk Pazarı (Present Perfect - since)",
      tr: "Halk pazarı sabah saat yediden beri taze meyve satıyor.",
      ua: "Міськи́й ри́нок продає́ сві́жі фру́кти з сьо́мої годи́ни ра́нку.",
      uaPron: "misKIY RInok prodaYE SVİji FRUKtı z SYOmovi hoDInı RANku",
      correctIndex: 1,
      options: [
        {
          en: "The public market sells fresh fruit since seven o'clock.",
          pron: "dı PABlik MAARkıt selz freş fruut sins SEvın ıKLAK",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since seven o'clock' (saat yediden beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('sells') kullanılmaz."
        },
        {
          en: "The public market has sold fresh fruit since seven o'clock.",
          pron: "dı PABlik MAARkıt hez sould freş fruut sins SEvın ıKLAK",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The public market has sold fresh fruit for seven o'clock.",
          pron: "dı PABlik MAARkıt hez sould freş fruut for SEvın ıKLAK",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'seven o'clock' belirli bir başlangıç saatidir; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "The public market opened at seven o'clock this morning.",
          pron: "dı PABlik MAARkıt OUpınd et SEvın ıKLAK dis MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek pazarın sabah saat yedide açıldığını bildiren bitmiş bir Past Simple cümlesidir; satış sürecini vermez."
        },
        {
          en: "The public market have sold fresh fruit since seven o'clock.",
          pron: "dı PABlik MAARkıt hev sould freş fruut sins SEvın ıKLAK",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The public market' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı saati ('since seven o'clock') belirtirken tekil öznelerle 'has + V3 (sell - sold - sold) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (sell - sold - sold) + since' with singular subjects when stating the exact starting hour ('since seven o'clock').",
      expUA: "Коли вказується точна година початку тривалої дії ('since seven o'clock'), в однині вживається 'has + V3 (sell - sold - sold) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Kasaba Yaşamı (Present Perfect - How long)",
      tr: "Hannah ve Liam bu şirin kasabada ne zamandır yaşıyorlar?",
      ua: "Як до́вго Ха́нна та Ліа́м живу́ть у цьо́му ми́лому місте́чку?",
      uaPron: "yak DOVho HANna ta liAM jıVUT u TSYOmu MIlomu misTEÇku",
      correctIndex: 4,
      options: [
        {
          en: "How long do Hannah and Liam live in this town?",
          pron: "hau long duu HEnı end Lİİım liv in dis taun",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "İkametin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... live') kullanılmaz."
        },
        {
          en: "How long did Hannah and Liam lived in this town?",
          pron: "hau long did HEnı end Lİİım livd in dis taun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden ikamet süresi 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Hannah and Liam move to this coastal town?",
          pron: "ven did HEnı end Lİİım muuv tu dis KOUstıl taun",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kasabaya ne zaman taşındıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Hannah and Liam lived in this town?",
          pron: "hau long hez HEnı end Lİİım livd in dis taun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Hannah and Liam' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "How long have Hannah and Liam lived in this town?",
          pron: "hau long hev HEnı end Lİİım livd in dis taun",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Devam eden bir ikamet süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (lived)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (lived)' to ask about the duration of current residence.",
      expUA: "Щоб запитати про тривалість проживання з підметом у множині, використовується 'How long + have + підмет + V3 (lived)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Park Oyunu (Past Simple - yesterday)",
      tr: "Dün arkadaşlarımızla parkta renkli bir frizbi oynadık.",
      ua: "Вчо́ра ми гра́ли у фри́збі з на́шими дру́зями в па́рку.",
      uaPron: "VÇOra mı HRAlı u FRİZbi z NAşımı DRUzyamı v PARku",
      correctIndex: 0,
      options: [
        {
          en: "We played frisbee with our friends in the park yesterday.",
          pron: "vii pleyd FRİZbii vid aur frendz in dı paark YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We have played frisbee with our friends in the park yesterday.",
          pron: "vii hev pleyd FRİZbii vid aur frendz in dı paark YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have played' kullanılamaz; doğrudan V2 ('played') olmalıdır."
        },
        {
          en: "We have played frisbee in this sunny park many times.",
          pron: "vii hev pleyd FRİZbii in dis SAni paark MEni taymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden parkta birçok kez frizbi oynama deneyimini anlatan Present Perfect cümlesidir; 'dün' bilgisini vermez."
        },
        {
          en: "We did played frisbee with our friends in the park yesterday.",
          pron: "vii did pleyd FRİZbii vid aur frendz in dı paark YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('played') kullanılır."
        },
        {
          en: "We play frisbee with our friends in the park yesterday.",
          pron: "vii pley FRİZbii vid aur frendz in dı paark YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' geçmiş zamanı gösterdiği için fiil yalın halde ('play') değil 2. halde ('played') olmalıdır."
        }
      ],
      expTR: "'Yesterday' (dün) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: played) kullanılır.",
      expEN: "Always use the Past Simple (V2: played) with specific past time expressions like 'yesterday'.",
      expUA: "З точними вказівниками минулого часу, такими як 'yesterday', завжди вживається Past Simple (V2: played)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Spor Ayakkabı Alışverişi (Past Simple - When did...?)",
      tr: "Nora yeni pembe koşu ayakkabılarını ne zaman satın aldı?",
      ua: "Коли́ Но́ра купи́ла свої́ нові́ роже́ві бігові́ кросі́вки?",
      uaPron: "koLI NOra kuPIla svoYİ noVİ roJEvi bihoVİ kroSİVkı",
      correctIndex: 3,
      options: [
        {
          en: "When has Nora bought her new pink running shoes?",
          pron: "ven hez NOOrı boot hör nyuu pingk RAning şuuz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "When did Nora bought her new pink running shoes?",
          pron: "ven did NOOrı boot hör nyuu pingk RAning şuuz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Nora has already bought new pink running shoes.",
          pron: "NOOrı hez oolREdi boot nyuu pingk RAning şuuz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek ayakkabıların çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When did Nora buy her new pink running shoes?",
          pron: "ven did NOOrı bay hör nyuu pingk RAning şuuz",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When Nora bought her new pink running shoes?",
          pron: "ven NOOrı boot hör nyuu pingk RAning şuuz",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin satın alma zamanı sorulurken 'When + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (buy)' when asking about a specific past purchase time.",
      expUA: "Для запитань із 'When' про точний час покупки в минулому вживається 'When + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul Gezisi Kararı (Present Perfect - chosen)",
      tr: "Öğrenciler az önce okul gezisi için hayvanat bahçesini seçtiler.",
      ua: "У́чні що́йно обра́ли зоопа́рк для шкільно́ї екску́рсії.",
      uaPron: "UÇni ŞÇOYno obRAlı zooPARK dlya şkilNOyi eksKURsiyi",
      correctIndex: 2,
      options: [
        {
          en: "The students have just chose the zoo for their trip.",
          pron: "dı STUUdınts hev cast çouz dı zuu for deır trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('chose') değil 3. hali ('chosen') kullanılmalıdır."
        },
        {
          en: "The students chose the city zoo for their trip last week.",
          pron: "dı STUUdınts çouz dı Sİti zuu for deır trip lest viik",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek hayvanat bahçesinin geçen hafta seçildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The students have just chosen the zoo for their trip.",
          pron: "dı STUUdınts hev cast ÇOUzın dı zuu for deır trip",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The students have just chosen the zoo yesterday.",
          pron: "dı STUUdınts hev cast ÇOUzın dı zuu YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have chosen' ile kullanılamaz."
        },
        {
          en: "The students has just chosen the zoo for their trip.",
          pron: "dı STUUdınts hez cast ÇOUzın dı zuu for deır trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The students' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken çoğul öznelerle 'have + just + V3 (choose - chose - chosen)' kullanılır.",
      expEN: "Use 'have + just + V3 (choose - chose - chosen)' with plural subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом у множині вживається 'have + just + V3 (choose - chose - chosen)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 22 (SORULAR: 217 - 226 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Akvaryum ve Deniz Canlıları (Present Perfect - ever)",
      tr: "Daniel hiç büyük bir deniz akvaryumunu ziyaret etti mi?",
      ua: "Даніе́ль коли́-не́будь відві́дував вели́кий морськи́й аква́ріум?",
      uaPron: "daniEL koLI NEbud vidVİduvav veLIkıy morsKIY akVArium",
      correctIndex: 3,
      options: [
        {
          en: "Did Daniel ever visited a large marine aquarium?",
          pron: "did DENyıl Evır Vİzıtıd ı laarc mıRİİN ıKVEriım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Daniel visited a large marine aquarium last July.",
          pron: "DENyıl Vİzıtıd ı laarc mıRİİN ıKVEriım lest cuLAY",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen temmuzda gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Daniel ever visited a large marine aquarium?",
          pron: "hev DENyıl Evır Vİzıtıd ı laarc mıRİİN ıKVEriım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Daniel' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Daniel ever visited a large marine aquarium?",
          pron: "hez DENyıl Evır Vİzıtıd ı laarc mıRİİN ıKVEriım",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has Daniel never visited a large marine aquarium?",
          pron: "hez DENyıl NEvır Vİzıtıd ı laarc mıRİİN ıKVEriım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (visited)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (visited)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (visited)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Hazırlığı (Present Perfect - just)",
      tr: "Fırıncı az önce tepsiye sıcak tarçınlı çörekler dizdi.",
      ua: "Пе́кар що́йно ви́клав те́плі бу́лочки з кори́цею на де́ко.",
      uaPron: "PEkar ŞÇOYno VIklav TEPli BUloçkı z koRItseyu na DEko",
      correctIndex: 0,
      options: [
        {
          en: "The baker has just placed warm cinnamon rolls on the tray.",
          pron: "dı BEYkır hez cast pleyst voorm Sİnımun roulz on dı trey",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The baker has just place warm cinnamon rolls on the tray.",
          pron: "dı BEYkır hez cast pleys voorm Sİnımun roulz on dı trey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('place') değil 3. hali ('placed') kullanılmalıdır."
        },
        {
          en: "The baker placed warm cinnamon rolls on the tray ten minutes ago.",
          pron: "dı BEYkır pleyst voorm Sİnımun roulz on dı trey ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek çöreklerin on dakika önce dizildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The baker has just placed warm cinnamon rolls yesterday.",
          pron: "dı BEYkır hez cast pleyst voorm Sİnımun roulz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The baker have just placed warm cinnamon rolls on the tray.",
          pron: "dı BEYkır hev cast pleyst voorm Sİnımun roulz on dı trey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The baker' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (placed)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (placed)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (placed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Müzik Etkinliği (Present Perfect - already)",
      tr: "Yolcular feribot biletlerini telefonlarına çoktan indirdiler.",
      ua: "Пасажи́ри вже заванта́жили квитки́ на поро́м на свої́ телефо́ни.",
      uaPron: "pasaJIrı vje zavanTAjılı kvıtKI na poROM na svoYİ teleFOnı",
      correctIndex: 4,
      options: [
        {
          en: "The passengers already download their ferry tickets today.",
          pron: "dı PEsıncırz oolREdi DAUNloud deır FEri Tİkıts tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir indirme sonucunu anlatmak için Geniş Zaman ('download') değil Present Perfect ('have already downloaded') kullanılmalıdır."
        },
        {
          en: "The passengers downloaded their ferry tickets last night.",
          pron: "dı PEsıncırz DAUNloudıd deır FEri Tİkıts lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek biletlerin dün gece indirildiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The passengers have downloaded their ferry tickets yet.",
          pron: "dı PEsıncırz hev DAUNloudıd deır FEri Tİkıts yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The passengers has already downloaded their ferry tickets.",
          pron: "dı PEsıncırz hez oolREdi DAUNloudıd deır FEri Tİkıts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The passengers have already downloaded their ferry tickets.",
          pron: "dı PEsıncırz hev oolREdi DAUNloudıd deır FEri Tİkıts",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (downloaded)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (downloaded)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (downloaded)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Kitap Kulübü (Present Perfect - yet)",
      tr: "Clara henüz yeni macera romanını bitirmedi.",
      ua: "Кла́ра ще не дочита́ла свій нови́й приго́дницький рома́н.",
      uaPron: "KLAra şçe ne doçıTAla sviy noVIY prıHODnıtskıy roMAN",
      correctIndex: 1,
      options: [
        {
          en: "Clara didn't finished her new adventure novel yet.",
          pron: "KLErı Dİdınt Fİnişt hör nyuu ıdVENçır NAvıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Clara hasn't finished her new adventure novel yet.",
          pron: "KLErı HEzınt Fİnişt hör nyuu ıdVENçır NAvıl yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Clara finished her new adventure novel two days ago.",
          pron: "KLErı Fİnişt hör nyuu ıdVENçır NAvıl tuu deyz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek romanın iki gün önce bitirildiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Clara hasn't already finished her new adventure novel yet.",
          pron: "KLErı HEzınt oolREdi Fİnişt hör nyuu ıdVENçır NAvıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Clara haven't finished her new adventure novel yet.",
          pron: "KLErı HEvınt Fİnişt hör nyuu ıdVENçır NAvıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (finished) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (finished) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (finished) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Gönüllü Öğretmenlik (Present Perfect - for)",
      tr: "Halam dört yıldır toplum merkezinde gönüllü ders veriyor.",
      ua: "Моя́ ті́тка виклада́є на волонте́рських заса́дах у це́нтрі вже чоти́ри ро́ки.",
      uaPron: "moYA TİTka vıklaDAye na volonTERskıh zaSAdah u TSENtri vje çoTIrı ROkı",
      correctIndex: 2,
      options: [
        {
          en: "My aunt volunteers at the community center for four years.",
          pron: "may ent valınTİİRZ et dı kıMYUUnıti SENtır for foor yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for four years' (dört yıldır) geçmişten bugüne süren bir gönüllülüğü anlatır; Geniş Zaman ('volunteers') kullanılmaz."
        },
        {
          en: "My aunt has volunteered at the community center since four years.",
          pron: "may ent hez valınTİİRD et dı kıMYUUnıti SENtır sins foor yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'four years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My aunt has volunteered at the community center for four years.",
          pron: "may ent hez valınTİİRD et dı kıMYUUnıti SENtır for foor yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My aunt started volunteering at the center four years ago.",
          pron: "may ent STAARtıd valınTİİring et dı SENtır foor yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek gönüllülüğe başlama anının dört yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My aunt have volunteered at the community center for four years.",
          pron: "may ent hev valınTİİRD et dı kıMYUUnıti SENtır for foor yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My aunt' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for four years') ifade ederken tekil öznelerle 'has + V3 (volunteered)' kullanılır.",
      expEN: "Use 'has + V3 (volunteered)' with singular subjects and 'for four years' for an activity continuing into the present.",
      expUA: "Для діяльності, що почалася в минулому й триває дотепер ('for four years'), в однині вживається 'has + V3 (volunteered)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Günü Bildirme - Kütüphane Çalışması (Present Perfect - since)",
      tr: "Oliver pazartesi gününden beri tarih sınavına hazırlanıyor.",
      ua: "Оліве́р готу́ється до і́спиту з істо́рії з понеді́лка.",
      uaPron: "oliVER hoTUyetsya do İSpıtu z isTOriyi z poneDİLka",
      correctIndex: 4,
      options: [
        {
          en: "Oliver studies for his history exam since Monday.",
          pron: "ALıvır STAdiz for hiz HİStıri igZEM sins MANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since Monday' (pazartesiden beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('studies') kullanılmaz."
        },
        {
          en: "Oliver has studied for his history exam for Monday.",
          pron: "ALıvır hez STAdid for hiz HİStıri igZEM for MANdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Monday' belirli bir başlangıç günüdür; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Oliver passed his difficult history exam last Monday.",
          pron: "ALıvır pest hiz Dİfıkılt HİStıri igZEM lest MANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek sınavın geçen pazartesi geçildiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Oliver have studied for his history exam since Monday.",
          pron: "ALıvır hev STAdid for hiz HİStıri igZEM sins MANdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Oliver' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Oliver has studied for his history exam since Monday.",
          pron: "ALıvır hez STAdid for hiz HİStıri igZEM sins MANdey",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Eylemin başladığı günü ('since Monday') belirtirken tekil öznelerle 'has + V3 (studied) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (studied) + since' with singular subjects when stating the starting day ('since Monday').",
      expUA: "Коли вказується день початку тривалої дії ('since Monday'), в однині вживається 'has + V3 (studied) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Gönüllü Ekip (Present Perfect - How long)",
      tr: "Ethan ve Sophia ne zamandır bu gençlik orkestrasında çalıyorlar?",
      ua: "Як до́вго І́тан та Софі́я гра́ють у цьо́му молоді́жному орке́стрі?",
      uaPron: "yak DOVho İtan ta soFİya HRAyut u TSYOmu moloDİJnomu orKEStri",
      correctIndex: 1,
      options: [
        {
          en: "How long do Ethan and Sophia play in this youth orchestra?",
          pron: "hau long duu İİθın end souFİİa pley in dis yuuθ OORkıstrı",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... play') kullanılmaz."
        },
        {
          en: "How long have Ethan and Sophia played in this youth orchestra?",
          pron: "hau long hev İİθın end souFİİa pleyd in dis yuuθ OORkıstrı",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long did Ethan and Sophia played in this youth orchestra?",
          pron: "hau long did İİθın end souFİİa pleyd in dis yuuθ OORkıstrı",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Ethan and Sophia join this youth orchestra?",
          pron: "ven did İİθın end souFİİa coyn dis yuuθ OORkıstrı",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek orkestraya ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Ethan and Sophia played in this youth orchestra?",
          pron: "hau long hez İİθın end souFİİa pleyd in dis yuuθ OORkıstrı",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ethan and Sophia' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir müzik faaliyetinin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (played)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (played)' to ask about the duration of an ongoing musical activity.",
      expUA: "Щоб запитати про тривалість участі в оркестрі з підметом у множині, використовується 'How long + have + підмет + V3 (played)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Akşam Sineması (Past Simple - last night)",
      tr: "Dün gece şehir sinemasında heyecanlı bir macera filmi izledik.",
      ua: "Мину́лої но́чі ми диви́лися захо́плюючий приго́дницький фільм у кінотеа́трі.",
      uaPron: "mıNUloyi NOçi mı dıVIlısya zaHOplyuyuçıy prıHODnıtskıy film u kinoteATri",
      correctIndex: 3,
      options: [
        {
          en: "We have watched an exciting adventure movie last night.",
          pron: "vii hev vaçt en ikSAYting ıdVENçır MUUvi lest nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last night' (dün gece) kesin geçmiş zaman zarfı olduğu için 'have watched' kullanılamaz; doğrudan V2 ('watched') olmalıdır."
        },
        {
          en: "We have watched that exciting adventure movie twice.",
          pron: "vii hev vaçt det ikSAYting ıdVENçır MUUvi tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden filmi iki kez izleme deneyimini anlatan Present Perfect cümlesidir; 'dün gece' bilgisini vermez."
        },
        {
          en: "We did watched an exciting adventure movie last night.",
          pron: "vii did vaçt en ikSAYting ıdVENçır MUUvi lest nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('watched') kullanılır."
        },
        {
          en: "We watched an exciting adventure movie at the cinema last night.",
          pron: "vii vaçt en ikSAYting ıdVENçır MUUvi et dı Sİnımı lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We watch an exciting adventure movie at the cinema last night.",
          pron: "vii vaç en ikSAYting ıdVENçır MUUvi et dı Sİnımı lest nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last night' geçmiş zamanı gösterdiği için fiil yalın halde ('watch') değil 2. halde ('watched') olmalıdır."
        }
      ],
      expTR: "'Last night' (dün gece) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: watched) kullanılır.",
      expEN: "Always use the Past Simple (V2: watched) with specific past time expressions like 'last night'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last night', завжди вживається Past Simple (V2: watched)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Tren Biletleri (Past Simple - When did...?)",
      tr: "Yolcular ekspres tren biletlerini istasyondan ne zaman aldılar?",
      ua: "Коли́ пасажи́ри купи́ли квитки́ на експре́с-по́їзд на вокза́лі?",
      uaPron: "koLI pasaJIrı kuPIlı kvıtKI na eksPRES-POyizd na vokZAli",
      correctIndex: 0,
      options: [
        {
          en: "When did the passengers buy their express train tickets?",
          pron: "ven did dı PEsıncırz bay deır iksPRES treyn Tİkıts",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When have the passengers bought their express train tickets?",
          pron: "ven hev dı PEsıncırz boot deır iksPRES treyn Tİkıts",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('have ... bought') kullanılmaz."
        },
        {
          en: "When did the passengers bought their express train tickets?",
          pron: "ven did dı PEsıncırz boot deır iksPRES treyn Tİkıts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "The passengers have already bought their express train tickets.",
          pron: "dı PEsıncırz hev oolREdi boot deır iksPRES treyn Tİkıts",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek biletlerin çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When the passengers bought their express train tickets?",
          pron: "ven dı PEsıncırz boot deır iksPRES treyn Tİkıts",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin satın alma zamanı sorulurken 'When + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (buy)' when asking about a specific past purchase time.",
      expUA: "Для запитань із 'When' про точний час покупки в минулому вживається 'When + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Sanat Dersi (Present Perfect - drawn)",
      tr: "Lucas az önce defterine renkli bir sıcak hava balonu çizdi.",
      ua: "Лу́кас що́йно намалюва́в яскра́ву пові́тряну ку́лю у своє́му зо́шиті.",
      uaPron: "LUkas ŞÇOYno namalyuVAV yasKRAvu poVİTryanu KUlyu u svoYEmu ZOşıti",
      correctIndex: 2,
      options: [
        {
          en: "Lucas has just drew a colorful hot air balloon.",
          pron: "LUUkıs hez cast druu ı KAlırfıl hat eır bıLUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('drew') değil 3. hali ('drawn') kullanılmalıdır."
        },
        {
          en: "Lucas drew a colorful hot air balloon in class yesterday.",
          pron: "LUUkıs druu ı KAlırfıl hat eır bıLUUN in kles YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek çizimin dün derste yapıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Lucas has just drawn a colorful hot air balloon.",
          pron: "LUUkıs hez cast droon ı KAlırfıl hat eır bıLUUN",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Lucas has just drawn a hot air balloon yesterday.",
          pron: "LUUkıs hez cast droon ı hat eır bıLUUN YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has drawn' ile kullanılamaz."
        },
        {
          en: "Lucas have just drawn a colorful hot air balloon.",
          pron: "LUUkıs hev cast droon ı KAlırfıl hat eır bıLUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Lucas' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (draw - drew - drawn)' kullanılır.",
      expEN: "Use 'has + just + V3 (draw - drew - drawn)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (draw - drew - drawn)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 23 (SORULAR: 227 - 236 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Ev Yapımı Hamur İşi (Present Perfect - ever)",
      tr: "Amelia hiç evde taze yaban mersinli kek pişirdi mi?",
      ua: "Аме́лія коли́-не́будь пекла́ вдо́ма сві́жі чорни́чні ма́фіни?",
      uaPron: "aMEliya koLI NEbud pekLA VDOma SVİji çorNIÇni MAfinı",
      correctIndex: 2,
      options: [
        {
          en: "Did Amelia ever baked fresh blueberry muffins at home?",
          pron: "did ıMİİlyı Evır beykt freş BLUUberi MAfınz et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Amelia baked fresh blueberry muffins at home last Sunday.",
          pron: "ıMİİlyı beykt freş BLUUberi MAfınz et houm lest SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen pazar gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has Amelia ever baked fresh blueberry muffins at home?",
          pron: "hez ıMİİlyı Evır beykt freş BLUUberi MAfınz et houm",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Have Amelia ever baked fresh blueberry muffins at home?",
          pron: "hev ıMİİlyı Evır beykt freş BLUUberi MAfınz et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Amelia' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Amelia never baked fresh blueberry muffins at home?",
          pron: "hez ıMİİlyı NEvır beykt freş BLUUberi MAfınz et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (baked)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (baked)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (baked)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Bahçe Düzenlemesi (Present Perfect - just)",
      tr: "Bahçıvan az önce bahçe kapısının yanına sarı laleler dikti.",
      ua: "Садівни́к що́йно посади́в жо́вті тюльпа́ни бі́ля воро́т.",
      uaPron: "sadivNIK ŞÇOYno posaDIV JOVti tyulPAnı Bİlya voROT",
      correctIndex: 0,
      options: [
        {
          en: "The gardener has just planted yellow tulips by the gate.",
          pron: "dı GAARdınır hez cast PLENtıd YElou TUUlips bay dı geyt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The gardener has just plant yellow tulips by the gate.",
          pron: "dı GAARdınır hez cast plent YElou TUUlips bay dı geyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('plant') değil 3. hali ('planted') kullanılmalıdır."
        },
        {
          en: "The gardener planted yellow tulips by the gate yesterday morning.",
          pron: "dı GAARdınır PLENtıd YElou TUUlips bay dı geyt YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek lalelerin dün sabah dikildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The gardener has just planted yellow tulips yesterday.",
          pron: "dı GAARdınır hez cast PLENtıd YElou TUUlips YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The gardener have just planted yellow tulips by the gate.",
          pron: "dı GAARdınır hev cast PLENtıd YElou TUUlips bay dı geyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The gardener' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (planted)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (planted)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (planted)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Kış Tatili Hazırlığı (Present Perfect - already)",
      tr: "Kuzenlerimiz kalın kışlık paltolarını çoktan bavullarına koydular.",
      ua: "На́ші двою́рідні брати́ вже спакува́ли свої́ те́плі зимо́ві па́льта.",
      uaPron: "NAşi dvoYUridni braTI vje spakuVAlı svoYİ TEPli zıMOvi PALta",
      correctIndex: 4,
      options: [
        {
          en: "Our cousins already pack their warm winter coats today.",
          pron: "aur KAzınz oolREdi pek deır voorm VİNtır kouts tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir hazırlık sonucunu anlatmak için Geniş Zaman ('pack') değil Present Perfect ('have already packed') kullanılmalıdır."
        },
        {
          en: "Our cousins packed their warm winter coats last night.",
          pron: "aur KAzınz pekt deır voorm VİNtır kouts lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek paltoların dün gece yerleştirildiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "Our cousins have packed their warm winter coats yet.",
          pron: "aur KAzınz hev pekt deır voorm VİNtır kouts yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Our cousins has already packed their warm winter coats.",
          pron: "aur KAzınz hez oolREdi pekt deır voorm VİNtır kouts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our cousins' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Our cousins have already packed their warm winter coats.",
          pron: "aur KAzınz hev oolREdi pekt deır voorm VİNtır kouts",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (packed)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (packed)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (packed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Futbol Antrenmanı (Present Perfect - yet)",
      tr: "Henry henüz çamurlu futbol kramponlarını yıkamadı.",
      ua: "Ге́нрі ще не поми́в свої́ брудні́ футбо́льні бу́тси.",
      uaPron: "HENri şçe ne poMIV svoYİ brudNİ futBOLni BUTsı",
      correctIndex: 1,
      options: [
        {
          en: "Henry didn't washed his muddy soccer cleats yet.",
          pron: "HENri Dİdınt vaşt hiz MAdi SAkır kliits yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Henry hasn't washed his muddy soccer cleats yet.",
          pron: "HENri HEzınt vaşt hiz MAdi SAkır kliits yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Henry washed his muddy soccer cleats after the match yesterday.",
          pron: "HENri vaşt hiz MAdi SAkır kliits AFtır dı meç YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kramponların dün maçtan sonra yıkandığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Henry hasn't already washed his muddy soccer cleats yet.",
          pron: "HENri HEzınt oolREdi vaşt hiz MAdi SAkır kliits yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Henry haven't washed his muddy soccer cleats yet.",
          pron: "HENri HEvınt vaşt hiz MAdi SAkır kliits yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Henry' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (washed) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (washed) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (washed) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Mahalle Esnafı (Present Perfect - for)",
      tr: "Amcam dokuz yıldır küçük bir hırdavat dükkanının sahibi.",
      ua: "Мій дя́дько володі́є неве́ликим господарським магази́ном уже́ де́в'ять ро́ків.",
      uaPron: "miy DYADko voloDİye neVElıkım hospoDARskım mahaZInom uJE DEvyat ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "My uncle owns a small hardware store for nine years.",
          pron: "may ANkıl ounz ı smool HAARDveır stoor for nayn yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for nine years' (dokuz yıldır) geçmişten bugüne süren bir sahipliği anlatır; Geniş Zaman ('owns') kullanılmaz."
        },
        {
          en: "My uncle has owned a small hardware store since nine years.",
          pron: "may ANkıl hez ound ı smool HAARDveır stoor sins nayn yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'nine years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My uncle bought a small hardware store nine years ago.",
          pron: "may ANkıl boot ı smool HAARDveır stoor nayn yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dükkanın dokuz yıl önce satın alındığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My uncle has owned a small hardware store for nine years.",
          pron: "may ANkıl hez ound ı smool HAARDveır stoor for nayn yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My uncle have owned a small hardware store for nine years.",
          pron: "may ANkıl hev ound ı smool HAARDveır stoor for nayn yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My uncle' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam sahiplik sürelerini ('for nine years') ifade ederken tekil öznelerle 'has + V3 (owned)' kullanılır.",
      expEN: "Use 'has + V3 (owned)' with singular subjects and 'for nine years' for ownership continuing into the present.",
      expUA: "Для володіння, що почалося в минулому й триває дотепер ('for nine years'), в однині вживається 'has + V3 (owned)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Okul Müzik Grubu (Present Perfect - since)",
      tr: "Zoe ekim ayından beri okulda yan flüt çalışıyor.",
      ua: "Зо́ї гра́є на фле́йті в шко́лі з жо́втня.",
      uaPron: "ZOyi HRAye na FLEYti v ŞKOli z JOVtnya",
      correctIndex: 0,
      options: [
        {
          en: "Zoe has practiced the flute at school since October.",
          pron: "ZOUi hez PREKtıst dı fluut et skuul sins akTOUbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Zoe practices the flute at school since October.",
          pron: "ZOUi PREKtısız dı fluut et skuul sins akTOUbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since October' (ekimden beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('practices') kullanılmaz."
        },
        {
          en: "Zoe has practiced the flute at school for October.",
          pron: "ZOUi hez PREKtıst dı fluut et skuul for akTOUbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'October' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Zoe started her school flute lessons last October.",
          pron: "ZOUi STAARtıd hör skuul fluut LEsınz lest akTOUbır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek flüt derslerinin geçen ekim ayında başladığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Zoe have practiced the flute at school since October.",
          pron: "ZOUi hev PREKtıst dı fluut et skuul sins akTOUbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Zoe' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since October') belirtirken tekil öznelerle 'has + V3 (practiced) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (practiced) + since' with singular subjects when stating the starting month ('since October').",
      expUA: "Коли вказується місяць початку тривалої дії ('since October'), в однині вживається 'has + V3 (practiced) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Çalışma Ortamı (Present Perfect - How long)",
      tr: "Liam ve Ella bu güneşli ofisi ne zamandır paylaşıyorlar?",
      ua: "Як до́вго Ліа́м та Е́лла ді́лять цей со́нячний о́фіс?",
      uaPron: "yak DOVho liAM ta ELla Dİlyat tsey SOnyaçnıy Ofis",
      correctIndex: 2,
      options: [
        {
          en: "How long do Liam and Ella share this sunny office?",
          pron: "hau long duu Lİİım end ELı şeır dis SAni Ofıs",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Paylaşım süresinin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... share') kullanılmaz."
        },
        {
          en: "How long did Liam and Ella shared this sunny office?",
          pron: "hau long did Lİİım end ELı şeırd dis SAni Ofıs",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "How long have Liam and Ella shared this sunny office?",
          pron: "hau long hev Lİİım end ELı şeırd dis SAni Ofıs",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "When did Liam and Ella move into this sunny office?",
          pron: "ven did Lİİım end ELı muuv İNtu dis SAni Ofıs",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek ofise ne zaman taşındıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Liam and Ella shared this sunny office?",
          pron: "hau long hez Lİİım end ELı şeırd dis SAni Ofıs",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Liam and Ella' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir çalışma düzeninin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (shared)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (shared)' to ask about the duration of an ongoing arrangement.",
      expUA: "Щоб запитати про тривалість спільного користування офісом у множині, використовується 'How long + have + підмет + V3 (shared)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Göl Sporları (Past Simple - last Sunday)",
      tr: "Geçen pazar günü gölde iki tane mavi kano kiraladık.",
      ua: "Мину́лої неді́лі ми орендува́ли два си́ні кая́ки на о́зері.",
      uaPron: "mıNUloyi neDİli mı orenduVAlı dva Sİni kaYAkı na Ozeri",
      correctIndex: 4,
      options: [
        {
          en: "We have rented two blue kayaks at the lake last Sunday.",
          pron: "vii hev RENtıd tuu bluu KAYeks et dı leyk lest SANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Sunday' (geçen pazar) kesin geçmiş zaman zarfı olduğu için 'have rented' kullanılamaz; doğrudan V2 ('rented') olmalıdır."
        },
        {
          en: "We have rented blue kayaks at this calm lake twice.",
          pron: "vii hev RENtıd bluu KAYeks et dis kaam leyk tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden gölde iki kez kano kiralama deneyimini anlatan Present Perfect cümlesidir; 'geçen pazar' bilgisini vermez."
        },
        {
          en: "We did rented two blue kayaks at the lake last Sunday.",
          pron: "vii did RENtıd tuu bluu KAYeks et dı leyk lest SANdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('rented') kullanılır."
        },
        {
          en: "We rent two blue kayaks at the lake last Sunday.",
          pron: "vii rent tuu bluu KAYeks et dı leyk lest SANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Sunday' geçmiş zamanı gösterdiği için fiil yalın halde ('rent') değil 2. halde ('rented') olmalıdır."
        },
        {
          en: "We rented two blue kayaks at the lake last Sunday.",
          pron: "vii RENtıd tuu bluu KAYeks et dı leyk lest SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Last Sunday' (geçen pazar) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: rented) kullanılır.",
      expEN: "Always use the Past Simple (V2: rented) with specific past time expressions like 'last Sunday'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last Sunday', завжди вживається Past Simple (V2: rented)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Yeni Sırt Çantası (Past Simple - When did...?)",
      tr: "Arthur yeni deri sırt çantasını ne zaman satın aldı?",
      ua: "Коли́ А́ртур купи́в свій нови́й шкіря́ний рюкза́к?",
      uaPron: "koLI ARtur kuPIV sviy noVIY şkirYAnıy ryukZAK",
      correctIndex: 1,
      options: [
        {
          en: "When has Arthur bought his new leather backpack?",
          pron: "ven hez AARθır boot hiz nyuu LEdır BEKpek",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "When did Arthur buy his new leather backpack?",
          pron: "ven did AARθır bay hiz nyuu LEdır BEKpek",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Arthur bought his new leather backpack?",
          pron: "ven did AARθır boot hiz nyuu LEdır BEKpek",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Arthur has already bought a new leather backpack.",
          pron: "AARθır hez oolREdi boot ı nyuu LEdır BEKpek",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek çantanın çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Arthur bought his new leather backpack?",
          pron: "ven AARθır boot hiz nyuu LEdır BEKpek",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin satın alma zamanı sorulurken 'When + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (buy)' when asking about a specific past purchase time.",
      expUA: "Для запитань із 'When' про точний час покупки в минулому вживається 'When + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Teşekkür Notu (Present Perfect - written)",
      tr: "Sophia az önce teyzesine kısa bir teşekkür notu yazdı.",
      ua: "Софі́я що́йно написа́ла коро́тку запи́ску з подя́кою свої́й ті́тці.",
      uaPron: "soFİya ŞÇOYno napıSAla koROTku zaPISku z poDYAkoyu svoYİY TİTtsi",
      correctIndex: 3,
      options: [
        {
          en: "Sophia has just wrote a thank-you note to her aunt.",
          pron: "souFİİı hez cast rout ı ΘENGK-yuu nout tu hör ent",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('wrote') değil 3. hali ('written') kullanılmalıdır."
        },
        {
          en: "Sophia wrote a thank-you note to her aunt yesterday afternoon.",
          pron: "souFİİı rout ı ΘENGK-yuu nout tu hör ent YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek notun dün öğleden sonra yazıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Sophia has just written a thank-you note yesterday.",
          pron: "souFİİı hez cast Rİtın ı ΘENGK-yuu nout YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has written' ile kullanılamaz."
        },
        {
          en: "Sophia has just written a thank-you note to her aunt.",
          pron: "souFİİı hez cast Rİtın ı ΘENGK-yuu nout tu hör ent",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Sophia have just written a thank-you note to her aunt.",
          pron: "souFİİı hev cast Rİtın ı ΘENGK-yuu nout tu hör ent",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Sophia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (write - wrote - written)' kullanılır.",
      expEN: "Use 'has + just + V3 (write - wrote - written)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (write - wrote - written)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 24 (SORULAR: 237 - 246 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Gece Gökyüzü (Present Perfect - ever)",
      tr: "Nathan hiç gece gökyüzünde parlak bir kayan yıldız gördü mü?",
      ua: "На́тан коли́-не́будь ба́чив яскра́ву па́даючу зі́рку в нічно́му не́бі?",
      uaPron: "NAtan koLI NEbud BAçıv yasKRAvu PAdayuçu ZİRku v niçNOmu NEbi",
      correctIndex: 1,
      options: [
        {
          en: "Did Nathan ever seen a bright shooting star at night?",
          pron: "did NEYθın Evır siin ı brayt ŞUUting staar et nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra düzensiz fiilin 3. hali ('seen') kullanılmaz; ayrıca hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Has Nathan ever seen a bright shooting star at night?",
          pron: "hez NEYθın Evır siin ı brayt ŞUUting staar et nayt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Nathan saw a bright shooting star at camp last August.",
          pron: "NEYθın soo ı brayt ŞUUting staar et kemp lest OOgıst",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen ağustosta gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Nathan ever seen a bright shooting star at night?",
          pron: "hev NEYθın Evır siin ı brayt ŞUUting staar et nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nathan' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Nathan never seen a bright shooting star at night?",
          pron: "hez NEYθın NEvır siin ı brayt ŞUUting staar et nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (see - saw - seen)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (see - saw - seen)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (see - saw - seen)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Servisi (Present Perfect - just)",
      tr: "Barista az önce seramik kupalara sıcak çikolata doldurdu.",
      ua: "Бари́ста що́йно нали́в гаря́чий шокола́д у керамі́чні ча́шки.",
      uaPron: "baRISta ŞÇOYno naLIV haRYAçıy şokoLAD u keraMİÇni ÇAŞkı",
      correctIndex: 3,
      options: [
        {
          en: "The barista has just pour hot chocolate into ceramic mugs.",
          pron: "dı bıRİİstı hez cast poor hat ÇAKlıt İNtu sıREmik magz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('pour') değil 3. hali ('poured') kullanılmalıdır."
        },
        {
          en: "The barista poured hot chocolate into mugs ten minutes ago.",
          pron: "dı bıRİİstı poord hat ÇAKlıt İNtu magz ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek sıcak çikolatanın on dakika önce doldurulduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The barista has just poured hot chocolate into mugs yesterday.",
          pron: "dı bıRİİstı hez cast poord hat ÇAKlıt İNtu magz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The barista has just poured hot chocolate into ceramic mugs.",
          pron: "dı bıRİİstı hez cast poord hat ÇAKlıt İNtu sıREmik magz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The barista have just poured hot chocolate into ceramic mugs.",
          pron: "dı bıRİİstı hev cast poord hat ÇAKlıt İNtu sıREmik magz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The barista' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (poured)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (poured)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (poured)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Ada Gezisi (Present Perfect - already)",
      tr: "Arkadaşlarımız sabah feribotu için biletleri çoktan satın aldılar.",
      ua: "На́ші дру́зі вже купи́ли квитки́ на ра́нковий поро́м.",
      uaPron: "NAşi DRUzi vje kuPIlı kvıtKI na RANkovıy poROM",
      correctIndex: 0,
      options: [
        {
          en: "Our friends have already bought tickets for the morning ferry.",
          pron: "aur frendz hev oolREdi boot Tİkıts for dı MOORning FEri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our friends already buy tickets for the morning ferry today.",
          pron: "aur frendz oolREdi bay Tİkıts for dı MOORning FEri tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir satın alma sonucunu anlatmak için Geniş Zaman ('buy') değil Present Perfect ('have already bought') kullanılmalıdır."
        },
        {
          en: "Our friends bought tickets for the morning ferry yesterday afternoon.",
          pron: "aur frendz boot Tİkıts for dı MOORning FEri YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek biletlerin dün öğleden sonra alındığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "Our friends have bought tickets for the morning ferry yet.",
          pron: "aur frendz hev boot Tİkıts for dı MOORning FEri yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Our friends has already bought tickets for the morning ferry.",
          pron: "aur frendz hez oolREdi boot Tİkıts for dı MOORning FEri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our friends' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle düzensiz fiilin 3. haliyle 'have already + V3 (buy - bought - bought)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (buy - bought - bought)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (buy - bought - bought)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Doğum Günü Hazırlığı (Present Perfect - yet)",
      tr: "Mia henüz annesinin doğum günü hediyesini paketlemedi.",
      ua: "Мі́а ще не загорну́ла подару́нок на день наро́дження для ма́ми.",
      uaPron: "Mİa şçe ne zahorNUla podaRUnok na den naRODjennya dlya MAmı",
      correctIndex: 4,
      options: [
        {
          en: "Mia didn't wrapped her mother's birthday gift yet.",
          pron: "Mİİı Dİdınt rept hör MAdırz BÖRΘdey gift yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Mia wrapped her mother's birthday gift in blue paper yesterday.",
          pron: "Mİİı rept hör MAdırz BÖRΘdey gift in bluu PEYpır YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek hediyenin dün mavi kağıda sarıldığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Mia hasn't already wrapped her mother's birthday gift yet.",
          pron: "Mİİı HEzınt oolREdi rept hör MAdırz BÖRΘdey gift yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Mia haven't wrapped her mother's birthday gift yet.",
          pron: "Mİİı HEvınt rept hör MAdırz BÖRΘdey gift yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mia' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        },
        {
          en: "Mia hasn't wrapped her mother's birthday gift yet.",
          pron: "Mİİı HEzınt rept hör MAdırz BÖRΘdey gift yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (wrapped) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (wrapped) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (wrapped) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Zanaat Atölyesi (Present Perfect - for)",
      tr: "Büyükbabam otuz yıldır antika saatleri tamir ediyor.",
      ua: "Мій діду́сь ремонту́є антиква́рні годи́нники вже три́дцять ро́ків.",
      uaPron: "miy diDUS remonTUye antıkVARni hoDINnıkı vje TRIDtsyat ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My grandfather repairs antique clocks for thirty years.",
          pron: "may GRENDfaadır riPEIRZ enTİİK klaks for ΘÖRti yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for thirty years' (otuz yıldır) geçmişten bugüne süren bir mesleği anlatır; Geniş Zaman ('repairs') kullanılmaz."
        },
        {
          en: "My grandfather has repaired antique clocks since thirty years.",
          pron: "may GRENDfaadır hez riPEIRD enTİİK klaks sins ΘÖRti yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'thirty years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My grandfather has repaired antique clocks for thirty years.",
          pron: "may GRENDfaadır hez riPEIRD enTİİK klaks for ΘÖRti yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My grandfather opened his clock repair shop thirty years ago.",
          pron: "may GRENDfaadır OUpınd hiz klak riPEIR şap ΘÖRti yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dükkanın otuz yıl önce açıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My grandfather have repaired antique clocks for thirty years.",
          pron: "may GRENDfaadır hev riPEIRD enTİİK klaks for ΘÖRti yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My grandfather' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for thirty years') ifade ederken tekil öznelerle 'has + V3 (repaired)' kullanılır.",
      expEN: "Use 'has + V3 (repaired)' with singular subjects and 'for thirty years' for a craft continuing into the present.",
      expUA: "Для ремесла, що почалося в минулому й триває дотепер ('for thirty years'), в однині вживається 'has + V3 (repaired)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Okul Orkestrası (Present Perfect - since)",
      tr: "Liam eylül ayından beri okulda keman çalışıyor.",
      ua: "Ліа́м гра́є на скри́пці в шко́лі з ве́ресня.",
      uaPron: "liAM HRAye na SKRIPtsi v ŞKOli z VEresnya",
      correctIndex: 0,
      options: [
        {
          en: "Liam has practiced the violin at school since September.",
          pron: "Lİİım hez PREKtıst dı vayılİN et skuul sins sepTEMbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Liam practices the violin at school since September.",
          pron: "Lİİım PREKtısız dı vayılİN et skuul sins sepTEMbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since September' (eylülden beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('practices') kullanılmaz."
        },
        {
          en: "Liam has practiced the violin at school for September.",
          pron: "Lİİım hez PREKtıst dı vayılİN et skuul for sepTEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'September' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Liam started his school violin lessons last September.",
          pron: "Lİİım STAARtıd hiz skuul vayılİN LEsınz lest sepTEMbır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek keman derslerinin geçen eylül ayında başladığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Liam have practiced the violin at school since September.",
          pron: "Lİİım hev PREKtıst dı vayılİN et skuul sins sepTEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Liam' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since September') belirtirken tekil öznelerle 'has + V3 (practiced) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (practiced) + since' with singular subjects when stating the starting month ('since September').",
      expUA: "Коли вказується місяць початку тривалої дії ('since September'), в однині вживається 'has + V3 (practiced) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Yakın Arkadaşlık (Present Perfect - How long)",
      tr: "Ella ve Zoe birbirlerini ne zamandır tanıyorlar?",
      ua: "Як до́вго Е́лла та Зо́ї зна́ють одна́ о́дну?",
      uaPron: "yak DOVho ELla ta ZOyi ZNAyut odNA ODnu",
      correctIndex: 3,
      options: [
        {
          en: "How long do Ella and Zoe know each other?",
          pron: "hau long duu ELı end ZOUi nou iiç Adır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tanışıklığın ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... know') kullanılmaz."
        },
        {
          en: "How long have Ella and Zoe knew each other?",
          pron: "hau long hev ELı end ZOUi nyuu iiç Adır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('knew') değil 3. hali ('known') kullanılmalıdır."
        },
        {
          en: "When did Ella and Zoe meet at summer camp?",
          pron: "ven did ELı end ZOUi miit et SAmır kemp",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek yaz kampında ne zaman tanıştıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Ella and Zoe known each other?",
          pron: "hau long hev ELı end ZOUi noun iiç Adır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Ella and Zoe known each other?",
          pron: "hau long hez ELı end ZOUi noun iiç Adır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ella and Zoe' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir tanışıklığın süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (know - knew - known)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (know - knew - known)' to ask about the duration of a friendship.",
      expUA: "Щоб запитати про тривалість знайомства з підметом у множині, використовується 'How long + have + підмет + V3 (know - knew - known)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Hafta Sonu Etkinliği (Past Simple - last Saturday)",
      tr: "Geçen cumartesi şehir merkezinde eğlenceli bir kukla gösterisi izledik.",
      ua: "Мину́лої субо́ти ми подиви́лися весе́лу лялько́ву виста́ву в це́нтрі мі́ста.",
      uaPron: "mıNUloyi suBOtı mı podıVIlısya veSElu lyalKOvu vısTAvu v TSENtri MİSta",
      correctIndex: 2,
      options: [
        {
          en: "We have watched a funny puppet show downtown last Saturday.",
          pron: "vii hev vaçt ı FAni PApıt şou daunTAUN lest SEtırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Saturday' (geçen cumartesi) kesin geçmiş zaman zarfı olduğu için 'have watched' kullanılamaz; doğrudan V2 ('watched') olmalıdır."
        },
        {
          en: "We have watched that funny puppet show downtown twice.",
          pron: "vii hev vaçt det FAni PApıt şou daunTAUN tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden gösteriyi iki kez izleme deneyimini anlatan Present Perfect cümlesidir; 'geçen cumartesi' bilgisini vermez."
        },
        {
          en: "We watched a funny puppet show downtown last Saturday.",
          pron: "vii vaçt ı FAni PApıt şou daunTAUN lest SEtırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We did watched a funny puppet show downtown last Saturday.",
          pron: "vii did vaçt ı FAni PApıt şou daunTAUN lest SEtırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('watched') kullanılır."
        },
        {
          en: "We watch a funny puppet show downtown last Saturday.",
          pron: "vii vaç ı FAni PApıt şou daunTAUN lest SEtırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Saturday' geçmiş zamanı gösterdiği için fiil yalın halde ('watch') değil 2. halde ('watched') olmalıdır."
        }
      ],
      expTR: "'Last Saturday' (geçen cumartesi) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: watched) kullanılır.",
      expEN: "Always use the Past Simple (V2: watched) with specific past time expressions like 'last Saturday'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last Saturday', завжди вживається Past Simple (V2: watched)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Yağmurlu Gün Alışverişi (Past Simple - When did...?)",
      tr: "Caleb yeni sarı yağmur çizmelerini ne zaman satın aldı?",
      ua: "Коли́ Ка́леб купи́в свої́ нові́ жо́вті гу́мові чо́боти?",
      uaPron: "koLI KAleb kuPIV svoYİ noVİ JOVti HUmovi ÇObotı",
      correctIndex: 4,
      options: [
        {
          en: "When has Caleb bought his new yellow rain boots?",
          pron: "ven hez KEYlıb boot hiz nyuu YElou reyn buuts",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "When did Caleb bought his new yellow rain boots?",
          pron: "ven did KEYlıb boot hiz nyuu YElou reyn buuts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Caleb has already bought new yellow rain boots.",
          pron: "KEYlıb hez oolREdi boot nyuu YElou reyn buuts",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek çizmelerin çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Caleb bought his new yellow rain boots?",
          pron: "ven KEYlıb boot hiz nyuu YElou reyn buuts",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "When did Caleb buy his new yellow rain boots?",
          pron: "ven did KEYlıb bay hiz nyuu YElou reyn buuts",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'When' ile geçmişteki kesin satın alma zamanı sorulurken 'When + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (buy)' when asking about a specific past purchase time.",
      expUA: "Для запитань із 'When' про точний час покупки в минулому вживається 'When + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Toplu Taşıma (Present Perfect - lost)",
      tr: "Olivia az önce şehir merkezinde mavi otobüs kartını kaybetti.",
      ua: "Олі́вія що́йно загуби́ла свій си́ній проїзни́й квито́к у це́нтрі мі́ста.",
      uaPron: "oLİviya ŞÇOYno zahuBIla sviy Sİniy proyizNIY kvıTOK u TSENtri MİSta",
      correctIndex: 1,
      options: [
        {
          en: "Olivia has just losed her blue bus pass downtown.",
          pron: "ıLİviı hez cast luuzd hör bluu bas pes daunTAUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'lose' düzensiz bir fiildir; 3. hali '-ed' alarak 'losed' değil 'lost' olur."
        },
        {
          en: "Olivia has just lost her blue bus pass downtown.",
          pron: "ıLİviı hez cast lost hör bluu bas pes daunTAUN",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Olivia lost her blue bus pass on the train yesterday.",
          pron: "ıLİviı lost hör bluu bas pes on dı treyn YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kartın dün trende kaybolduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Olivia has just lost her blue bus pass yesterday.",
          pron: "ıLİviı hez cast lost hör bluu bas pes YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has lost' ile kullanılamaz."
        },
        {
          en: "Olivia have just lost her blue bus pass downtown.",
          pron: "ıLİviı hev cast lost hör bluu bas pes daunTAUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Olivia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (lose - lost - lost)' kullanılır.",
      expEN: "Use 'has + just + V3 (lose - lost - lost)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (lose - lost - lost)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 25 (SORULAR: 247 - 256 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Ev Mutfağı (Present Perfect - ever)",
      tr: "Julia hiç evde taze tarçınlı çörek pişirdi mi?",
      ua: "Джу́лія коли́-не́будь пекла́ вдо́ма сві́жі бу́лочки з кори́цею?",
      uaPron: "DJUliya koLI NEbud pekLA VDOma SVİji BUloçkı z koRItseyu",
      correctIndex: 2,
      options: [
        {
          en: "Did Julia ever baked fresh cinnamon rolls at home?",
          pron: "did CUUliı Evır beykt freş Sİnımun roulz et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Julia baked fresh cinnamon rolls at home last Sunday.",
          pron: "CUUliı beykt freş Sİnımun roulz et houm lest SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen pazar gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has Julia ever baked fresh cinnamon rolls at home?",
          pron: "hez CUUliı Evır beykt freş Sİnımun roulz et houm",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Have Julia ever baked fresh cinnamon rolls at home?",
          pron: "hev CUUliı Evır beykt freş Sİnımun roulz et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Julia' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Julia never baked fresh cinnamon rolls at home?",
          pron: "hez CUUliı NEvır beykt freş Sİnımun roulz et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (baked)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (baked)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (baked)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Posta Teslimatı (Present Perfect - just)",
      tr: "Postacı az önce küçük kahverengi bir paket teslim etti.",
      ua: "Листоно́ша що́йно доста́вив мале́ньку кори́чневу поси́лку.",
      uaPron: "lıstoNOşa ŞÇOYno dosTAvıv maLENku koRIÇnevu poSILku",
      correctIndex: 0,
      options: [
        {
          en: "The mail carrier has just delivered a small brown parcel.",
          pron: "dı meyl KEriır hez cast diLİvırd ı smool braun PAARsıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The mail carrier has just deliver a small brown parcel.",
          pron: "dı meyl KEriır hez cast diLİvır ı smool braun PAARsıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('deliver') değil 3. hali ('delivered') kullanılmalıdır."
        },
        {
          en: "The mail carrier delivered a small brown parcel yesterday morning.",
          pron: "dı meyl KEriır diLİvırd ı smool braun PAARsıl YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek paketin dün sabah teslim edildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The mail carrier has just delivered a small parcel yesterday.",
          pron: "dı meyl KEriır hez cast diLİvırd ı smool PAARsıl YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The mail carrier have just delivered a small brown parcel.",
          pron: "dı meyl KEriır hev cast diLİvırd ı smool braun PAARsıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The mail carrier' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (delivered)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (delivered)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (delivered)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Maç Hazırlığı (Present Perfect - already)",
      tr: "Takım arkadaşlarımız yarın için temiz formalarını çoktan hazırladılar.",
      ua: "На́ші товари́ші по кома́нді вже спакува́ли чи́сту фо́рму на за́втра.",
      uaPron: "NAşi tovaRIşi po koMANdi vje spakuVAlı ÇIStu FORmu na ZAVtra",
      correctIndex: 4,
      options: [
        {
          en: "Our teammates already pack their clean jerseys for tomorrow.",
          pron: "aur TİİM-meyts oolREdi pek deır kliin CÖRziz for tıMOrou",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir hazırlık sonucunu anlatmak için Geniş Zaman ('pack') değil Present Perfect ('have already packed') kullanılmalıdır."
        },
        {
          en: "Our teammates packed their clean jerseys last Friday night.",
          pron: "aur TİİM-meyts pekt deır kliin CÖRziz lest FRAYdey nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek formaların geçen cuma gecesi hazırlandığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "Our teammates have packed their clean jerseys for tomorrow yet.",
          pron: "aur TİİM-meyts hev pekt deır kliin CÖRziz for tıMOrou yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Our teammates has already packed their clean jerseys for tomorrow.",
          pron: "aur TİİM-meyts hez oolREdi pekt deır kliin CÖRziz for tıMOrou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our teammates' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Our teammates have already packed their clean jerseys for tomorrow.",
          pron: "aur TİİM-meyts hev oolREdi pekt deır kliin CÖRziz for tıMOrou",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (packed)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (packed)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (packed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Bisiklet Bakımı (Present Perfect - yet)",
      tr: "Lucas henüz çamurlu dağ bisikletini yıkamadı.",
      ua: "Лу́кас ще не поми́в свій брудни́й гірськи́й велосипе́д.",
      uaPron: "LUkas şçe ne poMIV sviy brudNIY hirsKIY velosıPED",
      correctIndex: 1,
      options: [
        {
          en: "Lucas didn\'t washed his muddy mountain bike yet.",
          pron: "LUUkıs Dİdınt vaşt hiz MAdi MAUNtın bayk yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn\'t' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn\'t + V3' kullanılır."
        },
        {
          en: "Lucas hasn\'t washed his muddy mountain bike yet.",
          pron: "LUUkıs HEzınt vaşt hiz MAdi MAUNtın bayk yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Lucas washed his muddy mountain bike in the yard yesterday.",
          pron: "LUUkıs vaşt hiz MAdi MAUNtın bayk in dı yaard YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek bisikletin dün bahçede yıkandığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Lucas hasn\'t already washed his muddy mountain bike yet.",
          pron: "LUUkıs HEzınt oolREdi vaşt hiz MAdi MAUNtın bayk yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Lucas haven\'t washed his muddy mountain bike yet.",
          pron: "LUUkıs HEvınt vaşt hiz MAdi MAUNtın bayk yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Lucas' tekil özne olduğu için 'haven\'t' yerine 'hasn\'t' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn\'t + V3 (washed) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn\'t + V3 (washed) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn\'t + V3 (washed) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Üniversite Eğitimi (Present Perfect - for)",
      tr: "Halam altı yıldır bu kolejde İspanyolca öğretiyor.",
      ua: "Моя́ ті́тка виклада́є іспа́нську мо́ву в цьо́му ко́леджі вже шість ро́ків.",
      uaPron: "moYA TİTka vıklaDAye isPANsku MOvu v TSYOmu KOledji vje şist ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "My aunt teaches Spanish at this college for six years.",
          pron: "may ent Tİİçız SPEniş et dis KAlıc for siks yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for six years' (altı yıldır) geçmişten bugüne süren bir görevi anlatır; Geniş Zaman ('teaches') kullanılmaz."
        },
        {
          en: "My aunt has taught Spanish at this college since six years.",
          pron: "may ent hez toot SPEniş et dis KAlıc sins siks yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'six years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My aunt started teaching at this college six years ago.",
          pron: "may ent STAARtıd Tİİçing et dis KAlıc siks yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek öğretmenliğe başlama anının altı yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My aunt has taught Spanish at this college for six years.",
          pron: "may ent hez toot SPEniş et dis KAlıc for siks yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My aunt have taught Spanish at this college for six years.",
          pron: "may ent hev toot SPEniş et dis KAlıc for siks yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My aunt' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for six years') ifade ederken tekil öznelerle 'has + V3 (teach - taught - taught)' kullanılır.",
      expEN: "Use 'has + V3 (teach - taught - taught)' with singular subjects and 'for six years' for a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for six years'), в однині вживається 'has + V3 (teach - taught - taught)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Saati Bildirme - Köşe Çiçekçisi (Present Perfect - since)",
      tr: "Köşedeki çiçekçi dükkanı saat yediden beri açık kaldı.",
      ua: "Квітко́ва крамни́ця на розі́ відчи́нена з сьо́мої годи́ни.",
      uaPron: "kvitKOva kramNItsya na roZİ vidÇInena z SYOmovi hoDInı",
      correctIndex: 2,
      options: [
        {
          en: "The corner flower shop stays open since seven o\'clock.",
          pron: "dı KOORnır FLAUır şap steyz OUpın sins SEvın ıKLAK",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since seven o\'clock' (saat yediden beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('stays') kullanılmaz."
        },
        {
          en: "The corner flower shop has stayed open for seven o\'clock.",
          pron: "dı KOORnır FLAUır şap hez steyd OUpın for SEvın ıKLAK",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'seven o\'clock' belirli bir başlangıç saatidir; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "The corner flower shop has stayed open since seven o\'clock.",
          pron: "dı KOORnır FLAUır şap hez steyd OUpın sins SEvın ıKLAK",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The corner flower shop opened at seven o\'clock this morning.",
          pron: "dı KOORnır FLAUır şap OUpınd et SEvın ıKLAK dis MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek dükkanın sabah saat yedide açıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "The corner flower shop have stayed open since seven o\'clock.",
          pron: "dı KOORnır FLAUır şap hev steyd OUpın sins SEvın ıKLAK",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The corner flower shop' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin veya durumun başladığı saati ('since seven o\'clock') belirtirken tekil öznelerle 'has + V3 (stayed) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (stayed) + since' with singular subjects when stating the exact starting hour ('since seven o\'clock').",
      expUA: "Коли вказується точна година початку тривалого стану ('since seven o\'clock'), в однині вживається 'has + V3 (stayed) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Ev Arkadaşlığı (Present Perfect - How long)",
      tr: "Chloe ve Sam bu güneşli daireyi ne zamandır paylaşıyorlar?",
      ua: "Як до́вго Хло́я та Сем ді́лять цю со́нячну кварти́ру?",
      uaPron: "yak DOVho HLOya ta sem Dİlyat tsyu SOnyaçnu kvarTIru",
      correctIndex: 0,
      options: [
        {
          en: "How long have Chloe and Sam shared that sunny apartment?",
          pron: "hau long hev KLOUi end sem şeırd det SAni ıPAARTmınt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long do Chloe and Sam share that sunny apartment?",
          pron: "hau long duu KLOUi end sem şeır det SAni ıPAARTmınt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Paylaşım süresinin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... share') kullanılmaz."
        },
        {
          en: "How long did Chloe and Sam shared that sunny apartment?",
          pron: "hau long did KLOUi end sem şeırd det SAni ıPAARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Chloe and Sam rent that sunny apartment?",
          pron: "ven did KLOUi end sem rent det SAni ıPAARTmınt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek daireyi ne zaman kiraladıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Chloe and Sam shared that sunny apartment?",
          pron: "hau long hez KLOUi end sem şeırd det SAni ıPAARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Chloe and Sam' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir yaşam düzeninin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (shared)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (shared)' to ask about the duration of an ongoing living arrangement.",
      expUA: "Щоб запитати про тривалість спільного проживання з підметом у множині, використовується 'How long + have + підмет + V3 (shared)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Bisiklet Gezisi (Past Simple - last Sunday)",
      tr: "Geçen pazar günü bisikletle sakin bir kıyı köyünü keşfettik.",
      ua: "Мину́лої неді́лі ми дослі́дили ти́хе прибере́жне село́ на велосипе́дах.",
      uaPron: "mıNUloyi neDİli mı dosLİdılı TIhe prıbeREJne seLO na velosıPEdah",
      correctIndex: 4,
      options: [
        {
          en: "We have explored a quiet coastal village by bicycle last Sunday.",
          pron: "vii hev iksPLOORD ı KVAYıt KOUS-tıl Vİlic bay BAYsıkıl lest SANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Sunday' (geçen pazar) kesin geçmiş zaman zarfı olduğu için 'have explored' kullanılamaz; doğrudan V2 ('explored') olmalıdır."
        },
        {
          en: "We have explored several quiet coastal villages by bicycle together.",
          pron: "vii hev iksPLOORD SEvrıl KVAYıt KOUS-tıl Vİlicız bay BAYsıkıl tıGEdır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden birlikte kıyı köyleri keşfetme deneyimini anlatan Present Perfect cümlesidir; 'geçen pazar' bilgisini vermez."
        },
        {
          en: "We did explored a quiet coastal village by bicycle last Sunday.",
          pron: "vii did iksPLOORD ı KVAYıt KOUS-tıl Vİlic bay BAYsıkıl lest SANdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('explored') kullanılır."
        },
        {
          en: "We explore a quiet coastal village by bicycle last Sunday.",
          pron: "vii iksPLOOR ı KVAYıt KOUS-tıl Vİlic bay BAYsıkıl lest SANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Sunday' geçmiş zamanı gösterdiği için fiil yalın halde ('explore') değil 2. halde ('explored') olmalıdır."
        },
        {
          en: "We explored a quiet coastal village by bicycle last Sunday.",
          pron: "vii iksPLOORD ı KVAYıt KOUS-tıl Vİlic bay BAYsıkıl lest SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Last Sunday' (geçen pazar) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: explored) kullanılır.",
      expEN: "Always use the Past Simple (V2: explored) with specific past time expressions like 'last Sunday'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last Sunday', завжди вживається Past Simple (V2: explored)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Kayıp Eşya (Past Simple - Where did...?)",
      tr: "Elena dün gece kayıp gümüş bilekliğini nerede buldu?",
      ua: "Де Оле́на вчо́ра вве́чері знайшла́ сві́й загу́блений срі́бний брасле́т?",
      uaPron: "de oLEna VÇOra VVEçeri znayŞLA sviy zaHUblenıy SRİBnıy brasLET",
      correctIndex: 1,
      options: [
        {
          en: "Where has Elena found her lost silver bracelet last night?",
          pron: "veır hez eLEnı faund hör lost SİLvır BRESlıt lest nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last night' (dün gece) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... found') kullanılmaz."
        },
        {
          en: "Where did Elena find her lost silver bracelet last night?",
          pron: "veır did eLEnı faynd hör lost SİLvır BRESlıt lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where did Elena found her lost silver bracelet last night?",
          pron: "veır did eLEnı faund hör lost SİLvır BRESlıt lest nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('found') değil yalın halde ('find') kalır."
        },
        {
          en: "Elena has just found her lost silver bracelet on the bus.",
          pron: "eLEnı hez cast faund hör lost SİLvır BRESlıt on dı bas",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek bilekliğin az önce bulunduğunu bildiren düz bir Present Perfect cümlesidir; dün geceyle ilgili yer sorusu değildir."
        },
        {
          en: "Where Elena found her lost silver bracelet last night?",
          pron: "veır eLEnı faund hör lost SİLvır BRESlıt lest nayt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'Where' ile geçmişteki bitmiş bir olayın yeri sorulurken 'Where + did + özne + yalın fiil (find)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (find)' when asking about the location of a finished past event.",
      expUA: "Для запитань із 'Where' про місце завершеної події в минулому вживається 'Where + did + підмет + початкове дієслово (find)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Ev Kazası (Present Perfect - broken)",
      tr: "Noah az önce en sevdiği seramik kahve kupasını kırdı.",
      ua: "Но́а що́йно розби́в свою́ улю́блену керамі́чну ка́вову ча́шку.",
      uaPron: "NOa ŞÇOYno rozBIV svoYU uLYUblenu keraMİÇnu KAvovu ÇAŞku",
      correctIndex: 3,
      options: [
        {
          en: "Noah has just broke his favorite ceramic coffee mug.",
          pron: "NOuı hez cast brouk hiz FEYvrıt sıREmik KAfi mag",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('broke') değil 3. hali ('broken') kullanılmalıdır."
        },
        {
          en: "Noah broke his favorite ceramic coffee mug yesterday afternoon.",
          pron: "NOuı brouk hiz FEYvrıt sıREmik KAfi mag YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kupanın dün öğleden sonra kırıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Noah has just broken his favorite coffee mug yesterday.",
          pron: "NOuı hez cast BROUkın hiz FEYvrıt KAfi mag YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has broken' ile kullanılamaz."
        },
        {
          en: "Noah has just broken his favorite ceramic coffee mug.",
          pron: "NOuı hez cast BROUkın hiz FEYvrıt sıREmik KAfi mag",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Noah have just broken his favorite ceramic coffee mug.",
          pron: "NOuı hev cast BROUkın hiz FEYvrıt sıREmik KAfi mag",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Noah' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (break - broke - broken)' kullanılır.",
      expEN: "Use 'has + just + V3 (break - broke - broken)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (break - broke - broken)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 26 (SORULAR: 257 - 266 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Yerel Pazar ve El Sanatları (Present Perfect - ever)",
      tr: "Elin hiç yerel zanaat pazarından ahşap bir oyuncak satın aldı mı?",
      ua: "Ме́йсон коли́-не́будь купува́в дерев'я́ну і́грашку на місце́вому я́рмарку?",
      uaPron: "MEYson koLI NEbud kupuVAV derevYAnu İHraşku na misTSEvomu YARmarku",
      correctIndex: 1,
      options: [
        {
          en: "Did Elin ever bought a wooden toy at the craft fair?",
          pron: "did MEYsın Evır boot ı VUdın toy et dı kreft feır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra düzensiz fiilin 2. veya 3. hali ('bought') kullanılmaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Has Elin ever bought a wooden toy at the craft fair?",
          pron: "hez MEYsın Evır boot ı VUdın toy et dı kreft feır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Elin bought a wooden toy at the craft fair last Sunday.",
          pron: "MEYsın boot ı VUdın toy et dı kreft feır lest SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen pazar gerçekleşmiş bitmiş bir alışverişi bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Elin ever bought a wooden toy at the craft fair?",
          pron: "hev MEYsın Evır boot ı VUdın toy et dı kreft feır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Elin' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Elin never bought a wooden toy at the craft fair?",
          pron: "hez MEYsın NEvır boot ı VUdın toy et dı kreft feır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (buy - bought - bought)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (buy - bought - bought)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (buy - bought - bought)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kütüphane ve Kitaplar (Present Perfect - just)",
      tr: "Kütüphaneci az önce yeni macera romanlarını alt rafa yerleştirdi.",
      ua: "Бібліоте́кар що́йно розста́вив нові́ приго́дницькі рома́ни на ни́жній поли́ці.",
      uaPron: "biblioTEkar ŞÇOYno rozSTAvıv noVİ prıHODnıtski roMAnı na NIJniy poLItsi",
      correctIndex: 3,
      options: [
        {
          en: "The librarian has just place new adventure novels on the shelf.",
          pron: "dı layBREriın hez cast pleys nyuu ıdVENçır NAvılz on dı şelf",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('place') değil 3. hali ('placed') kullanılmalıdır."
        },
        {
          en: "The librarian placed new adventure novels on the shelf ten minutes ago.",
          pron: "dı layBREriın pleyst nyuu ıdVENçır NAvılz on dı şelf ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kitapların on dakika önce rafa konulduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The librarian has just placed new adventure novels on the shelf yesterday.",
          pron: "dı layBREriın hez cast pleyst nyuu ıdVENçır NAvılz on dı şelf YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The librarian has just placed new adventure novels on the shelf.",
          pron: "dı layBREriın hez cast pleyst nyuu ıdVENçır NAvılz on dı şelf",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The librarian have just placed new adventure novels on the shelf.",
          pron: "dı layBREriın hev cast pleyst nyuu ıdVENçır NAvılz on dı şelf",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The librarian' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (placed)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (placed)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (placed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Piknik Hazırlığı (Present Perfect - already)",
      tr: "Kuzenlerimiz öğle pikniği için taze meyveleri çoktan yıkadılar.",
      ua: "На́ші двою́рідні брати́ вже поми́ли сві́жі фру́кти для пікніка́.",
      uaPron: "NAşi dvoYUridni braTI vje poMIlı SVİji FRUKtı dlya pikniKA",
      correctIndex: 0,
      options: [
        {
          en: "Our cousins have already washed fresh fruit for the lunch picnic.",
          pron: "aur KAzınz hev oolREdi vaşt freş fruut for dı lanç PİKnik",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our cousins already wash fresh fruit for the lunch picnic today.",
          pron: "aur KAzınz oolREdi vaş freş fruut for dı lanç PİKnik tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir temizlik sonucunu anlatmak için Geniş Zaman ('wash') değil Present Perfect ('have already washed') kullanılmalıdır."
        },
        {
          en: "Our cousins washed fresh fruit for the picnic yesterday morning.",
          pron: "aur KAzınz vaşt freş fruut for dı PİKnik YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek meyvelerin dün sabah yıkandığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "Our cousins have washed fresh fruit for the lunch picnic yet.",
          pron: "aur KAzınz hev vaşt freş fruut for dı lanç PİKnik yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Our cousins has already washed fresh fruit for the lunch picnic.",
          pron: "aur KAzınz hez oolREdi vaşt freş fruut for dı lanç PİKnik",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our cousins' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (washed)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (washed)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (washed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Yolculuk Hazırlığı (Present Perfect - yet)",
      tr: "Clara henüz yeni pasaport cüzdanını çantasına koymadı.",
      ua: "Кла́ра ще не покла́ла свій нови́й чохо́л для па́спорта в су́мку.",
      uaPron: "KLAra şçe ne poKLAla sviy noVIY çoHOL dlya PASporta v SUMku",
      correctIndex: 4,
      options: [
        {
          en: "Clara didn\'t putted her new passport holder in her bag yet.",
          pron: "KLErı Dİdınt PUtıd hör nyuu PESpoort HOULdır in hör beg yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'put' düzensiz bir fiildir ve 'putted' diye çekimlenmez; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn\'t + V3' kullanılır."
        },
        {
          en: "Clara put her new passport holder in her bag last night.",
          pron: "KLErı put hör nyuu PESpoort HOULdır in hör beg lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek cüzdanın dün gece çantaya konulduğunu bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Clara hasn\'t already put her new passport holder in her bag yet.",
          pron: "KLErı HEzınt oolREdi put hör nyuu PESpoort HOULdır in hör beg yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Clara haven\'t put her new passport holder in her bag yet.",
          pron: "KLErı HEvınt put hör nyuu PESpoort HOULdır in hör beg yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara' tekil özne olduğu için 'haven\'t' yerine 'hasn\'t' kullanılmalıdır."
        },
        {
          en: "Clara hasn\'t put her new passport holder in her bag yet.",
          pron: "KLErı HEzınt put hör nyuu PESpoort HOULdır in hör beg yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle düzensiz fiilin 3. haliyle 'hasn\'t + V3 (put - put - put) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn\'t + V3 (put - put - put) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn\'t + V3 (put - put - put) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Müze Rehberliği (Present Perfect - for)",
      tr: "Amcam sekiz yıldır şehir sanat müzesinde rehber olarak çalışıyor.",
      ua: "Мій дя́дько працю́є гі́дом у місько́му худо́жньому музе́ї вже ві́сім ро́ків.",
      uaPron: "miy DYADko praTSYUye Hİdom u misKOmu huDOJnyomu muZEyi vje Vİsim ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My uncle works as a guide at the museum for eight years.",
          pron: "may ANkıl vörks ez ı gayd et dı myuuZİİım for eyt yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for eight years' (sekiz yıldır) geçmişten bugüne süren bir mesleği anlatır; Geniş Zaman ('works') kullanılmaz."
        },
        {
          en: "My uncle has worked as a guide at the museum since eight years.",
          pron: "may ANkıl hez vörkt ez ı gayd et dı myuuZİİım sins eyt yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eight years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My uncle has worked as a guide at the museum for eight years.",
          pron: "may ANkıl hez vörkt ez ı gayd et dı myuuZİİım for eyt yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My uncle started working at the art museum eight years ago.",
          pron: "may ANkıl STAARtıd VÖRking et di aart myuuZİİım eyt yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek müzede çalışmaya başlama anının sekiz yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My uncle have worked as a guide at the museum for eight years.",
          pron: "may ANkıl hev vörkt ez ı gayd et dı myuuZİİım for eyt yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My uncle' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for eight years') ifade ederken tekil öznelerle 'has + V3 (worked)' kullanılır.",
      expEN: "Use 'has + V3 (worked)' with singular subjects and 'for eight years' for a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for eight years'), в однині вживається 'has + V3 (worked)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Müzik Kulübü (Present Perfect - since)",
      tr: "Hannah kasım ayından beri okul korosunda şarkı söylüyor.",
      ua: "Ха́нна співа́є у шкільно́му хо́рі з листопа́да.",
      uaPron: "HANna spiVAye u şkilNOmu HOri z lıstoPAda",
      correctIndex: 0,
      options: [
        {
          en: "Hannah has sung in the school choir since November.",
          pron: "HEnı hez sang in dı skuul KVAYır sins nouVEMbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Hannah sings in the school choir since November.",
          pron: "HEnı singz in dı skuul KVAYır sins nouVEMbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since November' (kasımdan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('sings') kullanılmaz."
        },
        {
          en: "Hannah has sang in the school choir since November.",
          pron: "HEnı hez seng in dı skuul KVAYır sins nouVEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('sang') değil 3. hali ('sung') kullanılmalıdır."
        },
        {
          en: "Hannah joined the school choir last November.",
          pron: "HEnı coynd dı skuul KVAYır lest nouVEMbır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek koroya katılma anının geçen kasım ayında gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Hannah has sung in the school choir for November.",
          pron: "HEnı hez sang in dı skuul KVAYır for nouVEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'November' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since November') belirtirken tekil öznelerle 'has + V3 (sing - sang - sung) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (sing - sang - sung) + since' with singular subjects when stating the starting month ('since November').",
      expUA: "Коли вказується місяць початку тривалої дії ('since November'), в однині вживається 'has + V3 (sing - sang - sung) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Gönüllü Çalışma (Present Perfect - How long)",
      tr: "Daniel ve Zoe bu hayvan barınağında ne zamandır gönüllü çalışıyorlar?",
      ua: "Як до́вго Даніе́ль та Зо́ї волонте́рять у цьо́му приту́лку для твари́н?",
      uaPron: "yak DOVho daniEL ta ZOyi volonTEryat u TSYOmu prıTULku dlya tvaRIN",
      correctIndex: 3,
      options: [
        {
          en: "How long do Daniel and Zoe volunteer at this animal shelter?",
          pron: "hau long duu DENyıl end ZOUi valınTİİR et dis Enımıl ŞELtır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gönüllülük süresinin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... volunteer') kullanılmaz."
        },
        {
          en: "How long did Daniel and Zoe volunteered at this animal shelter?",
          pron: "hau long did DENyıl end ZOUi valınTİİRD et dis Enımıl ŞELtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Daniel and Zoe start helping at this animal shelter?",
          pron: "ven did DENyıl end ZOUi staart HELping et dis Enımıl ŞELtır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek barınakta yardıma ne zaman başladıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Daniel and Zoe volunteered at this animal shelter?",
          pron: "hau long hev DENyıl end ZOUi valınTİİRD et dis Enımıl ŞELtır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Daniel and Zoe volunteered at this animal shelter?",
          pron: "hau long hez DENyıl end ZOUi valınTİİRD et dis Enımıl ŞELtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Daniel and Zoe' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir faaliyetin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (volunteered)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (volunteered)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість волонтерської діяльності з підметом у множині, використовується 'How long + have + підмет + V3 (volunteered)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Tekne Gezisi (Past Simple - yesterday afternoon)",
      tr: "Dün öğleden sonra nehir kıyısındaki ahşap iskelede balık tuttuk.",
      ua: "Вчо́ра вдень ми лови́ли ри́бу з дерев'я́ного пі́рсу бі́ля рі́чки.",
      uaPron: "VÇOra vden mı loVIlı RIbu z derevYAnоho PİRsu Bİlya RİÇkı",
      correctIndex: 2,
      options: [
        {
          en: "We have fished from the wooden pier yesterday afternoon.",
          pron: "vii hev fişt fram dı VUdın piır YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' (dün öğleden sonra) kesin geçmiş zaman zarfı olduğu için 'have fished' kullanılamaz; doğrudan V2 ('fished') olmalıdır."
        },
        {
          en: "We have fished from this wooden river pier many times.",
          pron: "vii hev fişt fram dis VUdın Rİvır piır MEni taymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden iskelede birçok kez balık tutma deneyimini anlatan Present Perfect cümlesidir; 'dün öğleden sonra' bilgisini vermez."
        },
        {
          en: "We fished from the wooden pier by the river yesterday afternoon.",
          pron: "vii fişt fram dı VUdın piır bay dı Rİvır YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We did fished from the wooden pier yesterday afternoon.",
          pron: "vii did fişt fram dı VUdın piır YEStırdey eftırNUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('fished') kullanılır."
        },
        {
          en: "We fish from the wooden pier by the river yesterday afternoon.",
          pron: "vii fiş fram dı VUdın piır bay dı Rİvır YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' geçmiş zamanı gösterdiği için fiil yalın halde ('fish') değil 2. halde ('fished') olmalıdır."
        }
      ],
      expTR: "'Yesterday afternoon' (dün öğleden sonra) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: fished) kullanılır.",
      expEN: "Always use the Past Simple (V2: fished) with specific past time expressions like 'yesterday afternoon'.",
      expUA: "З точними вказівниками минулого часу, такими як 'yesterday afternoon', завжди вживається Past Simple (V2: fished)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Müzik Mağazası (Past Simple - When did...?)",
      tr: "Oliver yeni akustik gitarını müzik mağazasından ne zaman satın aldı?",
      ua: "Коли́ Оліве́р купи́в свою́ нову́ акусти́чну гіта́ру в музи́чному магази́ні?",
      uaPron: "koLI oliVER kuPIV svoYU noVU akusTIÇnu hiTAru v muZIÇnomu mahaZIni",
      correctIndex: 4,
      options: [
        {
          en: "When has Oliver bought his new acoustic guitar at the shop?",
          pron: "ven hez ALıvır boot hiz nyuu ıKUUStik giTAAR et dı şap",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "When did Oliver bought his new acoustic guitar at the shop?",
          pron: "ven did ALıvır boot hiz nyuu ıKUUStik giTAAR et dı şap",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Oliver has already bought a new acoustic guitar at the shop.",
          pron: "ALıvır hez oolREdi boot ı nyuu ıKUUStik giTAAR et dı şap",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek gitarın çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Oliver bought his new acoustic guitar at the shop?",
          pron: "ven ALıvır boot hiz nyuu ıKUUStik giTAAR et dı şap",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "When did Oliver buy his new acoustic guitar at the shop?",
          pron: "ven did ALıvır bay hiz nyuu ıKUUStik giTAAR et dı şap",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'When' ile geçmişteki kesin satın alma zamanı sorulurken 'When + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (buy)' when asking about a specific past purchase time.",
      expUA: "Для запитань із 'When' про точний час покупки в минулому вживається 'When + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul ve İletişim (Present Perfect - spoken)",
      tr: "Bayan Adams az önce yeni öğrencinin velisiyle konuştu.",
      ua: "Па́ні А́дамс що́йно поговори́ла з ма́мою ново́го у́чня.",
      uaPron: "PAni Adams ŞÇOYno pohovoRIla z MAmoyu noVOho UÇnya",
      correctIndex: 1,
      options: [
        {
          en: "Mrs. Adams has just spoke with the new student\'s parent.",
          pron: "Mİsız Edımz hez cast spouk vid dı nyuu STUUdınts PEIrınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('spoke') değil 3. hali ('spoken') kullanılmalıdır."
        },
        {
          en: "Mrs. Adams has just spoken with the new student\'s parent.",
          pron: "Mİsız Edımz hez cast SPOUkın vid dı nyuu STUUdınts PEIrınt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Mrs. Adams spoke with the new student\'s parent yesterday afternoon.",
          pron: "Mİsız Edımz spouk vid dı nyuu STUUdınts PEIrınt YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek görüşmenin dün öğleden sonra yapıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Mrs. Adams has just spoken with the parent yesterday.",
          pron: "Mİsız Edımz hez cast SPOUkın vid dı PEIrınt YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has spoken' ile kullanılamaz."
        },
        {
          en: "Mrs. Adams have just spoken with the new student\'s parent.",
          pron: "Mİsız Edımz hev cast SPOUkın vid dı nyuu STUUdınts PEIrınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mrs. Adams' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (speak - spoke - spoken)' kullanılır.",
      expEN: "Use 'has + just + V3 (speak - spoke - spoken)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (speak - spoke - spoken)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 27 (SORULAR: 267 - 276 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Nehir Kenarı Kampı (Present Perfect - ever)",
      tr: "Ella hiç nehir kenarında bir kamp çadırı kurdu mu?",
      ua: "Е́лла коли́-не́будь ста́вила наме́т бі́ля рі́чки?",
      uaPron: "ELla koLI NEbud STAvıla naMET Bİlya RİÇkı",
      correctIndex: 2,
      options: [
        {
          en: "Did Ella ever pitched a tent by the river?",
          pron: "did ELı Evır piçt ı tent bay dı Rİvır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Ella pitched a tent by the river last summer.",
          pron: "ELı piçt ı tent bay dı Rİvır lest SAmır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen yaz gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has Ella ever pitched a tent by the river?",
          pron: "hez ELı Evır piçt ı tent bay dı Rİvır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Have Ella ever pitched a tent by the river?",
          pron: "hev ELı Evır piçt ı tent bay dı Rİvır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ella' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Ella never pitched a tent by the river?",
          pron: "hez ELı NEvır piçt ı tent bay dı Rİvır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (pitched)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (pitched)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (pitched)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Sıcak Çorba Servisi (Present Perfect - just)",
      tr: "Aşçı az önce iki kase sıcak balkabağı çorbası servis etti.",
      ua: "Ку́хар що́йно пода́в дві ми́ски гаря́чого гарбузо́вого су́пу.",
      uaPron: "KUhar ŞÇOYno poDAV dvi MIskı haRYAçoho harbuZOvoho SUpu",
      correctIndex: 0,
      options: [
        {
          en: "The cook has just served two bowls of pumpkin soup.",
          pron: "dı kuk hez cast sörvd tuu boulz ov PAMPkın suup",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The cook has just serve two bowls of pumpkin soup.",
          pron: "dı kuk hez cast sörv tuu boulz ov PAMPkın suup",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('serve') değil 3. hali ('served') kullanılmalıdır."
        },
        {
          en: "The cook served two bowls of pumpkin soup ten minutes ago.",
          pron: "dı kuk sörvd tuu boulz ov PAMPkın suup ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek çorbanın on dakika önce servis edildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The cook has just served two bowls of soup yesterday.",
          pron: "dı kuk hez cast sörvd tuu boulz ov suup YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The cook have just served two bowls of pumpkin soup.",
          pron: "dı kuk hev cast sörvd tuu boulz ov PAMPkın suup",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The cook' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (served)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (served)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (served)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Bahar Festivali (Present Perfect - already)",
      tr: "Komşularımız bahar festivali için renkli fenerleri çoktan astılar.",
      ua: "На́ші сусі́ди вже пові́сили яскра́ві ліхтарики́ до весняно́го фестива́лю.",
      uaPron: "NAşi suSİdı vje poVİsılı yasKRAvi lihtarıKI do vesnyaNOho festıVAlyu",
      correctIndex: 4,
      options: [
        {
          en: "Our neighbors already hang colorful lanterns for the festival today.",
          pron: "aur NEYbırz oolREdi heng KAlırfıl LENtırnz for dı FEStıvıl tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir asma sonucunu anlatmak için Geniş Zaman ('hang') değil Present Perfect ('have already hung') kullanılmalıdır."
        },
        {
          en: "Our neighbors hung colorful lanterns for the festival last weekend.",
          pron: "aur NEYbırz hang KAlırfıl LENtırnz for dı FEStıvıl lest VİİKend",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek fenerlerin geçen hafta sonu asıldığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "Our neighbors have hung colorful lanterns for the festival yet.",
          pron: "aur NEYbırz hev hang KAlırfıl LENtırnz for dı FEStıvıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "Our neighbors has already hung colorful lanterns for the festival.",
          pron: "aur NEYbırz hez oolREdi hang KAlırfıl LENtırnz for dı FEStıvıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our neighbors' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Our neighbors have already hung colorful lanterns for the festival.",
          pron: "aur NEYbırz hev oolREdi hang KAlırfıl LENtırnz for dı FEStıvıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle düzensiz fiilin 3. haliyle 'have already + V3 (hang - hung - hung)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (hang - hung - hung)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (hang - hung - hung)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Spor Ayakkabı Bakımı (Present Perfect - yet)",
      tr: "Liam henüz yeni beyaz tenis ayakkabılarını temizlemedi.",
      ua: "Ліа́м ще не почи́стив свої́ нові́ бі́лі те́нісні кросі́вки.",
      uaPron: "liAM şçe ne poÇIStıv svoYİ noVİ Bİli TEnisni kroSİVkı",
      correctIndex: 1,
      options: [
        {
          en: "Liam didn\'t cleaned his new white tennis shoes yet.",
          pron: "Lİİım Dİdınt kliind hiz nyuu vayt TEnıs şuuz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn\'t' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn\'t + V3' kullanılır."
        },
        {
          en: "Liam hasn\'t cleaned his new white tennis shoes yet.",
          pron: "Lİİım HEzınt kliind hiz nyuu vayt TEnıs şuuz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Liam cleaned his new white tennis shoes yesterday afternoon.",
          pron: "Lİİım kliind hiz nyuu vayt TEnıs şuuz YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek ayakkabıların dün öğleden sonra temizlendiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Liam hasn\'t already cleaned his white tennis shoes yet.",
          pron: "Lİİım HEzınt oolREdi kliind hiz vayt TEnıs şuuz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Liam haven\'t cleaned his new white tennis shoes yet.",
          pron: "Lİİım HEvınt kliind hiz nyuu vayt TEnıs şuuz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Liam' tekil özne olduğu için 'haven\'t' yerine 'hasn\'t' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn\'t + V3 (cleaned) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn\'t + V3 (cleaned) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn\'t + V3 (cleaned) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Seramik Eğitmenliği (Present Perfect - for)",
      tr: "Büyükannem on beş yıldır bu mahallede seramik dersleri veriyor.",
      ua: "Моя́ бабу́ся виклада́є кера́міку в цьо́му райо́ні вже п\'ятна́дцять ро́ків.",
      uaPron: "moYA baBUsya vıklaDAye keRAmiku v TSYOmu raYOni vje pyatNADtsyat ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "My grandmother teaches pottery in this neighborhood for fifteen years.",
          pron: "may GRENDmadır Tİİçız PAtıri in dis NEYbırhud for fifTİİN yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for fifteen years' (on beş yıldır) geçmişten bugüne süren bir mesleği anlatır; Geniş Zaman ('teaches') kullanılmaz."
        },
        {
          en: "My grandmother has taught pottery in this neighborhood since fifteen years.",
          pron: "may GRENDmadır hez toot PAtıri in dis NEYbırhud sins fifTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'fifteen years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My grandmother started teaching pottery here fifteen years ago.",
          pron: "may GRENDmadır STAARtıd Tİİçing PAtıri hiır fifTİİN yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek ders vermeye başlama anının on beş yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My grandmother has taught pottery in this neighborhood for fifteen years.",
          pron: "may GRENDmadır hez toot PAtıri in dis NEYbırhud for fifTİİN yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My grandmother have taught pottery in this neighborhood for fifteen years.",
          pron: "may GRENDmadır hev toot PAtıri in dis NEYbırhud for fifTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My grandmother' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for fifteen years') ifade ederken tekil öznelerle 'has + V3 (teach - taught - taught)' kullanılır.",
      expEN: "Use 'has + V3 (teach - taught - taught)' with singular subjects and 'for fifteen years' for a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for fifteen years'), в однині вживається 'has + V3 (teach - taught - taught)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Sabah Koşusu (Present Perfect - since)",
      tr: "Arthur şubat ayından beri her sabah sahilde koşu yapıyor.",
      ua: "А́ртур бі́гає вздовж бе́рега щора́нку з лю́того.",
      uaPron: "ARtur Bİhaye vzdovj BEreha şçoRANku z LYUtoho",
      correctIndex: 0,
      options: [
        {
          en: "Arthur has jogged along the beach every morning since February.",
          pron: "AARθır hez cagd ıLONG dı biiç EVri MOORning sins FEbyueri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Arthur jogs along the beach every morning since February.",
          pron: "AARθır cagz ıLONG dı biiç EVri MOORning sins FEbyueri",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since February' (şubattan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('jogs') kullanılmaz."
        },
        {
          en: "Arthur has jogged along the beach every morning for February.",
          pron: "AARθır hez cagd ıLONG dı biiç EVri MOORning for FEbyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'February' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Arthur jogged along the sunny beach last February.",
          pron: "AARθır cagd ıLONG dı SAni biiç lest FEbyueri",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen şubat ayında yapılan koşuyu bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Arthur have jogged along the beach every morning since February.",
          pron: "AARθır hev cagd ıLONG dı biiç EVri MOORning sins FEbyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Arthur' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since February') belirtirken tekil öznelerle 'has + V3 (jogged) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (jogged) + since' with singular subjects when stating the starting month ('since February').",
      expUA: "Коли вказується місяць початку тривалої дії ('since February'), в однині вживається 'has + V3 (jogged) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Sanat Atölyesi (Present Perfect - How long)",
      tr: "Grace ve Maya bu resim atölyesinde ne zamandır birlikte çalışıyorlar?",
      ua: "Як до́вго Грейс та Ма́йя ра́зом працю́ють у цій худо́жній сту́дії?",
      uaPron: "yak DOVho hreys ta MAYya RAzom praTSYUyut u tsiy huDOJniy STUdiyi",
      correctIndex: 4,
      options: [
        {
          en: "How long do Grace and Maya work together at this studio?",
          pron: "hau long duu greys end MAYı vörk tıGEdır et dis STUUdiou",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Çalışma süresinin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... work') kullanılmaz."
        },
        {
          en: "How long did Grace and Maya worked together at this studio?",
          pron: "hau long did greys end MAYı vörkt tıGEdır et dis STUUdiou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Grace and Maya open this bright art studio?",
          pron: "ven did greys end MAYı OUpın dis brayt aart STUUdiou",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek atölyeyi ne zaman açtıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Grace and Maya worked together at this studio?",
          pron: "hau long hez greys end MAYı vörkt tıGEdır et dis STUUdiou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Grace and Maya' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "How long have Grace and Maya worked together at this studio?",
          pron: "hau long hev greys end MAYı vörkt tıGEdır et dis STUUdiou",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Devam eden bir ortak çalışmanın süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (worked)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (worked)' to ask about the duration of ongoing teamwork.",
      expUA: "Щоб запитати про тривалість спільної роботи з підметом у множині, використовується 'How long + have + підмет + V3 (worked)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Park ve Doğa (Past Simple - yesterday)",
      tr: "Dün sabah parkta sevimli sincaplara taze ceviz verdik.",
      ua: "Вчо́ра вра́нці ми дава́ли сві́жі волоські́ горі́хи ми́лим бі́лкам у па́рку.",
      uaPron: "VÇOra VRANtsi mı daVAlı SVİji volosKİ hoRİhı MIlIm BİLkam u PARku",
      correctIndex: 2,
      options: [
        {
          en: "We have given fresh walnuts to cute squirrels yesterday.",
          pron: "vii hev Gİvın freş VOOLnats tu kyuut SKVÖRılz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have given' kullanılamaz; doğrudan V2 ('gave') olmalıdır."
        },
        {
          en: "We have given fresh walnuts to squirrels in this park before.",
          pron: "vii hev Gİvın freş VOOLnats tu SKVÖRılz in dis paark biFOOR",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden daha önce sincaplara ceviz verme deneyimini anlatan Present Perfect cümlesidir; 'dün' bilgisini vermez."
        },
        {
          en: "We gave fresh walnuts to cute squirrels in the park yesterday.",
          pron: "vii geyv freş VOOLnats tu kyuut SKVÖRılz in dı paark YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "We gived fresh walnuts to cute squirrels in the park yesterday.",
          pron: "vii givd freş VOOLnats tu kyuut SKVÖRılz in dı paark YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'give' düzensiz bir fiildir; 2. hali '-ed' alarak 'gived' değil 'gave' olur."
        },
        {
          en: "We give fresh walnuts to cute squirrels in the park yesterday.",
          pron: "vii giv freş VOOLnats tu kyuut SKVÖRılz in dı paark YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' geçmiş zamanı gösterdiği için fiil yalın halde ('give') değil 2. halde ('gave') olmalıdır."
        }
      ],
      expTR: "'Yesterday' (dün) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: give - gave - given) kullanılır.",
      expEN: "Always use the Past Simple (V2: give - gave - given) with specific past time expressions like 'yesterday'.",
      expUA: "З точними вказівниками минулого часу, такими як 'yesterday', завжди вживається Past Simple (V2: give - gave - given)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Kamp Ekipmanı Alışverişi (Past Simple - Where did...?)",
      tr: "Caleb yeni mavi kamp sandalyesini nereden satın aldı?",
      ua: "Де Ка́леб купи́в свій нови́й си́ній туристи́чний стіле́ць?",
      uaPron: "de KAleb kuPIV sviy noVIY Sİniy turısTIÇnıy stiLETS",
      correctIndex: 1,
      options: [
        {
          en: "Where has Caleb bought his new blue camping chair yesterday?",
          pron: "veır hez KEYlıb boot hiz nyuu bluu KEMping çeır YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Where did Caleb buy his new blue camping chair?",
          pron: "veır did KEYlıb bay hiz nyuu bluu KEMping çeır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where did Caleb bought his new blue camping chair?",
          pron: "veır did KEYlıb boot hiz nyuu bluu KEMping çeır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Caleb has already bought a new blue camping chair.",
          pron: "KEYlıb hez oolREdi boot ı nyuu bluu KEMping çeır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek sandalyenin çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; yer sorusu değildir."
        },
        {
          en: "Where Caleb bought his new blue camping chair?",
          pron: "veır KEYlıb boot hiz nyuu bluu KEMping çeır",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'Where' ile geçmişteki bitmiş bir alışverişin yeri sorulurken 'Where + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (buy)' when asking about the place of a finished past purchase.",
      expUA: "Для запитань із 'Where' про місце завершеної покупки в минулому вживається 'Where + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Kütüphane Seçimi (Present Perfect - chosen)",
      tr: "Sophia az önce kütüphane masasındaki kitabını seçti.",
      ua: "Софі́я що́йно обра́ла свою́ кни́гу на бібліоте́чному столі́.",
      uaPron: "soFİya ŞÇOYno obRAla svoYU KNIhu na biblioTEÇnomu stoLİ",
      correctIndex: 3,
      options: [
        {
          en: "Sophia has just chose her book on the library table.",
          pron: "souFİİı hez cast çouz hör buk on dı LAYbreri TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('chose') değil 3. hali ('chosen') kullanılmalıdır."
        },
        {
          en: "Sophia chose her adventure book at the library yesterday.",
          pron: "souFİİı çouz hör ıdVENçır buk et dı LAYbreri YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kitabın dün seçildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Sophia has just chosen her book on the table yesterday.",
          pron: "souFİİı hez cast ÇOUzın hör buk on dı TEYbıl YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has chosen' ile kullanılamaz."
        },
        {
          en: "Sophia has just chosen her book on the library table.",
          pron: "souFİİı hez cast ÇOUzın hör buk on dı LAYbreri TEYbıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Sophia have just chosen her book on the library table.",
          pron: "souFİİı hev cast ÇOUzın hör buk on dı LAYbreri TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Sophia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (choose - chose - chosen)' kullanılır.",
      expEN: "Use 'has + just + V3 (choose - chose - chosen)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (choose - chose - chosen)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 28 (SORULAR: 277 - 286 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Doğa Keşfi (Present Perfect - ever)",
      tr: "Daniel hiç kireçtaşı mağarasının içinde yürüdü mü?",
      ua: "Даніе́ль коли́-не́будь ходи́в усере́дині вапняко́вої пече́ри?",
      uaPron: "daniEL koLI NEbud hoDIV useREdıni vapnyaKOvoyi peÇErı",
      correctIndex: 1,
      options: [
        {
          en: "Did Daniel ever walked inside a limestone cave?",
          pron: "did DENyıl Evır vookt inSAYD ı LAYMstoun keyv",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Has Daniel ever walked inside a limestone cave?",
          pron: "hez DENyıl Evır vookt inSAYD ı LAYMstoun keyv",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Daniel walked inside a limestone cave last August.",
          pron: "DENyıl vookt inSAYD ı LAYMstoun keyv lest OOgıst",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen ağustosta gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Daniel ever walked inside a limestone cave?",
          pron: "hev DENyıl Evır vookt inSAYD ı LAYMstoun keyv",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Daniel' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Daniel never walked inside a limestone cave?",
          pron: "hez DENyıl NEvır vookt inSAYD ı LAYMstoun keyv",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (walked)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (walked)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (walked)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Servisi (Present Perfect - just)",
      tr: "Garson az önce masaya bir sürahi soğuk limonata getirdi.",
      ua: "Офіціа́нт що́йно прині́с гле́чик холо́дного лимона́ду на стіл.",
      uaPron: "ofitsiANT ŞÇOYno prıNİS HLEçık hoLODnoho lımoNAdu na stil",
      correctIndex: 3,
      options: [
        {
          en: "The waiter has just bring a pitcher of cold lemonade.",
          pron: "dı VEYtır hez cast bring ı Pİçır ov kould LEmıneyd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('bring') değil 3. hali ('brought') kullanılmalıdır."
        },
        {
          en: "The waiter brought a pitcher of cold lemonade five minutes ago.",
          pron: "dı VEYtır broot ı Pİçır ov kould LEmıneyd fayv Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek limonatanın beş dakika önce getirildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The waiter has just brought cold lemonade yesterday afternoon.",
          pron: "dı VEYtır hez cast broot kould LEmıneyd YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' (dün öğleden sonra) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The waiter has just brought a pitcher of cold lemonade.",
          pron: "dı VEYtır hez cast broot ı Pİçır ov kould LEmıneyd",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The waiter have just brought a pitcher of cold lemonade.",
          pron: "dı VEYtır hev cast broot ı Pİçır ov kould LEmıneyd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The waiter' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (bring - brought - brought)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (bring - brought - brought)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (bring - brought - brought)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Uçuş Hazırlığı (Present Perfect - already)",
      tr: "Yolcular ağır valizlerini biniş kapısında çoktan tarttılar.",
      ua: "Пасажи́ри вже зва́жили свої́ важкі́ валі́зи бі́ля ви́ходу на поса́дку.",
      uaPron: "pasaJIrı vje ZVAjılı svoYİ vajKİ vaLİzı Bİlya VIhodu na poSADku",
      correctIndex: 0,
      options: [
        {
          en: "The passengers have already weighed their heavy suitcases at the gate.",
          pron: "dı PEsıncırz hev oolREdi veyd deır HEvi SUUTkeysız et dı geyt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The passengers already weigh their heavy suitcases at the gate today.",
          pron: "dı PEsıncırz oolREdi vey deır HEvi SUUTkeysız et dı geyt tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir tartma işlemini anlatmak için Geniş Zaman ('weigh') değil Present Perfect ('have already weighed') kullanılmalıdır."
        },
        {
          en: "The passengers weighed their heavy suitcases at the airport yesterday.",
          pron: "dı PEsıncırz veyd deır HEvi SUUTkeysız et di ERport YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek valizlerin dün havaalanında tartıldığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The passengers have weighed their heavy suitcases at the gate yet.",
          pron: "dı PEsıncırz hev veyd deır HEvi SUUTkeysız et dı geyt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The passengers has already weighed their heavy suitcases at the gate.",
          pron: "dı PEsıncırz hez oolREdi veyd deır HEvi SUUTkeysız et dı geyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (weighed)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (weighed)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (weighed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Masa Tenisi (Present Perfect - yet)",
      tr: "Mason henüz yeni masa tenisi raketlerini kutusundan çıkarmadı.",
      ua: "Ме́йсон ще не діста́в свої́ нові́ раке́тки для насті́льного те́нісу.",
      uaPron: "MEYson şçe ne disTAV svoYİ noVİ raKETkı dlya naSTİLnoho TEnisu",
      correctIndex: 4,
      options: [
        {
          en: "Mason didn\'t unpacked his new table tennis paddles yet.",
          pron: "MEYsın Dİdınt anPEKT hiz nyuu TEYbıl TEnıs PEdılz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn\'t' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn\'t + V3' kullanılır."
        },
        {
          en: "Mason unpacked his new table tennis paddles last night.",
          pron: "MEYsın anPEKT hiz nyuu TEYbıl TEnıs PEdılz lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek raketlerin dün gece çıkarıldığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Mason hasn\'t already unpacked his table tennis paddles yet.",
          pron: "MEYsın HEzınt oolREdi anPEKT hiz TEYbıl TEnıs PEdılz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Mason haven\'t unpacked his new table tennis paddles yet.",
          pron: "MEYsın HEvınt anPEKT hiz nyuu TEYbıl TEnıs PEdılz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mason' tekil özne olduğu için 'haven\'t' yerine 'hasn\'t' kullanılmalıdır."
        },
        {
          en: "Mason hasn\'t unpacked his new table tennis paddles yet.",
          pron: "MEYsın HEzınt anPEKT hiz nyuu TEYbıl TEnıs PEdılz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn\'t + V3 (unpacked) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn\'t + V3 (unpacked) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn\'t + V3 (unpacked) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Yemek Kitabı Yazımı (Present Perfect - for)",
      tr: "Kuzenim yedi yıldır sağlıklı fırın tarifleri yazıyor.",
      ua: "Мій двою́рідний брат пи́ше реце́пти кори́сної ви́пічки вже сім ро́ків.",
      uaPron: "miy dvoYUridnıy brat PIşe reTSEPtı koRIsnoyi VIpiçkı vje sim ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My cousin writes healthy baking recipes for seven years.",
          pron: "may KAzın rayts HELθi BEYking REsıpiz for SEvın yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for seven years' (yedi yıldır) geçmişten bugüne süren bir uğraşı anlatır; Geniş Zaman ('writes') kullanılmaz."
        },
        {
          en: "My cousin has written healthy baking recipes since seven years.",
          pron: "may KAzın hez Rİtın HELθi BEYking REsıpiz sins SEvın yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'seven years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My cousin has written healthy baking recipes for seven years.",
          pron: "may KAzın hez Rİtın HELθi BEYking REsıpiz for SEvın yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My cousin published a healthy baking book seven years ago.",
          pron: "may KAzın PABlışt ı HELθi BEYking buk SEvın yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kitabın yedi yıl önce yayımlandığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My cousin have written healthy baking recipes for seven years.",
          pron: "may KAzın hev Rİtın HELθi BEYking REsıpiz for SEvın yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My cousin' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for seven years') ifade ederken tekil öznelerle 'has + V3 (write - wrote - written)' kullanılır.",
      expEN: "Use 'has + V3 (write - wrote - written)' with singular subjects and 'for seven years' for an ongoing activity.",
      expUA: "Для діяльності, що почалася в минулому й триває дотепер ('for seven years'), в однині вживається 'has + V3 (write - wrote - written)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Yabancı Dil Kursu (Present Perfect - since)",
      tr: "Clara nisan ayından beri akşam kursunda İtalyanca öğreniyor.",
      ua: "Кла́ра вивча́є італі́йську мо́ву на вечі́рніх ку́рсах із кві́тня.",
      uaPron: "KLAra vıvÇAye itaLİYsku MOvu na veÇİRnih KURsah iz KVİTnya",
      correctIndex: 0,
      options: [
        {
          en: "Clara has studied Italian at the evening school since April.",
          pron: "KLErı hez STAdid iTELyın et di İİVning skuul sins EYprıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Clara studies Italian at the evening school since April.",
          pron: "KLErı STAdiz iTELyın et di İİVning skuul sins EYprıl",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since April' (nisandan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('studies') kullanılmaz."
        },
        {
          en: "Clara has studied Italian at the evening school for April.",
          pron: "KLErı hez STAdid iTELyın et di İİVning skuul for EYprıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'April' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Clara joined the beginner Italian class last April.",
          pron: "KLErı coynd dı biGİnır iTELyın kles lest EYprıl",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kursa katılma anının geçen nisan ayında gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Clara have studied Italian at the evening school since April.",
          pron: "KLErı hev STAdid iTELyın et di İİVning skuul sins EYprıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since April') belirtirken tekil öznelerle 'has + V3 (studied) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (studied) + since' with singular subjects when stating the starting month ('since April').",
      expUA: "Коли вказується місяць початку тривалої дії ('since April'), в однині вживається 'has + V3 (studied) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Gönüllü Botanik Ekibi (Present Perfect - How long)",
      tr: "Oliver ve Julia bu botanik parkında ne zamandır gönüllü yardım ediyorlar?",
      ua: "Як до́вго Оліве́р та Джу́лія допомага́ють у цьо́му ботані́чному па́рку?",
      uaPron: "yak DOVho oliVER ta DJUliya dopomaHAyut u TSYOmu botaNİÇnomu PARku",
      correctIndex: 3,
      options: [
        {
          en: "How long do Oliver and Julia help at this botanical park?",
          pron: "hau long duu ALıvır end CUUliı help et dis bıTENikıl paark",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Yardımın ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... help') kullanılmaz."
        },
        {
          en: "How long did Oliver and Julia helped at this botanical park?",
          pron: "hau long did ALıvır end CUUliı helpt et dis bıTENikıl paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Oliver and Julia start volunteering at this park?",
          pron: "ven did ALıvır end CUUliı staart valınTİİring et dis paark",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek gönüllülüğe ne zaman başladıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Oliver and Julia helped at this botanical park?",
          pron: "hau long hev ALıvır end CUUliı helpt et dis bıTENikıl paark",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Oliver and Julia helped at this botanical park?",
          pron: "hau long hez ALıvır end CUUliı helpt et dis bıTENikıl paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Oliver and Julia' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir desteğin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (helped)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (helped)' to ask about the duration of ongoing volunteering.",
      expUA: "Щоб запитати про тривалість волонтерства з підметом у множині, використовується 'How long + have + підмет + V3 (helped)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Tekne Gezisi (Past Simple - yesterday morning)",
      tr: "Dün sabah sakin körfezde beyaz bir yelkenli tekne gördük.",
      ua: "Вчо́ра вра́нці ми ба́чили бі́лий вітри́льник у спокі́йній зато́ці.",
      uaPron: "VÇOra VRANtsi mı BAçılı Bİlıy vitRILnık u spoKİyniy zaTOtsi",
      correctIndex: 4,
      options: [
        {
          en: "We have seen a white sailboat in the bay yesterday morning.",
          pron: "vii hev siin ı vayt SEYLbout in dı bey YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için 'have seen' kullanılamaz; doğrudan V2 ('saw') olmalıdır."
        },
        {
          en: "We have seen many white sailboats in this calm bay.",
          pron: "vii hev siin MEni vayt SEYLbouts in dis kaam bey",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden körfezde yelkenli görme deneyimini anlatan Present Perfect cümlesidir; 'dün sabah' bilgisini vermez."
        },
        {
          en: "We seed a white sailboat in the calm bay yesterday morning.",
          pron: "vii siid ı vayt SEYLbout in dı kaam bey YEStırdey MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'see' düzensiz bir fiildir; 2. hali '-ed' alarak 'seed' değil 'saw' olur."
        },
        {
          en: "We see a white sailboat in the calm bay yesterday morning.",
          pron: "vii sii ı vayt SEYLbout in dı kaam bey YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' geçmiş zamanı gösterdiği için fiil yalın halde ('see') değil 2. halde ('saw') olmalıdır."
        },
        {
          en: "We saw a white sailboat in the calm bay yesterday morning.",
          pron: "vii soo ı vayt SEYLbout in dı kaam bey YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday morning' (dün sabah) ile bitmiş geçmiş olaylar anlatılırken düzensiz fiil olan 'see' fiilinin 2. hali ('saw') kullanılır.",
      expEN: "With 'yesterday morning', use the Past Simple (V2: saw) of the irregular verb 'see' for completed past events.",
      expUA: "З виразом 'yesterday morning' для завершених подій у минулому вживається друга форма неправильного дієслова 'see' ('saw')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Hızlı Tren Bileti (Past Simple - When did...?)",
      tr: "Hannah Paris'e giden hızlı tren biletini ne zaman ayırttı?",
      ua: "Коли́ Ха́нна забронюва́ла квито́к на швидкісни́й по́їзд до Пари́жа?",
      uaPron: "koLI HANna zabronyuVAla kvıTOK na şvıdkısNIY POyizd do paRIja",
      correctIndex: 1,
      options: [
        {
          en: "When has Hannah booked her high-speed train ticket to Paris?",
          pron: "ven hez HEnı bukt hör HAY-spiid treyn Tİkıt tu PErıs",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... booked') kullanılmaz."
        },
        {
          en: "When did Hannah book her high-speed train ticket to Paris?",
          pron: "ven did HEnı buk hör HAY-spiid treyn Tİkıt tu PErıs",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Hannah booked her high-speed train ticket to Paris?",
          pron: "ven did HEnı bukt hör HAY-spiid treyn Tİkıt tu PErıs",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('book') kalır."
        },
        {
          en: "Hannah has already booked her high-speed train ticket to Paris.",
          pron: "HEnı hez oolREdi bukt hör HAY-spiid treyn Tİkıt tu PErıs",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek biletin çoktan ayırtıldığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Hannah booked her high-speed train ticket to Paris?",
          pron: "ven HEnı bukt hör HAY-spiid treyn Tİkıt tu PErıs",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin rezervasyon zamanı sorulurken 'When + did + özne + yalın fiil (book)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (book)' when asking about a specific past booking time.",
      expUA: "Для запитань із 'When' про точний час бронювання в минулому вживається 'When + did + підмет + початкове дієслово (book)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul ve Mektuplaşma (Present Perfect - sent)",
      tr: "Leo az önce Kanada'daki mektup arkadaşına bir kartpostal gönderdi.",
      ua: "Ле́о що́йно надісла́в листі́вку своє́му дру́гові по листува́нню в Кана́ду.",
      uaPron: "LEo ŞÇOYno nadısLAV lısTİVku svoYEmu DRUhovi po lıstuVANnyu v kaNAdu",
      correctIndex: 2,
      options: [
        {
          en: "Leo has just sended a postcard to his pen pal.",
          pron: "Lİİou hez cast SENdıd ı POUSTkaard tu hiz pen pel",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'send' düzensiz bir fiildir; 3. hali '-ed' alarak 'sended' değil 'sent' olur."
        },
        {
          en: "Leo sent a postcard to his pen pal yesterday morning.",
          pron: "Lİİou sent ı POUSTkaard tu hiz pen pel YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kartpostalın dün sabah gönderildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Leo has just sent a postcard to his pen pal.",
          pron: "Lİİou hez cast sent ı POUSTkaard tu hiz pen pel",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Leo has just sent a postcard to his pen pal yesterday.",
          pron: "Lİİou hez cast sent ı POUSTkaard tu hiz pen pel YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has sent' ile kullanılamaz."
        },
        {
          en: "Leo have just sent a postcard to his pen pal.",
          pron: "Lİİou hev cast sent ı POUSTkaard tu hiz pen pel",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Leo' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (send - sent - sent)' kullanılır.",
      expEN: "Use 'has + just + V3 (send - sent - sent)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (send - sent - sent)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 29 (SORULAR: 287 - 296 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Tarihi Deniz Feneri (Present Perfect - ever)",
      tr: "Clara hiç eski bir taş deniz fenerinin tepesine çıktı mı?",
      ua: "Кла́ра коли́-не́будь підніма́лася на верши́ну старо́го кам'яно́го маяка́?",
      uaPron: "KLAra koLI NEbud pidniMAlasya na verŞInu staROho kamyaNOho mayaKA",
      correctIndex: 2,
      options: [
        {
          en: "Did Clara ever climbed to the top of a stone lighthouse?",
          pron: "did KLErı Evır klaymd tu dı tap ov ı stoun LAYThaus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Clara climbed to the top of the lighthouse last July.",
          pron: "KLErı klaymd tu dı tap ov dı LAYThaus lest cuLAY",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen temmuzda gerçekleşmiş bitmiş bir tırmanışı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has Clara ever climbed to the top of a stone lighthouse?",
          pron: "hez KLErı Evır klaymd tu dı tap ov ı stoun LAYThaus",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Have Clara ever climbed to the top of a stone lighthouse?",
          pron: "hev KLErı Evır klaymd tu dı tap ov ı stoun LAYThaus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Clara never climbed to the top of a stone lighthouse?",
          pron: "hez KLErı NEvır klaymd tu dı tap ov ı stoun LAYThaus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (climbed)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (climbed)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (climbed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Servisi (Present Perfect - just)",
      tr: "Fırıncı az önce tepsiye sıcak peynirli poğaçalar dizdi.",
      ua: "Пе́кар що́йно ви́клав те́плі си́рні бу́лочки на де́ко.",
      uaPron: "PEkar ŞÇOYno VIklav TEPli SIRni BUloçkı na DEko",
      correctIndex: 0,
      options: [
        {
          en: "The baker has just placed warm cheese rolls on the tray.",
          pron: "dı BEYkır hez cast pleyst voorm çiiz roulz on dı trey",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The baker has just place warm cheese rolls on the tray.",
          pron: "dı BEYkır hez cast pleys voorm çiiz roulz on dı trey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('place') değil 3. hali ('placed') kullanılmalıdır."
        },
        {
          en: "The baker placed warm cheese rolls on the tray ten minutes ago.",
          pron: "dı BEYkır pleyst voorm çiiz roulz on dı trey ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek poğaçaların on dakika önce dizildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The baker has just placed warm cheese rolls yesterday morning.",
          pron: "dı BEYkır hez cast pleyst voorm çiiz roulz YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The baker have just placed warm cheese rolls on the tray.",
          pron: "dı BEYkır hev cast pleyst voorm çiiz roulz on dı trey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The baker' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (placed)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (placed)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (placed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Spor Kulübü (Present Perfect - already)",
      tr: "Yüzücüler yarıştan önce havuz kulvarlarını çoktan kontrol ettiler.",
      ua: "Плавці́ вже переві́рили дорі́жки басе́йну пе́ред запли́вом.",
      uaPron: "plavTSİ vje pereVİrılı doRİJkı baSEYnu PEred zaPLIvom",
      correctIndex: 4,
      options: [
        {
          en: "The swimmers already check the pool lanes before the race.",
          pron: "dı SVİmırz oolREdi çek dı puul leynz biFOOR dı reys",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir kontrol sonucunu anlatmak için Geniş Zaman ('check') değil Present Perfect ('have already checked') kullanılmalıdır."
        },
        {
          en: "The swimmers checked the pool lanes yesterday afternoon.",
          pron: "dı SVİmırz çekt dı puul leynz YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulvarların dün öğleden sonra kontrol edildiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The swimmers have checked the pool lanes yet.",
          pron: "dı SVİmırz hev çekt dı puul leynz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The swimmers has already checked the pool lanes.",
          pron: "dı SVİmırz hez oolREdi çekt dı puul leynz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The swimmers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The swimmers have already checked the pool lanes before the race.",
          pron: "dı SVİmırz hev oolREdi çekt dı puul leynz biFOOR dı reys",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (checked)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (checked)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (checked)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Kitap Okuma (Present Perfect - yet)",
      tr: "Julian henüz yeni bilim kurgu romanını bitirmedi.",
      ua: "Джу́ліан ще не дочита́в свій нови́й науко́во-фантасти́чний рома́н.",
      uaPron: "DJUlian şçe ne doçıTAV sviy noVIY nauKOvo-fantasTIÇnıy roMAN",
      correctIndex: 1,
      options: [
        {
          en: "Julian didn\'t finished his new science fiction novel yet.",
          pron: "CUUliın Dİdınt Fİnişt hiz nyuu SAYıns FİKşın NAvıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn\'t' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn\'t + V3' kullanılır."
        },
        {
          en: "Julian hasn\'t finished his new science fiction novel yet.",
          pron: "CUUliın HEzınt Fİnişt hiz nyuu SAYıns FİKşın NAvıl yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Julian finished his science fiction novel two days ago.",
          pron: "CUUliın Fİnişt hiz SAYıns FİKşın NAvıl tuu deyz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek romanın iki gün önce bitirildiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Julian hasn\'t already finished his science fiction novel yet.",
          pron: "CUUliın HEzınt oolREdi Fİnişt hiz SAYıns FİKşın NAvıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Julian haven\'t finished his new science fiction novel yet.",
          pron: "CUUliın HEvınt Fİnişt hiz nyuu SAYıns FİKşın NAvıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Julian' tekil özne olduğu için 'haven\'t' yerine 'hasn\'t' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn\'t + V3 (finished) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn\'t + V3 (finished) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn\'t + V3 (finished) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Müze Çalışması (Present Perfect - for)",
      tr: "Kuzenim on bir yıldır şehir tarih müzesinde rehberlik yapıyor.",
      ua: "Мій двою́рідний брат працю́є гі́дом у місько́му істори́чному музе́ї одина́дцять ро́ків.",
      uaPron: "miy dvoYUridnıy brat praTSYUye Hİdom u misKOmu ıstoRIÇnomu muZEyi odıNADtsyat ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "My cousin works at the history museum for eleven years.",
          pron: "may KAzın vörks et dı HİStıri myuuZİİım for iLEvın yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for eleven years' (on bir yıldır) geçmişten bugüne süren bir mesleği anlatır; Geniş Zaman ('works') kullanılmaz."
        },
        {
          en: "My cousin has worked at the history museum since eleven years.",
          pron: "may KAzın hez vörkt et dı HİStıri myuuZİİım sins iLEvın yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eleven years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My cousin started working at the history museum eleven years ago.",
          pron: "may KAzın STAARtıd VÖRking et dı HİStıri myuuZİİım iLEvın yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek müzede çalışmaya başlama anının on bir yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My cousin has worked at the history museum for eleven years.",
          pron: "may KAzın hez vörkt et dı HİStıri myuuZİİım for iLEvın yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My cousin have worked at the history museum for eleven years.",
          pron: "may KAzın hev vörkt et dı HİStıri myuuZİİım for iLEvın yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My cousin' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for eleven years') ifade ederken tekil öznelerle 'has + V3 (worked)' kullanılır.",
      expEN: "Use 'has + V3 (worked)' with singular subjects and 'for eleven years' for a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for eleven years'), в однині вживається 'has + V3 (worked)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Müzik Okulu (Present Perfect - since)",
      tr: "Nora ocak ayından beri akşam okulunda piyano çalışıyor.",
      ua: "Но́ра гра́є на піані́но у вечі́рній шко́лі із сі́чня.",
      uaPron: "NOra HRAye na piaNİno u veÇİRniy ŞKOli iz SİÇnya",
      correctIndex: 2,
      options: [
        {
          en: "Nora practices the piano at evening school since January.",
          pron: "NOOrı PREKtısız dı piEnou et İİVning skuul sins CENyueri",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since January' (ocaktan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('practices') kullanılmaz."
        },
        {
          en: "Nora has practiced the piano at evening school for January.",
          pron: "NOOrı hez PREKtıst dı piEnou et İİVning skuul for CENyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'January' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Nora has practiced the piano at evening school since January.",
          pron: "NOOrı hez PREKtıst dı piEnou et İİVning skuul sins CENyueri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Nora started her evening piano lessons last January.",
          pron: "NOOrı STAARtıd hör İİVning piEnou LEsınz lest CENyueri",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek piyano derslerinin geçen ocak ayında başladığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Nora have practiced the piano at evening school since January.",
          pron: "NOOrı hev PREKtıst dı piEnou et İİVning skuul sins CENyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nora' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since January') belirtirken tekil öznelerle 'has + V3 (practiced) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (practiced) + since' with singular subjects when stating the starting month ('since January').",
      expUA: "Коли вказується місяць початку тривалої дії ('since January'), в однині вживається 'has + V3 (practiced) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Gönüllü Barınak Ekibi (Present Perfect - How long)",
      tr: "Leo ve Maya bu köpek barınağında ne zamandır gönüllü çalışıyorlar?",
      ua: "Як до́вго Ле́о та Ма́йя волонте́рять у цьо́му приту́лку для соба́к?",
      uaPron: "yak DOVho LEo ta MAYya volonTEryat u TSYOmu prıTULku dlya soBAK",
      correctIndex: 0,
      options: [
        {
          en: "How long have Leo and Maya volunteered at this dog shelter?",
          pron: "hau long hev Lİİou end MAYı valınTİİRD et dis dog ŞELtır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long do Leo and Maya volunteer at this dog shelter?",
          pron: "hau long duu Lİİou end MAYı valınTİİR et dis dog ŞELtır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gönüllülük süresinin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... volunteer') kullanılmaz."
        },
        {
          en: "How long did Leo and Maya volunteered at this dog shelter?",
          pron: "hau long did Lİİou end MAYı valınTİİRD et dis dog ŞELtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Leo and Maya visit this local dog shelter?",
          pron: "ven did Lİİou end MAYı Vİzıt dis LOUkıl dog ŞELtır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek barınağı ne zaman ziyaret ettiklerini soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Leo and Maya volunteered at this dog shelter?",
          pron: "hau long hez Lİİou end MAYı valınTİİRD et dis dog ŞELtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Leo and Maya' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir faaliyetin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (volunteered)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (volunteered)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість волонтерської діяльності з підметом у множині, використовується 'How long + have + підмет + V3 (volunteered)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Sahil Gezisi (Past Simple - yesterday afternoon)",
      tr: "Dün öğleden sonra sahilde beyaz deniz kabukları topladık.",
      ua: "Вчо́ра вдень ми збира́ли бі́лі морські́ му́шлі на пля́жі.",
      uaPron: "VÇOra vden mı zbıRAlı Bİli morSKİ MUŞli na PLYAji",
      correctIndex: 4,
      options: [
        {
          en: "We have collected white seashells on the beach yesterday afternoon.",
          pron: "vii hev kıLEKtıd vayt Sİİşelz on dı biiç YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' (dün öğleden sonra) kesin geçmiş zaman zarfı olduğu için 'have collected' kullanılamaz; doğrudan V2 ('collected') olmalıdır."
        },
        {
          en: "We have collected many white seashells on this beach before.",
          pron: "vii hev kıLEKtıd MEni vayt Sİİşelz on dis biiç biFOOR",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden sahilde daha önce deniz kabuğu toplama deneyimini anlatan Present Perfect cümlesidir; 'dün öğleden sonra' bilgisini vermez."
        },
        {
          en: "We did collected white seashells on the beach yesterday afternoon.",
          pron: "vii did kıLEKtıd vayt Sİİşelz on dı biiç YEStırdey eftırNUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('collected') kullanılır."
        },
        {
          en: "We collect white seashells on the beach yesterday afternoon.",
          pron: "vii kıLEKT vayt Sİİşelz on dı biiç YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' geçmiş zamanı gösterdiği için fiil yalın halde ('collect') değil 2. halde ('collected') olmalıdır."
        },
        {
          en: "We collected white seashells on the beach yesterday afternoon.",
          pron: "vii kıLEKtıd vayt Sİİşelz on dı biiç YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday afternoon' (dün öğleden sonra) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: collected) kullanılır.",
      expEN: "Always use the Past Simple (V2: collected) with specific past time expressions like 'yesterday afternoon'.",
      expUA: "З точними вказівниками минулого часу, такими як 'yesterday afternoon', завжди вживається Past Simple (V2: collected)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Yeni Bisiklet Alışverişi (Past Simple - When did...?)",
      tr: "Arthur yeni yeşil şehir bisikletini ne zaman satın aldı?",
      ua: "Коли́ А́ртур купи́в свій нови́й зеле́ний міськи́й велосипе́д?",
      uaPron: "koLI ARtur kuPIV sviy noVIY zeLEnıy misKIY velosıPED",
      correctIndex: 1,
      options: [
        {
          en: "When has Arthur bought his new green city bicycle?",
          pron: "ven hez AARθır boot hiz nyuu griin Sİti BAYsıkıl",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "When did Arthur buy his new green city bicycle?",
          pron: "ven did AARθır bay hiz nyuu griin Sİti BAYsıkıl",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Arthur bought his new green city bicycle?",
          pron: "ven did AARθır boot hiz nyuu griin Sİti BAYsıkıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Arthur has already bought a new green city bicycle.",
          pron: "AARθır hez oolREdi boot ı nyuu griin Sİti BAYsıkıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek bisikletin çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Arthur bought his new green city bicycle?",
          pron: "ven AARθır boot hiz nyuu griin Sİti BAYsıkıl",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin satın alma zamanı sorulurken 'When + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (buy)' when asking about a specific past purchase time.",
      expUA: "Для запитань із 'When' про точний час покупки в минулому вживається 'When + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul ve Mektuplaşma (Present Perfect - given)",
      tr: "Öğretmen az önce öğrencilere yeni okuma kitaplarını verdi.",
      ua: "Вчи́тель що́йно розда́в у́чням нові́ книжки́ для чита́ння.",
      uaPron: "VÇItel ŞÇOYno rozDAV UÇnyam noVİ knıjKI dlya çıTANnya",
      correctIndex: 3,
      options: [
        {
          en: "The teacher has just gave new reading books to students.",
          pron: "dı Tİİçır hez cast geyv nyuu Rİİding buks tu STUUdınts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('gave') değil 3. hali ('given') kullanılmalıdır."
        },
        {
          en: "The teacher gave new reading books to students yesterday morning.",
          pron: "dı Tİİçır geyv nyuu Rİİding buks tu STUUdınts YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kitapların dün sabah verildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The teacher has just given new reading books yesterday.",
          pron: "dı Tİİçır hez cast Gİvın nyuu Rİİding buks YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has given' ile kullanılamaz."
        },
        {
          en: "The teacher has just given new reading books to students.",
          pron: "dı Tİİçır hez cast Gİvın nyuu Rİİding buks tu STUUdınts",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The teacher have just given new reading books to students.",
          pron: "dı Tİİçır hev cast Gİvın nyuu Rİİding buks tu STUUdınts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The teacher' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (give - gave - given)' kullanılır.",
      expEN: "Use 'has + just + V3 (give - gave - given)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (give - gave - given)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 30 (SORULAR: 297 - 306 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Yerel Pazar ve Baharat (Present Perfect - ever)",
      tr: "Hannah hiç eski baharat çarşısından taze zencefil satın aldı mı?",
      ua: "Ха́нна коли́-не́будь купува́ла сві́жий імби́р на старо́му ри́нку спе́цій?",
      uaPron: "HANna koLI NEbud kupuVAla SVİjıy imBIR na staROmu RİNku SPEtsiy",
      correctIndex: 1,
      options: [
        {
          en: "Did Hannah ever bought fresh ginger at the spice market?",
          pron: "did HEnı Evır boot freş CİNcır et dı spays MAARkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra düzensiz fiilin 2. veya 3. hali ('bought') kullanılmaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Has Hannah ever bought fresh ginger at the spice market?",
          pron: "hez HEnı Evır boot freş CİNcır et dı spays MAARkıt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Hannah bought fresh ginger at the spice market last Friday.",
          pron: "HEnı boot freş CİNcır et dı spays MAARkıt lest FRAYdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen cuma gerçekleşmiş bitmiş bir alışverişi bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Hannah ever bought fresh ginger at the spice market?",
          pron: "hev HEnı Evır boot freş CİNcır et dı spays MAARkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Hannah' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Hannah never bought fresh ginger at the spice market?",
          pron: "hez HEnı NEvır boot freş CİNcır et dı spays MAARkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (buy - bought - bought)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (buy - bought - bought)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (buy - bought - bought)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kütüphane Görevi (Present Perfect - just)",
      tr: "Kütüphaneci az önce iade edilen kitapları ön arabaya yerleştirdi.",
      ua: "Бібліоте́кар що́йно покла́в пове́рнуті книжки́ на пере́дній візо́к.",
      uaPron: "biblioTEkar ŞÇOYno poKLAV poVERnuti knıjKI na peREDniy viZOK",
      correctIndex: 3,
      options: [
        {
          en: "The librarian has just place returned books on the cart.",
          pron: "dı layBREriın hez cast pleys riTÖRND buks on dı kaart",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra ana fiilin yalın hali ('place') değil 3. hali ('placed') kullanılmalıdır."
        },
        {
          en: "The librarian placed returned books on the cart ten minutes ago.",
          pron: "dı layBREriın pleyst riTÖRND buks on dı kaart ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kitapların on dakika önce arabaya konulduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The librarian has just placed returned books on the cart yesterday.",
          pron: "dı layBREriın hez cast pleyst riTÖRND buks on dı kaart YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The librarian has just placed returned books on the cart.",
          pron: "dı layBREriın hez cast pleyst riTÖRND buks on dı kaart",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The librarian have just placed returned books on the cart.",
          pron: "dı layBREriın hev cast pleyst riTÖRND buks on dı kaart",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The librarian' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (placed)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (placed)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (placed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Tren Yolculuğu (Present Perfect - already)",
      tr: "Yolcular ağır sırt çantalarını üst raflara çoktan koydular.",
      ua: "Пасажи́ри вже покла́ли свої́ важкі́ рюкзаки́ на ве́рхні поли́ці.",
      uaPron: "pasaJIrı vje poKLAlı svoYİ vajKİ ryukzaKI na VERHni poLItsi",
      correctIndex: 0,
      options: [
        {
          en: "The passengers have already put their heavy backpacks on upper racks.",
          pron: "dı PEsıncırz hev oolREdi put deır HEvi BEKpeks on Apır reks",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The passengers already put their heavy backpacks on racks yesterday.",
          pron: "dı PEsıncırz oolREdi put deır HEvi BEKpeks on reks YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı ile 'already' birlikte kullanılmaz; tamamlanmış güncel sonuç için 'have already put' gerekir."
        },
        {
          en: "The passengers put their heavy backpacks on upper racks ten minutes ago.",
          pron: "dı PEsıncırz put deır HEvi BEKpeks on Apır reks ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek çantaların on dakika önce yerleştirildiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The passengers have put their heavy backpacks on upper racks yet.",
          pron: "dı PEsıncırz hev put deır HEvi BEKpeks on Apır reks yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The passengers has already put their heavy backpacks on upper racks.",
          pron: "dı PEsıncırz hez oolREdi put deır HEvi BEKpeks on Apır reks",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle düzensiz fiilin 3. haliyle 'have already + V3 (put - put - put)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (put - put - put)' to show an action is already done.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (put - put - put)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Mutfak Hazırlığı (Present Perfect - yet)",
      tr: "Mason henüz taze portakalları kahvaltı için sıkmadı.",
      ua: "Ме́йсон ще не ви́чавив сві́жі апельси́ни на сніда́нок.",
      uaPron: "MEYson şçe ne VIçavıv SVİji apelSInı na sniDAnok",
      correctIndex: 4,
      options: [
        {
          en: "Mason didn\'t squeezed the fresh oranges for breakfast yet.",
          pron: "MEYsın Dİdınt skviizd dı freş ORıncız for BREKfıst yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn\'t' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn\'t + V3' kullanılır."
        },
        {
          en: "Mason squeezed the fresh oranges for breakfast yesterday morning.",
          pron: "MEYsın skviizd dı freş ORıncız for BREKfıst YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek portakalların dün sabah sıkıldığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Mason hasn\'t already squeezed the fresh oranges for breakfast yet.",
          pron: "MEYsın HEzınt oolREdi skviizd dı freş ORıncız for BREKfıst yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Mason haven\'t squeezed the fresh oranges for breakfast yet.",
          pron: "MEYsın HEvınt skviizd dı freş ORıncız for BREKfıst yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mason' tekil özne olduğu için 'haven\'t' yerine 'hasn\'t' kullanılmalıdır."
        },
        {
          en: "Mason hasn\'t squeezed the fresh oranges for breakfast yet.",
          pron: "MEYsın HEzınt skviizd dı freş ORıncız for BREKfıst yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn\'t + V3 (squeezed) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn\'t + V3 (squeezed) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn\'t + V3 (squeezed) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Yabancı Dil Kulübü (Present Perfect - for)",
      tr: "Kız kardeşim beş yıldır kulüpte Almanca konuşma pratiği yapıyor.",
      ua: "Моя́ сестра́ практику́є розмо́вну німе́цьку в клу́бі вже п\'ять ро́ків.",
      uaPron: "moYA sesTRA praktıKUye rozMOVnu niMETSku v KLUbi vje pyat ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My sister practices spoken German at the club for five years.",
          pron: "may SİStır PREKtısız SPOUkın CÖRmın et dı klab for fayv yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for five years' (beş yıldır) geçmişten bugüne süren bir uğraşı anlatır; Geniş Zaman ('practices') kullanılmaz."
        },
        {
          en: "My sister has practiced spoken German at the club since five years.",
          pron: "may SİStır hez PREKtıst SPOUkın CÖRmın et dı klab sins fayv yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'five years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My sister has practiced spoken German at the club for five years.",
          pron: "may SİStır hez PREKtıst SPOUkın CÖRmın et dı klab for fayv yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My sister joined the German conversation club five years ago.",
          pron: "may SİStır coynd dı CÖRmın kanvırSEYşın klab fayv yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kulübe katılma anının beş yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My sister have practiced spoken German at the club for five years.",
          pron: "may SİStır hev PREKtıst SPOUkın CÖRmın et dı klab for fayv yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My sister' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for five years') ifade ederken tekil öznelerle 'has + V3 (practiced)' kullanılır.",
      expEN: "Use 'has + V3 (practiced)' with singular subjects and 'for five years' for an ongoing practice.",
      expUA: "Для практики, що почалася в минулому й триває дотепер ('for five years'), в однині вживається 'has + V3 (practiced)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Gönüllü Bakım (Present Perfect - since)",
      tr: "Olivia kasım ayından beri toplum bahçesinde genç ağaçları suluyor.",
      ua: "Олі́вія полива́є молоді́ дере́ва в грома́дському саду́ з листопа́да.",
      uaPron: "oLİviya polıVAye moloDİ deREva v hroMADskomu saDU z lıstoPAda",
      correctIndex: 0,
      options: [
        {
          en: "Olivia has watered young trees at the garden since November.",
          pron: "ıLİviı hez VOtırd yang triiz et dı GAARdın sins nouVEMbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Olivia waters young trees at the garden since November.",
          pron: "ıLİviı VOtırz yang triiz et dı GAARdın sins nouVEMbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since November' (kasımdan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('waters') kullanılmaz."
        },
        {
          en: "Olivia has watered young trees at the garden for November.",
          pron: "ıLİviı hez VOtırd yang triiz et dı GAARdın for nouVEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'November' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Olivia planted five young apple trees last November.",
          pron: "ıLİviı PLENtıd fayv yang Epıl triiz lest nouVEMbır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen kasım ayında ağaç dikildiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Olivia have watered young trees at the garden since November.",
          pron: "ıLİviı hev VOtırd yang triiz et dı GAARdın sins nouVEMbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Olivia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since November') belirtirken tekil öznelerle 'has + V3 (watered) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (watered) + since' with singular subjects when stating the starting month ('since November').",
      expUA: "Коли вказується місяць початку тривалої дії ('since November'), в однині вживається 'has + V3 (watered) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Müzik Ekibi (Present Perfect - How long)",
      tr: "Sophia ve Ethan bu şehir korosunda ne zamandır şarkı söylüyorlar?",
      ua: "Як до́вго Софі́я та І́тан співа́ють у цьо́му місько́му хо́рі?",
      uaPron: "yak DOVho soFİya ta İtan spiVAyut u TSYOmu misKOmu HOri",
      correctIndex: 3,
      options: [
        {
          en: "How long do Sophia and Ethan sing in this city choir?",
          pron: "hau long duu souFİİı end İİθın sing in dis Sİti KVAYır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... sing') kullanılmaz."
        },
        {
          en: "How long have Sophia and Ethan sang in this city choir?",
          pron: "hau long hev souFİİı end İİθın seng in dis Sİti KVAYır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'have' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('sang') değil 3. hali ('sung') kullanılmalıdır."
        },
        {
          en: "When did Sophia and Ethan join this local city choir?",
          pron: "ven did souFİİı end İİθın coyn dis LOUkıl Sİti KVAYır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek koroya ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Sophia and Ethan sung in this city choir?",
          pron: "hau long hev souFİİı end İİθın sang in dis Sİti KVAYır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Sophia and Ethan sung in this city choir?",
          pron: "hau long hez souFİİı end İİθın sang in dis Sİti KVAYır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Sophia and Ethan' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir müzik faaliyetinin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (sing - sang - sung)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (sing - sang - sung)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість співу в хорі з підметом у множині, використовується 'How long + have + підмет + V3 (sing - sang - sung)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Liman Gezisi (Past Simple - yesterday)",
      tr: "Dün akşam liman kenarındaki küçük restoranda taze karides yedik.",
      ua: "Вчо́ра вве́чері ми ї́ли сві́жі креве́тки в мале́нькому рестора́ні бі́ля га́вані.",
      uaPron: "VÇOra VVEçeri mı Yİlı SVİji kreVETkı v maLENkomu restoRAni Bİlya HAvani",
      correctIndex: 4,
      options: [
        {
          en: "We have eaten fresh shrimp at the harbor restaurant yesterday.",
          pron: "vii hev İİtın freş şrimp et dı HAARbır REStırant YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have eaten' kullanılamaz; doğrudan V2 ('ate') olmalıdır."
        },
        {
          en: "We have eaten fresh shrimp at this harbor restaurant twice.",
          pron: "vii hev İİtın freş şrimp et dis HAARbır REStırant tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden restoranda iki kez karides yeme deneyimini anlatan Present Perfect cümlesidir; 'dün' bilgisini vermez."
        },
        {
          en: "We eated fresh shrimp at the harbor restaurant yesterday.",
          pron: "vii İİtıd freş şrimp et dı HAARbır REStırant YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eat' düzensiz bir fiildir; 2. hali '-ed' alarak 'eated' değil 'ate' olur."
        },
        {
          en: "We eat fresh shrimp at the harbor restaurant yesterday.",
          pron: "vii iit freş şrimp et dı HAARbır REStırant YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' geçmiş zamanı gösterdiği için fiil yalın halde ('eat') değil 2. halde ('ate') olmalıdır."
        },
        {
          en: "We ate fresh shrimp at the harbor restaurant yesterday.",
          pron: "vii eyt freş şrimp et dı HAARbır REStırant YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday' (dün) ile bitmiş geçmiş yemekler anlatılırken düzensiz fiil olan 'eat' fiilinin 2. hali ('ate') kullanılır.",
      expEN: "With 'yesterday', use the Past Simple (V2: ate) of the irregular verb 'eat' for completed past meals.",
      expUA: "Зі словом 'yesterday' для завершених прийомів їжі в минулому вживається друга форма неправильного дієслова 'eat' ('ate')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Doğa Fotoğrafı (Past Simple - When did...?)",
      tr: "Caleb ormanda o nadir beyaz baykuşu ne zaman fotoğrafladı?",
      ua: "Коли́ Ка́леб сфотографува́в ту рі́дкісну бі́лу сову́ в лі́сі?",
      uaPron: "koLI KAleb sfotohrafuVAV tu RİDkisnu Bİlu soVU v Lİsi",
      correctIndex: 1,
      options: [
        {
          en: "When has Caleb photographed that rare white owl in the forest?",
          pron: "ven hez KEYlıb FOUtıgreft det reır vayt aul in dı FOrıst",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('has ... photographed') kullanılmaz."
        },
        {
          en: "When did Caleb photograph that rare white owl in the forest?",
          pron: "ven did KEYlıb FOUtıgref det reır vayt aul in dı FOrıst",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Caleb photographed that rare white owl in the forest?",
          pron: "ven did KEYlıb FOUtıgreft det reır vayt aul in dı FOrıst",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('photograph') kalır."
        },
        {
          en: "Caleb has just photographed a rare white owl in the forest.",
          pron: "KEYlıb hez cast FOUtıgreft ı reır vayt aul in dı FOrıst",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek baykuşun az önce fotoğraflandığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Caleb photographed that rare white owl in the forest?",
          pron: "ven KEYlıb FOUtıgreft det reır vayt aul in dı FOrıst",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin çekim zamanı sorulurken 'When + did + özne + yalın fiil (photograph)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (photograph)' when asking about a specific past time.",
      expUA: "Для запитань із 'When' про точний час у минулому вживається 'When + did + підмет + початкове дієслово (photograph)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Havaalanı Karşılaması (Present Perfect - met)",
      tr: "Amcam az önce varış kapısında Kanadalı misafirleriyle buluştu.",
      ua: "Мій дя́дько що́йно зустрі́в свої́х кана́дських госте́й бі́ля ви́ходу.",
      uaPron: "miy DYADko ŞÇOYno zusTRİV svoYİH kaNADskıh hosTEY Bİlya VIhodu",
      correctIndex: 2,
      options: [
        {
          en: "My uncle has just meeted his Canadian guests at the gate.",
          pron: "may ANkıl hez cast Mİİtıd hiz kıNEYdiın gests et dı geyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'meet' düzensiz bir fiildir; 3. hali '-ed' alarak 'meeted' değil 'met' olur."
        },
        {
          en: "My uncle met his Canadian guests at the airport yesterday afternoon.",
          pron: "may ANkıl met hiz kıNEYdiın gests et di ERport YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek buluşmanın dün öğleden sonra gerçekleştiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "My uncle has just met his Canadian guests at the gate.",
          pron: "may ANkıl hez cast met hiz kıNEYdiın gests et dı geyt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My uncle has just met his Canadian guests yesterday.",
          pron: "may ANkıl hez cast met hiz kıNEYdiın gests YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has met' ile kullanılamaz."
        },
        {
          en: "My uncle have just met his Canadian guests at the gate.",
          pron: "may ANkıl hev cast met hiz kıNEYdiın gests et dı geyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My uncle' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (meet - met - met)' kullanılır.",
      expEN: "Use 'has + just + V3 (meet - met - met)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (meet - met - met)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 31 (SORULAR: 307 - 316 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Yerel Müzik ve Enstrüman (Present Perfect - ever)",
      tr: "Owen hiç küçük bir köy meydanında akordeon çaldı mı?",
      ua: "О́уен коли́-не́будь грав на акордео́ні на мале́нькій сільські́й пло́щі?",
      uaPron: "OUen koLI NEbud hrav na akordeOni na maLENkiy silSKİY PLOşçi",
      correctIndex: 0,
      options: [
        {
          en: "Has Owen ever played the accordion in a village square?",
          pron: "hez OUın Evır pleyd di ıKOORdiın in ı Vİlic skveır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Did Owen ever played the accordion in a village square?",
          pron: "did OUın Evır pleyd di ıKOORdiın in ı Vİlic skveır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Owen played the accordion in a village square last August.",
          pron: "OUın pleyd di ıKOORdiın in ı Vİlic skveır lest OOgıst",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek geçen ağustosta gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Owen ever played the accordion in a village square?",
          pron: "hev OUın Evır pleyd di ıKOORdiın in ı Vİlic skveır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Owen' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Owen never played the accordion in a village square?",
          pron: "hez OUın NEvır pleyd di ıKOORdiın in ı Vİlic skveır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (played)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (played)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (played)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Hazırlığı (Present Perfect - just)",
      tr: "Garson az önce tahta masaya taze nane limonatası koydu.",
      ua: "Офіціа́нт що́йно поста́вив сві́жий м'я́тний лимона́д на дерев'я́ний стіл.",
      uaPron: "ofitsiANT ŞÇOYno poSTAvıv SVİjıy MYATnıy lımoNAD na derevYAnıy stil",
      correctIndex: 2,
      options: [
        {
          en: "The waiter has just set fresh mint lemonade yesterday.",
          pron: "dı VEYtır hez cast set freş mint LEmıneyd YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The waiter set fresh mint lemonade on the table ten minutes ago.",
          pron: "dı VEYtır set freş mint LEmıneyd on dı TEYbıl ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek limonatanın on dakika önce konulduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The waiter has just set fresh mint lemonade on the wooden table.",
          pron: "dı VEYtır hez cast set freş mint LEmıneyd on dı VUdın TEYbıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The waiter has just setted fresh mint lemonade on the table.",
          pron: "dı VEYtır hez cast SEtıd freş mint LEmıneyd on dı TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'set' düzensiz bir fiildir ve 3. hali '-ed' almaz ('set - set - set')."
        },
        {
          en: "The waiter have just set fresh mint lemonade on the wooden table.",
          pron: "dı VEYtır hev cast set freş mint LEmıneyd on dı VUdın TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The waiter' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle düzensiz fiilin 3. haliyle 'has + just + V3 (set - set - set)' kullanılır.",
      expEN: "Use 'has + just + V3 (set - set - set)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (set - set - set)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Okul Sergisi (Present Perfect - already)",
      tr: "Öğrenciler suluboya manzara resimlerini duvar panosuna çoktan astılar.",
      ua: "У́чні вже пові́сили свої́ акваре́льні пейза́жі на сті́нну до́шку.",
      uaPron: "UÇni vje poVİsılı svoYİ akvaRELni peyZAji na STİNnu DOŞku",
      correctIndex: 4,
      options: [
        {
          en: "The students already hang their watercolor landscapes on the wall board.",
          pron: "dı STUUdınts oolREdi heng deır VOtırkalır LENDskeyps on dı vool boord",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir asma sonucunu anlatmak için Geniş Zaman ('hang') değil Present Perfect ('have already hung') kullanılmalıdır."
        },
        {
          en: "The students hung their watercolor landscapes on the board yesterday.",
          pron: "dı STUUdınts hang deır VOtırkalır LENDskeyps on dı boord YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek resimlerin dün asıldığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The students have hung their watercolor landscapes on the board yet.",
          pron: "dı STUUdınts hev hang deır VOtırkalır LENDskeyps on dı boord yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The students has already hung their watercolor landscapes on the board.",
          pron: "dı STUUdınts hez oolREdi hang deır VOtırkalır LENDskeyps on dı boord",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The students' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The students have already hung their watercolor landscapes on the board.",
          pron: "dı STUUdınts hev oolREdi hang deır VOtırkalır LENDskeyps on dı boord",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (hang - hung - hung)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (hang - hung - hung)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (hang - hung - hung)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Kışlık Eşyalar (Present Perfect - yet)",
      tr: "Amelia henüz kalın yün atkısını dolaptan çıkarmadı.",
      ua: "Аме́лія ще не діста́ла свій те́плий вовняни́й шарф із ша́фи.",
      uaPron: "aMEliya şçe ne disTAla sviy TEPlıy vovnyaNIY şarf iz ŞAfı",
      correctIndex: 1,
      options: [
        {
          en: "Amelia didn't took her thick wool scarf out of the closet yet.",
          pron: "ıMİİlyı Dİdınt tuk hör θik vul skaarf aut ov dı KLAzıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil 2. halde ('took') kullanılmaz; ayrıca 'yet' ile olumsuzluklarda 'hasn't + V3' gerekir."
        },
        {
          en: "Amelia hasn't taken her thick wool scarf out of the closet yet.",
          pron: "ıMİİlyı HEzınt TEYkın hör θik vul skaarf aut ov dı KLAzıt yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Amelia took her thick wool scarf out of the closet last night.",
          pron: "ıMİİlyı tuk hör θik vul skaarf aut ov dı KLAzıt lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek atkının dün gece çıkarıldığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Amelia hasn't already taken her thick wool scarf out yet.",
          pron: "ıMİİlyı HEzınt oolREdi TEYkın hör θik vul skaarf aut yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Amelia haven't taken her thick wool scarf out of the closet yet.",
          pron: "ıMİİlyı HEvınt TEYkın hör θik vul skaarf aut ov dı KLAzıt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Amelia' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle düzensiz fiilin 3. haliyle 'hasn't + V3 (take - took - taken) + yet' kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (take - took - taken) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (take - took - taken) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Mahalle Fırını (Present Perfect - for)",
      tr: "Kuzenim dört yıldır bu küçük fırında çavdar ekmeği pişiriyor.",
      ua: "Мій двою́рідний брат пече́ жи́тній хліб у цій пека́рні чоти́ри ро́ки.",
      uaPron: "miy dvoYUridnıy brat peÇE JİTniy hlib u tsiy peKARni çoTIrı ROkı",
      correctIndex: 3,
      options: [
        {
          en: "My cousin bakes rye bread at this small bakery for four years.",
          pron: "may KAzın beyks ray bred et dis smool BEYkıri for foor yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'for four years' (dört yıldır) geçmişten bugüne süren bir işi anlatır; Geniş Zaman ('bakes') kullanılmaz."
        },
        {
          en: "My cousin has baked rye bread at this bakery since four years.",
          pron: "may KAzın hez beykt ray bred et dis BEYkıri sins foor yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'four years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My cousin started working at this small bakery four years ago.",
          pron: "may KAzın STAARtıd VÖRking et dis smool BEYkıri foor yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek işe başlama anının dört yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My cousin has baked rye bread at this small bakery for four years.",
          pron: "may KAzın hez beykt ray bred et dis smool BEYkıri for foor yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My cousin have baked rye bread at this small bakery for four years.",
          pron: "may KAzın hev beykt ray bred et dis smool BEYkıri for foor yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My cousin' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for four years') ifade ederken tekil öznelerle 'has + V3 (baked)' kullanılır.",
      expEN: "Use 'has + V3 (baked)' with singular subjects and 'for four years' for a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for four years'), в однині вживається 'has + V3 (baked)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Yabancı Dil Kursu (Present Perfect - since)",
      tr: "Daniel mart ayından beri toplum merkezinde Japonca öğreniyor.",
      ua: "Даніе́ль вивча́є япо́нську мо́ву в грома́дському це́нтрі з бе́резня.",
      uaPron: "daniEL vıvÇAye yaPONsku MOvu v hroMADskomu TSENtri z BEreznya",
      correctIndex: 2,
      options: [
        {
          en: "Daniel learns Japanese at the community center since March.",
          pron: "DENyıl lörnz cepıNİİZ et dı kıMYUUnıti SENtır sins maarç",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since March' (marttan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('learns') kullanılmaz."
        },
        {
          en: "Daniel has learned Japanese at the community center for March.",
          pron: "DENyıl hez lörnd cepıNİİZ et dı kıMYUUnıti SENtır for maarç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'March' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Daniel has learned Japanese at the community center since March.",
          pron: "DENyıl hez lörnd cepıNİİZ et dı kıMYUUnıti SENtır sins maarç",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Daniel joined the beginner Japanese class last March.",
          pron: "DENyıl coynd dı biGİnır cepıNİİZ kles lest maarç",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kursa katılma anının geçen mart ayında gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Daniel have learned Japanese at the community center since March.",
          pron: "DENyıl hev lörnd cepıNİİZ et dı kıMYUUnıti SENtır sins maarç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Daniel' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since March') belirtirken tekil öznelerle 'has + V3 (learned) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (learned) + since' with singular subjects when stating the starting month ('since March').",
      expUA: "Коли вказується місяць початку тривалої дії ('since March'), в однині вживається 'has + V3 (learned) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Gönüllü Ekip (Present Perfect - How long)",
      tr: "Grace ve Lucas bu sahil parkını ne zamandır temizliyorlar?",
      ua: "Як до́вго Грейс та Лу́кас прибира́ють цей пля́жний парк?",
      uaPron: "yak DOVho hreys ta LUkas prıbıRAyut tsey PLYAJnıy park",
      correctIndex: 0,
      options: [
        {
          en: "How long have Grace and Lucas cleaned this beach park?",
          pron: "hau long hev greys end LUUkıs kliind dis biiç paark",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long do Grace and Lucas clean this beach park?",
          pron: "hau long duu greys end LUUkıs kliin dis biiç paark",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... clean') kullanılmaz."
        },
        {
          en: "How long did Grace and Lucas cleaned this beach park?",
          pron: "hau long did greys end LUUkıs kliind dis biiç paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Grace and Lucas visit this sunny beach park?",
          pron: "ven did greys end LUUkıs Vİzıt dis SAni biiç paark",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek parkı ne zaman ziyaret ettiklerini soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Grace and Lucas cleaned this beach park?",
          pron: "hau long hez greys end LUUkıs kliind dis biiç paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Grace and Lucas' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir faaliyetin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (cleaned)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (cleaned)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість прибирання з підметом у множині, використовується 'How long + have + підмет + V3 (cleaned)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Sabah Yürüyüşü (Past Simple - yesterday morning)",
      tr: "Dün sabah eski taş köprünün altında beyaz kuğular gördük.",
      ua: "Вчо́ра вра́нці ми ба́чили бі́лих лебеді́в під стари́м кам'яни́м мосто́м.",
      uaPron: "VÇOra VRANtsi mı BAçılı Bİlıh lebeDİV pid staRIM kamyaNIM mosTOM",
      correctIndex: 4,
      options: [
        {
          en: "We have seen white swans under the stone bridge yesterday morning.",
          pron: "vii hev siin vayt svanz ANdır dı stoun bric YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için 'have seen' kullanılamaz; doğrudan V2 ('saw') olmalıdır."
        },
        {
          en: "We have seen white swans under this stone bridge several times.",
          pron: "vii hev siin vayt svanz ANdır dis stoun bric SEvrıl taymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek zaman belirtmeden köprünün altında kuğu görme deneyimini anlatan Present Perfect cümlesidir; 'dün sabah' bilgisini vermez."
        },
        {
          en: "We seed white swans under the stone bridge yesterday morning.",
          pron: "vii siid vayt svanz ANdır dı stoun bric YEStırdey MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'see' düzensiz bir fiildir; 2. hali '-ed' alarak 'seed' değil 'saw' olur."
        },
        {
          en: "We see white swans under the stone bridge yesterday morning.",
          pron: "vii sii vayt svanz ANdır dı stoun bric YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday morning' geçmiş zamanı gösterdiği için fiil yalın halde ('see') değil 2. halde ('saw') olmalıdır."
        },
        {
          en: "We saw white swans under the old stone bridge yesterday morning.",
          pron: "vii soo vayt svanz ANdır di ould stoun bric YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday morning' (dün sabah) ile bitmiş geçmiş olaylar anlatılırken düzensiz fiil olan 'see' fiilinin 2. hali ('saw') kullanılır.",
      expEN: "With 'yesterday morning', use the Past Simple (V2: saw) of the irregular verb 'see' for completed past events.",
      expUA: "З виразом 'yesterday morning' для завершених подій у минулому вживається друга форма неправильного дієслова 'see' ('saw')."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Yeni Sırt Çantası (Past Simple - Where did...?)",
      tr: "Mason o mavi su geçirmez sırt çantasını nereden satın aldı?",
      ua: "Де Ме́йсон купи́в той си́ній водонепроникни́й рюкза́к?",
      uaPron: "de MEYson kuPIV toy Sİniy vodoneproNIKnıy ryukZAK",
      correctIndex: 1,
      options: [
        {
          en: "Where has Mason bought that blue waterproof backpack yesterday?",
          pron: "veır hez MEYsın boot det bluu VOtırpruuf BEKpek YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Where did Mason buy that blue waterproof backpack?",
          pron: "veır did MEYsın bay det bluu VOtırpruuf BEKpek",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where did Mason bought that blue waterproof backpack?",
          pron: "veır did MEYsın boot det bluu VOtırpruuf BEKpek",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Mason has already bought a blue waterproof backpack.",
          pron: "MEYsın hez oolREdi boot ı bluu VOtırpruuf BEKpek",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Bu seçenek çantanın çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; yer sorusu değildir."
        },
        {
          en: "Where Mason bought that blue waterproof backpack?",
          pron: "veır MEYsın boot det bluu VOtırpruuf BEKpek",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'Where' ile geçmişteki bitmiş bir alışverişin yeri sorulurken 'Where + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (buy)' when asking about the location of a finished past purchase.",
      expUA: "Для запитань із 'Where' про місце завершеної покупки в минулому вживається 'Where + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul ve Mektuplaşma (Present Perfect - written)",
      tr: "Clara az önce Londra'daki kuzenine uzun bir kartpostal yazdı.",
      ua: "Кла́ра що́йно написа́ла до́вгу листі́вку своє́му двою́рідному бра́тові в Ло́ндоні.",
      uaPron: "KLAra ŞÇOYno napıSAla DOVhu lısTİVku svoYEmu dvoYUridnomu BRAtovi v LONdoni",
      correctIndex: 3,
      options: [
        {
          en: "Clara has just wrote a long postcard to her cousin.",
          pron: "KLErı hez cast rout ı long POUSTkaard tu hör KAzın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('wrote') değil 3. hali ('written') kullanılmalıdır."
        },
        {
          en: "Clara wrote a long postcard to her cousin yesterday afternoon.",
          pron: "KLErı rout ı long POUSTkaard tu hör KAzın YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Bu seçenek kartpostalın dün öğleden sonra yazıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Clara has just written a long postcard yesterday.",
          pron: "KLErı hez cast Rİtın ı long POUSTkaard YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has written' ile kullanılamaz."
        },
        {
          en: "Clara has just written a long postcard to her cousin.",
          pron: "KLErı hez cast Rİtın ı long POUSTkaard tu hör KAzın",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Clara have just written a long postcard to her cousin.",
          pron: "KLErı hev cast Rİtın ı long POUSTkaard tu hör KAzın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (write - wrote - written)' kullanılır.",
      expEN: "Use 'has + just + V3 (write - wrote - written)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (write - wrote - written)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 32 (SORULAR: 317 - 326 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Yerel Pazar ve Fırın (Present Perfect - ever)",
      tr: "Hannah hiç taş fırında sıcak zeytinli ekmek pişirdi mi?",
      ua: "Ха́нна коли́-не́будь пекла́ те́плий хліб з оли́вками в кам'яні́й пе́чі?",
      uaPron: "HANna koLI NEbud pekLA TEPlıy hlib z oLIVkamı v kamyaNİY PEçi",
      correctIndex: 1,
      options: [
        {
          en: "Did Hannah ever baked warm olive bread in a stone oven?",
          pron: "did HEnı Evır beykt voorm Alıv bred in ı stoun Avın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Has Hannah ever baked warm olive bread in a stone oven?",
          pron: "hez HEnı Evır beykt voorm Alıv bred in ı stoun Avın",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Hannah baked warm olive bread in a stone oven last Sunday.",
          pron: "HEnı beykt voorm Alıv bred in ı stoun Avın lest SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen pazar gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Hannah ever baked warm olive bread in a stone oven?",
          pron: "hev HEnı Evır beykt voorm Alıv bred in ı stoun Avın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Hannah' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Hannah never baked warm olive bread in a stone oven?",
          pron: "hez HEnı NEvır beykt voorm Alıv bred in ı stoun Avın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (baked)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (baked)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (baked)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Servisi (Present Perfect - just)",
      tr: "Barista az önce tezgaha iki fincan sıcak kakao koydu.",
      ua: "Бари́ста що́йно поста́вив дві ча́шки гаря́чого кака́о на сті́йку.",
      uaPron: "baRISta ŞÇOYno poSTAvıv dvi ÇAŞkı haRYAçoho kaKAo na STİYku",
      correctIndex: 3,
      options: [
        {
          en: "The barista has just putted two cups of hot cocoa on the counter.",
          pron: "dı bıRİİstı hez cast PUtıd tuu kaps ov hat KOUkou on dı KAUNtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'put' düzensiz bir fiildir ve 3. hali '-ed' almaz ('put - put - put')."
        },
        {
          en: "The barista put two cups of hot cocoa on the counter ten minutes ago.",
          pron: "dı bıRİİstı put tuu kaps ov hat KOUkou on dı KAUNtır ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kakaonun on dakika önce konulduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The barista has just put two cups of hot cocoa yesterday.",
          pron: "dı bıRİİstı hez cast put tuu kaps ov hat KOUkou YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The barista has just put two cups of hot cocoa on the counter.",
          pron: "dı bıRİİstı hez cast put tuu kaps ov hat KOUkou on dı KAUNtır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The barista have just put two cups of hot cocoa on the counter.",
          pron: "dı bıRİİstı hev cast put tuu kaps ov hat KOUkou on dı KAUNtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The barista' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle düzensiz fiilin 3. haliyle 'has + just + V3 (put - put - put)' kullanılır.",
      expEN: "Use 'has + just + V3 (put - put - put)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (put - put - put)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Tren İstasyonu (Present Perfect - already)",
      tr: "Yolcular mavi bavullarını vagonun bagaj rafına çoktan yerleştirdiler.",
      ua: "Пасажи́ри вже покла́ли свої́ си́ні валі́зи на бага́жну поли́цю ваго́на.",
      uaPron: "pasaJIrı vje poKLAlı svoYİ Sİni vaLİzı na baHAJnu poLItsyu vaHOna",
      correctIndex: 0,
      options: [
        {
          en: "The passengers have already placed their blue suitcases on the luggage rack.",
          pron: "dı PEsıncırz hev oolREdi pleyst deır bluu SUUTkeysız on dı LAgıc rek",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The passengers already place their blue suitcases on the luggage rack.",
          pron: "dı PEsıncırz oolREdi pleys deır bluu SUUTkeysız on dı LAgıc rek",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir yerleştirme sonucunu anlatmak için Geniş Zaman ('place') değil Present Perfect ('have already placed') kullanılmalıdır."
        },
        {
          en: "The passengers placed their blue suitcases on the rack ten minutes ago.",
          pron: "dı PEsıncırz pleyst deır bluu SUUTkeysız on dı rek ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek bavulların on dakika önce yerleştirildiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The passengers have placed their blue suitcases on the luggage rack yet.",
          pron: "dı PEsıncırz hev pleyst deır bluu SUUTkeysız on dı LAgıc rek yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already tür hatası: 'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The passengers has already placed their blue suitcases on the luggage rack.",
          pron: "dı PEsıncırz hez oolREdi pleyst deır bluu SUUTkeysız on dı LAgıc rek",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (placed)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (placed)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (placed)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Masa Hazırlığı (Present Perfect - yet)",
      tr: "Ethan henüz renkli seramik tabakları yemek masasına dizmedi.",
      ua: "І́тан ще не розста́вив кольоро́ві керамі́чні тарі́лки на обі́дній стіл.",
      uaPron: "İtan şçe ne rozSTAvıv kolyoROvi keraMİÇni taRİLkı na oBİDniy stil",
      correctIndex: 4,
      options: [
        {
          en: "Ethan didn't arranged the colorful ceramic plates on the table yet.",
          pron: "İİθın Dİdınt ıREYNCd dı KAlırfıl sıREmik pleyts on dı TEYbıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Ethan arranged the colorful ceramic plates on the table yesterday evening.",
          pron: "İİθın ıREYNCd dı KAlırfıl sıREmik pleyts on dı TEYbıl YEStırdey İİVning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek tabakların dün akşam dizildiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Ethan hasn't already arranged the colorful ceramic plates yet.",
          pron: "İİθın HEzınt oolREdi ıREYNCd dı KAlırfıl sıREmik pleyts yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already konum ve tür hatası: 'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Ethan haven't arranged the colorful ceramic plates on the table yet.",
          pron: "İİθın HEvınt ıREYNCd dı KAlırfıl sıREmik pleyts on dı TEYbıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ethan' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        },
        {
          en: "Ethan hasn't arranged the colorful ceramic plates on the table yet.",
          pron: "İİθın HEzınt ıREYNCd dı KAlırfıl sıREmik pleyts on dı TEYbıl yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (arranged) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (arranged) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (arranged) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Gönüllü Kütüphane (Present Perfect - for)",
      tr: "Teyzem dokuz yıldır mahalle kütüphanesinde hikaye saatleri düzenliyor.",
      ua: "Моя́ ті́тка прово́дить годи́ни чита́ння в райо́нній бібліоте́ці де́в'ять ро́ків.",
      uaPron: "moYA TİTka proVOdıt hoDInı çıTANnya v raYONniy biblioTEtsi DEvyat ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My aunt leads story hours at the library for nine years.",
          pron: "may ent liidz STOri AUrZ et dı LAYbreri for nayn yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Süreçte Geniş Zaman hatası: 'for nine years' (dokuz yıldır) geçmişten bugüne süren bir etkinliği anlatır; Geniş Zaman ('leads') kullanılmaz."
        },
        {
          en: "My aunt has led story hours at the library since nine years.",
          pron: "may ent hez led STOri AUrZ et dı LAYbreri sins nayn yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'nine years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My aunt has led story hours at the library for nine years.",
          pron: "may ent hez led STOri AUrZ et dı LAYbreri for nayn yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My aunt started leading story hours at the library nine years ago.",
          pron: "may ent STAARtıd Lİİding STOri AUrZ et dı LAYbreri nayn yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek etkinliğe başlama anının dokuz yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My aunt have led story hours at the library for nine years.",
          pron: "may ent hev led STOri AUrZ et dı LAYbreri for nayn yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My aunt' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam süreleri ('for nine years') ifade ederken tekil öznelerle düzensiz fiilin 3. haliyle 'has + V3 (lead - led - led)' kullanılır.",
      expEN: "Use 'has + V3 (lead - led - led)' with singular subjects and 'for nine years' for an ongoing activity.",
      expUA: "Для діяльності, що почалася в минулому й триває дотепер ('for nine years'), в однині вживається 'has + V3 (lead - led - led)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Botanik Serası (Present Perfect - since)",
      tr: "Leo mayıs ayından beri cam serada küçük orkideler yetiştiriyor.",
      ua: "Ле́о виро́щує мале́нькі орхіде́ї у скляні́й тепли́ці з тра́вня.",
      uaPron: "LEo vıROşçuye maLENki orhiDEyi u sklyaNİY tepLItsi z TRAVnya",
      correctIndex: 0,
      options: [
        {
          en: "Leo has grown small orchids in the glass greenhouse since May.",
          pron: "Lİİou hez groun smool OORkıdz in dı gles GRİİNhaus sins mey",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Leo grows small orchids in the glass greenhouse since May.",
          pron: "Lİİou grouz smool OORkıdz in dı gles GRİİNhaus sins mey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since May' (mayıstan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('grows') kullanılmaz."
        },
        {
          en: "Leo has grew small orchids in the glass greenhouse since May.",
          pron: "Lİİou hez gruu smool OORkıdz in dı gles GRİİNhaus sins mey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('grew') değil 3. hali ('grown') kullanılmalıdır."
        },
        {
          en: "Leo planted three small orchids in the greenhouse last May.",
          pron: "Lİİou PLENtıd θrii smool OORkıdz in dı GRİİNhaus lest mey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen mayıs ayında orkide dikildiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Leo has grown small orchids in the glass greenhouse for May.",
          pron: "Lİİou hez groun smool OORkıdz in dı gles GRİİNhaus for mey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'May' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since May') belirtirken tekil öznelerle düzensiz fiilin 3. haliyle 'has + V3 (grow - grew - grown) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (grow - grew - grown) + since' with singular subjects when stating the starting month ('since May').",
      expUA: "Коли вказується місяць початку тривалої дії ('since May'), в однині вживається 'has + V3 (grow - grew - grown) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Yelken Kulübü (Present Perfect - How long)",
      tr: "Maya ve Owen bu kıyı yelken kulübüne ne zamandır üyeler?",
      ua: "Як до́вго Ма́йя та О́уен нале́жать до цьо́го вітри́льного клу́бу?",
      uaPron: "yak DOVho MAYya ta OUen naLEjat do TSYOho vitRILnoho KLUbu",
      correctIndex: 3,
      options: [
        {
          en: "How long do Maya and Owen belong to this sailing club?",
          pron: "hau long duu MAYı end OUın biLONG tu dis SEYling klab",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Üyeliğin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... belong') kullanılmaz."
        },
        {
          en: "How long did Maya and Owen belonged to this sailing club?",
          pron: "hau long did MAYı end OUın biLONGD tu dis SEYling klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden üyeliğin süresi 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Maya and Owen join this coastal sailing club?",
          pron: "ven did MAYı end OUın coyn dis KOUS-tıl SEYling klab",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kulübe ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Maya and Owen belonged to this sailing club?",
          pron: "hau long hev MAYı end OUın biLONGD tu dis SEYling klab",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Maya and Owen belonged to this sailing club?",
          pron: "hau long hez MAYı end OUın biLONGD tu dis SEYling klab",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Maya and Owen' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir üyeliğin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (belonged)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (belonged)' to ask about the duration of current membership.",
      expUA: "Щоб запитати про тривалість членства з підметом у множині, використовується 'How long + have + підмет + V3 (belonged)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Açık Hava Konseri (Past Simple - last Friday)",
      tr: "Geçen cuma şehir meydanında canlı bir caz konseri dinledik.",
      ua: "Мину́лої п'я́тниці ми слу́хали живи́й джа́зовий конце́рт на міські́й пло́щі.",
      uaPron: "mıNUloyi PYATnıtsi mı SLUhalı jıVIY DJAzovıy konTSERT na misKİY PLOşçi",
      correctIndex: 4,
      options: [
        {
          en: "We have listened to a live jazz concert last Friday.",
          pron: "vii hev Lİsınd tu ı layv cez KAnsırt lest FRAYdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'last Friday' (geçen cuma) kesin geçmiş zaman zarfı olduğu için 'have listened' kullanılamaz; doğrudan V2 ('listened') olmalıdır."
        },
        {
          en: "We have listened to live jazz concerts in this square twice.",
          pron: "vii hev Lİsınd tu layv cez KAnsırts in dis skveır tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek zaman belirtmeden meydanda iki kez konser dinleme deneyimini anlatan Present Perfect cümlesidir; 'geçen cuma' bilgisini vermez."
        },
        {
          en: "We did listened to a live jazz concert last Friday.",
          pron: "vii did Lİsınd tu ı layv cez KAnsırt lest FRAYdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('listened') kullanılır."
        },
        {
          en: "We listen to a live jazz concert in the square last Friday.",
          pron: "vii Lİsın tu ı layv cez KAnsırt in dı skveır lest FRAYdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Friday' geçmiş zamanı gösterdiği için fiil yalın halde ('listen') değil 2. halde ('listened') olmalıdır."
        },
        {
          en: "We listened to a live jazz concert in the square last Friday.",
          pron: "vii Lİsınd tu ı layv cez KAnsırt in dı skveır lest FRAYdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Last Friday' (geçen cuma) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: listened) kullanılır.",
      expEN: "Always use the Past Simple (V2: listened) with specific past time expressions like 'last Friday'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last Friday', завжди вживається Past Simple (V2: listened)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Doğa Yürüyüşü Ekipmanı (Past Simple - Where did...?)",
      tr: "Daniel o hafif katlanır yürüyüş batonlarını nereden satın aldı?",
      ua: "Де Даніе́ль купи́в ті легкі́ складані́ тре́кінгові па́лиці?",
      uaPron: "de daniEL kuPIV ti lehKİ skladaNİ TREkinhovi PAlıtsi",
      correctIndex: 1,
      options: [
        {
          en: "Where has Daniel bought those light hiking poles yesterday?",
          pron: "veır hez DENyıl boot douz layt HAYking poulz YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Where did Daniel buy those light hiking poles?",
          pron: "veır did DENyıl bay douz layt HAYking poulz",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where did Daniel bought those light hiking poles?",
          pron: "veır did DENyıl boot douz layt HAYking poulz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Daniel has already bought light hiking poles for the trip.",
          pron: "DENyıl hez oolREdi boot layt HAYking poulz for dı trip",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek batonların çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; yer sorusu değildir."
        },
        {
          en: "Where Daniel bought those light hiking poles?",
          pron: "veır DENyıl boot douz layt HAYking poulz",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'Where' ile geçmişteki bitmiş bir alışverişin yeri sorulurken 'Where + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (buy)' when asking about the location of a finished past purchase.",
      expUA: "Для запитань із 'Where' про місце завершеної покупки в минулому вживається 'Where + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul ve Sanat (Present Perfect - drawn)",
      tr: "Amelia az önce çizim defterine sevimli bir deniz kaplumbağası çizdi.",
      ua: "Аме́лія що́йно намалюва́ла ми́лу морську́ черепа́ху у своє́му скетчбу́ці.",
      uaPron: "aMEliya ŞÇOYno namalyuVAla MIlu morSKU çerePAhu u svoYEmu sketçBUtsi",
      correctIndex: 2,
      options: [
        {
          en: "Amelia has just drew a cute sea turtle in her sketchbook.",
          pron: "ıMİİlyı hez cast druu ı kyuut sii TÖRtıl in hör SKEÇbuk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('drew') değil 3. hali ('drawn') kullanılmalıdır."
        },
        {
          en: "Amelia drew a cute sea turtle in her sketchbook yesterday.",
          pron: "ıMİİlyı druu ı kyuut sii TÖRtıl in hör SKEÇbuk YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kaplumbağanın dün çizildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Amelia has just drawn a cute sea turtle in her sketchbook.",
          pron: "ıMİİlyı hez cast droon ı kyuut sii TÖRtıl in hör SKEÇbuk",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Amelia has just drawn a cute sea turtle yesterday.",
          pron: "ıMİİlyı hez cast droon ı kyuut sii TÖRtıl YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has drawn' ile kullanılamaz."
        },
        {
          en: "Amelia have just drawn a cute sea turtle in her sketchbook.",
          pron: "ıMİİlyı hev cast droon ı kyuut sii TÖRtıl in hör SKEÇbuk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Amelia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (draw - drew - drawn)' kullanılır.",
      expEN: "Use 'has + just + V3 (draw - drew - drawn)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (draw - drew - drawn)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 33 (SORULAR: 327 - 336 / HEDEF: 350)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Doğa ve Macera (Present Perfect - ever)",
      tr: "Clara hiç yüksek bir dağ gölünde kano küreği çekti mi?",
      ua: "Кла́ра коли́-не́будь веслува́ла на кано́е на висо́кому гірсько́му о́зері?",
      uaPron: "KLAra koLI NEbud vesluVAla na kaNOe na vıSOkomu hirsKOmu Ozeri",
      correctIndex: 3,
      options: [
        {
          en: "Did Clara ever paddled a canoe on a mountain lake?",
          pron: "did KLErı Evır PEdıld ı kıNUU on ı MAUNtın leyk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Clara paddled a canoe on a mountain lake last August.",
          pron: "KLErı PEdıld ı kıNUU on ı MAUNtın leyk lest OOgıst",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen ağustosta gerçekleşmiş bitmiş bir geziyi bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Clara ever paddled a canoe on a mountain lake?",
          pron: "hev KLErı Evır PEdıld ı kıNUU on ı MAUNtın leyk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Clara ever paddled a canoe on a mountain lake?",
          pron: "hez KLErı Evır PEdıld ı kıNUU on ı MAUNtın leyk",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has Clara never paddled a canoe on a mountain lake?",
          pron: "hez KLErı NEvır PEdıld ı kıNUU on ı MAUNtın leyk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (paddled)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (paddled)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (paddled)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Servisi (Present Perfect - just)",
      tr: "Aşçı az önce iki tabak sıcak elmalı krep servis etti.",
      ua: "Ку́хар що́йно пода́в дві тарі́лки те́плих я́блучних млинці́в.",
      uaPron: "KUhar ŞÇOYno poDAV dvi taRİLkı TEPlıh YABluçnıh mlınTSİV",
      correctIndex: 0,
      options: [
        {
          en: "The cook has just served two plates of warm apple pancakes.",
          pron: "dı kuk hez cast sörvd tuu pleyts ov voorm Epıl PENkeyks",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The cook has just serve two plates of warm apple pancakes.",
          pron: "dı kuk hez cast sörv tuu pleyts ov voorm Epıl PENkeyks",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'has' yardımcı fiilinden sonra ana fiilin yalın hali ('serve') değil 3. hali ('served') kullanılmalıdır."
        },
        {
          en: "The cook served two plates of apple pancakes five minutes ago.",
          pron: "dı kuk sörvd tuu pleyts ov Epıl PENkeyks fayv Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kreplerin beş dakika önce servis edildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The cook has just served warm apple pancakes yesterday morning.",
          pron: "dı kuk hez cast sörvd voorm Epıl PENkeyks YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile aynı cümlede kullanılamaz."
        },
        {
          en: "The cook have just served two plates of warm apple pancakes.",
          pron: "dı kuk hev cast sörvd tuu pleyts ov voorm Epıl PENkeyks",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The cook' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle 'has + just + V3 (served)' kalıbı kullanılır.",
      expEN: "Use 'has + just + V3 (served)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (served)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Havaalanı Yolculuğu (Present Perfect - already)",
      tr: "Yolcular biniş kartlarını havaalanı kapısında çoktan gösterdiler.",
      ua: "Пасажи́ри вже показа́ли свої́ посадко́ві тало́ни бі́ля ви́ходу.",
      uaPron: "pasaJIrı vje pokaZAlı svoYİ posadKOvi taLOnı Bİlya VIhodu",
      correctIndex: 4,
      options: [
        {
          en: "The passengers already show their boarding passes at the gate.",
          pron: "dı PEsıncırz oolREdi şou deır BOORding PEsız et dı geyt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir kontrol sonucunu anlatmak için Geniş Zaman ('show') değil Present Perfect ('have already shown') kullanılmalıdır."
        },
        {
          en: "The passengers showed their boarding passes at the gate ten minutes ago.",
          pron: "dı PEsıncırz şoud deır BOORding PEsız et dı geyt ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kartların on dakika önce gösterildiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The passengers have shown their boarding passes at the gate yet.",
          pron: "dı PEsıncırz hev şoun deır BOORding PEsız et dı geyt yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already tür hatası: 'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The passengers has already shown their boarding passes at the gate.",
          pron: "dı PEsıncırz hez oolREdi şoun deır BOORding PEsız et dı geyt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The passengers have already shown their boarding passes at the gate.",
          pron: "dı PEsıncırz hev oolREdi şoun deır BOORding PEsız et dı geyt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle düzensiz fiilin 3. haliyle 'have already + V3 (show - showed - shown)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (show - showed - shown)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (show - showed - shown)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Kış Hazırlığı (Present Perfect - yet)",
      tr: "Nora henüz yeni yeşil yün eldivenlerini giymedi.",
      ua: "Но́ра ще не одягла́ свої́ нові́ зеле́ні вовняні́ рукави́чки.",
      uaPron: "NOra şçe ne odyahLA svoYİ noVİ zeLEni vovnyaNİ rukaVIÇkı",
      correctIndex: 1,
      options: [
        {
          en: "Nora didn't wore her new green wool gloves yet.",
          pron: "NOOrı Dİdınt voor hör nyuu griin vul glavz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil 2. halde ('wore') kullanılmaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Nora hasn't worn her new green wool gloves yet.",
          pron: "NOOrı HEzınt voorn hör nyuu griin vul glavz yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Nora wore her new green wool gloves yesterday morning.",
          pron: "NOOrı voor hör nyuu griin vul glavz YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek eldivenlerin dün sabah giyildiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Nora hasn't already worn her new green wool gloves yet.",
          pron: "NOOrı HEzınt oolREdi voorn hör nyuu griin vul glavz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already konum ve tür hatası: 'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Nora haven't worn her new green wool gloves yet.",
          pron: "NOOrı HEvınt voorn hör nyuu griin vul glavz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nora' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle düzensiz fiilin 3. haliyle 'hasn't + V3 (wear - wore - worn) + yet' kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (wear - wore - worn) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (wear - wore - worn) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Şehir İtfaiyesi (Present Perfect - for)",
      tr: "Amcam on üç yıldır şehir merkezindeki itfaiye istasyonunda çalışıyor.",
      ua: "Мій дя́дько працю́є на центра́льній поже́жній ста́нції трина́дцять ро́ків.",
      uaPron: "miy DYADko praTSYUye na tsenTRALniy poJEJniy STANtsiyi trıNADtsyat ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My uncle works at the downtown fire station for thirteen years.",
          pron: "may ANkıl vörks et dı daunTAUN fayır STEYşın for θörTİİN yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Süreçte Geniş Zaman hatası: 'for thirteen years' (on üç yıldır) geçmişten bugüne süren bir mesleği anlatır; Geniş Zaman ('works') kullanılmaz."
        },
        {
          en: "My uncle has worked at the fire station since thirteen years.",
          pron: "may ANkıl hez vörkt et dı fayır STEYşın sins θörTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'thirteen years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My uncle has worked at the downtown fire station for thirteen years.",
          pron: "may ANkıl hez vörkt et dı daunTAUN fayır STEYşın for θörTİİN yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My uncle joined the downtown fire station thirteen years ago.",
          pron: "may ANkıl coynd dı daunTAUN fayır STEYşın θörTİİN yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek işe başlama anının on üç yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My uncle have worked at the downtown fire station for thirteen years.",
          pron: "may ANkıl hev vörkt et dı daunTAUN fayır STEYşın for θörTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My uncle' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for thirteen years') ifade ederken tekil öznelerle 'has + V3 (worked)' kullanılır.",
      expEN: "Use 'has + V3 (worked)' with singular subjects and 'for thirteen years' for a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for thirteen years'), в однині вживається 'has + V3 (worked)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Yabancı Dil Eğitimi (Present Perfect - since)",
      tr: "Julian nisan ayından beri halk eğitim merkezinde Korece öğreniyor.",
      ua: "Джу́ліан вивча́є коре́йську мо́ву в наро́дному це́нтрі з кві́тня.",
      uaPron: "DJUlian vıvÇAye koREYsku MOvu v naRODnomu TSENtri z KVİTnya",
      correctIndex: 0,
      options: [
        {
          en: "Julian has studied Korean at the adult center since April.",
          pron: "CUUliın hez STAdid kıRİİın et di ıDALT SENtır sins EYprıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Julian studies Korean at the adult center since April.",
          pron: "CUUliın STAdiz kıRİİın et di ıDALT SENtır sins EYprıl",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since April' (nisandan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('studies') kullanılmaz."
        },
        {
          en: "Julian has studied Korean at the adult center for April.",
          pron: "CUUliın hez STAdid kıRİİın et di ıDALT SENtır for EYprıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'April' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Julian joined the beginner Korean class last April.",
          pron: "CUUliın coynd dı biGİnır kıRİİın kles lest EYprıl",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kursa katılma anının geçen nisan ayında gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Julian have studied Korean at the adult center since April.",
          pron: "CUUliın hev STAdid kıRİİın et di ıDALT SENtır sins EYprıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Julian' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since April') belirtirken tekil öznelerle 'has + V3 (studied) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (studied) + since' with singular subjects when stating the starting month ('since April').",
      expUA: "Коли вказується місяць початку тривалої дії ('since April'), в однині вживається 'has + V3 (studied) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Gönüllü Botanik Ekibi (Present Perfect - How long)",
      tr: "Ella ve Caleb bu gül bahçesinde ne zamandır gönüllü çalışıyorlar?",
      ua: "Як до́вго Е́лла та Ка́леб волонте́рять у цьо́му троя́ндовому саду́?",
      uaPron: "yak DOVho ELla ta KAleb volonTEryat u TSYOmu troYANdovomu saDU",
      correctIndex: 3,
      options: [
        {
          en: "How long do Ella and Caleb volunteer in this rose garden?",
          pron: "hau long duu ELı end KEYlıb valınTİİR in dis rouz GAARdın",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gönüllülük süresinin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... volunteer') kullanılmaz."
        },
        {
          en: "How long did Ella and Caleb volunteered in this rose garden?",
          pron: "hau long did ELı end KEYlıb valınTİİRD in dis rouz GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Ella and Caleb visit this sunny rose garden?",
          pron: "ven did ELı end KEYlıb Vİzıt dis SAni rouz GAARdın",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek bahçeyi ne zaman ziyaret ettiklerini soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Ella and Caleb volunteered in this rose garden?",
          pron: "hau long hev ELı end KEYlıb valınTİİRD in dis rouz GAARdın",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Ella and Caleb volunteered in this rose garden?",
          pron: "hau long hez ELı end KEYlıb valınTİİRD in dis rouz GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ella and Caleb' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir faaliyetin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (volunteered)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (volunteered)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість волонтерської діяльності з підметом у множині, використовується 'How long + have + підмет + V3 (volunteered)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Gökyüzü Gözlemi (Past Simple - last night)",
      tr: "Dün gece tepedeki gözlemevinde parlak bir kuyruklu yıldız gördük.",
      ua: "Мину́лої но́чі ми ба́чили яскра́ву коме́ту в обсервато́рії на па́горбі.",
      uaPron: "mıNUloyi NOçi mı BAçılı yasKRAvu koMEtu v observatoRİyi na PAhorbi",
      correctIndex: 4,
      options: [
        {
          en: "We have seen a bright comet at the observatory last night.",
          pron: "vii hev siin ı brayt KAmıt et di ıbZÖRvıtori lest nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'last night' (dün gece) kesin geçmiş zaman zarfı olduğu için 'have seen' kullanılamaz; doğrudan V2 ('saw') olmalıdır."
        },
        {
          en: "We have seen bright comets at this hill observatory twice.",
          pron: "vii hev siin brayt KAmıts et dis hil ıbZÖRvıtori tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek zaman belirtmeden gözlemevinde iki kez kuyruklu yıldız görme deneyimini anlatan Present Perfect cümlesidir; 'dün gece' bilgisini vermez."
        },
        {
          en: "We seed a bright comet at the hill observatory last night.",
          pron: "vii siid ı brayt KAmıt et dı hil ıbZÖRvıtori lest nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'see' düzensiz bir fiildir; 2. hali '-ed' alarak 'seed' değil 'saw' olur."
        },
        {
          en: "We see a bright comet at the hill observatory last night.",
          pron: "vii sii ı brayt KAmıt et dı hil ıbZÖRvıtori lest nayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last night' geçmiş zamanı gösterdiği için fiil yalın halde ('see') değil 2. halde ('saw') olmalıdır."
        },
        {
          en: "We saw a bright comet at the hill observatory last night.",
          pron: "vii soo ı brayt KAmıt et dı hil ıbZÖRvıtori lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Last night' (dün gece) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: see - saw - seen) kullanılır.",
      expEN: "Always use the Past Simple (V2: see - saw - seen) with specific past time expressions like 'last night'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last night', завжди вживається Past Simple (V2: see - saw - seen)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Yeni Masa Lambası (Past Simple - Where did...?)",
      tr: "Liam o sarı metal masa lambasını nereden satın aldı?",
      ua: "Де Ліа́м купи́в ту жо́вту метале́ву насті́льну ла́мпу?",
      uaPron: "de liAM kuPIV tu JOVtu metaLEvu naSTİLnu LAMpu",
      correctIndex: 1,
      options: [
        {
          en: "Where has Liam bought that yellow metal desk lamp yesterday?",
          pron: "veır hez Lİİım boot det YElou MEtıl desk lemp YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Where did Liam buy that yellow metal desk lamp?",
          pron: "veır did Lİİım bay det YElou MEtıl desk lemp",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where did Liam bought that yellow metal desk lamp?",
          pron: "veır did Lİİım boot det YElou MEtıl desk lemp",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Liam has already bought a yellow metal desk lamp.",
          pron: "Lİİım hez oolREdi boot ı YElou MEtıl desk lemp",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek lambanın çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; yer sorusu değildir."
        },
        {
          en: "Where Liam bought that yellow metal desk lamp?",
          pron: "veır Lİİım boot det YElou MEtıl desk lemp",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'Where' ile geçmişteki bitmiş bir alışverişin yeri sorulurken 'Where + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (buy)' when asking about the location of a finished past purchase.",
      expUA: "Для запитань із 'Where' про місце завершеної покупки в минулому вживається 'Where + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul ve Mektuplaşma (Present Perfect - written)",
      tr: "Sophia az önce büyükannesine kısa bir doğum günü mektubu yazdı.",
      ua: "Софі́я що́йно написа́ла коро́ткого листа́ на день наро́дження свої́й бабу́сі.",
      uaPron: "soFİya ŞÇOYno napıSAla koROTcoho lısTA na den naRODjennya svoYİY baBUsi",
      correctIndex: 2,
      options: [
        {
          en: "Sophia has just wrote a short birthday letter to her grandmother.",
          pron: "souFİİı hez cast rout ı şoort BÖRΘdey LEtır tu hör GRENDmadır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('wrote') değil 3. hali ('written') kullanılmalıdır."
        },
        {
          en: "Sophia wrote a short birthday letter to her grandmother yesterday.",
          pron: "souFİİı rout ı şoort BÖRΘdey LEtır tu hör GRENDmadır YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek mektubun dün yazıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Sophia has just written a short birthday letter to her grandmother.",
          pron: "souFİİı hez cast Rİtın ı şoort BÖRΘdey LEtır tu hör GRENDmadır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Sophia has just written a short birthday letter yesterday.",
          pron: "souFİİı hez cast Rİtın ı şoort BÖRΘdey LEtır YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has written' ile kullanılamaz."
        },
        {
          en: "Sophia have just written a short birthday letter to her grandmother.",
          pron: "souFİİı hev cast Rİtın ı şoort BÖRΘdey LEtır tu hör GRENDmadır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Sophia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (write - wrote - written)' kullanılır.",
      expEN: "Use 'has + just + V3 (write - wrote - written)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (write - wrote - written)'."
    },
// ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 34 (SORULAR: 337 - 348 / HEDEF: 360)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Yerel Pazar ve Sanat (Present Perfect - ever)",
      tr: "Owen hiç eski kasaba meydanında renkli bir duvar resmi boyadı mı?",
      ua: "О́уен коли́-не́будь малюва́в кольоро́вий мура́л на старі́й пло́щі мі́ста?",
      uaPron: "OUen koLI NEbud malyuVAV kolyoROvıy muRAL na staRİY PLOşçi MİSta",
      correctIndex: 2,
      options: [
        {
          en: "Did Owen ever painted a colorful mural in the town square?",
          pron: "did OUın Evır PEYNtıd ı KAlırfıl MYUUrıl in dı taun skveır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Owen painted a colorful mural in the town square last June.",
          pron: "OUın PEYNtıd ı KAlırfıl MYUUrıl in dı taun skveır lest cuun",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen haziranda gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has Owen ever painted a colorful mural in the town square?",
          pron: "hez OUın Evır PEYNtıd ı KAlırfıl MYUUrıl in dı taun skveır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Have Owen ever painted a colorful mural in the town square?",
          pron: "hev OUın Evır PEYNtıd ı KAlırfıl MYUUrıl in dı taun skveır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Owen' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Owen never painted a colorful mural in the town square?",
          pron: "hez OUın NEvır PEYNtıd ı KAlırfıl MYUUrıl in dı taun skveır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (painted)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (painted)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (painted)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Hazırlığı (Present Perfect - just)",
      tr: "Fırıncı az önce tezgaha taze susamlı simitler bıraktı.",
      ua: "Пе́кар що́йно покла́в сві́жі бу́блики з кунжу́том на прила́вок.",
      uaPron: "PEkar ŞÇOYno poKLAV SVİji BUblıkı z kunJUtom na prıLAvok",
      correctIndex: 0,
      options: [
        {
          en: "The baker has just left fresh sesame bagels on the counter.",
          pron: "dı BEYkır hez cast left freş SEsımi BEYgılz on dı KAUNtır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The baker has just leaved fresh sesame bagels on the counter.",
          pron: "dı BEYkır hez cast liivd freş SEsımi BEYgılz on dı KAUNtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'leave' düzensiz bir fiildir; 3. hali '-ed' alarak 'leaved' değil 'left' olur."
        },
        {
          en: "The baker left fresh sesame bagels on the counter ten minutes ago.",
          pron: "dı BEYkır left freş SEsımi BEYgılz on dı KAUNtır ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek simitlerin on dakika önce bırakıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The baker has just left fresh sesame bagels yesterday morning.",
          pron: "dı BEYkır hez cast left freş SEsımi BEYgılz YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile kullanılamaz."
        },
        {
          en: "The baker have just left fresh sesame bagels on the counter.",
          pron: "dı BEYkır hev cast left freş SEsımi BEYgılz on dı KAUNtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The baker' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle düzensiz fiilin 3. haliyle 'has + just + V3 (leave - left - left)' kullanılır.",
      expEN: "Use 'has + just + V3 (leave - left - left)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (leave - left - left)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Tren İstasyonu (Present Perfect - already)",
      tr: "Yolcular ekspres tren biletlerini telefonlarında çoktan açtılar.",
      ua: "Пасажи́ри вже відкри́ли свої́ квитки́ на експре́с-по́їзд у телефо́нах.",
      uaPron: "pasaJIrı vje vidKRIlı svoYİ kvıtKI na eksPRES-POyizd u teleFOnah",
      correctIndex: 4,
      options: [
        {
          en: "The passengers already open their express train tickets on phones.",
          pron: "dı PEsıncırz oolREdi OUpın deır iksPRES treyn Tİkıts on founz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir eylemi anlatmak için Geniş Zaman ('open') değil Present Perfect ('have already opened') kullanılmalıdır."
        },
        {
          en: "The passengers opened their express train tickets ten minutes ago.",
          pron: "dı PEsıncırz OUpınd deır iksPRES treyn Tİkıts ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek biletlerin on dakika önce açıldığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The passengers have opened their express train tickets on phones yet.",
          pron: "dı PEsıncırz hev OUpınd deır iksPRES treyn Tİkıts on founz yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already tür hatası: 'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The passengers has already opened their express train tickets on phones.",
          pron: "dı PEsıncırz hez oolREdi OUpınd deır iksPRES treyn Tİkıts on founz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The passengers have already opened their express train tickets on phones.",
          pron: "dı PEsıncırz hev oolREdi OUpınd deır iksPRES treyn Tİkıts on founz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (opened)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (opened)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (opened)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Yolculuk Hazırlığı (Present Perfect - yet)",
      tr: "Mason henüz mavi su şişesini sırt çantasına koymadı.",
      ua: "Ме́йсон ще не покла́в свою́ си́ню пля́шку для води́ в рюкза́к.",
      uaPron: "MEYson şçe ne poKLAV svoYU Sİnyu PLYAŞku dlya voDI v ryukZAK",
      correctIndex: 1,
      options: [
        {
          en: "Mason didn't packed his blue water bottle in his backpack yet.",
          pron: "MEYsın Dİdınt pekt hiz bluu VOtır BAtıl in hiz BEKpek yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Mason hasn't packed his blue water bottle in his backpack yet.",
          pron: "MEYsın HEzınt pekt hiz bluu VOtır BAtıl in hiz BEKpek yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Mason packed his blue water bottle in his backpack last night.",
          pron: "MEYsın pekt hiz bluu VOtır BAtıl in hiz BEKpek lest nayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek su şişesinin dün gece çantaya konulduğunu bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Mason hasn't already packed his blue water bottle yet.",
          pron: "MEYsın HEzınt oolREdi pekt hiz bluu VOtır BAtıl yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already konum ve tür hatası: 'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Mason haven't packed his blue water bottle in his backpack yet.",
          pron: "MEYsın HEvınt pekt hiz bluu VOtır BAtıl in hiz BEKpek yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mason' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (packed) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (packed) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (packed) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Müze ve Sanat (Present Perfect - for)",
      tr: "Kuzenim on altı yıldır şehir sanat galerisinde rehberlik yapıyor.",
      ua: "Моя́ двою́рідна сестра́ працю́є гі́дом у міські́й галере́ї шістна́дцять ро́ків.",
      uaPron: "moYA dvoYUridna sesTRA praTSYUye Hİdom u misKİY haleREyi şistNADtsyat ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "My cousin guides visitors at the art gallery for sixteen years.",
          pron: "may KAzın gaydz Vİzıtırz et di aart GElıri for siksTİİN yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Süreçte Geniş Zaman hatası: 'for sixteen years' (on altı yıldır) geçmişten bugüne süren bir mesleği anlatır; Geniş Zaman ('guides') kullanılmaz."
        },
        {
          en: "My cousin has guided visitors at the gallery since sixteen years.",
          pron: "may KAzın hez GAYdıd Vİzıtırz et dı GElıri sins siksTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'sixteen years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My cousin started guiding at the art gallery sixteen years ago.",
          pron: "may KAzın STAARtıd GAYding et di aart GElıri siksTİİN yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek işe başlama anının on altı yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My cousin has guided visitors at the art gallery for sixteen years.",
          pron: "may KAzın hez GAYdıd Vİzıtırz et di aart GElıri for siksTİİN yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My cousin have guided visitors at the art gallery for sixteen years.",
          pron: "may KAzın hev GAYdıd Vİzıtırz et di aart GElıri for siksTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My cousin' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for sixteen years') ifade ederken tekil öznelerle 'has + V3 (guided)' kullanılır.",
      expEN: "Use 'has + V3 (guided)' with singular subjects and 'for sixteen years' for a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for sixteen years'), в однині вживається 'has + V3 (guided)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Spor Kulübü (Present Perfect - since)",
      tr: "Hannah ekim ayından beri okul takımında voleybol oynuyor.",
      ua: "Ха́нна гра́є у волейбо́л у шкільні́й кома́нді з жо́втня.",
      uaPron: "HANna HRAye u voleyBOL u şkilNİY koMANdi z JOVtnya",
      correctIndex: 0,
      options: [
        {
          en: "Hannah has played volleyball on the school team since October.",
          pron: "HEnı hez pleyd VAliibool on dı skuul tiim sins akTOUbır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Hannah plays volleyball on the school team since October.",
          pron: "HEnı pleyz VAliibool on dı skuul tiim sins akTOUbır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since October' (ekimden beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('plays') kullanılmaz."
        },
        {
          en: "Hannah has played volleyball on the school team for October.",
          pron: "HEnı hez pleyd VAliibool on dı skuul tiim for akTOUbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'October' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Hannah joined the school volleyball team last October.",
          pron: "HEnı coynd dı skuul VAliibool tiim lest akTOUbır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek takıma katılma anının geçen ekim ayında gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Hannah have played volleyball on the school team since October.",
          pron: "HEnı hev pleyd VAliibool on dı skuul tiim sins akTOUbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Hannah' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since October') belirtirken tekil öznelerle 'has + V3 (played) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (played) + since' with singular subjects when stating the starting month ('since October').",
      expUA: "Коли вказується місяць початку тривалої дії ('since October'), в однині вживається 'has + V3 (played) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Gönüllü Kütüphane (Present Perfect - How long)",
      tr: "Leo ve Amelia bu çocuk kütüphanesinde ne zamandır gönüllü çalışıyorlar?",
      ua: "Як до́вго Ле́о та Аме́лія волонте́рять у цій дитя́чій бібліоте́ці?",
      uaPron: "yak DOVho LEo ta aMEliya volonTEryat u tsiy dıTYAçiy biblioTEtsi",
      correctIndex: 2,
      options: [
        {
          en: "How long do Leo and Amelia volunteer at this children's library?",
          pron: "hau long duu Lİİou end ıMİİlyı valınTİİR et dis ÇİLdrınz LAYbreri",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gönüllülük süresinin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... volunteer') kullanılmaz."
        },
        {
          en: "How long did Leo and Amelia volunteered at this children's library?",
          pron: "hau long did Lİİou end ıMİİlyı valınTİİRD et dis ÇİLdrınz LAYbreri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "How long have Leo and Amelia volunteered at this children's library?",
          pron: "hau long hev Lİİou end ıMİİlyı valınTİİRD et dis ÇİLdrınz LAYbreri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "When did Leo and Amelia visit this bright children's library?",
          pron: "ven did Lİİou end ıMİİlyı Vİzıt dis brayt ÇİLdrınz LAYbreri",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kütüphaneyi ne zaman ziyaret ettiklerini soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long has Leo and Amelia volunteered at this children's library?",
          pron: "hau long hez Lİİou end ıMİİlyı valınTİİRD et dis ÇİLdrınz LAYbreri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Leo and Amelia' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir faaliyetin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (volunteered)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (volunteered)' to ask about the duration of an ongoing activity.",
      expUA: "Щоб запитати про тривалість волонтерської діяльності з підметом у множині, використовується 'How long + have + підмет + V3 (volunteered)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Tekne Turu (Past Simple - yesterday afternoon)",
      tr: "Dün öğleden sonra nehir teknesiyle eski taş köprünün altından geçtik.",
      ua: "Вчо́ра вдень ми пропливли́ на річково́му ка́тері під стари́м мосто́м.",
      uaPron: "VÇOra vden mı proplıvLI na riçkoVOmu KAteri pid staRIM mosTOM",
      correctIndex: 4,
      options: [
        {
          en: "We have sailed under the old stone bridge yesterday afternoon.",
          pron: "vii hev seyld ANdır di ould stoun bric YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday afternoon' (dün öğleden sonra) kesin geçmiş zaman zarfı olduğu için 'have sailed' kullanılamaz; doğrudan V2 ('sailed') olmalıdır."
        },
        {
          en: "We have sailed under this old stone bridge several times.",
          pron: "vii hev seyld ANdır dis ould stoun bric SEvrıl taymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek zaman belirtmeden köprünün altından birkaç kez geçme deneyimini anlatan Present Perfect cümlesidir; 'dün öğleden sonra' bilgisini vermez."
        },
        {
          en: "We did sailed under the old stone bridge yesterday afternoon.",
          pron: "vii did seyld ANdır di ould stoun bric YEStırdey eftırNUUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('sailed') kullanılır."
        },
        {
          en: "We sail under the old stone bridge yesterday afternoon.",
          pron: "vii seyl ANdır di ould stoun bric YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'yesterday afternoon' geçmiş zamanı gösterdiği için fiil yalın halde ('sail') değil 2. halde ('sailed') olmalıdır."
        },
        {
          en: "We sailed under the old stone bridge yesterday afternoon.",
          pron: "vii seyld ANdır di ould stoun bric YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Yesterday afternoon' (dün öğleden sonra) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: sailed) kullanılır.",
      expEN: "Always use the Past Simple (V2: sailed) with specific past time expressions like 'yesterday afternoon'.",
      expUA: "З точними вказівниками минулого часу, такими як 'yesterday afternoon', завжди вживається Past Simple (V2: sailed)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Kamp Ekipmanı (Past Simple - Where did...?)",
      tr: "Arthur o hafif katlanır kamp masasını nereden satın aldı?",
      ua: "Де А́ртур купи́в той легки́й складани́й туристи́чний стіл?",
      uaPron: "de ARtur kuPIV toy lehKIY skladaNIY turısTIÇnıy stil",
      correctIndex: 1,
      options: [
        {
          en: "Where has Arthur bought that light folding camp table yesterday?",
          pron: "veır hez AARθır boot det layt FOULding kemp TEYbıl YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Where did Arthur buy that light folding camp table?",
          pron: "veır did AARθır bay det layt FOULding kemp TEYbıl",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where did Arthur bought that light folding camp table?",
          pron: "veır did AARθır boot det layt FOULding kemp TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Arthur has already bought a light folding camp table.",
          pron: "AARθır hez oolREdi boot ı layt FOULding kemp TEYbıl",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek masanın çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; yer sorusu değildir."
        },
        {
          en: "Where Arthur bought that light folding camp table?",
          pron: "veır AARθır boot det layt FOULding kemp TEYbıl",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'Where' ile geçmişteki bitmiş bir alışverişin yeri sorulurken 'Where + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (buy)' when asking about the location of a finished past purchase.",
      expUA: "Для запитань із 'Where' про місце завершеної покупки в минулому вживається 'Where + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul ve İletişim (Present Perfect - spoken)",
      tr: "Müdür az önce yeni öğrencilerle okul bahçesinde konuştu.",
      ua: "Дире́ктор що́йно поговори́в із нови́ми у́чнями на шкільно́му подві́р'ї.",
      uaPron: "dıREKtor ŞÇOYno pohovoRIV iz noVImı UÇnyamı na şkilNOmu podVİRyİ",
      correctIndex: 3,
      options: [
        {
          en: "The principal has just spoke with the new students outside.",
          pron: "dı PRİNsıpıl hez cast spouk vid dı nyuu STUUdınts autSAYD",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('spoke') değil 3. hali ('spoken') kullanılmalıdır."
        },
        {
          en: "The principal spoke with the new students yesterday morning.",
          pron: "dı PRİNsıpıl spouk vid dı nyuu STUUdınts YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek konuşmanın dün sabah yapıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The principal has just spoken with the new students yesterday.",
          pron: "dı PRİNsıpıl hez cast SPOUkın vid dı nyuu STUUdınts YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has spoken' ile kullanılamaz."
        },
        {
          en: "The principal has just spoken with the new students outside.",
          pron: "dı PRİNsıpıl hez cast SPOUkın vid dı nyuu STUUdınts autSAYD",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The principal have just spoken with the new students outside.",
          pron: "dı PRİNsıpıl hev cast SPOUkın vid dı nyuu STUUdınts autSAYD",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The principal' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (speak - spoke - spoken)' kullanılır.",
      expEN: "Use 'has + just + V3 (speak - spoke - spoken)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (speak - spoke - spoken)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Tarihi Şehir Gezisi (Present Perfect - ever)",
      tr: "Grace hiç tarihi bir saat kulesinin içinde yürüdü mü?",
      ua: "Грейс коли́-не́будь ходи́ла всере́дині старови́нної годиннико́вої ве́жі?",
      uaPron: "hreys koLI NEbud hoDIla vseREdıni staroVINnoyi hodınnıKOvoyi VEji",
      correctIndex: 0,
      options: [
        {
          en: "Has Grace ever walked inside a historic clock tower?",
          pron: "hez greys Evır vookt inSAYD ı hiSTOrik klak TAUır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Did Grace ever walked inside a historic clock tower?",
          pron: "did greys Evır vookt inSAYD ı hiSTOrik klak TAUır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Grace walked inside a historic clock tower last autumn.",
          pron: "greys vookt inSAYD ı hiSTOrik klak TAUır lest OOtım",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen sonbaharda gerçekleşmiş bitmiş bir geziyi bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Grace ever walked inside a historic clock tower?",
          pron: "hev greys Evır vookt inSAYD ı hiSTOrik klak TAUır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Grace' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Grace never walked inside a historic clock tower?",
          pron: "hez greys NEvır vookt inSAYD ı hiSTOrik klak TAUır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (walked)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (walked)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (walked)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Bahçe ve Doğa (Present Perfect - found)",
      tr: "Daniel az önce bahçe duvarının yanında parlak bir anahtar buldu.",
      ua: "Даніе́ль що́йно знайшо́в блиску́чий ключ бі́ля садо́вої стіни́.",
      uaPron: "daniEL ŞÇOYno znayŞOV blısKUçıy klyuç Bİlya saDOvoyi stiNI",
      correctIndex: 2,
      options: [
        {
          en: "Daniel has just finded a shiny key by the garden wall.",
          pron: "DENyıl hez cast FAYNdıd ı ŞAYni kii bay dı GAARdın vool",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'find' düzensiz bir fiildir; 3. hali '-ed' alarak 'finded' değil 'found' olur."
        },
        {
          en: "Daniel found a shiny key by the garden wall yesterday.",
          pron: "DENyıl faund ı ŞAYni kii bay dı GAARdın vool YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek anahtarın dün bulunduğunu bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Daniel has just found a shiny key by the garden wall.",
          pron: "DENyıl hez cast faund ı ŞAYni kii bay dı GAARdın vool",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Daniel has just found a shiny key by the wall yesterday.",
          pron: "DENyıl hez cast faund ı ŞAYni kii bay dı vool YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has found' ile kullanılamaz."
        },
        {
          en: "Daniel have just found a shiny key by the garden wall.",
          pron: "DENyıl hev cast faund ı ŞAYni kii bay dı GAARdın vool",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Daniel' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (find - found - found)' kullanılır.",
      expEN: "Use 'has + just + V3 (find - found - found)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (find - found - found)'."
    },

    // ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ SORULARI — PART 35 (SORULAR: 349 - 360 / FİNAL)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Kıyı Gezisi (Present Perfect - ever)",
      tr: "Maya hiç küçük bir ahşap balıkçı teknesine bindi mi?",
      ua: "Ма́йя коли́-не́будь ката́лася на мале́нькому дерев'я́ному риба́льському чо́вні?",
      uaPron: "MAYya koLI NEbud kaTAlasya na maLENkomu derevYAnomu rıBALskomu ÇOVni",
      correctIndex: 3,
      options: [
        {
          en: "Did Maya ever ridden on a small wooden fishing boat?",
          pron: "did MAYı Evır Rİdın on ı smool VUdın Fİşing bout",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra düzensiz fiilin 3. hali ('ridden') kullanılmaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Maya rode on a small wooden fishing boat last July.",
          pron: "MAYı roud on ı smool VUdın Fİşing bout lest cuLAY",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen temmuzda gerçekleşmiş bitmiş bir geziyi bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Maya ever ridden on a small wooden fishing boat?",
          pron: "hev MAYı Evır Rİdın on ı smool VUdın Fİşing bout",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Maya' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Maya ever ridden on a small wooden fishing boat?",
          pron: "hez MAYı Evır Rİdın on ı smool VUdın Fİşing bout",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has Maya never ridden on a small wooden fishing boat?",
          pron: "hez MAYı NEvır Rİdın on ı smool VUdın Fİşing bout",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (ride - rode - ridden)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (ride - rode - ridden)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (ride - rode - ridden)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Kafe Servisi (Present Perfect - just)",
      tr: "Garson az önce masaya bir sepet sıcak sarımsaklı ekmek getirdi.",
      ua: "Офіціа́нт що́йно прині́с ко́шик те́плого часнико́вого хлі́ба на стіл.",
      uaPron: "ofitsiANT ŞÇOYno prıNİS KOşık TEPloho çasnıKOvoho HLİba na stil",
      correctIndex: 0,
      options: [
        {
          en: "The waiter has just brought a basket of warm garlic bread.",
          pron: "dı VEYtır hez cast broot ı BEskıt ov voorm GAARlik bred",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The waiter has just bringed a basket of warm garlic bread.",
          pron: "dı VEYtır hez cast bringd ı BEskıt ov voorm GAARlik bred",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'bring' düzensiz bir fiildir; 3. hali '-ed' alarak 'bringed' değil 'brought' olur."
        },
        {
          en: "The waiter brought a basket of garlic bread five minutes ago.",
          pron: "dı VEYtır broot ı BEskıt ov GAARlik bred fayv Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek ekmeğin beş dakika önce getirildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The waiter has just brought warm garlic bread yesterday evening.",
          pron: "dı VEYtır hez cast broot voorm GAARlik bred YEStırdey İİVning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday evening' (dün akşam) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile kullanılamaz."
        },
        {
          en: "The waiter have just brought a basket of warm garlic bread.",
          pron: "dı VEYtır hev cast broot ı BEskıt ov voorm GAARlik bred",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The waiter' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını vurgulamak için tekil öznelerle düzensiz fiilin 3. haliyle 'has + just + V3 (bring - brought - brought)' kullanılır.",
      expEN: "Use 'has + just + V3 (bring - brought - brought)' with singular subjects to emphasize an action completed moments ago.",
      expUA: "Щоб підкреслити дію, що завершилася щойно, з підметом в однині вживається 'has + just + V3 (bring - brought - brought)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Doğa Kampı (Present Perfect - already)",
      tr: "İzciler akşam yemeği için kuru odunları çadırın yanına çoktan topladılar.",
      ua: "Ска́ути вже зібра́ли сухі́ дрова́ бі́ля наме́ту для вече́рі.",
      uaPron: "SKAUtı vje zibRAlı suHİ droVA Bİlya naMEtu dlya veÇEri",
      correctIndex: 4,
      options: [
        {
          en: "The scouts already gather dry firewood near the tent today.",
          pron: "dı skauts oolREdi GEdır dray FAYırvud niır dı tent tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir toplama sonucunu anlatmak için Geniş Zaman ('gather') değil Present Perfect ('have already gathered') kullanılmalıdır."
        },
        {
          en: "The scouts gathered dry firewood near the tent yesterday afternoon.",
          pron: "dı skauts GEdırd dray FAYırvud niır dı tent YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek odunların dün öğleden sonra toplandığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The scouts have gathered dry firewood near the tent yet.",
          pron: "dı skauts hev GEdırd dray FAYırvud niır dı tent yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already tür hatası: 'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The scouts has already gathered dry firewood near the tent.",
          pron: "dı skauts hez oolREdi GEdırd dray FAYırvud niır dı tent",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The scouts' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The scouts have already gathered dry firewood near the tent.",
          pron: "dı skauts hev oolREdi GEdırd dray FAYırvud niır dı tent",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (gathered)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (gathered)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (gathered)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Mutfak Hazırlığı (Present Perfect - yet)",
      tr: "Clara henüz taze çilekleri beyaz porselen kasede yıkamadı.",
      ua: "Кла́ра ще не поми́ла сві́жу полуни́цю в бі́лій порцеля́новій ми́сці.",
      uaPron: "KLAra şçe ne poMIla SVİju poluNItsyu v Bİliy portselyaNOviy MIStsi",
      correctIndex: 1,
      options: [
        {
          en: "Clara didn't washed the fresh strawberries in the bowl yet.",
          pron: "KLErı Dİdınt vaşt dı freş STROOberiz in dı boul yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Clara hasn't washed the fresh strawberries in the bowl yet.",
          pron: "KLErı HEzınt vaşt dı freş STROOberiz in dı boul yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Clara washed the fresh strawberries in the bowl yesterday morning.",
          pron: "KLErı vaşt dı freş STROOberiz in dı boul YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek çileklerin dün sabah yıkandığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Clara hasn't already washed the fresh strawberries in the bowl yet.",
          pron: "KLErı HEzınt oolREdi vaşt dı freş STROOberiz in dı boul yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already konum ve tür hatası: 'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Clara haven't washed the fresh strawberries in the bowl yet.",
          pron: "KLErı HEvınt vaşt dı freş STROOberiz in dı boul yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (washed) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (washed) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (washed) + yet'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Mühendislik ve Tasarım (Present Perfect - for)",
      tr: "Babam on yedi yıldır bu şirkette ahşap köprüler tasarlıyor.",
      ua: "Мій та́то проєкту́є дерев'я́ні мости́ в цій компа́нії сімна́дцять ро́ків.",
      uaPron: "miy TAto proyekTUye derevYAni mosTI v tsiy komPAniyi simNADtsyat ROkiv",
      correctIndex: 2,
      options: [
        {
          en: "My father designs wooden bridges at this company for seventeen years.",
          pron: "may FAadır diZAYNZ VUdın BRİcız et dis KAMpıni for sevınTİİN yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Süreçte Geniş Zaman hatası: 'for seventeen years' (on yedi yıldır) geçmişten bugüne süren bir mesleği anlatır; Geniş Zaman ('designs') kullanılmaz."
        },
        {
          en: "My father has designed wooden bridges at this company since seventeen years.",
          pron: "may FAadır hez diZAYND VUdın BRİcız et dis KAMpıni sins sevınTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'seventeen years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My father has designed wooden bridges at this company for seventeen years.",
          pron: "may FAadır hez diZAYND VUdın BRİcız et dis KAMpıni for sevınTİİN yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My father joined this engineering company seventeen years ago.",
          pron: "may FAadır coynd dis encıNİİring KAMpıni sevınTİİN yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek işe başlama anının on yedi yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My father have designed wooden bridges at this company for seventeen years.",
          pron: "may FAadır hev diZAYND VUdın BRİcız et dis KAMpıni for sevınTİİN yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My father' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam çalışma sürelerini ('for seventeen years') ifade ederken tekil öznelerle 'has + V3 (designed)' kullanılır.",
      expEN: "Use 'has + V3 (designed)' with singular subjects and 'for seventeen years' for a job continuing into the present.",
      expUA: "Для роботи, що почалася в минулому й триває дотепер ('for seventeen years'), в однині вживається 'has + V3 (designed)'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Başlangıç Ayı Bildirme - Müzik Okulu (Present Perfect - since)",
      tr: "Nora şubat ayından beri şehir konservatuvarında yan flüt çalışıyor.",
      ua: "Но́ра гра́є на фле́йті в міські́й консервато́рії з лю́того.",
      uaPron: "NOra HRAye na FLEYti v misKİY konservaTOriyi z LYUtoho",
      correctIndex: 0,
      options: [
        {
          en: "Nora has practiced the flute at the music school since February.",
          pron: "NOOrı hez PREKtıst dı fluut et dı MYUUzik skuul sins FEbyueri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Nora practices the flute at the music school since February.",
          pron: "NOOrı PREKtısız dı fluut et dı MYUUzik skuul sins FEbyueri",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since February' (şubattan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('practices') kullanılmaz."
        },
        {
          en: "Nora has practiced the flute at the music school for February.",
          pron: "NOOrı hez PREKtıst dı fluut et dı MYUUzik skuul for FEbyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'February' belirli bir başlangıç ayıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Nora started her flute lessons at the music school last February.",
          pron: "NOOrı STAARtıd hör fluut LEsınz et dı MYUUzik skuul lest FEbyueri",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek derslerin geçen şubat ayında başladığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Nora have practiced the flute at the music school since February.",
          pron: "NOOrı hev PREKtıst dı fluut et dı MYUUzik skuul sins FEbyueri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nora' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı ayı ('since February') belirtirken tekil öznelerle 'has + V3 (practiced) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (practiced) + since' with singular subjects when stating the starting month ('since February').",
      expUA: "Коли вказується місяць початку тривалої дії ('since February'), в однині вживається 'has + V3 (practiced) + since'."
    },
    {
      level: "A1",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Koşu Kulübü (Present Perfect - How long)",
      tr: "Ella ve Lucas bu sabah koşu grubunda ne zamandır koşuyorlar?",
      ua: "Як до́вго Е́лла та Лу́кас бі́гають у ці́й ра́нковій гру́пі?",
      uaPron: "yak DOVho ELla ta LUkas Bİhayut u tsiy RANkoviy HRUpi",
      correctIndex: 3,
      options: [
        {
          en: "How long do Ella and Lucas run in this morning group?",
          pron: "hau long duu ELı end LUUkıs ran in dis MOORning gruup",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... run') kullanılmaz."
        },
        {
          en: "How long have Ella and Lucas ran in this morning group?",
          pron: "hau long hev ELı end LUUkıs ren in dis MOORning gruup",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'have' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('ran') değil 3. hali ('run') kullanılmalıdır."
        },
        {
          en: "When did Ella and Lucas join this morning running group?",
          pron: "ven did ELı end LUUkıs coyn dis MOORning RAning gruup",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek gruba ne zaman katıldıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Ella and Lucas run in this morning group?",
          pron: "hau long hev ELı end LUUkıs ran in dis MOORning gruup",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Ella and Lucas run in this morning group?",
          pron: "hau long hez ELı end LUUkıs ran in dis MOORning gruup",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Ella and Lucas' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir spor alışkanlığının süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (run - ran - run)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (run - ran - run)' to ask about the duration of an ongoing habit.",
      expUA: "Щоб запитати про тривалість бігу з підметом у множині, використовується 'How long + have + підмет + V3 (run - ran - run)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Doğa Yürüyüşü (Past Simple - last Sunday)",
      tr: "Geçen pazar günü ormanda yüksek şelalenin yanında öğle yemeği yedik.",
      ua: "Мину́лої неді́лі ми обі́дали бі́ля висо́кого водоспа́ду в лі́сі.",
      uaPron: "mıNUloyi neDİli mı oBİdalı Bİlya vıSOkoho vodoSPAdu v Lİsi",
      correctIndex: 4,
      options: [
        {
          en: "We have eaten lunch near the tall waterfall last Sunday.",
          pron: "vii hev İİtın lanç niır dı tool VOtırfool lest SANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'last Sunday' (geçen pazar) kesin geçmiş zaman zarfı olduğu için 'have eaten' kullanılamaz; doğrudan V2 ('ate') olmalıdır."
        },
        {
          en: "We have eaten lunch near this tall forest waterfall twice.",
          pron: "vii hev İİtın lanç niır dis tool FOrıst VOtırfool tvays",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek zaman belirtmeden şelale yanında iki kez yemek yeme deneyimini anlatan Present Perfect cümlesidir; 'geçen pazar' bilgisini vermez."
        },
        {
          en: "We eated lunch near the tall waterfall in the forest last Sunday.",
          pron: "vii İİtıd lanç niır dı tool VOtırfool in dı FOrıst lest SANdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eat' düzensiz bir fiildir; 2. hali '-ed' alarak 'eated' değil 'ate' olur."
        },
        {
          en: "We eat lunch near the tall waterfall in the forest last Sunday.",
          pron: "vii iit lanç niır dı tool VOtırfool in dı FOrıst lest SANdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last Sunday' geçmiş zamanı gösterdiği için fiil yalın halde ('eat') değil 2. halde ('ate') olmalıdır."
        },
        {
          en: "We ate lunch near the tall waterfall in the forest last Sunday.",
          pron: "vii eyt lanç niır dı tool VOtırfool in dı FOrıst lest SANdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Last Sunday' (geçen pazar) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: eat - ate - eaten) kullanılır.",
      expEN: "Always use the Past Simple (V2: eat - ate - eaten) with specific past time expressions like 'last Sunday'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last Sunday', завжди вживається Past Simple (V2: eat - ate - eaten)."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Yeni Sırt Çantası (Past Simple - Where did...?)",
      tr: "Caleb o yeşil kanvas seyahat çantasını nereden satın aldı?",
      ua: "Де Ка́леб купи́в ту зеле́ну брезенто́ву доро́жню су́мку?",
      uaPron: "de KAleb kuPIV tu zeLEnu brezenTOvu doROJnyu SUMku",
      correctIndex: 1,
      options: [
        {
          en: "Where has Caleb bought that green canvas travel bag yesterday?",
          pron: "veır hez KEYlıb boot det griin KENvıs TREvıl beg YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için Present Perfect ('has ... bought') kullanılmaz."
        },
        {
          en: "Where did Caleb buy that green canvas travel bag?",
          pron: "veır did KEYlıb bay det griin KENvıs TREvıl beg",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "Where did Caleb bought that green canvas travel bag?",
          pron: "veır did KEYlıb boot det griin KENvıs TREvıl beg",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. halde ('bought') değil yalın halde ('buy') kalır."
        },
        {
          en: "Caleb has already bought a green canvas travel bag.",
          pron: "KEYlıb hez oolREdi boot ı griin KENvıs TREvıl beg",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek çantanın çoktan satın alındığını bildiren düz bir Present Perfect cümlesidir; yer sorusu değildir."
        },
        {
          en: "Where Caleb bought that green canvas travel bag?",
          pron: "veır KEYlıb boot det griin KENvıs TREvıl beg",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'Where' ile geçmişteki bitmiş bir alışverişin yeri sorulurken 'Where + did + özne + yalın fiil (buy)' yapısı kullanılır.",
      expEN: "Use 'Where + did + subject + base verb (buy)' when asking about the location of a finished past purchase.",
      expUA: "Для запитань із 'Where' про місце завершеної покупки в минулому вживається 'Where + did + підмет + початкове дієслово (buy)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Okul ve Mektuplaşma (Present Perfect - chosen)",
      tr: "Sophia az önce okul kütüphanesinde yeni bir tarih kitabı seçti.",
      ua: "Софі́я що́йно обра́ла нову́ кни́гу з істо́рії у шкільні́й бібліоте́ці.",
      uaPron: "soFİya ŞÇOYno obRAla noVU KNIhu z isTOriyi u şkilNİY biblioTEtsi",
      correctIndex: 2,
      options: [
        {
          en: "Sophia has just chose a new history book at the library.",
          pron: "souFİİı hez cast çouz ı nyuu HİStıri buk et dı LAYbreri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('chose') değil 3. hali ('chosen') kullanılmalıdır."
        },
        {
          en: "Sophia chose a new history book at the library yesterday.",
          pron: "souFİİı çouz ı nyuu HİStıri buk et dı LAYbreri YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kitabın dün seçildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Sophia has just chosen a new history book at the library.",
          pron: "souFİİı hez cast ÇOUzın ı nyuu HİStıri buk et dı LAYbreri",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Sophia has just chosen a new history book yesterday.",
          pron: "souFİİı hez cast ÇOUzın ı nyuu HİStıri buk YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has chosen' ile kullanılamaz."
        },
        {
          en: "Sophia have just chosen a new history book at the library.",
          pron: "souFİİı hev cast ÇOUzın ı nyuu HİStıri buk et dı LAYbreri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Sophia' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (choose - chose - chosen)' kullanılır.",
      expEN: "Use 'has + just + V3 (choose - chose - chosen)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (choose - chose - chosen)'."
    },
    {
      level: "A1",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Doğa ve Macera (Present Perfect - ever)",
      tr: "Liam hiç güneşli bir vadide renkli bir sıcak hava balonu gördü mü?",
      ua: "Ліа́м коли́-не́будь ба́чив яскра́ву пові́тряну ку́лю над со́нячною доли́ною?",
      uaPron: "liAM koLI NEbud BAçıv yasKRAvu poVİTryanu KUlyu nad SOnyaçnoyu doLInoyu",
      correctIndex: 0,
      options: [
        {
          en: "Has Liam ever seen a bright hot air balloon in a valley?",
          pron: "hez Lİİım Evır siin ı brayt hat eır bıLUUN in ı VEli",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Did Liam ever seen a bright hot air balloon in a valley?",
          pron: "did Lİİım Evır siin ı brayt hat eır bıLUUN in ı VEli",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra düzensiz fiilin 3. hali ('seen') kullanılmaz; ayrıca genel hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Liam saw a bright hot air balloon in a valley last August.",
          pron: "Lİİım soo ı brayt hat eır bıLUUN in ı VEli lest OOgıst",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen ağustosta gerçekleşmiş bitmiş bir olayı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Liam ever seen a bright hot air balloon in a valley?",
          pron: "hev Lİİım Evır siin ı brayt hat eır bıLUUN in ı VEli",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Liam' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Liam never seen a bright hot air balloon in a valley?",
          pron: "hez Lİİım NEvır siin ı brayt hat eır bıLUUN in ı VEli",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken zaman belirtilmez ve 'Has + özne + ever + V3 (see - saw - seen)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (see - saw - seen)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (see - saw - seen)'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Sanat ve Hatıra (Present Perfect - given)",
      tr: "Teyzem az önce küçük kardeşime mavi bir suluboya kutusu verdi.",
      ua: "Моя́ ті́тка що́йно подарува́ла моє́му моло́дшому бра́тові си́ню коро́бку акваре́лі.",
      uaPron: "moYA TİTka ŞÇOYno podaruVAla moYEmu moLODşomu BRAtovi Sİnyu koROBku akvaREli",
      correctIndex: 3,
      options: [
        {
          en: "My aunt has just gave a blue watercolor box to my brother.",
          pron: "may ent hez cast geyv ı bluu VOtırkalır baks tu may BRAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('gave') değil 3. hali ('given') kullanılmalıdır."
        },
        {
          en: "My aunt gave a blue watercolor box to my brother yesterday.",
          pron: "may ent geyv ı bluu VOtırkalır baks tu may BRAdır YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kutunun dün verildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "My aunt has just given a blue watercolor box yesterday.",
          pron: "may ent hez cast Gİvın ı bluu VOtırkalır baks YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has given' ile kullanılamaz."
        },
        {
          en: "My aunt has just given a blue watercolor box to my brother.",
          pron: "may ent hez cast Gİvın ı bluu VOtırkalır baks tu may BRAdır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My aunt have just given a blue watercolor box to my brother.",
          pron: "may ent hev cast Gİvın ı bluu VOtırkalır baks tu may BRAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My aunt' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (give - gave - given)' kullanılır.",
      expEN: "Use 'has + just + V3 (give - gave - given)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (give - gave - given)'."
    },
// ========================================================================
    // 2. BÖLÜM: A2 SEVİYESİ SORULARI — PART 1 (SORULAR: 361 - 372)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Uluslararası Seyahat (Present Perfect - ever)",
      tr: "Daniel ve kız kardeşi hiç gece treniyle sınır geçtiler mi?",
      ua: "Даніе́ль та його́ сестра́ коли́-не́будь перетина́ли кордо́н нічни́м по́їздом?",
      uaPron: "daniEL ta yoHO sesTRA koLI NEbud peretıNAlı korDON niçNIM POyizdom",
      correctIndex: 2,
      options: [
        {
          en: "Did Daniel and his sister ever crossed a border by night train?",
          pron: "did DENyıl end hiz SİStır Evır krost ı BOORdır bay nayt treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca zaman belirtilmeyen hayat deneyimleri 'Have + özne + ever + V3' ile sorulur."
        },
        {
          en: "Daniel and his sister crossed the border by night train last autumn.",
          pron: "DENyıl end hiz SİStır krost dı BOORdır bay nayt treyn lest OOtım",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen sonbaharda gerçekleşmiş bitmiş bir yolculuğu bildiren Past Simple düz cümlesidir; deneyim sormaz."
        },
        {
          en: "Have Daniel and his sister ever crossed a border by night train?",
          pron: "hev DENyıl end hiz SİStır Evır krost ı BOORdır bay nayt treyn",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has Daniel and his sister ever crossed a border by night train?",
          pron: "hez DENyıl end hiz SİStır Evır krost ı BOORdır bay nayt treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Daniel and his sister' çoğul özne olduğu için 'Has' yerine 'Have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Have Daniel and his sister never crossed a border by night train?",
          pron: "hev DENyıl end hiz SİStır NEvır krost ı BOORdır bay nayt treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already / Never tür hatası: Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Çoğul öznelerle hayat boyu edinilen deneyimleri sorarken belirli bir geçmiş zaman verilmez ve 'Have + özne + ever + V3 (crossed)' kalıbı kullanılır.",
      expEN: "Use 'Have + plural subject + ever + V3 (crossed)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом у множині без точного часу, використовується 'Have + підмет + ever + V3 (crossed)'."
    },
    {
      level: "A2",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Havaalanı Varışı (Present Perfect - just)",
      tr: "Yolcular az önce gümrük kontrolünden geçip bagaj teslim salonuna ulaştılar.",
      ua: "Пасажи́ри що́йно пройшли́ ми́тний контро́ль і діста́лися за́ли вида́чі багажу́.",
      uaPron: "pasaJIrı ŞÇOYno proyŞLI MITnıy konTROL i disTAlısya ZAly VIdaçi bahaJU",
      correctIndex: 0,
      options: [
        {
          en: "The passengers have just reached the baggage claim hall after customs.",
          pron: "dı PEsıncırz hev cast riiçt dı BEgıc kleym hool EFtır KAStımz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The passengers have just reach the baggage claim hall after customs.",
          pron: "dı PEsıncırz hev cast riiç dı BEgıc kleym hool EFtır KAStımz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'have' yardımcı fiilinden sonra fiilin yalın hali ('reach') değil 3. hali ('reached') kullanılmalıdır."
        },
        {
          en: "The passengers reached the baggage claim hall twenty minutes ago.",
          pron: "dı PEsıncırz riiçt dı BEgıc kleym hool TVENti Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek yolcuların yirmi dakika önce ulaştığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The passengers have just reached the baggage hall yesterday afternoon.",
          pron: "dı PEsıncırz hev cast riiçt dı BEgıc hool YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday afternoon' (dün öğleden sonra) kesin geçmiş zaman zarfı olduğu için 'have + V3' ile kullanılamaz."
        },
        {
          en: "The passengers has just reached the baggage claim hall after customs.",
          pron: "dı PEsıncırz hez cast riiçt dı BEgıc kleym hool EFtır KAStımz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The passengers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını ve sonucunun şu an geçerli olduğunu vurgulamak için çoğul öznelerle 'have + just + V3 (reached)' kullanılır.",
      expEN: "Use 'have + just + V3 (reached)' with plural subjects to emphasize an action completed moments ago with a present result.",
      expUA: "Щоб підкреслити дію, що завершилася щойно і має результат тепер, у множині вживається 'have + just + V3 (reached)'."
    },
    {
      level: "A2",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Müze Ziyareti (Present Perfect - already)",
      tr: "Öğrenciler rehber gelmeden önce tarihi mozaik sergisini çoktan gezdiler.",
      ua: "У́чні вже огля́нули ви́ставку старода́вніх моза́їк до прихо́ду гі́да.",
      uaPron: "UÇni vje ohLYAnulı VIstavku staroDAVnih moZAyik do prıHOdu Hİda",
      correctIndex: 4,
      options: [
        {
          en: "The students already explore the ancient mosaic exhibition today.",
          pron: "dı STUUdınts oolREdi iksPLOOR di EYNşınt mouZEYik eksıBİşın tıDEY",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir gezi sonucunu anlatmak için Geniş Zaman ('explore') değil Present Perfect ('have already explored') kullanılmalıdır."
        },
        {
          en: "The students explored the ancient mosaic exhibition last Wednesday.",
          pron: "dı STUUdınts iksPLOORD di EYNşınt mouZEYik eksıBİşın lest VENZdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek serginin geçen çarşamba gezildiğini bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The students have explored the ancient mosaic exhibition yet.",
          pron: "dı STUUdınts hev iksPLOORD di EYNşınt mouZEYik eksıBİşın yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already tür hatası: 'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The students has already explored the ancient mosaic exhibition.",
          pron: "dı STUUdınts hez oolREdi iksPLOORD di EYNşınt mouZEYik eksıBİşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The students' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The students have already explored the ancient mosaic exhibition.",
          pron: "dı STUUdınts hev oolREdi iksPLOORD di EYNşınt mouZEYik eksıBİşın",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (explored)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (explored)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (explored)'."
    },
    {
      level: "A2",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Otel Rezervasyonu (Present Perfect - yet)",
      tr: "Clara henüz kıyı otelinden rezervasyon onay e-postasını almadı.",
      ua: "Кла́ра ще не отри́мала електро́нний лист із підтве́рдженням від готе́лю.",
      uaPron: "KLAra şçe ne otRImala elekTRONnıy lıst iz pidTVERdjennyam vid hoTElyu",
      correctIndex: 1,
      options: [
        {
          en: "Clara didn't received the confirmation email from the hotel yet.",
          pron: "KLErı Dİdınt riSİİVD dı kanfırMEYşın İİmeyl fram dı houTEL yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Clara hasn't received the confirmation email from the hotel yet.",
          pron: "KLErı HEzınt riSİİVD dı kanfırMEYşın İİmeyl fram dı houTEL yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Clara received the confirmation email from the hotel yesterday morning.",
          pron: "KLErı riSİİVD dı kanfırMEYşın İİmeyl fram dı houTEL YEStırdey MOORning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek onay e-postasının dün sabah alındığını bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Clara hasn't already received the confirmation email from the hotel yet.",
          pron: "KLErı HEzınt oolREdi riSİİVD dı kanfırMEYşın İİmeyl fram dı houTEL yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already konum ve tür hatası: 'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Clara haven't received the confirmation email from the hotel yet.",
          pron: "KLErı HEvınt riSİİVD dı kanfırMEYşın İİmeyl fram dı houTEL yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (received) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (received) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (received) + yet'."
    },
    {
      level: "A2",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Süren Dostluk (Present Perfect - for)",
      tr: "Kuzenim ve üniversite oda arkadaşı dokuz yıldır yakın dostlar.",
      ua: "Мій двою́рідний брат і його́ сусі́д по кімна́ті дру́жать де́в'ять ро́ків.",
      uaPron: "miy dvoYUridnıy brat i yoHO suSİD po kimNAti DRUjat DEvyat ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "My cousin and his roommate are close friends for nine years.",
          pron: "may KAzın end hiz RUUMmeyt aar klous frendz for nayn yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Süreçte Geniş Zaman hatası: 'for nine years' (dokuz yıldır) geçmişten bugüne süren bir dostluğu anlatır; 'are' değil 'have been' kullanılmalıdır."
        },
        {
          en: "My cousin and his roommate have been friends since nine years.",
          pron: "may KAzın end hiz RUUMmeyt hev biin frendz sins nayn yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'nine years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My cousin and his roommate met at college nine years ago.",
          pron: "may KAzın end hiz RUUMmeyt met et KAlıc nayn yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek üniversitede tanışma anının dokuz yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My cousin and his roommate have been close friends for nine years.",
          pron: "may KAzın end hiz RUUMmeyt hev biin klous frendz for nayn yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My cousin and his roommate has been close friends for nine years.",
          pron: "may KAzın end hiz RUUMmeyt hez biin klous frendz for nayn yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My cousin and his roommate' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden dostluk ve durum sürelerini ('for nine years') ifade ederken çoğul öznelerle 'have + been' kullanılır.",
      expEN: "Use 'have + been' with plural subjects and 'for nine years' for a friendship continuing into the present.",
      expUA: "Для дружби, що почалася в минулому й триває дотепер ('for nine years'), у множині вживається 'have + been'."
    },
    {
      level: "A2",
      sentenceType: "DURATION",
      category: "Başlangıç Yılı Bildirme - Spor Kulübü Üyeliği (Present Perfect - since)",
      tr: "Antrenörümüz 2019 yılından beri bölgesel yüzme takımını çalıştırıyor.",
      ua: "Наш тре́нер трену́є регіона́льну кома́нду з пла́вання з 2019 ро́ку.",
      uaPron: "naş TREner treNUye rehioNALnu koMANdu z PLAvannya z 2019 ROku",
      correctIndex: 0,
      options: [
        {
          en: "Our coach has trained the regional swim team since 2019.",
          pron: "aur kouç hez treynd dı Rİİcınıl svim tiim sins TVENti NAYNtİİN",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our coach trains the regional swim team since 2019.",
          pron: "aur kouç treynz dı Rİİcınıl svim tiim sins TVENti NAYNtİİN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since 2019' (2019'dan beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('trains') kullanılmaz."
        },
        {
          en: "Our coach has trained the regional swim team for 2019.",
          pron: "aur kouç hez treynd dı Rİİcınıl svim tiim for TVENti NAYNtİİN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'2019' belirli bir başlangıç yılıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Our coach joined the regional swim club in 2019.",
          pron: "aur kouç coynd dı Rİİcınıl svim klab in TVENti NAYNtİİN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kulübe katılma anının 2019 yılında gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Our coach have trained the regional swim team since 2019.",
          pron: "aur kouç hev treynd dı Rİİcınıl svim tiim sins TVENti NAYNtİİN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our coach' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı yılı ('since 2019') belirtirken tekil öznelerle 'has + V3 (trained) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (trained) + since' with singular subjects when stating the starting year ('since 2019').",
      expUA: "Коли вказується рік початку тривалої дії ('since 2019'), в однині вживається 'has + V3 (trained) + since'."
    },
    {
      level: "A2",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Gönüllü Ekip (Present Perfect - How long)",
      tr: "Oliver ve Julia bu sahil temizliği projesinde ne zamandır birlikte çalışıyorlar?",
      ua: "Як до́вго Оліве́р та Джу́лія ра́зом працю́ють у цьо́му проє́кті прибира́ння пля́жу?",
      uaPron: "yak DOVho oliVER ta DJUliya RAzom praTSYUyut u TSYOmu proYEKti prıbıRANnya PLYAju",
      correctIndex: 3,
      options: [
        {
          en: "How long do Oliver and Julia work on this beach project?",
          pron: "hau long duu ALıvır end CUUliı vörk on dis biiç PRAcekt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Çalışma süresinin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... work') kullanılmaz."
        },
        {
          en: "How long did Oliver and Julia worked on this beach project?",
          pron: "hau long did ALıvır end CUUliı vörkt on dis biiç PRAcekt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Oliver and Julia start this coastal cleanup project?",
          pron: "ven did ALıvır end CUUliı staart dis KOUS-tıl KLİİNap PRAcekt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek projeye ne zaman başladıklarını soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Oliver and Julia worked on this beach project?",
          pron: "hau long hev ALıvır end CUUliı vörkt on dis biiç PRAcekt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Oliver and Julia worked on this beach project?",
          pron: "hau long hez ALıvır end CUUliı vörkt on dis biiç PRAcekt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Oliver and Julia' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir projenin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (worked)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (worked)' to ask about the duration of an ongoing project.",
      expUA: "Щоб запитати про тривалість участі в проєкті з підметом у множині, використовується 'How long + have + підмет + V3 (worked)'."
    },
    {
      level: "A2",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Şehir Gezisi (Past Simple - last summer)",
      tr: "Geçen yaz arkadaş grubumuzla Lizbon'un tarihi tramvaylarına bindik.",
      ua: "Мину́лого лі́та ми з дру́зями ката́лися на істори́чних трамва́ях Лісабо́на.",
      uaPron: "mıNUloho Lİta mı z DRUzyamı kaTAlısya na istoRIÇnıh tramVAyah lisaBOna",
      correctIndex: 4,
      options: [
        {
          en: "We have ridden on historic trams in Lisbon last summer.",
          pron: "vii hev Rİdın on hiSTOrik tremz in LİZbın lest SAmır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'last summer' (geçen yaz) kesin geçmiş zaman zarfı olduğu için 'have ridden' kullanılamaz; doğrudan V2 ('rode') olmalıdır."
        },
        {
          en: "We have ridden on historic trams in Lisbon several times.",
          pron: "vii hev Rİdın on hiSTOrik tremz in LİZbın SEvrıl taymz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek zaman belirtmeden Lizbon'da birkaç kez tramvaya binme deneyimini anlatan Present Perfect cümlesidir; 'geçen yaz' bilgisini vermez."
        },
        {
          en: "We rided on historic trams in Lisbon last summer.",
          pron: "vii RAYdıd on hiSTOrik tremz in LİZbın lest SAmır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'ride' düzensiz bir fiildir; 2. hali '-ed' alarak 'rided' değil 'rode' olur."
        },
        {
          en: "We ride on historic trams in Lisbon last summer.",
          pron: "vii rayd on hiSTOrik tremz in LİZbın lest SAmır",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last summer' geçmiş zamanı gösterdiği için fiil yalın halde ('ride') değil 2. halde ('rode') olmalıdır."
        },
        {
          en: "We rode on historic trams in Lisbon last summer.",
          pron: "vii roud on hiSTOrik tremz in LİZbın lest SAmır",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Last summer' (geçen yaz) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: ride - rode - ridden) kullanılır.",
      expEN: "Always use the Past Simple (V2: ride - rode - ridden) with specific past time expressions like 'last summer'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last summer', завжди вживається Past Simple (V2: ride - rode - ridden)."
    },
    {
      level: "A2",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Uçuş Rezervasyonu (Past Simple - When did...?)",
      tr: "Hannah ve Leo Roma uçuşu için koltuklarını ne zaman ayırttılar?",
      ua: "Коли́ Ха́нна та Ле́о забронюва́ли мі́сця на рейс до Ри́ма?",
      uaPron: "koLI HANna ta LEo zabronyuVAlı MİStsya na reys do RIma",
      correctIndex: 1,
      options: [
        {
          en: "When have Hannah and Leo booked their seats for the Rome flight?",
          pron: "ven hev HEnı end Lİİou bukt deır siits for dı roum flayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('have ... booked') kullanılmaz."
        },
        {
          en: "When did Hannah and Leo book their seats for the Rome flight?",
          pron: "ven did HEnı end Lİİou buk deır siits for dı roum flayt",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Hannah and Leo booked their seats for the Rome flight?",
          pron: "ven did HEnı end Lİİou bukt deır siits for dı roum flayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('book') kalır."
        },
        {
          en: "Hannah and Leo have already booked their seats for the flight.",
          pron: "HEnı end Lİİou hev oolREdi bukt deır siits for dı flayt",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek koltukların çoktan ayırtıldığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Hannah and Leo booked their seats for the Rome flight?",
          pron: "ven HEnı end Lİİou bukt deır siits for dı roum flayt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin rezervasyon zamanı sorulurken 'When + did + özne + yalın fiil (book)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (book)' when asking about a specific past booking time.",
      expUA: "Для запитань із 'When' про точний час бронювання в минулому вживається 'When + did + підмет + початкове дієслово (book)'."
    },
    {
      level: "A2",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Seyahat Hatırası (Present Perfect - written)",
      tr: "Arthur az önce tatil deneyimleri hakkında kısa bir gezi yazısı yazdı.",
      ua: "А́ртур що́йно написа́в коро́ткий до́пис про свої́ вра́ження від по́дорожі.",
      uaPron: "ARtur ŞÇOYno napıSAV koROTkıy DOpıs pro svoYİ VRAjennya vid POdoroji",
      correctIndex: 2,
      options: [
        {
          en: "Arthur has just wrote a short travel post about his trip.",
          pron: "AARθır hez cast rout ı şoort TREvıl poust ıBAUT hiz trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'has' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('wrote') değil 3. hali ('written') kullanılmalıdır."
        },
        {
          en: "Arthur wrote a short travel post about his trip yesterday evening.",
          pron: "AARθır rout ı şoort TREvıl poust ıBAUT hiz trip YEStırdey İİVning",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek yazının dün akşam yazıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Arthur has just written a short travel post about his trip.",
          pron: "AARθır hez cast Rİtın ı şoort TREvıl poust ıBAUT hiz trip",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Arthur has just written a short travel post yesterday evening.",
          pron: "AARθır hez cast Rİtın ı şoort TREvıl poust YEStırdey İİVning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday evening' (dün akşam) kesin geçmiş zaman zarfı olduğu için 'has written' ile kullanılamaz."
        },
        {
          en: "Arthur have just written a short travel post about his trip.",
          pron: "AARθır hev cast Rİtın ı şoort TREvıl poust ıBAUT hiz trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Arthur' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (write - wrote - written)' kullanılır.",
      expEN: "Use 'has + just + V3 (write - wrote - written)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (write - wrote - written)'."
    },
    {
      level: "A2",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Yerel Mutfak ve Kurs (Present Perfect - ever)",
      tr: "Mason ve Maya hiç profesyonel bir şeften makarna yapma dersi aldılar mı?",
      ua: "Ме́йсон та Ма́йя коли́-не́будь бра́ли уро́к приготува́ння па́сти у шеф-ку́харя?",
      uaPron: "MEYson ta MAYya koLI NEbud BRAlı uROK prıhotuVANnya PAstı u şef-KUharya",
      correctIndex: 0,
      options: [
        {
          en: "Have Mason and Maya ever taken a pasta class from a chef?",
          pron: "hev MEYsın end MAYı Evır TEYkın ı PAstı kles fram ı şef",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Did Mason and Maya ever took a pasta class from a chef?",
          pron: "did MEYsın end MAYı Evır tuk ı PAstı kles fram ı şef",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra fiil 2. halde ('took') kullanılmaz; ayrıca zaman belirtilmeyen hayat deneyimleri 'Have + özne + ever + V3' ile sorulur."
        },
        {
          en: "Mason and Maya took a pasta class in Florence last May.",
          pron: "MEYsın end MAYı tuk ı PAstı kles in FLOOrıns lest mey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen mayıs ayında Floransa'da alınan dersi bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Has Mason and Maya ever taken a pasta class from a chef?",
          pron: "hez MEYsın end MAYı Evır TEYkın ı PAstı kles fram ı şef",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Mason and Maya' çoğul özne olduğu için 'Has' yerine 'Have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Have Mason and Maya never taken a pasta class from a chef?",
          pron: "hev MEYsın end MAYı NEvır TEYkın ı PAstı kles fram ı şef",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Çoğul öznelerle hayat boyu edinilen deneyimleri sorarken belirli bir geçmiş zaman verilmez ve 'Have + özne + ever + V3 (take - took - taken)' kalıbı kullanılır.",
      expEN: "Use 'Have + plural subject + ever + V3 (take - took - taken)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом у множині без точного часу, використовується 'Have + підмет + ever + V3 (take - took - taken)'."
    },
    {
      level: "A2",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Seyahat ve Ulaşım (Present Perfect - chosen)",
      tr: "Komşularımız az önce yaz tatili için sakin bir sahil kasabası seçtiler.",
      ua: "На́ші сусі́ди що́йно обра́ли ти́хе прибере́жне місте́чко для лі́тньої відпу́стки.",
      uaPron: "NAşi suSİdı ŞÇOYno obRAlı TIhe prıbeREJne misTEÇko dlya LİTnyoyi vidPUSTkı",
      correctIndex: 3,
      options: [
        {
          en: "Our neighbors have just chose a quiet coastal town for vacation.",
          pron: "aur NEYbırz hev cast çouz ı KVAYıt KOUS-tıl taun for veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'have' yardımcı fiilinden sonra düzensiz fiilin 2. hali ('chose') değil 3. hali ('chosen') kullanılmalıdır."
        },
        {
          en: "Our neighbors chose a quiet coastal town for vacation last week.",
          pron: "aur NEYbırz çouz ı KVAYıt KOUS-tıl taun for veyKEYşın lest viik",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kasabanın geçen hafta seçildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Our neighbors have just chosen a quiet coastal town yesterday.",
          pron: "aur NEYbırz hev cast ÇOUzın ı KVAYıt KOUS-tıl taun YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'have chosen' ile kullanılamaz."
        },
        {
          en: "Our neighbors have just chosen a quiet coastal town for vacation.",
          pron: "aur NEYbırz hev cast ÇOUzın ı KVAYıt KOUS-tıl taun for veyKEYşın",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our neighbors has just chosen a quiet coastal town for vacation.",
          pron: "aur NEYbırz hez cast ÇOUzın ı KVAYıt KOUS-tıl taun for veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our neighbors' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken çoğul öznelerle 'have + just + V3 (choose - chose - chosen)' kullanılır.",
      expEN: "Use 'have + just + V3 (choose - chose - chosen)' with plural subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом у множині вживається 'have + just + V3 (choose - chose - chosen)'."
    },
// ========================================================================
    // 2. BÖLÜM: A2 SEVİYESİ SORULARI — PART 2 (SORULAR: 373 - 384)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Doğa Kampı (Present Perfect - ever)",
      tr: "Nora ve Leo hiç büyük bir buzulun yanında kamp yaptılar mı?",
      ua: "Но́ра та Ле́о коли́-не́будь ночува́ли в наме́ті бі́ля вели́кого льодовика́?",
      uaPron: "NOra ta LEo koLI NEbud noçuVAlı v naMEti Bİlya veLIkoho lyodovıKA",
      correctIndex: 2,
      options: [
        {
          en: "Did Nora and Leo ever camped beside a large glacier?",
          pron: "did NOOrı end Lİİou Evır kempt biSAYD ı laarc GLEYşır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca zaman belirtilmeyen hayat deneyimleri 'Have + özne + ever + V3' ile sorulur."
        },
        {
          en: "Nora and Leo camped beside a large glacier last July.",
          pron: "NOOrı end Lİİou kempt biSAYD ı laarc GLEYşır lest cuLAY",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen temmuzda gerçekleşmiş bitmiş bir kampı bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Nora and Leo ever camped beside a large glacier?",
          pron: "hev NOOrı end Lİİou Evır kempt biSAYD ı laarc GLEYşır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Has Nora and Leo ever camped beside a large glacier?",
          pron: "hez NOOrı end Lİİou Evır kempt biSAYD ı laarc GLEYşır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nora and Leo' çoğul özne olduğu için 'Has' yerine 'Have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Have Nora and Leo never camped beside a large glacier?",
          pron: "hev NOOrı end Lİİou NEvır kempt biSAYD ı laarc GLEYşır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already / Never tür hatası: Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Çoğul öznelerle hayat boyu edinilen deneyimleri sorarken belirli bir geçmiş zaman verilmez ve 'Have + özne + ever + V3 (camped)' kalıbı kullanılır.",
      expEN: "Use 'Have + plural subject + ever + V3 (camped)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом у множині без точного часу, використовується 'Have + підмет + ever + V3 (camped)'."
    },
    {
      level: "A2",
      sentenceType: "EXPERIENCE",
      category: "Az Önce Tamamlanan Sonuç - Tren İstasyonu (Present Perfect - just)",
      tr: "Kondüktör az önce ekspres tren için peron değişikliğini anons etti.",
      ua: "Провідни́к що́йно оголоси́в про змі́ну платфо́рми для експре́с-по́їзда.",
      uaPron: "providNIK ŞÇOYno oholoSIV pro ZMİnu platFORmı dlya eksPRES-POyizda",
      correctIndex: 0,
      options: [
        {
          en: "The conductor has just announced the platform change for the express train.",
          pron: "dı kınDAKtır hez cast ıNAUNST dı PLETfoorm çeync for di iksPRES treyn",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "The conductor has just announce the platform change for the express train.",
          pron: "dı kınDAKtır hez cast ıNAUNS dı PLETfoorm çeync for di iksPRES treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'has' yardımcı fiilinden sonra fiilin yalın hali ('announce') değil 3. hali ('announced') kullanılmalıdır."
        },
        {
          en: "The conductor announced the platform change ten minutes ago.",
          pron: "dı kınDAKtır ıNAUNST dı PLETfoorm çeync ten Mİnıts ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek anonsun on dakika önce yapıldığını bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "The conductor has just announced the platform change yesterday morning.",
          pron: "dı kınDAKtır hez cast ıNAUNST dı PLETfoorm çeync YEStırdey MOORning",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday morning' (dün sabah) kesin geçmiş zaman zarfı olduğu için 'has + V3' ile kullanılamaz."
        },
        {
          en: "The conductor have just announced the platform change for the express train.",
          pron: "dı kınDAKtır hev cast ıNAUNST dı PLETfoorm çeync for di iksPRES treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The conductor' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin az önce tamamlandığını ve sonucunun şu an geçerli olduğunu vurgulamak için tekil öznelerle 'has + just + V3 (announced)' kullanılır.",
      expEN: "Use 'has + just + V3 (announced)' with singular subjects to emphasize an action completed moments ago with a present result.",
      expUA: "Щоб підкреслити дію, що завершилася щойно і має результат тепер, в однині вживається 'has + just + V3 (announced)'."
    },
    {
      level: "A2",
      sentenceType: "EXPERIENCE",
      category: "Çoktan Tamamlanan Eylem - Otel Girişi (Present Perfect - already)",
      tr: "Gezginler resepsiyon masasında otel kuponlarının çıktısını çoktan aldılar.",
      ua: "Мандрі́вники вже роздрукува́ли свої́ готе́льні ва́учери на сті́йці реєстра́ції.",
      uaPron: "mandRİVnıkı vje rozdrukuVAlı svoYİ hoTELni VAuçerı na STİYtsi reyestRAtsiyi",
      correctIndex: 4,
      options: [
        {
          en: "The travelers already print their hotel vouchers at the front desk.",
          pron: "dı TREvılırZ oolREdi print deır houTEL VAUçırz et dı frant desk",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tamamlanmış bir çıktı alma sonucunu anlatmak için Geniş Zaman ('print') değil Present Perfect ('have already printed') kullanılmalıdır."
        },
        {
          en: "The travelers printed their hotel vouchers at the front desk yesterday.",
          pron: "dı TREvılırZ PRİNtıd deır houTEL VAUçırz et dı frant desk YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kuponların dün basıldığını bildiren Past Simple cümlesidir; 'çoktan' anlamını vermez."
        },
        {
          en: "The travelers have printed their hotel vouchers at the front desk yet.",
          pron: "dı TREvılırZ hev PRİNtıd deır houTEL VAUçırz et dı frant desk yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already tür hatası: 'yet' olumlu düz cümlelerde kullanılmaz; olumlu cümlede 'already' kullanılır."
        },
        {
          en: "The travelers has already printed their hotel vouchers at the front desk.",
          pron: "dı TREvılırZ hez oolREdi PRİNtıd deır houTEL VAUçırz et dı frant desk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The travelers' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "The travelers have already printed their hotel vouchers at the front desk.",
          pron: "dı TREvılırZ hev oolREdi PRİNtıd deır houTEL VAUçırz et dı frant desk",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu cümlelerde eylemin beklenenden önce tamamlandığını göstermek için çoğul öznelerle 'have already + V3 (printed)' kullanılır.",
      expEN: "In positive sentences with plural subjects, use 'have already + V3 (printed)' to show an action is already finished.",
      expUA: "У стверджувальних реченнях з підметом у множині для завершеної дії вживається 'have already + V3 (printed)'."
    },
    {
      level: "A2",
      sentenceType: "EXPERIENCE",
      category: "Henüz Tamamlanmamış Eylem - Bisiklet Tamiri (Present Perfect - yet)",
      tr: "Sophia henüz kırık bisiklet zincirini tamir etmedi.",
      ua: "Софі́я ще не поремонтува́ла сві́й злама́ний велосипе́дний ланцю́г.",
      uaPron: "soFİya şçe ne poremonTuVAla sviy zlaMAnıy velosıPEDnıy lanTSYUH",
      correctIndex: 1,
      options: [
        {
          en: "Sophia didn't repaired her broken bicycle chain yet.",
          pron: "souFİİı Dİdınt riPEIRD hör BROUkın BAYsıkıl çeyn yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'didn't' sonrası fiil '-ed' almaz; ayrıca 'yet' ile şimdiki zamanla bağlantılı olumsuzluklarda 'hasn't + V3' kullanılır."
        },
        {
          en: "Sophia hasn't repaired her broken bicycle chain yet.",
          pron: "souFİİı HEzınt riPEIRD hör BROUkın BAYsıkıl çeyn yet",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Sophia repaired her broken bicycle chain yesterday afternoon.",
          pron: "souFİİı riPEIRD hör BROUkın BAYsıkıl çeyn YEStırdey eftırNUUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek zincirin dün öğleden sonra tamir edildiğini bildiren olumlu bir Past Simple cümlesidir."
        },
        {
          en: "Sophia hasn't already repaired her broken bicycle chain yet.",
          pron: "souFİİı HEzınt oolREdi riPEIRD hör BROUkın BAYsıkıl çeyn yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yet / Already konum ve tür hatası: 'already' ve 'yet' aynı olumsuz cümlede birlikte kullanılmaz; yalnızca cümle sonunda 'yet' kullanılır."
        },
        {
          en: "Sophia haven't repaired her broken bicycle chain yet.",
          pron: "souFİİı HEvınt riPEIRD hör BROUkın BAYsıkıl çeyn yet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Sophia' tekil özne olduğu için 'haven't' yerine 'hasn't' kullanılmalıdır."
        }
      ],
      expTR: "Henüz gerçekleşmemiş eylemleri anlatırken tekil öznelerle 'hasn't + V3 (repaired) + yet' kalıbı kullanılır.",
      expEN: "For actions not completed up to now, use 'hasn't + V3 (repaired) + yet' with singular subjects.",
      expUA: "Для дій, які ще не відбулися дотепер, з підметом в однині вживається 'hasn't + V3 (repaired) + yet'."
    },
    {
      level: "A2",
      sentenceType: "DURATION",
      category: "Süreç Bildirme - Kulüp Üyeliği (Present Perfect - for)",
      tr: "Erkek kardeşim ve takım arkadaşı sekiz yıldır bu satranç kulübünde oynuyorlar.",
      ua: "Мій брат і його́ това́риш по кома́нді гра́ють у цьо́му ша́ховому клу́бі ві́сім ро́ків.",
      uaPron: "miy brat i yoHO toVArış po koMANdi HRAyut u TSYOmu ŞAhovomu KLUbi Vİsim ROkiv",
      correctIndex: 3,
      options: [
        {
          en: "My brother and his teammate play in this chess club for eight years.",
          pron: "may BRAdır end hiz TİİMmeyt pley in dis çes klab for eyt yiırz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Süreçte Geniş Zaman hatası: 'for eight years' (sekiz yıldır) geçmişten bugüne süren bir üyeliği anlatır; Geniş Zaman ('play') kullanılmaz."
        },
        {
          en: "My brother and his teammate have played in this club since eight years.",
          pron: "may BRAdır end hiz TİİMmeyt hev pleyd in dis klab sins eyt yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'eight years' başlangıç noktası değil toplam süredir; 'since' yerine 'for' kullanılmalıdır."
        },
        {
          en: "My brother and his teammate joined this chess club eight years ago.",
          pron: "may BRAdır end hiz TİİMmeyt coynd dis çes klab eyt yiırz ıGOU",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kulübe katılma anının sekiz yıl önce gerçekleştiğini bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "My brother and his teammate have played in this chess club for eight years.",
          pron: "may BRAdır end hiz TİİMmeyt hev pleyd in dis çes klab for eyt yiırz",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "My brother and his teammate has played in this chess club for eight years.",
          pron: "may BRAdır end hiz TİİMmeyt hez pleyd in dis çes klab for eyt yiırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My brother and his teammate' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Geçmişte başlayıp günümüzde devam eden toplam etkinlik sürelerini ('for eight years') ifade ederken çoğul öznelerle 'have + V3 (played)' kullanılır.",
      expEN: "Use 'have + V3 (played)' with plural subjects and 'for eight years' for an ongoing activity.",
      expUA: "Для діяльності, що почалася в минулому й триває дотепер ('for eight years'), у множині вживається 'have + V3 (played)'."
    },
    {
      level: "A2",
      sentenceType: "DURATION",
      category: "Başlangıç Yılı Bildirme - Yerel İşletme (Present Perfect - since)",
      tr: "Komşumuz 2021 yılından beri mahalledeki organik pazarı yönetiyor.",
      ua: "Наш сусі́д керу́є місце́вим органі́чним ри́нком із 2021 ро́ку.",
      uaPron: "naş suSİD keRUye misTSEvım orhaNİÇnım RINkom iz 2021 ROku",
      correctIndex: 0,
      options: [
        {
          en: "Our neighbor has managed the local organic market since 2021.",
          pron: "aur NEYbır hez MEnıcd dı LOUkıl oorGEnik MAARkıt sins TVENti TVENti-van",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our neighbor manages the local organic market since 2021.",
          pron: "aur NEYbır MEnıcız dı LOUkıl oorGEnik MAARkıt sins TVENti TVENti-van",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'since 2021' (2021'den beri) geçmişten bugüne uzanan süreci bildirir; Geniş Zaman ('manages') kullanılmaz."
        },
        {
          en: "Our neighbor has managed the local organic market for 2021.",
          pron: "aur NEYbır hez MEnıcd dı LOUkıl oorGEnik MAARkıt for TVENti TVENti-van",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'2021' belirli bir başlangıç yılıdır; 'for' yerine 'since' kullanılmalıdır."
        },
        {
          en: "Our neighbor opened the local organic market in 2021.",
          pron: "aur NEYbır OUpınd dı LOUkıl oorGEnik MAARkıt in TVENti TVENti-van",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek pazarın 2021 yılında açıldığını bildiren bitmiş bir Past Simple cümlesidir."
        },
        {
          en: "Our neighbor have managed the local organic market since 2021.",
          pron: "aur NEYbır hev MEnıcd dı LOUkıl oorGEnik MAARkıt sins TVENti TVENti-van",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our neighbor' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Eylemin başladığı yılı ('since 2021') belirtirken tekil öznelerle 'has + V3 (managed) + since' yapısı kullanılır.",
      expEN: "Use 'has + V3 (managed) + since' with singular subjects when stating the starting year ('since 2021').",
      expUA: "Коли вказується рік початку тривалої дії ('since 2021'), в однині вживається 'has + V3 (managed) + since'."
    },
    {
      level: "A2",
      sentenceType: "DURATION",
      category: "Süreç Wh- Sorusu - Akademik Eğitim (Present Perfect - How long)",
      tr: "Clara ve Liam kıyı enstitüsünde ne zamandır deniz biyolojisi okuyorlar?",
      ua: "Як до́вго Кла́ра та Ліа́м вивча́ють морську́ біоло́гію в прибере́жному інститу́ті?",
      uaPron: "yak DOVho KLAra ta liAM vıvÇAyut morSKU bioLOhiyu v prıbeREJnomu instıTUti",
      correctIndex: 3,
      options: [
        {
          en: "How long do Clara and Liam study marine biology at the institute?",
          pron: "hau long duu KLErı end Lİİım STAdi mıRİİN bayAlıci et di İNstıtuut",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eğitim süresinin ne zamandır devam ettiğini soran 'How long' sorularında Geniş Zaman ('do ... study') kullanılmaz."
        },
        {
          en: "How long did Clara and Liam studied marine biology at the institute?",
          pron: "hau long did KLErı end Lİİım STAdid mıRİİN bayAlıci et di İNstıtuut",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'did' yardımcı fiili varken fiil '-ed' almaz; ayrıca halen devam eden sürecin uzunluğu 'have + özne + V3' ile sorulur."
        },
        {
          en: "When did Clara and Liam enter the coastal marine institute?",
          pron: "ven did KLErı end Lİİım ENtır dı KOUS-tıl mıRİİN İNstıtuut",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek enstitüye ne zaman girdiklerini soran kurallı bir Past Simple sorusudur; süreyi sormaz."
        },
        {
          en: "How long have Clara and Liam studied marine biology at the institute?",
          pron: "hau long hev KLErı end Lİİım STAdid mıRİİN bayAlıci et di İNstıtuut",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "How long has Clara and Liam studied marine biology at the institute?",
          pron: "hau long hez KLErı end Lİİım STAdid mıRİİN bayAlıci et di İNstıtuut",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Clara and Liam' çoğul özne olduğu için 'has' yerine 'have' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Devam eden bir eğitimin süresini sorarken çoğul öznelerle 'How long + have + özne + V3 (studied)' kalıbı kullanılır.",
      expEN: "Use 'How long + have + plural subject + V3 (studied)' to ask about the duration of ongoing studies.",
      expUA: "Щоб запитати про тривалість навчання з підметом у множині, використовується 'How long + have + підмет + V3 (studied)'."
    },
    {
      level: "A2",
      sentenceType: "CONTRAST",
      category: "Zamanı Belli Geçmiş Eylem - Kültürel Gezi (Past Simple - last autumn)",
      tr: "Geçen sonbahar İskoçya'da üç eski taş kaleyi ziyaret ettik.",
      ua: "Мину́лої о́сені ми відві́дали три старода́вні кам'яні́ за́мки в Шотла́ндії.",
      uaPron: "mıNUloyi Oseni mı vidVİdalı trı staroDAVni kamyaNİ ZAMkı v şotLANdiyi",
      correctIndex: 4,
      options: [
        {
          en: "We have visited three ancient stone castles in Scotland last autumn.",
          pron: "vii hev Vİzıtıd θrii EYNşınt stoun KEsılz in SKATlınd lest OOtım",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'last autumn' (geçen sonbahar) kesin geçmiş zaman zarfı olduğu için 'have visited' kullanılamaz; doğrudan V2 ('visited') olmalıdır."
        },
        {
          en: "We have visited several ancient stone castles in Scotland before.",
          pron: "vii hev Vİzıtıd SEvrıl EYNşınt stoun KEsılz in SKATlınd biFOOR",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek zaman belirtmeden İskoçya'da kale ziyaret etme deneyimini anlatan Present Perfect cümlesidir; 'geçen sonbahar' bilgisini vermez."
        },
        {
          en: "We did visited three ancient stone castles in Scotland last autumn.",
          pron: "vii did Vİzıtıd θrii EYNşınt stoun KEsılz in SKATlınd lest OOtım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu Past Simple cümlelerinde 'did' yardımcı fiili kullanılmaz, doğrudan fiilin 2. hali ('visited') kullanılır."
        },
        {
          en: "We visit three ancient stone castles in Scotland last autumn.",
          pron: "vii Vİzıt θrii EYNşınt stoun KEsılz in SKATlınd lest OOtım",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last autumn' geçmiş zamanı gösterdiği için fiil yalın halde ('visit') değil 2. halde ('visited') olmalıdır."
        },
        {
          en: "We visited three ancient stone castles in Scotland last autumn.",
          pron: "vii Vİzıtıd θrii EYNşınt stoun KEsılz in SKATlınd lest OOtım",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        }
      ],
      expTR: "'Last autumn' (geçen sonbahar) gibi kesin geçmiş zaman ifadeleriyle her zaman Past Simple (V2: visited) kullanılır.",
      expEN: "Always use the Past Simple (V2: visited) with specific past time expressions like 'last autumn'.",
      expUA: "З точними вказівниками минулого часу, такими як 'last autumn', завжди вживається Past Simple (V2: visited)."
    },
    {
      level: "A2",
      sentenceType: "CONTRAST",
      category: "Zaman Sorusu - Şehir İçi Ulaşım (Past Simple - When did...?)",
      tr: "Owen ve Grace şehir merkezinde elektrikli skuterlerini ne zaman kiraladılar?",
      ua: "Коли́ О́уен та Грейс орендува́ли електроску́тери в це́нтрі мі́ста?",
      uaPron: "koLI OUen ta hreys orenduVAlı elektroSKUterı v TSENtri MİSta",
      correctIndex: 1,
      options: [
        {
          en: "When have Owen and Grace rented their electric scooters downtown?",
          pron: "ven hev OUın end greys RENtıd deır iLEKtrik SKUU-tırz daunTAUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Eylemin gerçekleştiği kesin zamanı soran 'When' sorularında Present Perfect ('have ... rented') kullanılmaz."
        },
        {
          en: "When did Owen and Grace rent their electric scooters downtown?",
          pron: "ven did OUın end greys rent deır iLEKtrik SKUU-tırz daunTAUN",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: ""
        },
        {
          en: "When did Owen and Grace rented their electric scooters downtown?",
          pron: "ven did OUın end greys RENtıd deır iLEKtrik SKUU-tırz daunTAUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın halde ('rent') kalır."
        },
        {
          en: "Owen and Grace have already rented electric scooters downtown.",
          pron: "OUın end greys hev oolREdi RENtıd iLEKtrik SKUU-tırz daunTAUN",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek skuterlerin çoktan kiralandığını bildiren düz bir Present Perfect cümlesidir; zaman sorusu değildir."
        },
        {
          en: "When Owen and Grace rented their electric scooters downtown?",
          pron: "ven OUın end greys RENtıd deır iLEKtrik SKUU-tırz daunTAUN",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Kurallı geçmiş zaman sorusu için özneden önce 'did' yardımcı fiili gelmelidir."
        }
      ],
      expTR: "'When' ile geçmişteki kesin kiralama zamanı sorulurken 'When + did + özne + yalın fiil (rent)' yapısı kullanılır.",
      expEN: "Use 'When + did + subject + base verb (rent)' when asking about a specific past rental time.",
      expUA: "Для запитань із 'When' про точний час оренди в минулому вживається 'When + did + підмет + початкове дієслово (rent)'."
    },
    {
      level: "A2",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Resmi İşlemler (Present Perfect - sent)",
      tr: "Daniel az önce imzalı kira sözleşmesini ev sahibine gönderdi.",
      ua: "Даніе́ль що́йно надісла́в підпи́саний до́говір оре́нди вла́снику кварти́ри.",
      uaPron: "daniEL ŞÇOYno nadısLAV pidPIsanıy DOhovir oRENdı VLASnıku kvarTIrı",
      correctIndex: 2,
      options: [
        {
          en: "Daniel has just sended the signed rental contract to the landlord.",
          pron: "DENyıl hez cast SENdıd dı saynd RENtıl KANtrekt tu dı LENDloord",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'send' düzensiz bir fiildir; 3. hali '-ed' alarak 'sended' değil 'sent' olur."
        },
        {
          en: "Daniel sent the signed rental contract to the landlord yesterday.",
          pron: "DENyıl sent dı saynd RENtıl KANtrekt tu dı LENDloord YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek sözleşmenin dün gönderildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Daniel has just sent the signed rental contract to the landlord.",
          pron: "DENyıl hez cast sent dı saynd RENtıl KANtrekt tu dı LENDloord",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Daniel has just sent the signed rental contract yesterday.",
          pron: "DENyıl hez cast sent dı saynd RENtıl KANtrekt YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday' (dün) kesin geçmiş zaman zarfı olduğu için 'has sent' ile kullanılamaz."
        },
        {
          en: "Daniel have just sent the signed rental contract to the landlord.",
          pron: "DENyıl hev cast sent dı saynd RENtıl KANtrekt tu dı LENDloord",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Daniel' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (send - sent - sent)' kullanılır.",
      expEN: "Use 'has + just + V3 (send - sent - sent)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (send - sent - sent)'."
    },
    {
      level: "A2",
      sentenceType: "EXPERIENCE",
      category: "Deneyim Sorusu - Müzik ve Kültür (Present Perfect - ever)",
      tr: "Amelia hiç Viyana'da açık hava klasik müzik konserine katıldı mı?",
      ua: "Аме́лія коли́-не́будь відві́дувала конце́рт класи́чної му́зики про́сто не́ба у Ві́дні?",
      uaPron: "aMEliya koLI NEbud vidVİduvala konTSERT klaSIÇnoyi MUzıkı PROsto NEba u VİDni",
      correctIndex: 0,
      options: [
        {
          en: "Has Amelia ever attended an outdoor classical concert in Vienna?",
          pron: "hez ıMİİlyı Evır ıTENdıd en autDOOR KLEsıkıl KAnsırt in viENı",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Did Amelia ever attended an outdoor classical concert in Vienna?",
          pron: "did ıMİİlyı Evır ıTENdıd en autDOOR KLEsıkıl KAnsırt in viENı",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Did' yardımcı fiilinden sonra ana fiil '-ed' almaz; ayrıca zaman belirtilmeyen hayat deneyimleri 'Has + özne + ever + V3' ile sorulur."
        },
        {
          en: "Amelia attended an outdoor classical concert in Vienna last June.",
          pron: "ıMİİlyı ıTENdıd en autDOOR KLEsıkıl KAnsırt in viENı lest cuun",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek geçen haziranda gerçekleşmiş bitmiş bir etkinliği bildiren Past Simple düz cümlesidir; genel deneyim sormaz."
        },
        {
          en: "Have Amelia ever attended an outdoor classical concert in Vienna?",
          pron: "hev ıMİİlyı Evır ıTENdıd en autDOOR KLEsıkıl KAnsırt in viENı",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Amelia' tekil özne olduğu için 'Have' yerine 'Has' yardımcı fiili kullanılmalıdır."
        },
        {
          en: "Has Amelia never attended an outdoor classical concert in Vienna?",
          pron: "hez ıMİİlyı NEvır ıTENdıd en autDOOR KLEsıkıl KAnsırt in viENı",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerinde 'hiç' anlamı vermek için 'never' değil 'ever' zarfı kullanılır."
        }
      ],
      expTR: "Tekil öznelerle hayat boyu edinilen deneyimleri sorarken belirli bir geçmiş zaman verilmez ve 'Has + özne + ever + V3 (attended)' kalıbı kullanılır.",
      expEN: "Use 'Has + singular subject + ever + V3 (attended)' to ask about life experiences without a specific past time.",
      expUA: "Щоб запитати про життєвий досвід з підметом в однині без точного часу, використовується 'Has + підмет + ever + V3 (attended)'."
    },
    {
      level: "A2",
      sentenceType: "CONTRAST",
      category: "Düzensiz Fiil V3 - Spor ve Dayanışma (Present Perfect - lent)",
      tr: "Antrenörümüz az önce yeni koşucuya yedek kronometresini ödünç verdi.",
      ua: "Наш тре́нер що́йно пози́чив сві́й запасни́й секундомі́р ново́му бігуно́ві.",
      uaPron: "naş TREner ŞÇOYno poZIçıv sviy zapasNIY sekundoMİR noVOmu bihuNOvi",
      correctIndex: 3,
      options: [
        {
          en: "Our coach has just lended his spare stopwatch to the new runner.",
          pron: "aur kouç hez cast LENdıd hiz speır STAPvaç tu dı nyuu RAnır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "V3 çekim hatası: 'lend' düzensiz bir fiildir; 3. hali '-ed' alarak 'lended' değil 'lent' olur."
        },
        {
          en: "Our coach lent his spare stopwatch to the new runner yesterday.",
          pron: "aur kouç lent hiz speır STAPvaç tu dı nyuu RAnır YEStırdey",
          tag: "Past Simple",
          tagClass: "kt-past",
          whyNotTR: "Zıt yapı çeldiricisi: Bu seçenek kronometrenin dün ödünç verildiğini bildiren Past Simple cümlesidir; 'az önce' anlamını vermez."
        },
        {
          en: "Our coach has just lent his spare stopwatch yesterday afternoon.",
          pron: "aur kouç hez cast lent hiz speır STAPvaç YEStırdey eftırNUUN",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman zarfı çakışması: 'yesterday afternoon' (dün öğleden sonra) kesin geçmiş zaman zarfı olduğu için 'has lent' ile kullanılamaz."
        },
        {
          en: "Our coach has just lent his spare stopwatch to the new runner.",
          pron: "aur kouç hez cast lent hiz speır STAPvaç tu dı nyuu RAnır",
          tag: "Present Perfect",
          tagClass: "kt-perfect",
          whyNotTR: ""
        },
        {
          en: "Our coach have just lent his spare stopwatch to the new runner.",
          pron: "aur kouç hev cast lent hiz speır STAPvaç tu dı nyuu RAnır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our coach' tekil özne olduğu için 'have' yerine 'has' yardımcı fiili kullanılmalıdır."
        }
      ],
      expTR: "Düzensiz fiillerde Present Perfect kurulurken tekil öznelerle 'has + just + V3 (lend - lent - lent)' kullanılır.",
      expEN: "Use 'has + just + V3 (lend - lent - lent)' with singular subjects in the Present Perfect.",
      expUA: "При утворенні Present Perfect для неправильних дієслів із підметом в однині вживається 'has + just + V3 (lend - lent - lent)'."
    }
  ];
