  const CS_QUESTION_BANK = [
    {
      level: "A1",
      sentenceType: "COMPARATIVE",
      category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
      tr: "Sabah ekspres treni şehir içi otobüsten çok daha hızlıdır.",
      ua: "Ра́нковий експре́с-по́тяг набага́то шви́дший за міськи́й авто́бус.",
      uaPron: "RANkovıy eksPRES POtyah nabaHAto ŞVIDşıy za misKIY avTObus",
      correctIndex: 0,
      options: [
        {
          en: "The morning express train is much faster than the city bus.",
          pron: "dı MOORning iksPRES treyn iz maç FAStır den dı Sİti bas",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: ""
        },
        {
          en: "The morning express train is much more faster than the city bus.",
          pron: "dı MOORning iksPRES treyn iz maç moor FAStır den dı Sİti bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'fast' tek heceli bir sıfattır ve '-er' takısı alır; önüne tekrar 'more' getirilerek çift ek ('more faster') yapılmaz."
        },
        {
          en: "The morning express train is the fastest transport in the city.",
          pron: "dı MOORning iksPRES treyn iz dı FAStıst TRENSport in dı Sİti",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: "Bu seçenek şehirdeki en hızlı ulaşım aracını bildiren kurallı bir Superlative cümlesidir; iki aracı kıyaslamaz."
        },
        {
          en: "The morning express train is fast than the city bus.",
          pron: "dı MOORning iksPRES treyn iz fest den dı Sİti bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "İki şeyi kıyaslarken ('than') kısa sıfat yalın halde kalmaz, '-er' takısı ('faster') almalıdır."
        },
        {
          en: "The morning express train is faster as the city bus.",
          pron: "dı MOORning iksPRES treyn iz FAStır ez dı Sİti bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Karşılaştırma yaparken '-er' takısından sonra 'as' değil 'than' kullanılır."
        }
      ],
      expTR: "Tek heceli sıfatlarla iki nesneyi kıyaslarken 'sıfat + -er + than' (faster than) kalıbı kullanılır; önüne 'more' eklenmez.",
      expEN: "When comparing two things with short adjectives, use 'adjective + -er + than' (faster than) without 'more'.",
      expUA: "Для порівняння двох об'єктів з короткими прикметниками вживається 'прикметник + -er + than' (faster than) без 'more'."
    },
    {
      level: "A1",
      sentenceType: "COMPARATIVE",
      category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
      tr: "Pencere kenarı koltuklar uzun uçuşlarda koridor koltuklarından daha rahattır.",
      ua: "Мі́сця бі́ля вікна́ зручні́ші за мі́сця бі́ля прохо́ду на до́вгих ре́йсах.",
      uaPron: "MİStsya Bİlya vikNA zruçNİşi za MİStsya Bİlya proHOdu na DOVhıh REYsah",
      correctIndex: 1,
      options: [
        {
          en: "Window seats are comfortabler than aisle seats on long flights.",
          pron: "VİNdou siits aar KAMfırtıbılır den ayl siits on long flayts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'comfortable' çok heceli uzun bir sıfattır; sonuna '-er' takısı almaz, başına 'more' getirilir."
        },
        {
          en: "Window seats are more comfortable than aisle seats on long flights.",
          pron: "VİNdou siits aar moor KAMfırtıbıl den ayl siits on long flayts",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: ""
        },
        {
          en: "Window seats are the most comfortable seats on the plane.",
          pron: "VİNdou siits aar dı moust KAMfırtıbıl siits on dı pleyn",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: "Bu cümle uçaktaki en rahat koltukları belirten kurallı bir Superlative cümlesidir; koridor koltuklarıyla kıyaslama yapmaz."
        },
        {
          en: "Window seats are most comfortable than aisle seats on long flights.",
          pron: "VİNdou siits aar moust KAMfırtıbıl den ayl siits on long flayts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "İki seçeneği kıyaslarken ('than') 'most' değil 'more' kullanılır."
        },
        {
          en: "Window seats are more comfortable that aisle seats on long flights.",
          pron: "VİNdou siits aar moor KAMfırtıbıl det ayl siits on long flayts",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Karşılaştırma cümlelerinde kıyaslama bağlacı olarak 'that' değil 'than' kullanılır."
        }
      ],
      expTR: "İki veya daha fazla heceli uzun sıfatlarla karşılaştırma yaparken 'more + sıfat + than' (more comfortable than) kullanılır.",
      expEN: "Use 'more + adjective + than' (more comfortable than) when comparing with multi-syllable adjectives.",
      expUA: "Для порівняння з багатоскладовими прикметниками вживається конструкція 'more + прикметник + than' (more comfortable than)."
    },
    {
      level: "A1",
      sentenceType: "COMPARATIVE",
      category: "Düzensiz Sıfat Karşılaştırması (Comparative - better than)",
      tr: "Liman yanındaki bu küçük kafede taze kahve çaydan daha iyidir.",
      ua: "Сві́жа ка́ва в цьо́му мале́нькому кафе́ бі́ля га́вані кра́ща за чай.",
      uaPron: "SVİja KAva v TSYOmu maLENkomu kaFE Bİlya HAvani KRAşça za çay",
      correctIndex: 2,
      options: [
        {
          en: "Fresh coffee is gooder than tea at this small cafe near the harbor.",
          pron: "freş KAfi iz GUdır den tii et dis smool kaFEY niır dı HAARbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'good' düzensiz bir sıfattır; '-er' alarak 'gooder' olmaz, karşılaştırma hali 'better' olur."
        },
        {
          en: "Fresh coffee is more good than tea at this small cafe near the harbor.",
          pron: "freş KAfi iz moor gud den tii et dis smool kaFEY niır dı HAARbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'good' sıfatı 'more good' şeklinde çekimlenmez; düzensiz karşılığı 'better' kullanılır."
        },
        {
          en: "Fresh coffee is better than tea at this small cafe near the harbor.",
          pron: "freş KAfi iz BEtır den tii et dis smool kaFEY niır dı HAARbır",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: ""
        },
        {
          en: "Fresh coffee is the best drink at this small cafe near the harbor.",
          pron: "freş KAfi iz dı best drink et dis smool kaFEY niır dı HAARbır",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: "Bu seçenek kafedeki en iyi içeceği belirten kurallı bir Superlative cümlesidir; çayla kıyaslama yapmaz."
        },
        {
          en: "Fresh coffee is more better than tea at this small cafe near the harbor.",
          pron: "freş KAfi iz moor BEtır den tii et dis smool kaFEY niır dı HAARbır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'better' zaten karşılaştırma bildirdiği için önüne tekrar 'more' getirilmez."
        }
      ],
      expTR: "'Good' düzensiz bir sıfattır; karşılaştırma hali 'better than', en üstünlük hali ise 'the best' şeklindedir.",
      expEN: "'Good' is an irregular adjective; its comparative form is 'better than' and its superlative form is 'the best'.",
      expUA: "'Good' — неправильний прикметник; його вищий ступінь — 'better than', а найвищий — 'the best'."
    },
    {
      level: "A1",
      sentenceType: "COMPARATIVE",
      category: "Wh- Karşılaştırma Sorusu (Which ... larger than)",
      tr: "Hangi feribot daha büyük, mavi olan mı yoksa beyaz olan mı?",
      ua: "Яки́й поро́м бі́льший — си́ній чи бі́лий?",
      uaPron: "yaKIY poROM BİLşıy — Sİniy çı Bİlıy",
      correctIndex: 3,
      options: [
        {
          en: "Which ferry is more large, the blue one or the white one?",
          pron: "viç FEri iz moor laarc, dı bluu van or dı vayt van",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'large' tek heceli kısa bir sıfattır; 'more large' yerine sonuna '-r' alarak 'larger' olur."
        },
        {
          en: "Which ferry is the largest in the harbor right now?",
          pron: "viç FEri iz dı LAARcıst in dı HAARbır rayt nau",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: "Bu soru limandaki en büyük feribotu soran Superlative sorusudur; iki feribotu karşılaştırmaz."
        },
        {
          en: "Which ferry is large, the blue one or the white one?",
          pron: "viç FEri iz laarc, dı bluu van or dı vayt van",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "İki feribot kıyaslanırken sıfat yalın halde ('large') değil karşılaştırma halinde ('larger') olmalıdır."
        },
        {
          en: "Which ferry is larger, the blue one or the white one?",
          pron: "viç FEri iz LAARcır, dı bluu van or dı vayt van",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: ""
        },
        {
          en: "Which ferry is more larger, the blue one or the white one?",
          pron: "viç FEri iz moor LAARcır, dı bluu van or dı vayt van",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılamaz."
        }
      ],
      expTR: "İki seçenek arasında ('the blue one or the white one') seçim sorulurken 'Which + is + sıfat-er' (larger) kalıbı kullanılır.",
      expEN: "When asking to choose between two options, use 'Which + is + adjective-er' (larger).",
      expUA: "Коли потрібно вибрати між двома варіантами, вживається конструкція 'Which + is + прикметник-er' (larger)."
    },
    {
      level: "A1",
      sentenceType: "COMPARATIVE",
      category: "Düzensiz Sıfat ve Olumsuz Kıyaslama (worse than)",
      tr: "Bugün havaalanındaki trafik dün akşamkinden daha kötü değil.",
      ua: "Сього́дні рух бі́ля аеропо́рту не гі́рший, ніж учо́ра вве́чері.",
      uaPron: "syoHODni ruh Bİlya aeroPORtu ne HİRşıy, nij uÇOra VVEçeri",
      correctIndex: 4,
      options: [
        {
          en: "The traffic at the airport today is not badder than last night.",
          pron: "dı TREfik et dı EERport tıDEY iz nat BEdır den last nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'bad' düzensiz bir sıfattır; '-er' alarak 'badder' olmaz, karşılaştırma hali 'worse' olur."
        },
        {
          en: "The traffic at the airport today is not more bad than last night.",
          pron: "dı TREfik et dı EERport tıDEY iz nat moor bed den last nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'bad' sıfatı 'more bad' olarak kullanılmaz; düzensiz biçimi 'worse' olmalıdır."
        },
        {
          en: "Yesterday was the worst day for airport traffic this week.",
          pron: "YEStırdey vaz dı vörst dey for EERport TREfik dis viik",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: "Bu seçenek bu haftanın en kötü gününü belirten kurallı bir Superlative cümlesidir."
        },
        {
          en: "The traffic at the airport today is not more worse than last night.",
          pron: "dı TREfik et dı EERport tıDEY iz nat moor vörs den last nayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'worse' zaten karşılaştırma bildirdiği için önüne 'more' eklenmez."
        },
        {
          en: "The traffic at the airport today is not worse than last night.",
          pron: "dı TREfik et dı EERport tıDEY iz nat vörs den last nayt",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: ""
        }
      ],
      expTR: "'Bad' (kötü) düzensiz bir sıfattır; karşılaştırma hali 'worse than', en üstünlük hali ise 'the worst' olur.",
      expEN: "'Bad' is an irregular adjective; its comparative form is 'worse than' and its superlative form is 'the worst'.",
      expUA: "'Bad' (поганий) — неправильний прикметник; його вищий ступінь — 'worse than', а найвищий — 'the worst'."
    },
    {
      level: "A1",
      sentenceType: "SUPERLATIVE",
      category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
      tr: "Bu spor salonu mahallemizdeki en ucuz ve en temiz kulüptür.",
      ua: "Цей спортза́л — найдеше́вший і найчисті́ший клуб у на́шому райо́ні.",
      uaPron: "tsey sportZAL — naydeŞEVşıy i nayçısTİşıy klub u NAşomu raYOni",
      correctIndex: 0,
      options: [
        {
          en: "This gym is the cheapest and cleanest club in our neighborhood.",
          pron: "dis cim iz dı Çİİpıst end KLİİnıst klab in aur NEYbırhud",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: ""
        },
        {
          en: "This gym is cheapest and cleanest club in our neighborhood.",
          pron: "dis cim iz Çİİpıst end KLİİnıst klab in aur NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "En üstünlük (Superlative) yapılarında sıfatın önünde mutlaka 'the' tanımlığı ('the cheapest') bulunmalıdır."
        },
        {
          en: "This gym is cheaper and cleaner than the old club.",
          pron: "dis cim iz Çİİpır end KLİİnır den dı ould klab",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: "Bu seçenek iki kulübü kıyaslayan kurallı bir Comparative cümlesidir; 'en ucuz ve en temiz' anlamını vermez."
        },
        {
          en: "This gym is the most cheapest and cleanest club in our neighborhood.",
          pron: "dis cim iz dı moust Çİİpıst end KLİİnıst klab in aur NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Kısa sıfatlarda '-est' takısı varken önüne tekrar 'most' getirilmez."
        },
        {
          en: "This gym is the cheaper and cleaner club in our neighborhood.",
          pron: "dis cim iz dı Çİİpır end KLİİnır klab in aur NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir grup içindeki en üstün özelliği anlatırken '-er' değil '-est' takısı kullanılır."
        }
      ],
      expTR: "Kısa sıfatlarla bir yerdeki veya gruptaki en üstün özelliği belirtirken 'the + sıfat-est' (the cheapest and cleanest) kullanılır.",
      expEN: "Use 'the + adjective-est' (the cheapest and cleanest) with short adjectives to show the highest degree in a group.",
      expUA: "З короткими прикметниками для позначення найвищого ступеня в групі вживається 'the + прикметник-est' (the cheapest and cleanest)."
    },
    {
      level: "A1",
      sentenceType: "SUPERLATIVE",
      category: "Uzun Sıfat En Üstünlük (Superlative - the most)",
      tr: "Eski şehir meydanındaki tarihi müze turistler için en popüler yerdir.",
      ua: "Істори́чний музе́й на пло́щі старо́го мі́ста — найпопуля́рніше мі́сце для тури́стів.",
      uaPron: "ıstoRIÇnıy muZEY na PLOşçi staROho MİSta — naypopuLYARnişe MİStse dlya tuRIStiv",
      correctIndex: 1,
      options: [
        {
          en: "The historic museum in the old town square is most popular place for tourists.",
          pron: "dı hisTOrik myuuZİım in dı ould taun skveer iz moust PApyulır pleys for TUUrists",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most popular') bulunmalıdır."
        },
        {
          en: "The historic museum in the old town square is the most popular place for tourists.",
          pron: "dı hisTOrik myuuZİım in dı ould taun skveer iz dı moust PApyulır pleys for TUUrists",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: ""
        },
        {
          en: "The historic museum is more popular than the modern art gallery.",
          pron: "dı hisTOrik myuuZİım iz moor PApyulır den dı MAdırn aart GElıri",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: "Bu cümle müzeyi sanat galerisiyle kıyaslayan kurallı bir Comparative cümlesidir."
        },
        {
          en: "The historic museum in the old town square is the popularest place for tourists.",
          pron: "dı hisTOrik myuuZİım in dı ould taun skveer iz dı PApyulırıst pleys for TUUrists",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'popular' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most popular' olarak kullanılır."
        },
        {
          en: "The historic museum in the old town square is the more popular place for tourists.",
          pron: "dı hisTOrik myuuZİım in dı ould taun skveer iz dı moor PApyulır pleys for TUUrists",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "En üstünlük anlatırken 'the more' değil 'the most' kullanılır."
        }
      ],
      expTR: "Çok heceli sıfatlarda en üstünlük derecesi her zaman 'the most + sıfat' (the most popular) ile kurulur.",
      expEN: "For multi-syllable adjectives, always form the superlative with 'the most + adjective' (the most popular).",
      expUA: "Для багатоскладових прикметників найвищий ступінь завжди утворюється за допомогою 'the most + прикметник' (the most popular)."
    },
    {
      level: "A1",
      sentenceType: "SUPERLATIVE",
      category: "Düzensiz En Üstünlük (Superlative - the best)",
      tr: "Bu sahil restoranı şehirdeki en iyi deniz ürünlerini servis ediyor.",
      ua: "Цей прибере́жний рестора́н подає́ найкра́щі морепроду́кти в мі́сті.",
      uaPron: "tsey prıbeREJnıy restoRAN podaYE nayKRAşçi moreproDUKtı v MİSti",
      correctIndex: 2,
      options: [
        {
          en: "This seaside restaurant serves the goodest seafood in the city.",
          pron: "dis Sİİsayd REStırant sörvz dı GUdıst Sİİfuud in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'good' düzensiz bir sıfattır; en üstünlük hali 'goodest' değil 'the best' olur."
        },
        {
          en: "This seaside restaurant serves best seafood in the city.",
          pron: "dis Sİİsayd REStırant sörvz best Sİİfuud in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'best' en üstünlük sıfatının önünde mutlaka 'the' ('the best') kullanılmalıdır."
        },
        {
          en: "This seaside restaurant serves the best seafood in the city.",
          pron: "dis Sİİsayd REStırant sörvz dı best Sİİfuud in dı Sİti",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: ""
        },
        {
          en: "This seaside restaurant serves better seafood than the hotel cafe.",
          pron: "dis Sİİsayd REStırant sörvz BEtır Sİİfuud den dı houTEL kaFEY",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: "Bu seçenek restoranı otel kafesiyle kıyaslayan kurallı bir Comparative cümlesidir."
        },
        {
          en: "This seaside restaurant serves the most best seafood in the city.",
          pron: "dis Sİİsayd REStırant sörvz dı moust best Sİİfuud in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'best' zaten en üstünlük derecesidir; önüne tekrar 'most' getirilmez."
        }
      ],
      expTR: "'Good' sıfatının en üstünlük hali 'the best' kalıbıdır; 'the' tanımlığı atlanmaz ve önüne 'most' eklenmez.",
      expEN: "The superlative form of 'good' is 'the best'; never omit 'the' or add 'most' before 'best'.",
      expUA: "Найвищий ступінь від 'good' — 'the best'; артикль 'the' не опускається, а 'most' перед 'best' не додається."
    },
    {
      level: "A1",
      sentenceType: "SUPERLATIVE",
      category: "Wh- En Üstünlük Sorusu (What is the fastest...)",
      tr: "Merkez tren garından uluslararası havaalanına giden en hızlı yol nedir?",
      ua: "Яки́й найшви́дший шлях від центра́льного вокза́лу до міжнаро́дного аеропо́рту?",
      uaPron: "yaKIY nayŞVIDşıy şlyah vid tsentRALnoho vokZAlu do mijnarODnoho aeroPORtu",
      correctIndex: 3,
      options: [
        {
          en: "What is fastest way from the central train station to the international airport?",
          pron: "vat iz FAStıst vey from dı SENtrıl treyn STEYşın tu dı intırNEşınıl EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'fastest' en üstünlük sıfatının önünde mutlaka 'the' ('the fastest') bulunmalıdır."
        },
        {
          en: "Is the metro faster than a taxi to the international airport?",
          pron: "iz dı METrou FAStır den ı TEKsi tu dı intırNEşınıl EERport",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: "Bu seçenek metro ile taksiyi kıyaslayan kurallı bir Comparative sorusudur; genel olarak en hızlı yolu sormaz."
        },
        {
          en: "What is the most fastest way from the central train station to the airport?",
          pron: "vat iz dı moust FAStıst vey from dı SENtrıl treyn STEYşın tu dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'fastest' zaten '-est' aldığı için önüne 'most' eklenmez."
        },
        {
          en: "What is the fastest way from the central train station to the international airport?",
          pron: "vat iz dı FAStıst vey from dı SENtrıl treyn STEYşın tu dı intırNEşınıl EERport",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: ""
        },
        {
          en: "What is the faster way from the central train station to the airport?",
          pron: "vat iz dı FAStır vey from dı SENtrıl treyn STEYşın tu dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Tüm seçenekler arasından en hızlı olanı sorulurken '-er' değil '-est' ('the fastest') kullanılır."
        }
      ],
      expTR: "Tüm seçenekler arasından en üstün olanı sorarken 'What is + the + sıfat-est' (What is the fastest way) yapısı kullanılır.",
      expEN: "When asking for the highest degree among all options, use 'What is + the + adjective-est' (What is the fastest way).",
      expUA: "Коли запитується про найвищий ступінь серед усіх варіантів, вживається 'What is + the + прикметник-est' (What is the fastest way)."
    },
    {
      level: "A1",
      sentenceType: "SUPERLATIVE",
      category: "Düzensiz En Üstünlük (Superlative - the worst)",
      tr: "Geçen hafta sonu adaya yapılan feribot yolculuğu için en kötü zamandı.",
      ua: "Мину́лі вихідні́ бу́ли найгі́ршим ча́сом для по́дорожі поро́мом на о́стрів.",
      uaPron: "mıNUli vıhidNİ BUlı nayHİRşım ÇAsom dlya POdoroji poROmom na OStriv",
      correctIndex: 4,
      options: [
        {
          en: "Last weekend was the baddest time for a ferry trip to the island.",
          pron: "last Vİİkend vaz dı BEdıst taym for ı FEri trip tu dı AYlınd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'bad' düzensiz bir sıfattır; en üstünlük hali 'baddest' değil 'the worst' olur."
        },
        {
          en: "Last weekend was worst time for a ferry trip to the island.",
          pron: "last Vİİkend vaz vörst taym for ı FEri trip tu dı AYlınd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'worst' kelimesinin önünde mutlaka 'the' ('the worst') bulunmalıdır."
        },
        {
          en: "The weather on Sunday was worse than the weather on Saturday.",
          pron: "dı VEdır on SANdey vaz vörs den dı VEdır on SEtırdey",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: "Bu cümle Pazar gününü Cumartesi günüyle kıyaslayan kurallı bir Comparative cümlesidir."
        },
        {
          en: "Last weekend was the most worst time for a ferry trip to the island.",
          pron: "last Vİİkend vaz dı moust vörst taym for ı FEri trip tu dı AYlınd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'worst' zaten en üstünlük derecesidir; önüne 'most' eklenmez."
        },
        {
          en: "Last weekend was the worst time for a ferry trip to the island.",
          pron: "last Vİİkend vaz dı vörst taym for ı FEri trip tu dı AYlınd",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: ""
        }
      ],
      expTR: "'Bad' sıfatının en üstünlük hali düzensizdir ve her zaman 'the worst' olarak kullanılır.",
      expEN: "The superlative form of 'bad' is irregular and is always used as 'the worst'.",
      expUA: "Найвищий ступінь прикметника 'bad' є винятком і завжди вживається у формі 'the worst'."
    },
    {
      level: "A1",
      sentenceType: "EQUAL_ADVERB",
      category: "Eşitlik Kıyaslaması (Equality - as + sıfat + as)",
      tr: "Yeni antrenman çantam senin sırt çantan kadar hafiftir.",
      ua: "Моя́ нова́ спорти́вна су́мка така́ ж легка́, як і твій рюкза́к.",
      uaPron: "moYA noVA sporTIVna SUMka taKA j lehKA, yak i tviy ryukZAK",
      correctIndex: 0,
      options: [
        {
          en: "My new gym bag is as light as your backpack.",
          pron: "may nyuu cim beg iz ez layt ez yor BEKpek",
          tag: "Equality / Adverb",
          tagClass: "kt-equal",
          whyNotTR: ""
        },
        {
          en: "My new gym bag is as lighter as your backpack.",
          pron: "may nyuu cim beg iz ez LAYtır ez yor BEKpek",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'as ... as' eşitlik kalıbının arasına '-er' almış karşılaştırma sıfatı ('lighter') konmaz; sıfat yalın ('light') olmalıdır."
        },
        {
          en: "My new gym bag is lighter than your heavy suitcase.",
          pron: "may nyuu cim beg iz LAYtır den yor HEvi SUUTkeys",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: "Bu cümle çantanın bavuldan daha hafif olduğunu bildiren kurallı bir Comparative cümlesidir; eşitlik bildirmez."
        },
        {
          en: "My new gym bag is as light than your backpack.",
          pron: "may nyuu cim beg iz ez layt den yor BEKpek",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Eşitlik yapısında ikinci bağlaç olarak 'than' değil tekrar 'as' ('as light as') kullanılır."
        },
        {
          en: "My new gym bag is so light than your backpack.",
          pron: "may nyuu cim beg iz sou layt den yor BEKpek",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumlu eşitlik cümlelerinde 'as + sıfat + as' kalıbı kullanılır."
        }
      ],
      expTR: "İki şeyin aynı derecede olduğunu anlatmak için 'as + yalın sıfat + as' (as light as) kalıbı kullanılır; araya '-er' veya 'more' girmez.",
      expEN: "Use 'as + base adjective + as' (as light as) to express equality; never put '-er' or 'more' between 'as ... as'.",
      expUA: "Щоб виразити рівність, вживається 'as + початковий прикметник + as' (as light as) без '-er' чи 'more'."
    },
    {
      level: "A1",
      sentenceType: "EQUAL_ADVERB",
      category: "Olumsuz Eşitlik (not as + sıfat + as)",
      tr: "Havaalanındaki küçük kafe şehir merkezindeki restoran kadar kalabalık değil.",
      ua: "Мале́ньке кафе́ в аеропорту́ не таке́ лю́дне, як рестора́н у це́нтрі мі́ста.",
      uaPron: "maLENke kaFE v aeroPORtu ne taKE LYUDne, yak restoRAN u TSENtri MİSta",
      correctIndex: 1,
      options: [
        {
          en: "The small cafe at the airport is not as busier as the restaurant downtown.",
          pron: "dı smool kaFEY et dı EERport iz nat ez Bİziır ez dı REStırant daunTAUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'not as ... as' kalıbında sıfat '-er' ('busier') almaz, yalın halde ('busy') kalmalıdır."
        },
        {
          en: "The small cafe at the airport is not as busy as the restaurant downtown.",
          pron: "dı smool kaFEY et dı EERport iz nat ez Bİzi ez dı REStırant daunTAUN",
          tag: "Equality / Adverb",
          tagClass: "kt-equal",
          whyNotTR: ""
        },
        {
          en: "The restaurant downtown is busier than the small cafe at the airport.",
          pron: "dı REStırant daunTAUN iz Bİziır den dı smool kaFEY et dı EERport",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: "Bu seçenek restoranın kafeden daha kalabalık olduğunu belirten kurallı bir Comparative cümlesidir."
        },
        {
          en: "The small cafe at the airport is not as more busy as the restaurant downtown.",
          pron: "dı smool kaFEY et dı EERport iz nat ez moor Bİzi ez dı REStırant daunTAUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'as ... as' arasına 'more' kelimesi eklenmez."
        },
        {
          en: "The small cafe at the airport is not busy as the restaurant downtown.",
          pron: "dı smool kaFEY et dı EERport iz nat Bİzi ez dı REStırant daunTAUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Eşitlik kıyaslamasında sıfattan önceki ilk 'as' ('not as busy as') atlanamaz."
        }
      ],
      expTR: "'Kadar ... değil' anlamı vermek için 'not as + yalın sıfat + as' (not as busy as) kalıbı kullanılır.",
      expEN: "Use 'not as + base adjective + as' (not as busy as) to say two things are not equal.",
      expUA: "Щоб сказати «не такий ..., як», вживається конструкція 'not as + початковий прикметник + as' (not as busy as)."
    },
    {
      level: "A1",
      sentenceType: "EQUAL_ADVERB",
      category: "Zarf Eşitliği (Equality - as well as)",
      tr: "En yakın arkadaşım bugün sahil parkında benim kadar iyi koşuyor.",
      ua: "Мій найкра́щий друг сього́дні бі́гає в прибере́жному па́рку так са́мо до́бре, як і я.",
      uaPron: "miy nayKRAşçıy druh syoHODni Bİhaye v prıbeREJnomu PARku tak SAmo DObre, yak i ya",
      correctIndex: 2,
      options: [
        {
          en: "My best friend runs as better as me in the seaside park today.",
          pron: "may best frend ranz ez BEtır ez mii in dı Sİİsayd paark tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'as ... as' arasına karşılaştırma hali ('better') gelmez; eylemi niteleyen yalın zarf ('well') kullanılmalıdır."
        },
        {
          en: "My best friend runs as good as me in the seaside park today.",
          pron: "may best frend ranz ez gud ez mii in dı Sİİsayd paark tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'good' bir sıfattır ve ismi niteler; 'runs' (koşmak) fiilini nitelemek için zarf olan 'well' ('as well as') kullanılmalıdır."
        },
        {
          en: "My best friend runs as well as me in the seaside park today.",
          pron: "may best frend ranz ez vel ez mii in dı Sİİsayd paark tıDEY",
          tag: "Equality / Adverb",
          tagClass: "kt-equal",
          whyNotTR: ""
        },
        {
          en: "My best friend runs faster than me in the seaside park today.",
          pron: "may best frend ranz FAStır den mii in dı Sİİsayd paark tıDEY",
          tag: "Comparative (-er / more)",
          tagClass: "kt-comp",
          whyNotTR: "Bu seçenek arkadaşının senden daha hızlı koştuğunu bildiren kurallı bir Comparative cümlesidir."
        },
        {
          en: "My best friend runs as well than me in the seaside park today.",
          pron: "may best frend ranz ez vel den mii in dı Sİİsayd paark tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'as well' yapısından sonra 'than' değil 'as' ('as well as') kullanılır."
        }
      ],
      expTR: "Bir eylemin (runs) nasıl yapıldığını eşitlik içinde kıyaslarken sıfat ('good') değil zarf ('well') kullanılır: 'as well as'.",
      expEN: "When comparing how an action is performed equally, use the adverb 'well' instead of the adjective 'good': 'as well as'.",
      expUA: "Коли порівнюється дія (runs) на рівних, замість прикметника 'good' вживається прислівник 'well': 'as well as'."
    },
    {
      level: "A1",
      sentenceType: "EQUAL_ADVERB",
      category: "Zarf Karşılaştırması (Adverb - more slowly than)",
      tr: "Deneyimli sürücüler yağmurlu günlerde şehir merkezinde daha dikkatli araba kullanırlar.",
      ua: "Досві́дчені водії́ в дощові́ дні ке́рують автомобі́лем у це́нтрі мі́ста обере́жніше.",
      uaPron: "dosVİDçeni vodiYİ v doşçoVİ dni keRUyut avtomoBİlem u TSENtri MİSta obeREJnişe",
      correctIndex: 3,
      options: [
        {
          en: "Experienced drivers drive carefuller in the city center on rainy days.",
          pron: "iksPİRIınst DRAYvırz drayv KEIRfulır in dı Sİti SENtır on REYni deyz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Fiili ('drive') nitelemek için sıfat değil '-ly' ile biten zarf ('carefully') gerekir ve karşılaştırması 'more carefully' olur."
        },
        {
          en: "Experienced drivers drive more careful in the city center on rainy days.",
          pron: "iksPİRIınst DRAYvırz drayv moor KEIRful in dı Sİti SENtır on REYni deyz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'careful' sıfattır; 'drive' fiilini nitelemek için '-ly' takılı zarf hali ('more carefully') kullanılmalıdır."
        },
        {
          en: "Experienced drivers are the most careful people on the road.",
          pron: "iksPİRIınst DRAYvırz aar dı moust KEIRful Pİİpıl on dı roud",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: "Bu seçenek sürücülerin yoldaki en dikkatli insanlar olduğunu bildiren kurallı bir Superlative cümlesidir."
        },
        {
          en: "Experienced drivers drive more carefully in the city center on rainy days.",
          pron: "iksPİRIınst DRAYvırz drayv moor KEIRfuli in dı Sİti SENtır on REYni deyz",
          tag: "Equality / Adverb",
          tagClass: "kt-equal",
          whyNotTR: ""
        },
        {
          en: "Experienced drivers drive carefullier in the city center on rainy days.",
          pron: "iksPİRIınst DRAYvırz drayv KEIRfuliır in dı Sİti SENtır on REYni deyz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'-ly' ile biten zarflara '-er' eklenmez; karşılaştırma her zaman 'more + zarf' ('more carefully') ile yapılır."
        }
      ],
      expTR: "Fiilleri niteleyen ve '-ly' ile biten zarfların karşılaştırma derecesi her zaman 'more + zarf' (more carefully) ile oluşturulur.",
      expEN: "Adverbs ending in '-ly' that modify verbs always form their comparative with 'more + adverb' (more carefully).",
      expUA: "Прислівники на '-ly', що описують дієслово, завжди утворюють вищий ступінь за допомогою 'more + прислівник' (more carefully)."
    },
    {
      level: "A1",
      sentenceType: "EQUAL_ADVERB",
      category: "Wh- Zarf Karşılaştırma Sorusu (Why ... more slowly)",
      tr: "Yolcular bilet kontrolünde neden şimdi daha yavaş hareket ediyorlar?",
      ua: "Чому́ пасажи́ри за́раз ру́хаються повільні́ше на контро́лі квиткі́в?",
      uaPron: "çoMU pasaJIrı ZAraz RUhayutsya povilNİşe na kontROli kvıtKİV",
      correctIndex: 4,
      options: [
        {
          en: "Why are the passengers moving slowlier at ticket control now?",
          pron: "vay aar dı PEsıncırz MUUving SLOUliır et Tİkıt kınTROUL nau",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'slowly' zarfı '-er' alarak 'slowlier' olmaz; karşılaştırma hali 'more slowly' olmalıdır."
        },
        {
          en: "Why are the passengers moving more slow at ticket control now?",
          pron: "vay aar dı PEsıncırz MUUving moor slou et Tİkıt kınTROUL nau",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'moving' (hareket etmek) fiilini nitelemek için sıfat ('slow') değil zarf ('more slowly') kullanılmalıdır."
        },
        {
          en: "This is the slowest line at the train station today.",
          pron: "dis iz dı SLOUıst layn et dı treyn STEYşın tıDEY",
          tag: "Superlative (the -est / most)",
          tagClass: "kt-sup",
          whyNotTR: "Bu seçenek istasyondaki en yavaş sırayı bildiren kurallı bir Superlative cümlesidir; soru değildir."
        },
        {
          en: "Why the passengers are moving more slowly at ticket control now?",
          pron: "vay dı PEsıncırz aar MUUving moor SLOuli et Tİkıt kınTROUL nau",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Wh- soru cümlelerinde yardımcı fiil ('are') özneden ('the passengers') önce gelmelidir."
        },
        {
          en: "Why are the passengers moving more slowly at ticket control now?",
          pron: "vay aar dı PEsıncırz MUUving moor SLOuli et Tİkıt kınTROUL nau",
          tag: "Equality / Adverb",
          tagClass: "kt-equal",
          whyNotTR: ""
        }
      ],
      expTR: "Bir eylemin ('moving') daha yavaş yapıldığını sorarken Wh- soru yapısıyla birlikte 'more slowly' zarfı kullanılır.",
      expEN: "Use the comparative adverb 'more slowly' with proper Wh- question word order ('Why are the passengers moving...') to describe an action.",
      expUA: "Щоб описати повільнішу дію ('moving'), у правильному порядку слів спеціального питання вживається прислівник 'more slowly'."
    },
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Kedi bu çantadan daha küçüktür.",
  ua: "Кіт ме́нший за цю су́мку.",
  uaPron: "kit MENşıy za tsyu SUMku",
  correctIndex: 2,
  options: [
    {
      en: "The cat is more smaller than this bag.",
      pron: "dı ket iz moor SMOolır den dis beg",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'small' kısa sıfatı '-er' aldığı için önüne tekrar 'more' getirilmez."
    },
    {
      en: "The cat is small than this bag.",
      pron: "dı ket iz smool den dis beg",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki şey kıyaslanırken sıfat '-er' ('smaller') almalıdır."
    },
    {
      en: "The cat is smaller than this bag.",
      pron: "dı ket iz SMOolır den dis beg",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The cat is the smallest animal.",
      pron: "dı ket iz dı SMOolıst Enımıl",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak çantayla kıyaslama yapmaz, en küçük hayvanı bildirir."
    },
    {
      en: "The cat is smaller then this bag.",
      pron: "dı ket iz SMOolır den dis beg",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Tek heceli sıfatlarla iki nesneyi kıyaslarken 'sıfat-er + than' (smaller than) kalıbı kullanılır; önüne 'more' eklenmez.",
  expEN: "Use 'adjective-er + than' (smaller than) to compare two things with short adjectives; avoid adding 'more'.",
  expUA: "Для порівняння двох речей з короткими прикметниками вживається 'прикметник-er + than' (smaller than) без 'more'."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu ev en eski evdir.",
  ua: "Цей буди́нок — найстарі́ший буди́нок.",
  uaPron: "tsey buDInok — naystaRİşıy buDInok",
  correctIndex: 4,
  options: [
    {
      en: "This house is oldest house.",
      pron: "dis haus iz OULdıst haus",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) sıfatların önünde mutlaka 'the' tanımlığı ('the oldest') bulunmalıdır."
    },
    {
      en: "This house is the most oldest house.",
      pron: "dis haus iz dı moust OULdıst haus",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "This house is older than that house.",
      pron: "dis haus iz OULdır den det haus",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en eski evi değil, iki evin kıyaslamasını bildirir."
    },
    {
      en: "This house is the older house.",
      pron: "dis haus iz dı OULdır haus",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en eski' anlamı için '-er' değil '-est' takısı ('the oldest') kullanılmalıdır."
    },
    {
      en: "This house is the oldest house.",
      pron: "dis haus iz dı OULdıst haus",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    }
  ],
  expTR: "Kısa sıfatlarla en üstünlük bildirirken 'the + sıfat-est' (the oldest) kalıbı kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the oldest) for short superlative adjectives; include 'the' before the adjective.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the oldest); 'the' не опускається."
},
{
  level: "A1",
  sentenceType: "EQUAL_ADVERB",
  category: "Eşitlik Kıyaslaması (as + sıfat + as)",
  tr: "Kız kardeşim benim kadar uzundur.",
  ua: "Моя́ сестра́ така́ ж висо́ка, як я.",
  uaPron: "moYA seSTRA taKA j vıSOka, yak ya",
  correctIndex: 0,
  options: [
    {
      en: "My sister is as tall as me.",
      pron: "may SİStır iz ez tool ez mii",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My sister is as taller as me.",
      pron: "may SİStır iz ez TOOlır ez mii",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış sıfat ('taller') konmaz; yalın hal ('tall') gerekir."
    },
    {
      en: "My sister is taller than me.",
      pron: "may SİStır iz TOOlır den mii",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha uzun olduğunu bildirir."
    },
    {
      en: "My sister is as tall than me.",
      pron: "may SİStır iz ez tool den mii",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "My sister is as more tall as me.",
      pron: "may SİStır iz ez moor tool ez mii",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    }
  ],
  expTR: "Eşitlik bildirirken 'as + yalın sıfat + as' (as tall as) kalıbı kullanılır; araya '-er' veya 'more' konmaz.",
  expEN: "Use 'as + base adjective + as' (as tall as) for equality; do not insert '-er' or 'more'.",
  expUA: "Для вираження рівності вживається 'as + початковий прикметник + as' (as tall as) без '-er' або 'more'."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Benim telefonum onun telefonundan daha yenidir.",
  ua: "Мій телефо́н нові́ший за її́ телефо́н.",
  uaPron: "miy teleFON noVİşıy za yiYİ teleFON",
  correctIndex: 3,
  options: [
    {
      en: "My phone is more newer than her phone.",
      pron: "may foun iz moor NYUUır den hör foun",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'new' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "My phone is the newest phone.",
      pron: "may foun iz dı NYUUıst foun",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki telefonu kıyaslamaz, en yeni telefonu bildirir."
    },
    {
      en: "My phone is new than her phone.",
      pron: "may foun iz nyuu den hör foun",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' ile iki telefon kıyaslanırken sıfat '-er' ('newer') almalıdır."
    },
    {
      en: "My phone is newer than her phone.",
      pron: "may foun iz NYUUır den hör foun",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "My phone is newer then her phone.",
      pron: "may foun iz NYUUır den hör foun",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' değil 'than' bağlacı kullanılır."
    }
  ],
  expTR: "Tek heceli sıfatlarda karşılaştırma 'sıfat-er + than' (newer than) ile kurulur.",
  expEN: "Form comparatives with short adjectives using 'adjective-er + than' (newer than).",
  expUA: "З короткими прикметниками вищий ступінь утворюється за формулою 'прикметник-er + than' (newer than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu su en soğuk sudur.",
  ua: "Ця вода́ — найхолодні́ша вода́.",
  uaPron: "tsya voDA — nayholodNİşa voDA",
  correctIndex: 1,
  options: [
    {
      en: "This water is coldest water.",
      pron: "dis VOtır iz KOULdıst VOtır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the coldest') bulunmalıdır."
    },
    {
      en: "This water is the coldest water.",
      pron: "dis VOtır iz dı KOULdıst VOtır",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This water is the most coldest water.",
      pron: "dis VOtır iz dı moust KOULdıst VOtır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı varken önüne tekrar 'most' getirilmez."
    },
    {
      en: "This water is colder than that water.",
      pron: "dis VOtır iz KOULdır den det VOtır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en soğuk suyu değil, iki suyun kıyaslamasını bildirir."
    },
    {
      en: "This water is the colder water.",
      pron: "dis VOtır iz dı KOULdır VOtır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en soğuk' anlamı için '-er' değil '-est' takısı ('the coldest') kullanılır."
    }
  ],
  expTR: "En üstünlük derecesinde kısa sıfatlar 'the + sıfat-est' (the coldest) şeklinde kullanılır.",
  expEN: "In the superlative degree, short adjectives take 'the + adjective-est' (the coldest).",
  expUA: "У найвищому ступені короткі прикметники мають форму 'the + прикметник-est' (the coldest)."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Bu cadde şu caddeden daha uzundur.",
  ua: "Ця ву́лиця до́вша за ту ву́лицю.",
  uaPron: "tsya VUlitsya DOVşa za tu VUlitsyu",
  correctIndex: 4,
  options: [
    {
      en: "This street is more longer than that street.",
      pron: "dis striit iz moor LONGgır den det striit",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'long' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This street is the longest street.",
      pron: "dis striit iz dı LONGgıst striit",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki caddeyi kıyaslamaz, en uzun caddeyi bildirir."
    },
    {
      en: "This street is long than that street.",
      pron: "dis striit iz long den det striit",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki yer kıyaslanırken sıfat '-er' ('longer') almalıdır."
    },
    {
      en: "This street is longer then that street.",
      pron: "dis striit iz LONGgır den det striit",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    },
    {
      en: "This street is longer than that street.",
      pron: "dis striit iz LONGgır den det striit",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "Tek heceli sıfatlarla iki nesneyi veya yeri kıyaslarken 'sıfat-er + than' (longer than) kalıbı kullanılır.",
  expEN: "Use 'adjective-er + than' (longer than) to compare two things or places with short adjectives.",
  expUA: "Для порівняння двох об'єктів чи місць з короткими прикметниками вживається 'прикметник-er + than' (longer than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bugün en sıcak sabahtır.",
  ua: "Сього́дні — найжаркі́ший ра́нок.",
  uaPron: "syoHODni — nayjarKİşıy RAnok",
  correctIndex: 0,
  options: [
    {
      en: "Today is the hottest morning.",
      pron: "tıDEY iz dı HAtıst MOORning",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Today is hottest morning.",
      pron: "tıDEY iz HAtıst MOORning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) sıfatların önünde mutlaka 'the' tanımlığı ('the hottest') bulunmalıdır."
    },
    {
      en: "Today is the most hottest morning.",
      pron: "tıDEY iz dı moust HAtıst MOORning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "Today is hotter than yesterday.",
      pron: "tıDEY iz HAtır den YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en sıcak sabahı değil, dün ile bugünün kıyaslamasını bildirir."
    },
    {
      en: "Today is the hotter morning.",
      pron: "tıDEY iz dı HAtır MOORning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en sıcak' anlamı için '-er' değil '-est' takısı ('the hottest') kullanılır."
    }
  ],
  expTR: "Kısa sıfatlarda en üstünlük bildirirken 'the + sıfat-est' (the hottest) kullanılır; 'hot' sonunda 't' harfi çift yazılır.",
  expEN: "Use 'the + adjective-est' (the hottest) for short superlative adjectives; double the final consonant 't' in 'hot'.",
  expUA: "Для найвищого ступеня коротких прикметників вживається 'the + прикметник-est' (the hottest); літера 't' у 'hot' подвоюється."
},
{
  level: "A1",
  sentenceType: "EQUAL_ADVERB",
  category: "Eşitlik Kıyaslaması (as + sıfat + as)",
  tr: "Benim kalemim seninki kadar ucuzdur.",
  ua: "Моя́ ру́чка така́ ж деше́ва, як і твоя́.",
  uaPron: "moYA RUÇka taKA j deŞEva, yak i tvoYA",
  correctIndex: 3,
  options: [
    {
      en: "My pen is as cheaper as yours.",
      pron: "may pen iz ez Çİİpır ez yorz",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış sıfat ('cheaper') konmaz; yalın hal ('cheap') gerekir."
    },
    {
      en: "My pen is cheaper than yours.",
      pron: "may pen iz Çİİpır den yorz",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha ucuz olduğunu bildirir."
    },
    {
      en: "My pen is as cheap than yours.",
      pron: "may pen iz ez çiip den yorz",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "My pen is as cheap as yours.",
      pron: "may pen iz ez çiip ez yorz",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My pen is as more cheap as yours.",
      pron: "may pen iz ez moor çiip ez yorz",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    }
  ],
  expTR: "İki şeyin eşitliğini anlatırken 'as + yalın sıfat + as' (as cheap as) kalıbı kullanılır.",
  expEN: "Use 'as + base adjective + as' (as cheap as) to express equality between two items.",
  expUA: "Щоб виразити рівність двох предметів, вживається 'as + початковий прикметник + as' (as cheap as)."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Erkek kardeşim arkadaşımdan daha kısadır.",
  ua: "Мій брат нижчий за мого́ дру́га.",
  uaPron: "miy brat NIJçıy za moHO DRUha",
  correctIndex: 1,
  options: [
    {
      en: "My brother is more shorter than my friend.",
      pron: "may BRAdır iz moor ŞOORtır den may frend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'short' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "My brother is shorter than my friend.",
      pron: "may BRAdır iz ŞOORtır den may frend",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "My brother is the shortest student.",
      pron: "may BRAdır iz dı ŞOORtıst STYUUdınt",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak arkadaşıyla kıyaslama yapmaz, en kısa öğrenciyi bildirir."
    },
    {
      en: "My brother is short than my friend.",
      pron: "may BRAdır iz şoort den may frend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki kişi kıyaslanırken sıfat '-er' ('shorter') almalıdır."
    },
    {
      en: "My brother is shorter then my friend.",
      pron: "may BRAdır iz ŞOORtır den may frend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' değil 'than' bağlacı kullanılır."
    }
  ],
  expTR: "Tek heceli sıfatlarda karşılaştırma 'sıfat-er + than' (shorter than) ile kurulur.",
  expEN: "Form comparatives with short adjectives using 'adjective-er + than' (shorter than).",
  expUA: "З короткими прикметниками вищий ступінь утворюється за формулою 'прикметник-er + than' (shorter than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "'-y' ile Biten Sıfat En Üstünlük (the -iest)",
  tr: "Bu kitap en kolay kitaptır.",
  ua: "Ця кни́га — найле́гша кни́га.",
  uaPron: "tsya KNIha — nayLEHşa KNIha",
  correctIndex: 2,
  options: [
    {
      en: "This book is easiest book.",
      pron: "dis buk iz İİziıst buk",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the easiest') bulunmalıdır."
    },
    {
      en: "This book is the most easiest book.",
      pron: "dis buk iz dı moust İİziıst buk",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-iest' takısı varken önüne tekrar 'most' getirilmez."
    },
    {
      en: "This book is the easiest book.",
      pron: "dis buk iz dı İİziıst buk",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This book is easier than that book.",
      pron: "dis buk iz İİziır den det buk",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en kolay kitabı değil, iki kitabın kıyaslamasını bildirir."
    },
    {
      en: "This book is the easyest book.",
      pron: "dis buk iz dı İİziıst buk",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: '-y' harfiyle biten sıfatlarda 'y' düşer ve '-iest' eklenir ('the easiest')."
    }
  ],
  expTR: "Ünsüz + 'y' ile biten sıfatların en üstünlük halinde 'y' düşer ve '-iest' eklenir: 'the easiest'.",
  expEN: "For adjectives ending in a consonant + 'y', drop the 'y' and add '-iest': 'the easiest'.",
  expUA: "У прикметниках, що закінчуються на приголосну + 'y', 'y' замінюється на '-iest': 'the easiest'."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Bu elma o elmadan daha tatlıdır.",
  ua: "Це я́блуко соло́дше за те я́блуко.",
  uaPron: "tse YAbulko soLODşe za te YAbulko",
  correctIndex: 1,
  options: [
    {
      en: "This apple is more sweeter than that apple.",
      pron: "dis Epıl iz moor SVİİtır den det Epıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'sweet' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This apple is sweeter than that apple.",
      pron: "dis Epıl iz SVİİtır den det Epıl",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This apple is the sweetest food.",
      pron: "dis Epıl iz dı SVİİtıst fuud",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki elmayı kıyaslamaz, en tatlı yiyeceği bildirir."
    },
    {
      en: "This apple is sweet than that apple.",
      pron: "dis Epıl iz sviit den det Epıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki elma kıyaslanırken sıfat '-er' ('sweeter') almalıdır."
    },
    {
      en: "This apple is sweeter then that apple.",
      pron: "dis Epıl iz SVİİtır den det Epıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Tek heceli sıfatlarla iki nesneyi kıyaslarken 'sıfat-er + than' (sweeter than) kalıbı kullanılır.",
  expEN: "Use 'adjective-er + than' (sweeter than) to compare two things with short adjectives.",
  expUA: "Для порівняння двох предметів з короткими прикметниками вживається 'прикметник-er + than' (sweeter than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "'-y' ile Biten Sıfat En Üstünlük (the -iest)",
  tr: "Bu masa en ağır masadır.",
  ua: "Цей стіл — найва́жчий стіл.",
  uaPron: "tsey stil — nayVAJçıy stil",
  correctIndex: 3,
  options: [
    {
      en: "This table is heaviest table.",
      pron: "dis TEYbıl iz HEviıst TEYbıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) sıfatların önünde mutlaka 'the' tanımlığı ('the heaviest') bulunmalıdır."
    },
    {
      en: "This table is the most heaviest table.",
      pron: "dis TEYbıl iz dı moust HEviıst TEYbıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-iest' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "This table is heavier than that table.",
      pron: "dis TEYbıl iz HEviır den det TEYbıl",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en ağır masayı değil, iki masanın kıyaslamasını bildirir."
    },
    {
      en: "This table is the heaviest table.",
      pron: "dis TEYbıl iz dı HEviıst TEYbıl",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This table is the heavyest table.",
      pron: "dis TEYbıl iz dı HEviıst TEYbıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: Ünsüz + 'y' ile biten sıfatlarda 'y' düşer ve '-iest' eklenir ('the heaviest')."
    }
  ],
  expTR: "Ünsüz + 'y' ile biten sıfatların en üstünlük halinde 'y' düşer ve 'the + sıfat-iest' (the heaviest) kullanılır.",
  expEN: "For adjectives ending in a consonant + 'y', drop the 'y' and use 'the + -iest' (the heaviest).",
  expUA: "У прикметниках на приголосну + 'y' літера 'y' замінюється на '-iest': 'the heaviest'."
},
{
  level: "A1",
  sentenceType: "EQUAL_ADVERB",
  category: "Eşitlik Kıyaslaması (as + sıfat + as)",
  tr: "O, babam kadar mutludur.",
  ua: "Він таки́й же щасли́вий, як мій та́то.",
  uaPron: "vin taKIY je şçasLIvıy, yak miy TAto",
  correctIndex: 0,
  options: [
    {
      en: "He is as happy as my father.",
      pron: "hii iz ez HEpi ez may FAdır",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "He is as happier as my father.",
      pron: "hii iz ez HEpiır ez may FAdır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-ier' almış sıfat ('happier') konmaz; yalın hal ('happy') gerekir."
    },
    {
      en: "He is happier than my father.",
      pron: "hii iz HEpiır den may FAdır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha mutlu olduğunu bildirir."
    },
    {
      en: "He is as happy than my father.",
      pron: "hii iz ez HEpi den may FAdır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "He is as more happy as my father.",
      pron: "hii iz ez moor HEpi ez may FAdır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    }
  ],
  expTR: "Eşitlik bildirirken 'as + yalın sıfat + as' (as happy as) kalıbı kullanılır; araya '-ier' veya 'more' eklenmez.",
  expEN: "Use 'as + base adjective + as' (as happy as) for equality; do not insert '-ier' or 'more'.",
  expUA: "Для вираження рівності вживається 'as + початковий прикметник + as' (as happy as) без '-ier' або 'more'."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Bu şehir o şehirden daha temizdir.",
  ua: "Це мі́сто чисті́ше за те мі́сто.",
  uaPron: "tse MİSto çısTİşe za te MİSto",
  correctIndex: 4,
  options: [
    {
      en: "This city is more cleaner than that city.",
      pron: "dis Sİti iz moor KLİİnır den det Sİti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'clean' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This city is the cleanest city.",
      pron: "dis Sİti iz dı KLİİnıst Sİti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki şehri kıyaslamaz, en temiz şehri bildirir."
    },
    {
      en: "This city is clean than that city.",
      pron: "dis Sİti iz kliin den det Sİti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki şehir kıyaslanırken sıfat '-er' ('cleaner') almalıdır."
    },
    {
      en: "This city is cleaner then that city.",
      pron: "dis Sİti iz KLİİnır den det Sİti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' değil 'than' bağlacı kullanılır."
    },
    {
      en: "This city is cleaner than that city.",
      pron: "dis Sİti iz KLİİnır den det Sİti",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "Tek heceli sıfatlarda karşılaştırma 'sıfat-er + than' (cleaner than) kalıbıyla kurulur.",
  expEN: "Form comparatives with short adjectives using 'adjective-er + than' (cleaner than).",
  expUA: "З короткими прикметниками вищий ступінь утворюється за формулою 'прикметник-er + than' (cleaner than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "O, sınıftaki en genç öğrencidir.",
  ua: "Вона́ — наймоло́дша учени́ця в кла́сі.",
  uaPron: "voNA — naymoLODşa uçeNItsya v KLAsi",
  correctIndex: 2,
  options: [
    {
      en: "She is youngest student in class.",
      pron: "şii iz YANGgıst STYUUdınt in kles",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the youngest') bulunmalıdır."
    },
    {
      en: "She is the most youngest student in class.",
      pron: "şii iz dı moust YANGgıst STYUUdınt in kles",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı varken önüne tekrar 'most' getirilmez."
    },
    {
      en: "She is the youngest student in class.",
      pron: "şii iz dı YANGgıst STYUUdınt in kles",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "She is younger than the teacher.",
      pron: "şii iz YANGgır den dı Tİİçır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en genç öğrenciyi değil, öğretmenle kıyaslamayı bildirir."
    },
    {
      en: "She is the younger student in class.",
      pron: "şii iz dı YANGgır STYUUdınt in kles",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en genç' anlamı için '-er' değil '-est' takısı ('the youngest') kullanılmalıdır."
    }
  ],
  expTR: "Bir gruptaki en üstün özelliği bildirirken 'the + sıfat-est' (the youngest) kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the youngest) to express the superlative in a group; always include 'the'.",
  expUA: "Для найвищого ступеня в групі вживається 'the + прикметник-est' (the youngest); артикль 'the' не опускається."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Bu araba o otobüsten daha gürültülüdür.",
  ua: "Ця маши́на гучні́ша за той авто́бус.",
  uaPron: "tsya maŞIna huçNİşa za toy avTObus",
  correctIndex: 3,
  options: [
    {
      en: "This car is more louder than that bus.",
      pron: "dis kaar iz moor LAUdır den det bas",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'loud' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This car is the loudest car.",
      pron: "dis kaar iz dı LAUdıst kaar",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak otobüsle kıyaslama yapmaz, en gürültülü arabayı bildirir."
    },
    {
      en: "This car is loud than that bus.",
      pron: "dis kaar iz laud den det bas",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki araç kıyaslanırken sıfat '-er' ('louder') almalıdır."
    },
    {
      en: "This car is louder than that bus.",
      pron: "dis kaar iz LAUdır den det bas",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This car is louder then that bus.",
      pron: "dis kaar iz LAUdır den det bas",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Tek heceli sıfatlarla iki nesneyi kıyaslarken 'sıfat-er + than' (louder than) kalıbı kullanılır.",
  expEN: "Use 'adjective-er + than' (louder than) to compare two things with short adjectives.",
  expUA: "Для порівняння двох предметів з короткими прикметниками вживається 'прикметник-er + than' (louder than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu sandalye en yumuşak sandalyedir.",
  ua: "Цей стіле́ць — найм'які́ший стіле́ць.",
  uaPron: "tsey stiLETS — naymyaKİşıy stiLETS",
  correctIndex: 0,
  options: [
    {
      en: "This chair is the softest chair.",
      pron: "dis çeır iz dı SAFTıst çeır",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This chair is softest chair.",
      pron: "dis çeır iz SAFTıst çeır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) sıfatların önünde mutlaka 'the' tanımlığı ('the softest') bulunmalıdır."
    },
    {
      en: "This chair is the most softest chair.",
      pron: "dis çeır iz dı moust SAFTıst çeır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "This chair is softer than that chair.",
      pron: "dis çeır iz SAFTır den det çeır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en yumuşak sandalyeyi değil, iki sandalyenin kıyaslamasını bildirir."
    },
    {
      en: "This chair is the softer chair.",
      pron: "dis çeır iz dı SAFTır çeır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en yumuşak' anlamı için '-er' değil '-est' takısı ('the softest') kullanılmalıdır."
    }
  ],
  expTR: "Kısa sıfatlarda en üstünlük bildirirken 'the + sıfat-est' (the softest) kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the softest) for short superlative adjectives; include 'the' before the adjective.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the softest); артикль 'the' не опускається."
},
{
  level: "A1",
  sentenceType: "EQUAL_ADVERB",
  category: "Eşitlik Kıyaslaması (as + sıfat + as)",
  tr: "Annem benim kadar meşguldür.",
  ua: "Моя́ ма́ма така́ ж зайня́та, як і я.",
  uaPron: "moYA MAma taKA j ZAYnyata, yak i ya",
  correctIndex: 4,
  options: [
    {
      en: "My mother is as busier as me.",
      pron: "may MAdır iz ez Bİziır ez mii",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-ier' almış sıfat ('busier') konmaz; yalın hal ('busy') gerekir."
    },
    {
      en: "My mother is busier than me.",
      pron: "may MAdır iz Bİziır den mii",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha meşgul olduğunu bildirir."
    },
    {
      en: "My mother is as busy than me.",
      pron: "may MAdır iz ez Bİzi den mii",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "My mother is as more busy as me.",
      pron: "may MAdır iz ez moor Bİzi ez mii",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    },
    {
      en: "My mother is as busy as me.",
      pron: "may MAdır iz ez Bİzi ez mii",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    }
  ],
  expTR: "Eşitlik bildirirken 'as + yalın sıfat + as' (as busy as) kalıbı kullanılır; araya '-ier' veya 'more' eklenmez.",
  expEN: "Use 'as + base adjective + as' (as busy as) for equality; never insert '-ier' or 'more'.",
  expUA: "Для вираження рівності вживається 'as + початковий прикметник + as' (as busy as) без '-ier' або 'more'."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Okul mağazadan daha yakındır.",
  ua: "Шко́ла бли́жча за магази́н.",
  uaPron: "ŞKOla BLIJça za mahaZIN",
  correctIndex: 1,
  options: [
    {
      en: "The school is more closer than the store.",
      pron: "dı skuul iz moor KLOUsır den dı stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'close' kısa sıfatı '-r' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "The school is closer than the store.",
      pron: "dı skuul iz KLOUsır den dı stoor",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The school is the closest place.",
      pron: "dı skuul iz dı KLOUsıst pleys",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak mağazayla kıyaslama yapmaz, en yakın yeri bildirir."
    },
    {
      en: "The school is close than the store.",
      pron: "dı skuul iz klous den dı stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki yer kıyaslanırken sıfat '-r' ('closer') almalıdır."
    },
    {
      en: "The school is closer then the store.",
      pron: "dı skuul iz KLOUsır den dı stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Sonu 'e' ile biten kısa sıfatlarda karşılaştırma yalnızca '-r' eklenerek 'sıfat-r + than' (closer than) ile kurulur.",
  expEN: "For short adjectives ending in 'e', add only '-r' to form the comparative: 'closer than'.",
  expUA: "У коротких прикметниках, що закінчуються на 'e', для вищого ступеня додається лише '-r': 'closer than'."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu çocuk en sessiz çocuktur.",
  ua: "Ця дити́на — найтихі́ша дити́на.",
  uaPron: "tsya dıTIna — naytıHİşa dıTIna",
  correctIndex: 2,
  options: [
    {
      en: "This child is quietest child.",
      pron: "dis çayld iz KVAYıtıst çayld",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the quietest') bulunmalıdır."
    },
    {
      en: "This child is the most quietest child.",
      pron: "dis çayld iz dı moust KVAYıtıst çayld",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı varken önüne tekrar 'most' getirilmez."
    },
    {
      en: "This child is the quietest child.",
      pron: "dis çayld iz dı KVAYıtıst çayld",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This child is quieter than that child.",
      pron: "dis çayld iz KVAYıtır den det çayld",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en sessiz çocuğu değil, iki çocuğun kıyaslamasını bildirir."
    },
    {
      en: "This child is the quieter child.",
      pron: "dis çayld iz dı KVAYıtır çayld",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en sessiz' anlamı için '-er' değil '-est' takısı ('the quietest') kullanılmalıdır."
    }
  ],
  expTR: "'Quiet' kısa sıfat olarak kabul edilir ve en üstünlük halinde 'the quietest' şeklinde kullanılır.",
  expEN: "'Quiet' is treated as a short adjective and takes 'the quietest' in the superlative form.",
  expUA: "'Quiet' вважається коротким прикметником і в найвищому ступені має форму 'the quietest'."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Doktor öğretmenden daha güçlüdür.",
  ua: "Лі́кар сильні́ший за вчи́теля.",
  uaPron: "Lİkar sılNİşıy za VÇItelya",
  correctIndex: 0,
  options: [
    {
      en: "The doctor is stronger than the teacher.",
      pron: "dı DOKtır iz STRONGgır den dı Tİİçır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The doctor is more stronger than the teacher.",
      pron: "dı DOKtır iz moor STRONGgır den dı Tİİçır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'strong' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "The doctor is the strongest man.",
      pron: "dı DOKtır iz dı STRONGgıst men",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak öğretmenle kıyaslama yapmaz, en güçlü kişiyi bildirir."
    },
    {
      en: "The doctor is strong than the teacher.",
      pron: "dı DOKtır iz strong den dı Tİİçır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki kişi kıyaslanırken sıfat '-er' ('stronger') almalıdır."
    },
    {
      en: "The doctor is stronger then the teacher.",
      pron: "dı DOKtır iz STRONGgır den dı Tİİçır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Tek heceli sıfatlarla iki kişiyi kıyaslarken 'sıfat-er + than' (stronger than) kalıbı kullanılır.",
  expEN: "Use 'adjective-er + than' (stronger than) to compare two people with short adjectives.",
  expUA: "Для порівняння двох людей з короткими прикметниками вживається 'прикметник-er + than' (stronger than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu kapı en geniş kapıdır.",
  ua: "Ці две́рі — найши́рші две́рі.",
  uaPron: "tsi DVErı — nayŞIRşi DVErı",
  correctIndex: 2,
  options: [
    {
      en: "This door is widest door.",
      pron: "dis door iz VAYdıst door",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) sıfatların önünde mutlaka 'the' tanımlığı ('the widest') bulunmalıdır."
    },
    {
      en: "This door is the most widest door.",
      pron: "dis door iz dı moust VAYdıst door",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-st' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "This door is the widest door.",
      pron: "dis door iz dı VAYdıst door",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This door is wider than that door.",
      pron: "dis door iz VAYdır den det door",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en geniş kapıyı değil, iki kapının kıyaslamasını bildirir."
    },
    {
      en: "This door is the wider door.",
      pron: "dis door iz dı VAYdır door",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en geniş' anlamı için '-r' değil '-st' takısı ('the widest') kullanılmalıdır."
    }
  ],
  expTR: "Sonu 'e' ile biten kısa sıfatlarda en üstünlük derecesi 'the + sıfat-st' (the widest) şeklinde kurulur.",
  expEN: "For short adjectives ending in 'e', add '-st' with 'the' for the superlative: 'the widest'.",
  expUA: "У коротких прикметниках на 'e' найвищий ступінь утворюється за допомогою 'the' і '-st': 'the widest'."
},
{
  level: "A1",
  sentenceType: "EQUAL_ADVERB",
  category: "Eşitlik Kıyaslaması (as + sıfat + as)",
  tr: "Arkadaşım senin kadar naziktir.",
  ua: "Мій друг таки́й же до́брий, як і ти.",
  uaPron: "miy druh taKIY je DObriy, yak i tı",
  correctIndex: 1,
  options: [
    {
      en: "My friend is as kinder as you.",
      pron: "may frend iz ez KAYNdır ez yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış sıfat ('kinder') konmaz; yalın hal ('kind') gerekir."
    },
    {
      en: "My friend is as kind as you.",
      pron: "may frend iz ez kaynd ez yuu",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My friend is kinder than you.",
      pron: "may frend iz KAYNdır den yuu",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha nazik olduğunu bildirir."
    },
    {
      en: "My friend is as kind than you.",
      pron: "may frend iz ez kaynd den yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "My friend is as more kind as you.",
      pron: "may frend iz ez moor kaynd ez yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    }
  ],
  expTR: "Eşitlik bildirirken 'as + yalın sıfat + as' (as kind as) kalıbı kullanılır; araya '-er' veya 'more' eklenmez.",
  expEN: "Use 'as + base adjective + as' (as kind as) for equality; never insert '-er' or 'more'.",
  expUA: "Для вираження рівності вживається 'as + початковий прикметник + as' (as kind as) без '-er' або 'more'."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Bu yatak benim yatağımdan daha serttir.",
  ua: "Це лі́жко тверді́ше за моє́ лі́жко.",
  uaPron: "tse LİJko tverDİşe za moYE LİJko",
  correctIndex: 4,
  options: [
    {
      en: "This bed is more harder than my bed.",
      pron: "dis bed iz moor HAARdır den may bed",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'hard' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This bed is the hardest bed.",
      pron: "dis bed iz dı HAARdıst bed",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki yatağı kıyaslamaz, en sert yatağı bildirir."
    },
    {
      en: "This bed is hard than my bed.",
      pron: "dis bed iz haard den may bed",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki yatak kıyaslanırken sıfat '-er' ('harder') almalıdır."
    },
    {
      en: "This bed is harder then my bed.",
      pron: "dis bed iz HAARdır den may bed",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    },
    {
      en: "This bed is harder than my bed.",
      pron: "dis bed iz HAARdır den may bed",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "Tek heceli sıfatlarda karşılaştırma 'sıfat-er + than' (harder than) kalıbıyla kurulur.",
  expEN: "Form comparatives with short adjectives using 'adjective-er + than' (harder than).",
  expUA: "З короткими прикметниками вищий ступінь утворюється за формулою 'прикметник-er + than' (harder than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Mutfak en sıcak odadır.",
  ua: "Ку́хня — найтеплі́ша кімна́та.",
  uaPron: "KUHnya — naytepLİşa kimNAta",
  correctIndex: 3,
  options: [
    {
      en: "The kitchen is warmest room.",
      pron: "dı Kİçın iz VOORmıst ruum",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the warmest') bulunmalıdır."
    },
    {
      en: "The kitchen is the most warmest room.",
      pron: "dı Kİçın iz dı moust VOORmıst ruum",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı varken önüne tekrar 'most' getirilmez."
    },
    {
      en: "The kitchen is warmer than my room.",
      pron: "dı Kİçın iz VOORmır den may ruum",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en sıcak odayı değil, iki odanın kıyaslamasını bildirir."
    },
    {
      en: "The kitchen is the warmest room.",
      pron: "dı Kİçın iz dı VOORmıst ruum",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "The kitchen is the warmer room.",
      pron: "dı Kİçın iz dı VOORmır ruum",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en sıcak/ılık' anlamı için '-er' değil '-est' takısı ('the warmest') kullanılmalıdır."
    }
  ],
  expTR: "Kısa sıfatlarla en üstünlük bildirirken 'the + sıfat-est' (the warmest) kalıbı kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the warmest) for short superlative adjectives; always include 'the'.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the warmest); артикль 'the' не опускається."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Bu ekmek şu ekmekten daha tazedir.",
  ua: "Цей хліб свіжі́ший за той хліб.",
  uaPron: "tsey hlib sviJİşıy za toy hlib",
  correctIndex: 2,
  options: [
    {
      en: "This bread is more fresher than that bread.",
      pron: "dis bred iz moor FREşır den det bred",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'fresh' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This bread is fresh than that bread.",
      pron: "dis bred iz freş den det bred",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki nesne kıyaslanırken sıfat '-er' ('fresher') almalıdır."
    },
    {
      en: "This bread is fresher than that bread.",
      pron: "dis bred iz FREşır den det bred",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This bread is the freshest bread.",
      pron: "dis bred iz dı FREşıst bred",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki ekmeği kıyaslamaz, en taze ekmeği bildirir."
    },
    {
      en: "This bread is fresher then that bread.",
      pron: "dis bred iz FREşır den det bred",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Tek heceli sıfatlarla iki nesneyi kıyaslarken 'sıfat-er + than' (fresher than) kalıbı kullanılır.",
  expEN: "Use 'adjective-er + than' (fresher than) to compare two things with short adjectives.",
  expUA: "Для порівняння двох предметів з короткими прикметниками вживається 'прикметник-er + than' (fresher than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Dün en karanlık akşamdı.",
  ua: "Учо́ра був найтемні́ший ве́чір.",
  uaPron: "uÇOra buv naytemNİşıy VEçir",
  correctIndex: 4,
  options: [
    {
      en: "Yesterday was darkest evening.",
      pron: "YEStırdey vaz DAARkıst İİVning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) sıfatların önünde mutlaka 'the' tanımlığı ('the darkest') bulunmalıdır."
    },
    {
      en: "Yesterday was the most darkest evening.",
      pron: "YEStırdey vaz dı moust DAARkıst İİVning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "Yesterday was darker than today.",
      pron: "YEStırdey vaz DAARkır den tıDEY",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en karanlık akşamı değil, dün ile bugünün kıyaslamasını bildirir."
    },
    {
      en: "Yesterday was the darker evening.",
      pron: "YEStırdey vaz dı DAARkır İİVning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en karanlık' anlamı için '-er' değil '-est' takısı ('the darkest') kullanılmalıdır."
    },
    {
      en: "Yesterday was the darkest evening.",
      pron: "YEStırdey vaz dı DAARkıst İİVning",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    }
  ],
  expTR: "Kısa sıfatlarda en üstünlük bildirirken 'the + sıfat-est' (the darkest) kalıbı kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the darkest) for short superlative adjectives; always include 'the'.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the darkest); артикль 'the' не опускається."
},
{
  level: "A1",
  sentenceType: "EQUAL_ADVERB",
  category: "Eşitlik Kıyaslaması (as + sıfat + as)",
  tr: "Öğrenci senin kadar zekidir.",
  ua: "У́чень таки́й же розу́мний, як і ти.",
  uaPron: "Uçen taKIY je roZUMnıy, yak i tı",
  correctIndex: 1,
  options: [
    {
      en: "The student is as smarter as you.",
      pron: "dı STYUUdınt iz ez SMAARtır ez yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış sıfat ('smarter') konmaz; yalın hal ('smart') gerekir."
    },
    {
      en: "The student is as smart as you.",
      pron: "dı STYUUdınt iz ez smaart ez yuu",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "The student is smarter than you.",
      pron: "dı STYUUdınt iz SMAARtır den yuu",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha zeki olduğunu bildirir."
    },
    {
      en: "The student is as smart than you.",
      pron: "dı STYUUdınt iz ez smaart den yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "The student is as more smart as you.",
      pron: "dı STYUUdınt iz ez moor smaart ez yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    }
  ],
  expTR: "Eşitlik bildirirken 'as + yalın sıfat + as' (as smart as) kalıbı kullanılır; araya '-er' veya 'more' eklenmez.",
  expEN: "Use 'as + base adjective + as' (as smart as) for equality; never insert '-er' or 'more'.",
  expUA: "Для вираження рівності вживається 'as + початковий прикметник + as' (as smart as) без '-er' або 'more'."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Bu pencere şu pencereden daha aydınlıktır.",
  ua: "Це вікно́ світлі́ше за те вікно́.",
  uaPron: "tse vikNO svitLİşe za te vikNO",
  correctIndex: 3,
  options: [
    {
      en: "This window is more brighter than that window.",
      pron: "dis VİNdou iz moor BRAYtır den det VİNdou",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'bright' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This window is the brightest window.",
      pron: "dis VİNdou iz dı BRAYtıst VİNdou",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki pencereyi kıyaslamaz, en aydınlık pencereyi bildirir."
    },
    {
      en: "This window is bright than that window.",
      pron: "dis VİNdou iz brayt den det VİNdou",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki pencere kıyaslanırken sıfat '-er' ('brighter') almalıdır."
    },
    {
      en: "This window is brighter than that window.",
      pron: "dis VİNdou iz BRAYtır den det VİNdou",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This window is brighter then that window.",
      pron: "dis VİNdou iz BRAYtır den det VİNdou",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Tek heceli sıfatlarda karşılaştırma 'sıfat-er + than' (brighter than) kalıbıyla kurulur.",
  expEN: "Form comparatives with short adjectives using 'adjective-er + than' (brighter than).",
  expUA: "З короткими прикметниками вищий ступінь утворюється за формулою 'прикметник-er + than' (brighter than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu otobüs en yavaş otobüstür.",
  ua: "Цей авто́бус — найпові́льніший авто́бус.",
  uaPron: "tsey avTObus — naypoVİLnişıy avTObus",
  correctIndex: 0,
  options: [
    {
      en: "This bus is the slowest bus.",
      pron: "dis bas iz dı SLOUıst bas",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This bus is slowest bus.",
      pron: "dis bas iz SLOUıst bas",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the slowest') bulunmalıdır."
    },
    {
      en: "This bus is the most slowest bus.",
      pron: "dis bas iz dı moust SLOUıst bas",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı varken önüne tekrar 'most' getirilmez."
    },
    {
      en: "This bus is slower than that bus.",
      pron: "dis bas iz SLOUır den det bas",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en yavaş otobüsü değil, iki otobüsün kıyaslamasını bildirir."
    },
    {
      en: "This bus is the slower bus.",
      pron: "dis bas iz dı SLOUır bas",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en yavaş' anlamı için '-er' değil '-est' takısı ('the slowest') kullanılmalıdır."
    }
  ],
  expTR: "Kısa sıfatlarla en üstünlük bildirirken 'the + sıfat-est' (the slowest) kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the slowest) for short superlative adjectives; always include 'the'.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the slowest); артикль 'the' не опускається."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Bu akşam yemeği öğle yemeğinden daha güzeldir.",
  ua: "Ця вече́ря кра́ща за обі́д.",
  uaPron: "tsya veÇErya KRAşça za oBİD",
  correctIndex: 4,
  options: [
    {
      en: "This dinner is more nicer than lunch.",
      pron: "dis Dİnır iz moor NAYsır den lanç",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'nice' kısa sıfatı '-r' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This dinner is the nicest dinner.",
      pron: "dis Dİnır iz dı NAYsıst Dİnır",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak öğle yemeğiyle kıyaslama yapmaz, en güzel akşam yemeğini bildirir."
    },
    {
      en: "This dinner is nice than lunch.",
      pron: "dis Dİnır iz nays den lanç",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki öğün kıyaslanırken sıfat '-r' ('nicer') almalıdır."
    },
    {
      en: "This dinner is nicer then lunch.",
      pron: "dis Dİnır iz NAYsır den lanç",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    },
    {
      en: "This dinner is nicer than lunch.",
      pron: "dis Dİnır iz NAYsır den lanç",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "Sonu 'e' ile biten tek heceli sıfatlarda karşılaştırma 'sıfat-r + than' (nicer than) kalıbıyla kurulur.",
  expEN: "For short adjectives ending in 'e', form the comparative with 'adjective-r + than' (nicer than).",
  expUA: "У коротких прикметниках на 'e' вищий ступінь утворюється за формулою 'прикметник-r + than' (nicer than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "'-y' ile Biten Sıfat En Üstünlük (the -iest)",
  tr: "Erkek kardeşim en komik arkadaştır.",
  ua: "Мій брат — найсмішні́ший друг.",
  uaPron: "miy brat — naysmişNİşıy druh",
  correctIndex: 1,
  options: [
    {
      en: "My brother is funniest friend.",
      pron: "may BRAdır iz FAniıst frend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) sıfatların önünde mutlaka 'the' tanımlığı ('the funniest') bulunmalıdır."
    },
    {
      en: "My brother is the funniest friend.",
      pron: "may BRAdır iz dı FAniıst frend",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "My brother is the most funniest friend.",
      pron: "may BRAdır iz dı moust FAniıst frend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-iest' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "My brother is funnier than my sister.",
      pron: "may BRAdır iz FAniır den may SİStır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en komik arkadaşı değil, iki kişinin kıyaslamasını bildirir."
    },
    {
      en: "My brother is the funnyest friend.",
      pron: "may BRAdır iz dı FAniıst frend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: Ünsüz + 'y' ile biten sıfatlarda 'y' düşer ve '-iest' eklenir ('the funniest')."
    }
  ],
  expTR: "Ünsüz + 'y' ile biten sıfatların en üstünlük halinde 'y' düşer ve 'the + sıfat-iest' (the funniest) kullanılır.",
  expEN: "For adjectives ending in a consonant + 'y', drop the 'y' and use 'the + -iest' (the funniest).",
  expUA: "У прикметниках на приголосну + 'y' літера 'y' замінюється на '-iest': 'the funniest'."
},
{
  level: "A1",
  sentenceType: "EQUAL_ADVERB",
  category: "Eşitlik Kıyaslaması (as + sıfat + as)",
  tr: "Ben senin kadar açım.",
  ua: "Я таки́й же голо́дний, як і ти.",
  uaPron: "ya taKIY je hoLODnıy, yak i tı",
  correctIndex: 3,
  options: [
    {
      en: "I am as hungrier as you.",
      pron: "ay em ez HANGgriır ez yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-ier' almış sıfat ('hungrier') konmaz; yalın hal ('hungry') gerekir."
    },
    {
      en: "I am hungrier than you.",
      pron: "ay em HANGgriır den yuu",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha aç olduğunu bildirir."
    },
    {
      en: "I am as hungry than you.",
      pron: "ay em ez HANGgri den yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "I am as hungry as you.",
      pron: "ay em ez HANGgri ez yuu",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "I am as more hungry as you.",
      pron: "ay em ez moor HANGgri ez yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    }
  ],
  expTR: "Eşitlik bildirirken 'as + yalın sıfat + as' (as hungry as) kalıbı kullanılır; araya '-ier' veya 'more' eklenmez.",
  expEN: "Use 'as + base adjective + as' (as hungry as) for equality; never insert '-ier' or 'more'.",
  expUA: "Для вираження рівності вживається 'as + початковий прикметник + as' (as hungry as) без '-ier' або 'more'."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Zarf Karşılaştırması (early → earlier than)",
  tr: "Ben senden daha erken uyanırım.",
  ua: "Я прокида́юся рані́ше за те́бе.",
  uaPron: "ya prokıDAyusya raNİşe za TEbe",
  correctIndex: 0,
  options: [
    {
      en: "I wake up earlier than you.",
      pron: "ay veyk ap ÖRliır den yuu",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "I wake up more earlier than you.",
      pron: "ay veyk ap moor ÖRliır den yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'early' kelimesi '-ier' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "I wake up earlyer than you.",
      pron: "ay veyk ap ÖRliır den yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: '-y' ile biten kelimelerde 'y' düşer ve '-ier' eklenir ('earlier')."
    },
    {
      en: "I wake up the earliest in my home.",
      pron: "ay veyk ap di ÖRliıst in may houm",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak seninle kıyaslama yapmaz, evde en erken uyanan kişiyi bildirir."
    },
    {
      en: "I wake up earlier then you.",
      pron: "ay veyk ap ÖRliır den yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "'Early' hem sıfat hem zarf olarak '-y' düşürülüp '-ier' eklenerek karşılaştırılır: 'earlier than'.",
  expEN: "'Early' forms its comparative by dropping 'y' and adding '-ier': 'earlier than'.",
  expUA: "Слово 'early' утворює вищий ступінь заміною 'y' на '-ier': 'earlier than'."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Hastane en yakın yerdir.",
  ua: "Ліка́рня — найбли́жче мі́сце.",
  uaPron: "liKARnya — nayBLIJçe MİStse",
  correctIndex: 2,
  options: [
    {
      en: "The hospital is nearest place.",
      pron: "dı HAspıtıl iz NİIrıst pleys",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the nearest') bulunmalıdır."
    },
    {
      en: "The hospital is the most nearest place.",
      pron: "dı HAspıtıl iz dı moust NİIrıst pleys",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı varken önüne tekrar 'most' getirilmez."
    },
    {
      en: "The hospital is the nearest place.",
      pron: "dı HAspıtıl iz dı NİIrıst pleys",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "The hospital is nearer than the store.",
      pron: "dı HAspıtıl iz NİIrır den dı stoor",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en yakın yeri değil, mağazayla kıyaslamayı bildirir."
    },
    {
      en: "The hospital is the nearer place.",
      pron: "dı HAspıtıl iz dı NİIrır pleys",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en yakın' anlamı için '-er' değil '-est' takısı ('the nearest') kullanılmalıdır."
    }
  ],
  expTR: "Kısa sıfatlarla en üstünlük bildirirken 'the + sıfat-est' (the nearest) kalıbı kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the nearest) for short superlative adjectives; always include 'the'.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the nearest); артикль 'the' не опускається."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Sıfat Karşılaştırması (bad → worse than)",
  tr: "Benim kahvaltım senin kahvaltından daha kötüdür.",
  ua: "Мій сніда́нок гі́рший за твій сніда́нок.",
  uaPron: "miy sniDAnok HİRşıy za tviy sniDAnok",
  correctIndex: 2,
  options: [
    {
      en: "My breakfast is badder than your breakfast.",
      pron: "may BREKfıst iz BEdır den yor BREKfıst",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' düzensiz bir sıfattır; '-er' alarak 'badder' olmaz, 'worse' olur."
    },
    {
      en: "My breakfast is more bad than your breakfast.",
      pron: "may BREKfıst iz moor bed den yor BREKfıst",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' sıfatı 'more bad' biçiminde değil 'worse' olarak çekimlenir."
    },
    {
      en: "My breakfast is worse than your breakfast.",
      pron: "may BREKfıst iz vörs den yor BREKfıst",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "My breakfast is the worst food.",
      pron: "may BREKfıst iz dı vörst fuud",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki kahvaltıyı kıyaslamaz, en kötü yiyeceği bildirir."
    },
    {
      en: "My breakfast is more worse than your breakfast.",
      pron: "may BREKfıst iz moor vörs den yor BREKfıst",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'worse' zaten karşılaştırma bildirdiği için önüne ayrıca 'more' getirilmez."
    }
  ],
  expTR: "'Bad' düzensiz bir sıfattır; iki şeyi kıyaslarken 'worse than', en üstünlük bildirirken 'the worst' kullanılır.",
  expEN: "'Bad' is irregular; use 'worse than' for comparisons and 'the worst' for superlatives.",
  expUA: "'Bad' — виняток; для порівняння вживається 'worse than', а для найвищого ступеня — 'the worst'."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Zarf En Üstünlük (late → the latest)",
  tr: "O, her gün en geç uyur.",
  ua: "Він спить найпізні́ше щодня́.",
  uaPron: "vin spit naypizNİşe şçoDNYA",
  correctIndex: 4,
  options: [
    {
      en: "He sleeps latest every day.",
      pron: "hii sliipts LEYtıst EVri dey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) yapının önünde mutlaka 'the' tanımlığı ('the latest') bulunmalıdır."
    },
    {
      en: "He sleeps the most latest every day.",
      pron: "hii sliipts dı moust LEYtıst EVri dey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-st' takısı almış zarfın önüne tekrar 'most' getirilmez."
    },
    {
      en: "He sleeps later than me every day.",
      pron: "hii sliipts LEYtır den mii EVri dey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en geç uyuduğunu değil, benimle kıyaslamasını bildirir."
    },
    {
      en: "He sleeps the later every day.",
      pron: "hii sliipts dı LEYtır EVri dey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en geç' anlamı için '-r' değil '-st' takısı ('the latest') kullanılmalıdır."
    },
    {
      en: "He sleeps the latest every day.",
      pron: "hii sliipts dı LEYtıst EVri dey",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    }
  ],
  expTR: "Sonu 'e' ile biten kısa 'late' zarfı en üstünlük bildirirken 'the latest' şeklinde kullanılır.",
  expEN: "For the short adverb 'late' ending in 'e', the superlative form is 'the latest'.",
  expUA: "Короткий прислівник 'late' на 'e' у найвищому ступені має форму 'the latest'."
},
{
  level: "A1",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Onlar bizim kadar iyi çalışırlar.",
  ua: "Вони́ працю́ють так са́мо до́бре, як ми.",
  uaPron: "voNI praTSUyut tak SAmo DObre, yak mı",
  correctIndex: 0,
  options: [
    {
      en: "They work as well as us.",
      pron: "dey vörk ez vel ez as",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "They work as good as us.",
      pron: "dey vörk ez gud ez as",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'good' sıfattır; 'work' fiilini nitelemek için zarf olan 'well' ('as well as') gerekir."
    },
    {
      en: "They work as better as us.",
      pron: "dey vörk ez BEtır ez as",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına karşılaştırma hali ('better') konmaz; yalın zarf ('well') kullanılır."
    },
    {
      en: "They work better than us.",
      pron: "dey vörk BEtır den as",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, bizden daha iyi çalıştıklarını bildirir."
    },
    {
      en: "They work as well than us.",
      pron: "dey vörk ez vel den as",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    }
  ],
  expTR: "Bir eylemin ('work') eşit kalitede yapıldığını anlatırken sıfat ('good') değil zarf ('well') kullanılır: 'as well as'.",
  expEN: "Use the adverb 'well' (not the adjective 'good') to compare an action equally: 'as well as'.",
  expUA: "Для порівняння дії на рівних замість прикметника 'good' вживається прислівник 'well': 'as well as'."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Zarf Karşılaştırması (far → farther than)",
  tr: "O, senden daha uzağa yürür.",
  ua: "Він і́де да́лі за те́бе.",
  uaPron: "vin İde DAli za TEbe",
  correctIndex: 3,
  options: [
    {
      en: "He walks farer than you.",
      pron: "hii vooks FAArır den yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Zarf Hatası: 'far' düzensizdir; 'farer' değil 'farther' şeklinde çekimlenir."
    },
    {
      en: "He walks more far than you.",
      pron: "hii vooks moor faar den yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Zarf Hatası: 'far' kelimesinin karşılaştırma hali 'more far' değil 'farther' olur."
    },
    {
      en: "He walks the farthest of all.",
      pron: "hii vooks dı FAARdıst ov ool",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak seninle kıyaslama yapmaz, en uzağa yürüyen kişiyi bildirir."
    },
    {
      en: "He walks farther than you.",
      pron: "hii vooks FAArdır den yuu",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "He walks farther then you.",
      pron: "hii vooks FAArdır den yuu",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "'Far' mesafe anlamında düzensizdir; karşılaştırma hali 'farther than', en üstünlük hali 'the farthest' şeklindedir.",
  expEN: "'Far' is irregular for distance; its comparative is 'farther than' and its superlative is 'the farthest'.",
  expUA: "'Far' для відстані є винятком: вищий ступінь — 'farther than', найвищий — 'the farthest'."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Uzun Sıfat En Üstünlük (the most + sıfat)",
  tr: "Bu en faydalı kitaptır.",
  ua: "Це найкори́сніша кни́га.",
  uaPron: "tse naykoRİsnişa KNIha",
  correctIndex: 1,
  options: [
    {
      en: "This is most useful book.",
      pron: "dis iz moust YUUSfıl buk",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most useful') bulunmalıdır."
    },
    {
      en: "This is the most useful book.",
      pron: "dis iz dı moust YUUSfıl buk",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This is the usefulest book.",
      pron: "dis iz dı YUUSfılıst buk",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'useful' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most useful' olarak kullanılır."
    },
    {
      en: "This is more useful than that book.",
      pron: "dis iz moor YUUSfıl den det buk",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en faydalı kitabı değil, iki kitabın kıyaslamasını bildirir."
    },
    {
      en: "This is the more useful book.",
      pron: "dis iz dı moor YUUSfıl buk",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: En üstünlük anlamı için 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Çok heceli sıfatlarda en üstünlük derecesi her zaman 'the most + sıfat' (the most useful) kalıbıyla kurulur.",
  expEN: "For multi-syllable adjectives, always form the superlative with 'the most + adjective' (the most useful).",
  expUA: "Для багатоскладових прикметників найвищий ступінь утворюється за допомогою 'the most + прикметник' (the most useful)."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Babam arkadaşımdan daha zengindir.",
  ua: "Мій та́то бага́тший за мого́ дру́га.",
  uaPron: "miy TAto baHATşıy za moHO DRUha",
  correctIndex: 1,
  options: [
    {
      en: "My father is more richer than my friend.",
      pron: "may FAdır iz moor Rİçır den may frend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'rich' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "My father is richer than my friend.",
      pron: "may FAdır iz Rİçır den may frend",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "My father is the richest man.",
      pron: "may FAdır iz dı Rİçıst men",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak arkadaşımla kıyaslama yapmaz, en zengin kişiyi bildirir."
    },
    {
      en: "My father is rich than my friend.",
      pron: "may FAdır iz riç den may frend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki kişi kıyaslanırken sıfat '-er' ('richer') almalıdır."
    },
    {
      en: "My father is richer then my friend.",
      pron: "may FAdır iz Rİçır den may frend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Tek heceli sıfatlarla iki kişiyi kıyaslarken 'sıfat-er + than' (richer than) kalıbı kullanılır.",
  expEN: "Use 'adjective-er + than' (richer than) to compare two people with short adjectives.",
  expUA: "Для порівняння двох людей з короткими прикметниками вживається 'прикметник-er + than' (richer than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu akşam en serin akşamdır.",
  ua: "Цей ве́чір — найпрохоло́дніший ве́чір.",
  uaPron: "tsey VEçir — nayprohoLODnişıy VEçir",
  correctIndex: 3,
  options: [
    {
      en: "This evening is coolest evening.",
      pron: "dis İİVning iz KUULıst İİVning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) sıfatların önünde mutlaka 'the' tanımlığı ('the coolest') bulunmalıdır."
    },
    {
      en: "This evening is the most coolest evening.",
      pron: "dis İİVning iz dı moust KUULıst İİVning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "This evening is cooler than yesterday.",
      pron: "dis İİVning iz KUULır den YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en serin akşamı değil, dün ile bugünün kıyaslamasını bildirir."
    },
    {
      en: "This evening is the coolest evening.",
      pron: "dis İİVning iz dı KUULıst İİVning",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This evening is the cooler evening.",
      pron: "dis İİVning iz dı KUULır İİVning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en serin' anlamı için '-er' değil '-est' takısı ('the coolest') kullanılmalıdır."
    }
  ],
  expTR: "Kısa sıfatlarda en üstünlük bildirirken 'the + sıfat-est' (the coolest) kalıbı kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the coolest) for short superlative adjectives; always include 'the'.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the coolest); артикль 'the' не опускається."
},
{
  level: "A1",
  sentenceType: "EQUAL_ADVERB",
  category: "Eşitlik Kıyaslaması (as + sıfat + as)",
  tr: "Kedi benim kadar tembeldir.",
  ua: "Кіт таки́й же ліни́вий, як і я.",
  uaPron: "kit taKIY je liNIvıy, yak i ya",
  correctIndex: 4,
  options: [
    {
      en: "The cat is as lazier as me.",
      pron: "dı ket iz ez LEYziır ez mii",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-ier' almış sıfat ('lazier') konmaz; yalın hal ('lazy') gerekir."
    },
    {
      en: "The cat is lazier than me.",
      pron: "dı ket iz LEYziır den mii",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha tembel olduğunu bildirir."
    },
    {
      en: "The cat is as lazy than me.",
      pron: "dı ket iz ez LEYzi den mii",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "The cat is as more lazy as me.",
      pron: "dı ket iz ez moor LEYzi ez mii",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    },
    {
      en: "The cat is as lazy as me.",
      pron: "dı ket iz ez LEYzi ez mii",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    }
  ],
  expTR: "Eşitlik bildirirken 'as + yalın sıfat + as' (as lazy as) kalıbı kullanılır; araya '-ier' veya 'more' eklenmez.",
  expEN: "Use 'as + base adjective + as' (as lazy as) for equality; never insert '-ier' or 'more'.",
  expUA: "Для вираження рівності вживається 'as + початковий прикметник + as' (as lazy as) без '-ier' або 'more'."
},
{
  level: "A1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -r than)",
  tr: "Bu mağaza şu mağazadan daha büyüktür.",
  ua: "Цей магази́н бі́льший за той магази́н.",
  uaPron: "tsey mahaZIN BİLşıy za toy mahaZIN",
  correctIndex: 0,
  options: [
    {
      en: "This store is larger than that store.",
      pron: "dis stoor iz LAARcır den det stoor",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This store is more larger than that store.",
      pron: "dis stoor iz moor LAARcır den det stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'large' kısa sıfatı '-r' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This store is the largest store.",
      pron: "dis stoor iz dı LAARcıst stoor",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki mağazayı kıyaslamaz, en büyük mağazayı bildirir."
    },
    {
      en: "This store is large than that store.",
      pron: "dis stoor iz laarc den det stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki mağaza kıyaslanırken sıfat '-r' ('larger') almalıdır."
    },
    {
      en: "This store is larger then that store.",
      pron: "dis stoor iz LAARcır den det stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Sonu 'e' ile biten tek heceli sıfatlarda karşılaştırma 'sıfat-r + than' (larger than) kalıbıyla kurulur.",
  expEN: "For short adjectives ending in 'e', form the comparative with 'adjective-r + than' (larger than).",
  expUA: "У коротких прикметниках на 'e' вищий ступінь утворюється за формулою 'прикметник-r + than' (larger than)."
},
{
  level: "A1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -st)",
  tr: "Bu park en güvenli yerdir.",
  ua: "Цей парк — найбезпе́чніше мі́сце.",
  uaPron: "tsey park — naybezPEÇnişe MİStse",
  correctIndex: 2,
  options: [
    {
      en: "This park is safest place.",
      pron: "dis paark iz SEYfıst pleys",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the safest') bulunmalıdır."
    },
    {
      en: "This park is the most safest place.",
      pron: "dis paark iz dı moust SEYfıst pleys",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-st' takısı varken önüne tekrar 'most' getirilmez."
    },
    {
      en: "This park is the safest place.",
      pron: "dis paark iz dı SEYfıst pleys",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This park is safer than the street.",
      pron: "dis paark iz SEYfır den dı striit",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en güvenli yeri değil, caddeyle kıyaslamayı bildirir."
    },
    {
      en: "This park is the safer place.",
      pron: "dis paark iz dı SEYfır pleys",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en güvenli' anlamı için '-r' değil '-st' takısı ('the safest') kullanılmalıdır."
    }
  ],
  expTR: "Sonu 'e' ile biten kısa sıfatlarda en üstünlük bildirirken 'the + sıfat-st' (the safest) kullanılır.",
  expEN: "For short adjectives ending in 'e', use 'the + adjective-st' (the safest) for the superlative.",
  expUA: "У коротких прикметниках на 'e' для найвищого ступеня вживається 'the + прикметник-st' (the safest)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Bu otel küçük apartmandan daha pahalıdır.",
  ua: "Цей готе́ль доро́жчий за мале́ньку кварти́ру.",
  uaPron: "tsey hoTEL doROJçıy za maLENku kvarTIru",
  correctIndex: 2,
  options: [
    {
      en: "This hotel is expensiver than the small apartment.",
      pron: "dis houTEL iz iksPENsivır den dı smool ıPAARTmınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'expensive' çok heceli uzun bir sıfattır; sonuna '-er' takısı almaz, önüne 'more' getirilir."
    },
    {
      en: "This hotel is the most expensive hotel in the city.",
      pron: "dis houTEL iz dı moust iksPENsiv houTEL in dı Sİti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki yeri kıyaslamaz, şehirdeki en pahalı oteli bildirir."
    },
    {
      en: "This hotel is more expensive than the small apartment.",
      pron: "dis houTEL iz moor iksPENsiv den dı smool ıPAARTmınt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This hotel is more expensiver than the small apartment.",
      pron: "dis houTEL iz moor iksPENsivır den dı smool ıPAARTmınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "This hotel is more expensive then the small apartment.",
      pron: "dis houTEL iz moor iksPENsiv den dı smool ıPAARTmınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki nesneyi veya yeri kıyaslarken 'more + sıfat + than' (more expensive than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more expensive than) to compare two things or places with long adjectives.",
  expUA: "Для порівняння двох речей чи місць з довгими прикметниками вживається 'more + прикметник + than' (more expensive than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the most + sıfat)",
  tr: "Alışveriş merkezindeki en rahat ceket hangisidir?",
  ua: "Яка́ ку́ртка найзручні́ша в торго́вому це́нтрі?",
  uaPron: "yaKA KURtka nayzruçNİşa v torHOvomu TSENtri",
  correctIndex: 0,
  options: [
    {
      en: "Which is the most comfortable jacket in the shopping mall?",
      pron: "viç iz dı moust KAMfırtıbıl CEkıt in dı ŞAping mool",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is most comfortable jacket in the shopping mall?",
      pron: "viç iz moust KAMfırtıbıl CEkıt in dı ŞAping mool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) yapılarda 'most' kelimesinin önünde mutlaka 'the' bulunmalıdır."
    },
    {
      en: "Which is the comfortablest jacket in the shopping mall?",
      pron: "viç iz dı KAMfırtıbılıst CEkıt in dı ŞAping mool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'comfortable' uzun bir sıfattır; '-est' almaz, 'the most comfortable' şeklinde kurulur."
    },
    {
      en: "Is this jacket more comfortable than that jacket?",
      pron: "iz dis CEkıt moor KAMfırtıbıl den det CEkıt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak tüm ceketler arasından en rahat olanı değil, iki ceketin kıyasını sorar."
    },
    {
      en: "Which is the more comfortable jacket in the shopping mall?",
      pron: "viç iz dı moor KAMfırtıbıl CEkıt in dı ŞAping mool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Uzun sıfatlarla bir yerdeki en üstün seçeneği sorarken 'Which is + the most + sıfat' kalıbı kullanılır.",
  expEN: "Use 'Which is + the most + adjective' to ask for the superlative option with long adjectives.",
  expUA: "Щоб запитати про найвищий ступінь з довгим прикметником, вживається 'Which is + the most + прикметник'."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Oda arkadaşım amcam kadar dikkatli araba kullanır.",
  ua: "Мій сусі́д по кімна́ті води́ть маши́ну так са́мо обере́жно, як мій дя́дько.",
  uaPron: "miy suSİD po kimNAti VOdit maŞInu tak SAmo obeREJno, yak miy DYADko",
  correctIndex: 4,
  options: [
    {
      en: "My roommate drives as careful as my uncle.",
      pron: "may RUUMmeyt drayvz ez KEIRful ez may ANkıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: 'drives' fiilini nitelemek için sıfat ('careful') değil zarf ('carefully') kullanılmalıdır."
    },
    {
      en: "My roommate drives as more carefully as my uncle.",
      pron: "may RUUMmeyt drayvz ez moor KEIRfuli ez may ANkıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; yalın zarf ('carefully') gerekir."
    },
    {
      en: "My roommate drives more carefully than my uncle.",
      pron: "may RUUMmeyt drayvz moor KEIRfuli den may ANkıl",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha dikkatli araba kullandığını bildirir."
    },
    {
      en: "My roommate drives as carefully than my uncle.",
      pron: "may RUUMmeyt drayvz ez KEIRfuli den may ANkıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "My roommate drives as carefully as my uncle.",
      pron: "may RUUMmeyt drayvz ez KEIRfuli ez may ANkıl",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    }
  ],
  expTR: "Bir eylemin ('drives') aynı dikkatte yapıldığını anlatırken 'as + zarf + as' (as carefully as) kalıbı kullanılır.",
  expEN: "Use 'as + adverb + as' (as carefully as) to express equal performance of an action.",
  expUA: "Щоб виразити однакову дію, вживається 'as + прислівник + as' (as carefully as)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Sıfat Karşılaştırması (good → better than)",
  tr: "Bu hafta sonu hava geçen hafta sonundan daha iyidir.",
  ua: "Пого́да на ці вихідні́ кра́ща, ніж на мину́лі вихідні́.",
  uaPron: "poHOda na tsi vıhidNİ KRAşça, nij na mıNUli vıhidNİ",
  correctIndex: 1,
  options: [
    {
      en: "The weather this weekend is gooder than last weekend.",
      pron: "dı VEdır dis Vİİkend iz GUdır den last Vİİkend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'good' düzensizdir; '-er' alarak 'gooder' olmaz, karşılaştırma hali 'better' olur."
    },
    {
      en: "The weather this weekend is better than last weekend.",
      pron: "dı VEdır dis Vİİkend iz BEtır den last Vİİkend",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The weather this weekend is more better than last weekend.",
      pron: "dı VEdır dis Vİİkend iz moor BEtır den last Vİİkend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'better' zaten karşılaştırma bildirdiği için önüne tekrar 'more' eklenmez."
    },
    {
      en: "This weekend has the best weather of the year.",
      pron: "dis Vİİkend hez dı best VEdır ov dı yiır",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki hafta sonunu kıyaslamaz, yılın en iyi havasını bildirir."
    },
    {
      en: "The weather this weekend is more good than last weekend.",
      pron: "dı VEdır dis Vİİkend iz moor gud den last Vİİkend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'good' sıfatı 'more good' biçiminde değil 'better' olarak çekimlenir."
    }
  ],
  expTR: "'Good' düzensiz bir sıfattır; iki hafta sonunu kıyaslarken 'better than' kalıbı kullanılır.",
  expEN: "'Good' is irregular; use 'better than' when comparing two things.",
  expUA: "'Good' — виняток; для порівняння двох речей вживається 'better than'."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "'-y' ile Biten Sıfat En Üstünlük (the -iest)",
  tr: "Benim bavulum havaalanındaki en ağır bavuldur.",
  ua: "Моя́ валі́за — найва́жча валі́за в аеропорту́.",
  uaPron: "moYA vaLİza — nayVAJça vaLİza v aeroPORtu",
  correctIndex: 3,
  options: [
    {
      en: "My suitcase is heaviest suitcase at the airport.",
      pron: "may SUUTkeys iz HEviıst SUUTkeys et dı EERport",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the heaviest') bulunmalıdır."
    },
    {
      en: "My suitcase is the most heaviest suitcase at the airport.",
      pron: "may SUUTkeys iz dı moust HEviıst SUUTkeys et dı EERport",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-iest' takısı varken önüne tekrar 'most' getirilmez."
    },
    {
      en: "My suitcase is heavier than your bag.",
      pron: "may SUUTkeys iz HEviır den yor beg",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en ağır bavulu değil, çantanla kıyaslamayı bildirir."
    },
    {
      en: "My suitcase is the heaviest suitcase at the airport.",
      pron: "may SUUTkeys iz dı HEviıst SUUTkeys et dı EERport",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "My suitcase is the heavyest suitcase at the airport.",
      pron: "may SUUTkeys iz dı HEviıst SUUTkeys et dı EERport",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: Ünsüz + 'y' ile biten sıfatlarda 'y' düşer ve '-iest' eklenir ('the heaviest')."
    }
  ],
  expTR: "Ünsüz + 'y' ile biten sıfatların en üstünlük halinde 'y' düşer ve 'the + sıfat-iest' (the heaviest) kullanılır.",
  expEN: "For adjectives ending in a consonant + 'y', drop the 'y' and use 'the + -iest' (the heaviest).",
  expUA: "У прикметниках на приголосну + 'y' літера 'y' замінюється на '-iest': 'the heaviest'."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Bu restoran şu kafeden daha popülerdir.",
  ua: "Цей рестора́н популя́рніший за те кафе́.",
  uaPron: "tsey restoRAN popuLYARnişıy za te kaFE",
  correctIndex: 3,
  options: [
    {
      en: "This restaurant is popularer than that cafe.",
      pron: "dis REStırant iz PApyulırır den det kaFEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'popular' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "This restaurant is the most popular place in the city.",
      pron: "dis REStırant iz dı moust PApyulır pleys in dı Sİti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki yeri kıyaslamaz, şehirdeki en popüler yeri bildirir."
    },
    {
      en: "This restaurant is more popularer than that cafe.",
      pron: "dis REStırant iz moor PApyulırır den det kaFEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "This restaurant is more popular than that cafe.",
      pron: "dis REStırant iz moor PApyulır den det kaFEY",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This restaurant is more popular then that cafe.",
      pron: "dis REStırant iz moor PApyulır den det kaFEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki yeri kıyaslarken 'more + sıfat + than' (more popular than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more popular than) to compare two places with long adjectives.",
  expUA: "Для порівняння двох місць з довгими прикметниками вживається 'more + прикметник + than' (more popular than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Uzun Sıfat En Üstünlük (the most + sıfat)",
  tr: "Bu sınav en zor testti.",
  ua: "Цей і́спит був найскладні́шим те́стом.",
  uaPron: "tsey İSpıt buv nayskladNİşım TEStom",
  correctIndex: 1,
  options: [
    {
      en: "This exam was most difficult test.",
      pron: "dis igZEM vaz moust Dİfıkılt test",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most difficult') bulunmalıdır."
    },
    {
      en: "This exam was the most difficult test.",
      pron: "dis igZEM vaz dı moust Dİfıkılt test",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This exam was the difficultest test.",
      pron: "dis igZEM vaz dı Dİfıkıltıst test",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'difficult' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most difficult' olarak kurulur."
    },
    {
      en: "This exam was more difficult than the homework.",
      pron: "dis igZEM vaz moor Dİfıkılt den dı HOUMvörk",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en zor testi değil, ödevle yapılan kıyaslamayı bildirir."
    },
    {
      en: "This exam was the more difficult test.",
      pron: "dis igZEM vaz dı moor Dİfıkılt test",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: En üstünlük anlamı için 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Çok heceli sıfatlarda en üstünlük derecesi her zaman 'the most + sıfat' (the most difficult) kalıbıyla kurulur.",
  expEN: "For multi-syllable adjectives, form the superlative with 'the most + adjective' (the most difficult).",
  expUA: "Для багатоскладових прикметників найвищий ступінь утворюється за допомогою 'the most + прикметник' (the most difficult)."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Kuzenim oyunu erkek kardeşim kadar iyi oynuyor.",
  ua: "Мій кузе́н гра́є в гру так са́мо до́бре, як мій брат.",
  uaPron: "miy kuZEN HRAye v hru tak SAmo DObre, yak miy brat",
  correctIndex: 4,
  options: [
    {
      en: "My cousin plays the game as good as my brother.",
      pron: "may KAzın pleyz dı geym ez gud ez may BRAdır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'good' sıfattır; 'plays' fiilini nitelemek için zarf olan 'well' ('as well as') kullanılmalıdır."
    },
    {
      en: "My cousin plays the game as better as my brother.",
      pron: "may KAzın pleyz dı geym ez BEtır ez may BRAdır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına karşılaştırma hali ('better') konmaz; yalın zarf ('well') gerekir."
    },
    {
      en: "My cousin plays the game better than my brother.",
      pron: "may KAzın pleyz dı geym BEtır den may BRAdır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha iyi oynadığını bildirir."
    },
    {
      en: "My cousin plays the game as well than my brother.",
      pron: "may KAzın pleyz dı geym ez vel den may BRAdır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "My cousin plays the game as well as my brother.",
      pron: "may KAzın pleyz dı geym ez vel ez may BRAdır",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    }
  ],
  expTR: "Bir eylemin ('plays') eşit kalitede yapıldığını anlatırken sıfat ('good') değil zarf ('well') kullanılır: 'as well as'.",
  expEN: "Use the adverb 'well' instead of the adjective 'good' when comparing an action equally: 'as well as'.",
  expUA: "Для порівняння дії на рівних замість прикметника 'good' вживається прислівник 'well': 'as well as'."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Sıfat Karşılaştırması (bad → worse than)",
  tr: "Bugünkü yağmur dünkü yağmurdan daha kötüdür.",
  ua: "Дощ сього́дні гі́рший, ніж дощ учо́ра.",
  uaPron: "doşç syoHODni HİRşıy, nij doşç uÇOra",
  correctIndex: 0,
  options: [
    {
      en: "The rain today is worse than the rain yesterday.",
      pron: "dı reyn tıDEY iz vörs den dı reyn YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The rain today is badder than the rain yesterday.",
      pron: "dı reyn tıDEY iz BEdır den dı reyn YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' düzensiz bir sıfattır; '-er' alarak 'badder' olmaz, 'worse' olur."
    },
    {
      en: "The rain today is more worse than the rain yesterday.",
      pron: "dı reyn tıDEY iz moor vörs den dı reyn YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'worse' zaten karşılaştırma bildirdiği için önüne tekrar 'more' eklenmez."
    },
    {
      en: "Yesterday was the worst day for rain.",
      pron: "YEStırdey vaz dı vörst dey for reyn",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki günü kıyaslamaz, en kötü yağmurlu günü bildirir."
    },
    {
      en: "The rain today is more bad than the rain yesterday.",
      pron: "dı reyn tıDEY iz moor bed den dı reyn YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' sıfatı 'more bad' biçiminde değil 'worse' olarak çekimlenir."
    }
  ],
  expTR: "'Bad' düzensiz bir sıfattır; iki durumu kıyaslarken 'worse than', en üstünlük bildirirken 'the worst' kullanılır.",
  expEN: "'Bad' is irregular; use 'worse than' for comparisons and 'the worst' for superlatives.",
  expUA: "'Bad' — виняток; для порівняння вживається 'worse than', а для найвищого ступеня — 'the worst'."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Uzun Sıfat En Üstünlük (the most + sıfat)",
  tr: "Bu, tatilin en ilginç filmiydi.",
  ua: "Це був найцікаві́ший фільм відпу́стки.",
  uaPron: "tse buv naytsikaVİşıy film vidPUstkı",
  correctIndex: 2,
  options: [
    {
      en: "That was most interesting movie of the vacation.",
      pron: "det vaz moust İNtrısting MUUvi ov dı veyKEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most interesting') bulunmalıdır."
    },
    {
      en: "That was the interestingest movie of the vacation.",
      pron: "det vaz di İNtrıstingıst MUUvi ov dı veyKEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'interesting' uzun bir sıfattır; '-est' takısı almaz, 'the most interesting' şeklinde kullanılır."
    },
    {
      en: "That was the most interesting movie of the vacation.",
      pron: "det vaz dı moust İNtrısting MUUvi ov dı veyKEYşın",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "That movie was more interesting than the book.",
      pron: "det MUUvi vaz moor İNtrısting den dı buk",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak tatilin en ilginç filmini değil, kitapla kıyaslamasını bildirir."
    },
    {
      en: "That was the more interesting movie of the vacation.",
      pron: "det vaz dı moor İNtrısting MUUvi ov dı veyKEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: En üstünlük anlamı için 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Uzun sıfatlarla bir grup içindeki en üstün deneyimi anlatırken 'the most + sıfat' (the most interesting) kullanılır.",
  expEN: "Use 'the most + adjective' (the most interesting) with long adjectives to describe the top experience in a group.",
  expUA: "Для опису найкращого досвіду в групі з довгими прикметниками вживається 'the most + прикметник' (the most interesting)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "'-y' ile Biten Sıfat Karşılaştırması (Comparative -ier than)",
  tr: "Süpermarket tatilde bakkaldan daha kalabalıktır.",
  ua: "Суперма́ркет у свя́то лю́дніший за продукти́вний магази́н.",
  uaPron: "superMARket u SVYAto LYUDnişıy za produkTIVnıy mahaZIN",
  correctIndex: 1,
  options: [
    {
      en: "The supermarket is more busier than the grocery store on a holiday.",
      pron: "dı SUUpırmarkıt iz moor Bİziır den dı GROUsıri stoor on ı HAlıdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'busy' sıfatı '-ier' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "The supermarket is busier than the grocery store on a holiday.",
      pron: "dı SUUpırmarkıt iz Bİziır den dı GROUsıri stoor on ı HAlıdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The supermarket is the busiest store in the city.",
      pron: "dı SUUpırmarkıt iz dı Bİziıst stoor in dı Sİti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki mağazayı kıyaslamaz, şehirdeki en kalabalık mağazayı bildirir."
    },
    {
      en: "The supermarket is busyier than the grocery store on a holiday.",
      pron: "dı SUUpırmarkıt iz Bİziır den dı GROUsıri stoor on ı HAlıdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: Ünsüz + 'y' ile biten sıfatlarda 'y' düşer ve '-ier' eklenir ('busier')."
    },
    {
      en: "The supermarket is busier then the grocery store on a holiday.",
      pron: "dı SUUpırmarkıt iz Bİziır den dı GROUsıri stoor on ı HAlıdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Ünsüz + 'y' ile biten sıfatlarda iki yeri kıyaslarken 'y' düşer ve '-ier + than' (busier than) kullanılır.",
  expEN: "For adjectives ending in a consonant + 'y', drop the 'y' and add '-ier + than' (busier than).",
  expUA: "У прикметниках на приголосну + 'y' літера 'y' замінюється на '-ier + than' (busier than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Metro şehirdeki en hızlı yoldur.",
  ua: "Метро́ — найшви́дший шлях у мі́сті.",
  uaPron: "metRO — nayŞVIDşıy şlyah u MİSti",
  correctIndex: 4,
  options: [
    {
      en: "The subway is fastest way in the city.",
      pron: "dı SABvey iz FAStıst vey in dı Sİti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the fastest') bulunmalıdır."
    },
    {
      en: "The subway is the most fastest way in the city.",
      pron: "dı SABvey iz dı moust FAStıst vey in dı Sİti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "The subway is faster than the bus in the city.",
      pron: "dı SABvey iz FAStır den dı bas in dı Sİti",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en hızlı yolu değil, otobüsle kıyaslamayı bildirir."
    },
    {
      en: "The subway is the faster way in the city.",
      pron: "dı SABvey iz dı FAStır vey in dı Sİti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en hızlı' anlamı için '-er' değil '-est' takısı ('the fastest') kullanılmalıdır."
    },
    {
      en: "The subway is the fastest way in the city.",
      pron: "dı SABvey iz dı FAStıst vey in dı Sİti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    }
  ],
  expTR: "Kısa sıfatlarla en üstünlük bildirirken 'the + sıfat-est' (the fastest) kalıbı kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the fastest) for short superlative adjectives; always include 'the'.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the fastest); 'the' не опускається."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Olumsuz Eşitlik (not as + sıfat + as)",
  tr: "Benim yeni ceketim senin ceketin kadar sıcak değil.",
  ua: "Моя́ нова́ ку́ртка не така́ те́пла, як твоя́ ку́ртка.",
  uaPron: "moYA noVA KURtka ne taKA TEPla, yak tvoYA KURtka",
  correctIndex: 2,
  options: [
    {
      en: "My new jacket is not as warmer as your jacket.",
      pron: "may nyuu CEkıt iz nat ez VOORmır ez yor CEkıt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış sıfat ('warmer') konmaz; yalın hal ('warm') gerekir."
    },
    {
      en: "My new jacket is warmer than your jacket.",
      pron: "may nyuu CEkıt iz VOORmır den yor CEkıt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak olumsuz eşitlik değil, daha sıcak olduğunu bildirir."
    },
    {
      en: "My new jacket is not as warm as your jacket.",
      pron: "may nyuu CEkıt iz nat ez voorm ez yor CEkıt",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My new jacket is not as warm than your jacket.",
      pron: "may nyuu CEkıt iz nat ez voorm den yor CEkıt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "My new jacket is not warm as your jacket.",
      pron: "may nyuu CEkıt iz nat voorm ez yor CEkıt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Olumsuz eşitlik kalıbında sıfattan önceki ilk 'as' atlanamaz."
    }
  ],
  expTR: "'Kadar ... değil' anlamı için 'not as + yalın sıfat + as' (not as warm as) kalıbı kullanılır.",
  expEN: "Use 'not as + base adjective + as' (not as warm as) to show unequal comparison.",
  expUA: "Щоб сказати «не такий ..., як», вживається 'not as + початковий прикметник + as' (not as warm as)."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Wh- Zarf Karşılaştırma Sorusu (Why ... more slowly)",
  tr: "Turistler tren istasyonunda neden daha yavaş yürüyorlar?",
  ua: "Чому́ тури́сти хо́дять повільні́ше на залізни́чному вокза́лі?",
  uaPron: "çoMU tuRIStı HOdyat povilNİşe na zalizNIÇnomu vokZAli",
  correctIndex: 0,
  options: [
    {
      en: "Why do the tourists walk more slowly at the train station?",
      pron: "vay duu dı TUUrısts vook moor SLOuli et dı treyn STEYşın",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "Why do the tourists walk slowlier at the train station?",
      pron: "vay duu dı TUUrısts vook SLOUliır et dı treyn STEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Zarf Çekim Hatası: '-ly' ile biten zarflar '-er' almaz; 'more slowly' şeklinde kurulur."
    },
    {
      en: "Why do the tourists walk more slow at the train station?",
      pron: "vay duu dı TUUrısts vook moor slou et dı treyn STEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'walk' fiilini nitelemek için sıfat ('slow') değil zarf ('more slowly') kullanılmalıdır."
    },
    {
      en: "The train station is the slowest place in the city.",
      pron: "dı treyn STEYşın iz dı SLOUıst pleys in dı Sİti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak bir soru değildir, en yavaş yeri bildirir."
    },
    {
      en: "Why the tourists walk more slowly at the train station?",
      pron: "vay dı TUUrısts vook moor SLOuli et dı treyn STEYşın",
      tag: "Soru Hali",
      tagClass: "kt-trap",
      whyNotTR: "Soru Dizilimi Hatası: Wh- soru cümlelerinde yardımcı fiil ('do') özneden önce gelmelidir."
    }
  ],
  expTR: "Bir fiilin ('walk') daha yavaş yapıldığını sorarken Wh- soru dizilimiyle birlikte 'more slowly' zarfı kullanılır.",
  expEN: "Use 'more slowly' with proper Wh- question order ('Why do ... walk') to compare an action.",
  expUA: "Щоб запитати про повільнішу дію, у правильному порядку слів спеціального питання вживається 'more slowly'."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Düzensiz En Üstünlük (bad → the worst)",
  tr: "O, ofisteki en kötü problemdi.",
  ua: "Це була́ найгі́рша пробле́ма в о́фісі.",
  uaPron: "tse buLA nayHİRşa probLEma v Ofisi",
  correctIndex: 3,
  options: [
    {
      en: "That was worst problem at the office.",
      pron: "det vaz vörst PRAblım et di Ofis",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'worst' kelimesinin önünde mutlaka 'the' bulunmalıdır."
    },
    {
      en: "That was the baddest problem at the office.",
      pron: "det vaz dı BEdıst PRAblım et di Ofis",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' düzensiz bir sıfattır; en üstünlük hali 'baddest' değil 'the worst' olur."
    },
    {
      en: "That problem was worse than the problem yesterday.",
      pron: "det PRAblım vaz vörs den dı PRAblım YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en kötü problemi değil, dünle kıyaslamayı bildirir."
    },
    {
      en: "That was the worst problem at the office.",
      pron: "det vaz dı vörst PRAblım et di Ofis",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "That was the most worst problem at the office.",
      pron: "det vaz dı moust vörst PRAblım et di Ofis",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'worst' zaten en üstünlük bildirdiği için önüne tekrar 'most' getirilmez."
    }
  ],
  expTR: "'Bad' düzensiz bir sıfattır; en üstünlük hali her zaman 'the worst' şeklinde kurulur.",
  expEN: "'Bad' is irregular; its superlative form is always 'the worst'.",
  expUA: "'Bad' — виняток; його найвищий ступінь завжди має форму 'the worst'."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Zarf Karşılaştırması (early → earlier than)",
  tr: "Komşum evden oda arkadaşımdan daha erken ayrılır.",
  ua: "Мій сусі́д вихо́дить із до́му рані́ше за мого́ сусі́да по кімна́ті.",
  uaPron: "miy suSİD vıHOdıt iz DOmu raNİşe za moHO suSİda po kimNAti",
  correctIndex: 0,
  options: [
    {
      en: "My neighbor leaves home earlier than my roommate.",
      pron: "may NEYbır liivz houm ÖRliır den may RUUMmeyt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "My neighbor leaves home more earlier than my roommate.",
      pron: "may NEYbır liivz houm moor ÖRliır den may RUUMmeyt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'early' kelimesi '-ier' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "My neighbor leaves home earlyer than my roommate.",
      pron: "may NEYbır liivz houm ÖRliır den may RUUMmeyt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: Ünsüz + 'y' ile biten kelimelerde 'y' düşer ve '-ier' eklenir ('earlier')."
    },
    {
      en: "My neighbor leaves home the earliest on our street.",
      pron: "may NEYbır liivz houm di ÖRliıst on aur striit",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak oda arkadaşıyla kıyaslama yapmaz, caddede en erken çıkanı bildirir."
    },
    {
      en: "My neighbor leaves home earlier then my roommate.",
      pron: "may NEYbır liivz houm ÖRliır den may RUUMmeyt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "'Early' kelimesi '-y' düşürülüp '-ier' eklenerek karşılaştırılır: 'earlier than'.",
  expEN: "'Early' forms its comparative by dropping 'y' and adding '-ier': 'earlier than'.",
  expUA: "Слово 'early' утворює вищий ступінь заміною 'y' на '-ier': 'earlier than'."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Düzensiz En Üstünlük (good → the best)",
  tr: "O, doğum günü partimdeki en iyi hediyeydi.",
  ua: "Це був найкра́щий подару́нок на мої́й вечі́рці до дня наро́дження.",
  uaPron: "tse buv nayKRAşçıy podaRUnok na moYİY veÇİRtsi do dnya naRODjennya",
  correctIndex: 2,
  options: [
    {
      en: "That was best gift at my birthday party.",
      pron: "det vaz best gift et may BÖRθdey PAARti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'best' kelimesinin önünde mutlaka 'the' bulunmalıdır."
    },
    {
      en: "That was the goodest gift at my birthday party.",
      pron: "det vaz dı GUdıst gift et may BÖRθdey PAARti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'good' düzensiz bir sıfattır; en üstünlük hali 'goodest' değil 'the best' olur."
    },
    {
      en: "That was the best gift at my birthday party.",
      pron: "det vaz dı best gift et may BÖRθdey PAARti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "That gift was better than the book from my uncle.",
      pron: "det gift vaz BEtır den dı buk fram may ANkıl",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en iyi hediyeyi değil, iki hediyenin kıyaslamasını bildirir."
    },
    {
      en: "That was the most best gift at my birthday party.",
      pron: "det vaz dı moust best gift et may BÖRθdey PAARti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'best' zaten en üstünlük bildirdiği için önüne tekrar 'most' getirilmez."
    }
  ],
  expTR: "'Good' düzensiz bir sıfattır; en üstünlük hali her zaman 'the best' şeklinde kurulur.",
  expEN: "'Good' is irregular; its superlative form is always 'the best'.",
  expUA: "'Good' — виняток; його найвищий ступінь завжди має форму 'the best'."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Olumsuz Eşitlik (not as + sıfat + as)",
  tr: "Bu şarkı sinemadaki film kadar gürültülü değil.",
  ua: "Ця пі́сня не така́ гучна́, як фільм у кінотеа́трі.",
  uaPron: "tsya Pİsnya ne taKA huçNA, yak film u kinoteATri",
  correctIndex: 4,
  options: [
    {
      en: "This song is not as louder as the movie.",
      pron: "dis song iz nat ez LAUdır ez dı MUUvi",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış sıfat ('louder') konmaz; yalın hal ('loud') gerekir."
    },
    {
      en: "The movie is louder than this song.",
      pron: "dı MUUvi iz LAUdır den dis song",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak olumsuz eşitlik yerine filmin daha gürültülü olduğunu bildirir."
    },
    {
      en: "This song is not as loud than the movie.",
      pron: "dis song iz nat ez laud den dı MUUvi",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "This song is not loud as the movie.",
      pron: "dis song iz nat laud ez dı MUUvi",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Olumsuz eşitlik kalıbında sıfattan önceki ilk 'as' atlanamaz."
    },
    {
      en: "This song is not as loud as the movie.",
      pron: "dis song iz nat ez laud ez dı MUUvi",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    }
  ],
  expTR: "'Kadar ... değil' anlamı için 'not as + yalın sıfat + as' (not as loud as) kalıbı kullanılır.",
  expEN: "Use 'not as + base adjective + as' (not as loud as) to express unequal comparison.",
  expUA: "Щоб сказати «не такий ..., як», вживається 'not as + початковий прикметник + as' (not as loud as)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Pasaportunuz seyahat ederken biletten daha önemlidir.",
  ua: "Ваш па́спорт важливі́ший за квито́к під час по́дорожі.",
  uaPron: "vaş PASport vajlıVİşıy za kvıTOK pid ças POdoroji",
  correctIndex: 1,
  options: [
    {
      en: "Your passport is importanter than the ticket when you travel.",
      pron: "yor PEsport iz imPOORtıntır den dı Tİkıt ven yuu TREvıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'important' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "Your passport is more important than the ticket when you travel.",
      pron: "yor PEsport iz moor imPOORtınt den dı Tİkıt ven yuu TREvıl",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "Your passport is more importanter than the ticket when you travel.",
      pron: "yor PEsport iz moor imPOORtıntır den dı Tİkıt ven yuu TREvıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "Your passport is the most important thing in your bag.",
      pron: "yor PEsport iz dı moust imPOORtınt θing in yor beg",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak biletle kıyaslama yapmaz, çantadaki en önemli şeyi bildirir."
    },
    {
      en: "Your passport is more important then the ticket when you travel.",
      pron: "yor PEsport iz moor imPOORtınt den dı Tİkıt ven yuu TREvıl",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki nesneyi kıyaslarken 'more + sıfat + than' (more important than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more important than) to compare two items with long adjectives.",
  expUA: "Для порівняння двох речей з довгими прикметниками вживається 'more + прикметник + than' (more important than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the + sıfat-est)",
  tr: "Bu apartman dairesindeki en büyük yatak odası hangisidir?",
  ua: "Яка́ спа́льня найбі́льша в цій кварти́рі?",
  uaPron: "yaKA SPALnya nayBİLşa v tsiy kvarTİri",
  correctIndex: 3,
  options: [
    {
      en: "Which is largest bedroom in this apartment?",
      pron: "viç iz LAARcıst BEDruum in dis ıPAARTmınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the largest') bulunmalıdır."
    },
    {
      en: "Which is the most largest bedroom in this apartment?",
      pron: "viç iz dı moust LAARcıst BEDruum in dis ıPAARTmınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-st' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "Is this bedroom larger than the living room?",
      pron: "iz dis BEDruum LAARcır den dı Lİving ruum",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en büyük yatak odasını değil, oturma odasıyla kıyaslamayı sorar."
    },
    {
      en: "Which is the largest bedroom in this apartment?",
      pron: "viç iz dı LAARcıst BEDruum in dis ıPAARTmınt",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is the larger bedroom in this apartment?",
      pron: "viç iz dı LAARcır BEDruum in dis ıPAARTmınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken '-er' değil '-st' ('the largest') kullanılır."
    }
  ],
  expTR: "Kısa sıfatlarla bir yerdeki en üstün seçeneği sorarken 'Which is + the + sıfat-est' (the largest) kalıbı kullanılır.",
  expEN: "Use 'Which is + the + adjective-est' (the largest) to ask for the superlative option with short adjectives.",
  expUA: "Щоб запитати про найвищий ступінь з коротким прикметником, вживається 'Which is + the + прикметник-est' (the largest)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Bu ayakkabılar benim ceketimden daha ucuzdur.",
  ua: "Це взуття́ деше́вше за мою́ ку́ртку.",
  uaPron: "tse vzutTYA deŞEVşe za moYU KURtku",
  correctIndex: 4,
  options: [
    {
      en: "These shoes are more cheaper than my jacket.",
      pron: "diiz şuuz aar moor Çİİpır den may CEkıt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'cheap' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "These shoes are the cheapest clothes in the store.",
      pron: "diiz şuuz aar dı Çİİpıst kloudz in dı stoor",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak ceketle kıyaslama yapmaz, mağazadaki en ucuz giysiyi bildirir."
    },
    {
      en: "These shoes are cheap than my jacket.",
      pron: "diiz şuuz aar çiip den may CEkıt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki eşya kıyaslanırken sıfat '-er' ('cheaper') almalıdır."
    },
    {
      en: "These shoes are cheaper then my jacket.",
      pron: "diiz şuuz aar Çİİpır den may CEkıt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    },
    {
      en: "These shoes are cheaper than my jacket.",
      pron: "diiz şuuz aar Çİİpır den may CEkıt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "Tek heceli sıfatlarla iki nesneyi kıyaslarken 'sıfat-er + than' (cheaper than) kalıbı kullanılır.",
  expEN: "Use 'adjective-er + than' (cheaper than) to compare two items with short adjectives.",
  expUA: "Для порівняння двох речей з короткими прикметниками вживається 'прикметник-er + than' (cheaper than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Uzun Sıfat En Üstünlük (the most + sıfat)",
  tr: "Hastanedeki hemşire en yardımsever kişidir.",
  ua: "Медсестра́ в ліка́рні — найчуйні́ша люди́на.",
  uaPron: "medsesTRA v liKARni — nayçuyNİşa lyuDIna",
  correctIndex: 1,
  options: [
    {
      en: "The nurse at the hospital is most helpful person.",
      pron: "dı nörs et dı HAspıtıl iz moust HELPfıl PÖRsin",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most helpful') bulunmalıdır."
    },
    {
      en: "The nurse at the hospital is the most helpful person.",
      pron: "dı nörs et dı HAspıtıl iz dı moust HELPfıl PÖRsin",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "The nurse at the hospital is the helpfulest person.",
      pron: "dı nörs et dı HAspıtıl iz dı HELPfılıst PÖRsin",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'helpful' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most helpful' olarak kurulur."
    },
    {
      en: "The nurse is more helpful than the doctor.",
      pron: "dı nörs iz moor HELPfıl den dı DOKtır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en yardımsever kişiyi değil, doktorla kıyaslamayı bildirir."
    },
    {
      en: "The nurse at the hospital is the more helpful person.",
      pron: "dı nörs et dı HAspıtıl iz dı moor HELPfıl PÖRsin",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: En üstünlük anlamı için 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Çok heceli sıfatlarda en üstünlük derecesi her zaman 'the most + sıfat' (the most helpful) kalıbıyla kurulur.",
  expEN: "For multi-syllable adjectives, always form the superlative with 'the most + adjective' (the most helpful).",
  expUA: "Для багатоскладових прикметників найвищий ступінь утворюється за допомогою 'the most + прикметник' (the most helpful)."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Garson kasiyer kadar hızlı çalışır.",
  ua: "Офіціа́нт працю́є так са́мо шви́дко, як каси́р.",
  uaPron: "ofitsiANT praTSUye tak SAmo ŞVIDko, yak kaSIR",
  correctIndex: 0,
  options: [
    {
      en: "The waiter works as quickly as the cashier.",
      pron: "dı VEYtır vörks ez KVİKli ez dı keŞİIr",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "The waiter works as quick as the cashier.",
      pron: "dı VEYtır vörks ez kvik ez dı keŞİIr",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'works' fiilini nitelemek için sıfat ('quick') değil zarf ('quickly') kullanılmalıdır."
    },
    {
      en: "The waiter works as more quickly as the cashier.",
      pron: "dı VEYtır vörks ez moor KVİKli ez dı keŞİIr",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; yalın zarf ('quickly') gerekir."
    },
    {
      en: "The waiter works more quickly than the cashier.",
      pron: "dı VEYtır vörks moor KVİKli den dı keŞİIr",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha hızlı çalıştığını bildirir."
    },
    {
      en: "The waiter works as quickly than the cashier.",
      pron: "dı VEYtır vörks ez KVİKli den dı keŞİIr",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    }
  ],
  expTR: "Bir eylemin ('works') aynı hızda yapıldığını anlatırken 'as + zarf + as' (as quickly as) kalıbı kullanılır.",
  expEN: "Use 'as + adverb + as' (as quickly as) to express equal performance of an action.",
  expUA: "Щоб виразити однакову швидкість дії, вживається 'as + прислівник + as' (as quickly as)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Dünkü oyun bugünkü oyundan daha heyecanlıydı.",
  ua: "Учора́шня гра була́ захопли́вішою за сього́днішню гру.",
  uaPron: "uçoRAŞnya hra buLA zahopLIvişoyu za syoHODnişnyu hru",
  correctIndex: 3,
  options: [
    {
      en: "The game yesterday was excitinger than the game today.",
      pron: "dı geym YEStırdey vaz ikSAYtingır den dı geym tıDEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'exciting' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "The game yesterday was the most exciting game this year.",
      pron: "dı geym YEStırdey vaz dı moust ikSAYting geym dis yiır",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak iki oyunu kıyaslamaz, yılın en heyecanlı oyununu bildirir."
    },
    {
      en: "The game yesterday was more excitinger than the game today.",
      pron: "dı geym YEStırdey vaz moor ikSAYtingır den dı geym tıDEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "The game yesterday was more exciting than the game today.",
      pron: "dı geym YEStırdey vaz moor ikSAYting den dı geym tıDEY",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The game yesterday was more exciting then the game today.",
      pron: "dı geym YEStırdey vaz moor ikSAYting den dı geym tıDEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki durumu kıyaslarken 'more + sıfat + than' (more exciting than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more exciting than) to compare two events with long adjectives.",
  expUA: "Для порівняння двох подій з довгими прикметниками вживається 'more + прикметник + than' (more exciting than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu oteldeki banyo en temiz odadır.",
  ua: "Ванна́ кімна́та в цьо́му готе́лі — найчисті́ша кімна́та.",
  uaPron: "vanNA kimNAta v TSOmu hoTEli — nayçısTİşa kimNAta",
  correctIndex: 2,
  options: [
    {
      en: "The bathroom in this hotel is cleanest room.",
      pron: "dı BEθruum in dis houTEL iz KLİİnıst ruum",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the cleanest') bulunmalıdır."
    },
    {
      en: "The bathroom in this hotel is the most cleanest room.",
      pron: "dı BEθruum in dis houTEL iz dı moust KLİİnıst ruum",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "The bathroom in this hotel is the cleanest room.",
      pron: "dı BEθruum in dis houTEL iz dı KLİİnıst ruum",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "The bathroom is cleaner than the kitchen.",
      pron: "dı BEθruum iz KLİİnır den dı Kİçın",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en temiz odayı değil, mutfakla kıyaslamayı bildirir."
    },
    {
      en: "The bathroom in this hotel is the cleaner room.",
      pron: "dı BEθruum in dis houTEL iz dı KLİİnır ruum",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en temiz' anlamı için '-er' değil '-est' takısı ('the cleanest') kullanılmalıdır."
    }
  ],
  expTR: "Kısa sıfatlarla en üstünlük bildirirken 'the + sıfat-est' (the cleanest) kalıbı kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the cleanest) for short superlative adjectives; always include 'the'.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the cleanest); артикль 'the' не опускається."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "'-y' ile Biten Sıfat Karşılaştırması (Comparative -ier than)",
  tr: "Bu ödev sınavdan daha kolaydır.",
  ua: "Це дома́шнє завда́ння ле́гше за тест.",
  uaPron: "tse doMAŞnye zavDANnya LEHşe za test",
  correctIndex: 1,
  options: [
    {
      en: "This homework is more easier than the test.",
      pron: "dis HOUMvörk iz moor İİziır den dı test",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'easy' sıfatı '-ier' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This homework is easier than the test.",
      pron: "dis HOUMvörk iz İİziır den dı test",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This homework is the easiest task today.",
      pron: "dis HOUMvörk iz di İİziıst tesk tıDEY",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak sınavla kıyaslama yapmaz, bugünkü en kolay görevi bildirir."
    },
    {
      en: "This homework is easyer than the test.",
      pron: "dis HOUMvörk iz İİziır den dı test",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: Ünsüz + 'y' ile biten sıfatlarda 'y' düşer ve '-ier' eklenir ('easier')."
    },
    {
      en: "This homework is easier then the test.",
      pron: "dis HOUMvörk iz İİziır den dı test",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Ünsüz + 'y' ile biten sıfatlarda iki şeyi kıyaslarken 'y' düşer ve '-ier + than' (easier than) kullanılır.",
  expEN: "For adjectives ending in a consonant + 'y', drop the 'y' and add '-ier + than' (easier than).",
  expUA: "У прикметниках на приголосну + 'y' літера 'y' замінюється на '-ier + than' (easier than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Uzun Sıfat En Üstünlük (the most + sıfat)",
  tr: "Tren istasyonu bugün en kalabalık yerdir.",
  ua: "Залізни́чний вокза́л сього́дні — найлю́дніше мі́сце.",
  uaPron: "zalizNIÇnıy vokZAL syoHODni — nayLYUDnişe MİStse",
  correctIndex: 3,
  options: [
    {
      en: "The train station is most crowded place today.",
      pron: "dı treyn STEYşın iz moust KRAUdıd pleys tıDEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most crowded') bulunmalıdır."
    },
    {
      en: "The train station is the crowdedest place today.",
      pron: "dı treyn STEYşın iz dı KRAUdıdıst pleys tıDEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'crowded' sıfatı '-est' takısı almaz; 'the most crowded' şeklinde kurulur."
    },
    {
      en: "The train station is more crowded than the bus stop.",
      pron: "dı treyn STEYşın iz moor KRAUdıd den dı bas stap",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en kalabalık yeri değil, otobüs durağıyla kıyaslamayı bildirir."
    },
    {
      en: "The train station is the most crowded place today.",
      pron: "dı treyn STEYşın iz dı moust KRAUdıd pleys tıDEY",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "The train station is the more crowded place today.",
      pron: "dı treyn STEYşın iz dı moor KRAUdıd pleys tıDEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: En üstünlük anlamı için 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "'Crowded' gibi sıfatlarda en üstünlük derecesi 'the most + sıfat' (the most crowded) kalıbıyla kurulur.",
  expEN: "For adjectives like 'crowded', form the superlative with 'the most + adjective' (the most crowded).",
  expUA: "З прикметниками на кшталт 'crowded' найвищий ступінь утворюється через 'the most + прикметник' (the most crowded)."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Kuzenim öğretmen kadar net konuşur.",
  ua: "Мій кузе́н говори́ть так са́мо чі́тко, як вчи́тель.",
  uaPron: "miy kuZEN hoVOrit tak SAmo ÇİTko, yak VÇItel",
  correctIndex: 2,
  options: [
    {
      en: "My cousin speaks as clear as the teacher.",
      pron: "may KAzın spiiks ez kliır ez dı Tİİçır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'speaks' fiilini nitelemek için sıfat ('clear') değil zarf ('clearly') kullanılmalıdır."
    },
    {
      en: "My cousin speaks more clearly than the teacher.",
      pron: "may KAzın spiiks moor KLİIrli den dı Tİİçır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha net konuştuğunu bildirir."
    },
    {
      en: "My cousin speaks as clearly as the teacher.",
      pron: "may KAzın spiiks ez KLİIrli ez dı Tİİçır",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My cousin speaks as more clearly as the teacher.",
      pron: "may KAzın spiiks ez moor KLİIrli ez dı Tİİçır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; yalın zarf ('clearly') gerekir."
    },
    {
      en: "My cousin speaks as clearly than the teacher.",
      pron: "may KAzın spiiks ez KLİIrli den dı Tİİçır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    }
  ],
  expTR: "Bir eylemin ('speaks') nasıl yapıldığını eşitlik içinde kıyaslarken 'as + zarf + as' (as clearly as) kalıbı kullanılır.",
  expEN: "Use 'as + adverb + as' (as clearly as) to compare how an action is performed equally.",
  expUA: "Для порівняння способу дії на рівних вживається 'as + прислівник + as' (as clearly as)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Bahçe oturma odasından daha güzeldir.",
  ua: "Сад краси́віший за віта́льню.",
  uaPron: "sad kraSIvişıy za viTALnyu",
  correctIndex: 4,
  options: [
    {
      en: "The garden is beautifuler than the living room.",
      pron: "dı GAARdın iz BYUUtiſılır den dı Lİving ruum",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'beautiful' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "The garden is the most beautiful place in the house.",
      pron: "dı GAARdın iz dı moust BYUUtiſıl pleys in dı haus",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak oturma odasıyla kıyaslama yapmaz, evdeki en güzel yeri bildirir."
    },
    {
      en: "The garden is more beautifuler than the living room.",
      pron: "dı GAARdın iz moor BYUUtiſılır den dı Lİving ruum",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "The garden is more beautiful then the living room.",
      pron: "dı GAARdın iz moor BYUUtiſıl den dı Lİving ruum",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    },
    {
      en: "The garden is more beautiful than the living room.",
      pron: "dı GAARdın iz moor BYUUtiſıl den dı Lİving ruum",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki yeri kıyaslarken 'more + sıfat + than' (more beautiful than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more beautiful than) to compare two places with long adjectives.",
  expUA: "Для порівняння двох місць з довгими прикметниками вживається 'more + прикметник + than' (more beautiful than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "'-y' ile Biten Sıfat En Üstünlük (the -iest)",
  tr: "Anne babam partideki en mutlu misafirlerdir.",
  ua: "Мої́ батьки́ — найщасли́віші го́сті на вечі́рці.",
  uaPron: "moYİ batKI — nayşçasLIvişi HOsti na veÇİRtsi",
  correctIndex: 0,
  options: [
    {
      en: "My parents are the happiest guests at the party.",
      pron: "may PEIrınts aar dı HEpiıst gests et dı PAARti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "My parents are happiest guests at the party.",
      pron: "may PEIrınts aar HEpiıst gests et dı PAARti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the happiest') bulunmalıdır."
    },
    {
      en: "My parents are the most happiest guests at the party.",
      pron: "may PEIrınts aar dı moust HEpiıst gests et dı PAARti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-iest' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "My parents are happier than the other guests.",
      pron: "may PEIrınts aar HEpiır den di Adır gests",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en mutlu misafirleri değil, diğer misafirlerle kıyaslamayı bildirir."
    },
    {
      en: "My parents are the happyest guests at the party.",
      pron: "may PEIrınts aar dı HEpiıst gests et dı PAARti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: Ünsüz + 'y' ile biten sıfatlarda 'y' düşer ve '-iest' eklenir ('the happiest')."
    }
  ],
  expTR: "Ünsüz + 'y' ile biten sıfatların en üstünlük halinde 'y' düşer ve 'the + sıfat-iest' (the happiest) kullanılır.",
  expEN: "For adjectives ending in a consonant + 'y', drop the 'y' and use 'the + -iest' (the happiest).",
  expUA: "У прикметниках на приголосну + 'y' літера 'y' замінюється на '-iest': 'the happiest'."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Sıfat Karşılaştırması (far → farther than)",
  tr: "Havaalanı evimden otelden daha uzaktır.",
  ua: "Аеропо́рт знахо́диться да́лі від мого́ до́му, ніж готе́ль.",
  uaPron: "aeroPORT znaHOdıtsya DAli vid moHO DOmu, nij hoTEL",
  correctIndex: 4,
  options: [
    {
      en: "The airport is farer from my home than the hotel.",
      pron: "di EERport iz FAArır fram may houm den dı houTEL",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'far' düzensiz bir sıfattır; '-er' alarak 'farer' olmaz, 'farther' olur."
    },
    {
      en: "The airport is the farthest place from my home.",
      pron: "di EERport iz dı FAARdıst pleys fram may houm",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak otelle kıyaslama yapmaz, evimden en uzak yeri bildirir."
    },
    {
      en: "The airport is more far from my home than the hotel.",
      pron: "di EERport iz moor faar fram may houm den dı houTEL",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'far' sıfatı 'more far' biçiminde değil 'farther' olarak çekimlenir."
    },
    {
      en: "The airport is farther from my home then the hotel.",
      pron: "di EERport iz FAArdır fram may houm den dı houTEL",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    },
    {
      en: "The airport is farther from my home than the hotel.",
      pron: "di EERport iz FAArdır fram may houm den dı houTEL",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "'Far' mesafe anlamında düzensiz bir sıfattır; iki yeri kıyaslarken 'farther than' kalıbı kullanılır.",
  expEN: "'Far' is irregular for distance; use 'farther than' when comparing two places.",
  expUA: "'Far' для відстані є винятком; для порівняння двох місць вживається 'farther than'."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Dün tatilimizin en soğuk günüydü.",
  ua: "Учо́ра був найхолодні́ший день на́шої відпу́стки.",
  uaPron: "uÇOra buv nayholodNİşıy den NAşoyi vidPUSTkı",
  correctIndex: 0,
  options: [
    {
      en: "Yesterday was the coldest day of our vacation.",
      pron: "YEStırdey vaz dı KOULdıst dey ov aur veyKEYşın",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Yesterday was coldest day of our vacation.",
      pron: "YEStırdey vaz KOULdıst dey ov aur veyKEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the coldest') bulunmalıdır."
    },
    {
      en: "Yesterday was the most coldest day of our vacation.",
      pron: "YEStırdey vaz dı moust KOULdıst dey ov aur veyKEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "Yesterday was colder than today.",
      pron: "YEStırdey vaz KOULdır den tıDEY",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en soğuk günü değil, dün ile bugünün kıyaslamasını bildirir."
    },
    {
      en: "Yesterday was the colder day of our vacation.",
      pron: "YEStırdey vaz dı KOULdır dey ov aur veyKEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en soğuk' anlamı için '-er' değil '-est' takısı ('the coldest') kullanılmalıdır."
    }
  ],
  expTR: "Kısa sıfatlarla bir süreçteki en üstün durumu anlatırken 'the + sıfat-est' (the coldest) kalıbı kullanılır.",
  expEN: "Use 'the + adjective-est' (the coldest) with short adjectives to describe the extreme day in a period.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the coldest)."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Olumsuz Eşitlik (not as + sıfat + as)",
  tr: "Yeni ayakkabılar eski ayakkabılarım kadar rahat değil.",
  ua: "Нове́ взуття́ не таке́ зручне́, як моє́ старе́ взуття́.",
  uaPron: "noVE vzutTYA ne taKE zručNE, yak moYE staRE vzutTYA",
  correctIndex: 3,
  options: [
    {
      en: "The new shoes are not as more comfortable as my old shoes.",
      pron: "dı nyuu şuuz aar nat ez moor KAMfırtıbıl ez may ould şuuz",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; sıfat yalın ('comfortable') olmalıdır."
    },
    {
      en: "My old shoes are more comfortable than the new shoes.",
      pron: "may ould şuuz aar moor KAMfırtıbıl den dı nyuu şuuz",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak olumsuz eşitlik yerine daha rahat olduğunu bildirir."
    },
    {
      en: "The new shoes are not as comfortable than my old shoes.",
      pron: "dı nyuu şuuz aar nat ez KAMfırtıbıl den may ould şuuz",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "The new shoes are not as comfortable as my old shoes.",
      pron: "dı nyuu şuuz aar nat ez KAMfırtıbıl ez may ould şuuz",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "The new shoes are not comfortable as my old shoes.",
      pron: "dı nyuu şuuz aar nat KAMfırtıbıl ez may ould şuuz",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Olumsuz eşitlik kalıbında sıfattan önceki ilk 'as' atlanamaz."
    }
  ],
  expTR: "'Kadar ... değil' anlamı için 'not as + yalın sıfat + as' (not as comfortable as) kalıbı kullanılır.",
  expEN: "Use 'not as + base adjective + as' (not as comfortable as) to express unequal comparison.",
  expUA: "Щоб сказати «не такий ..., як», вживається 'not as + початковий прикметник + as' (not as comfortable as)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Şoför karda turistten daha dikkatlidir.",
  ua: "Воді́й обере́жніший за тури́ста на сні́гу.",
  uaPron: "voDİY obeREJnişıy za tuRISta na snİHU",
  correctIndex: 1,
  options: [
    {
      en: "The driver is carefuler than the tourist in the snow.",
      pron: "dı DRAYvır iz KEIRfulır den dı TUUrıst in dı snou",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'careful' sıfatı '-er' almaz; önüne 'more' getirilerek 'more careful' şeklinde kurulur."
    },
    {
      en: "The driver is more careful than the tourist in the snow.",
      pron: "dı DRAYvır iz moor KEIRful den dı TUUrıst in dı snou",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The driver is the most careful person in the snow.",
      pron: "dı DRAYvır iz dı moust KEIRful PÖRsın in dı snou",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak turistle kıyaslama yapmaz, en dikkatli kişiyi bildirir."
    },
    {
      en: "The driver is more carefuler than the tourist in the snow.",
      pron: "dı DRAYvır iz moor KEIRfulır den dı TUUrıst in dı snou",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "The driver is more careful then the tourist in the snow.",
      pron: "dı DRAYvır iz moor KEIRful den dı TUUrıst in dı snou",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "'Careful' gibi iki heceli '-ful' sıfatlarında karşılaştırma 'more + sıfat + than' (more careful than) kalıbıyla kurulur.",
  expEN: "Use 'more + adjective + than' (more careful than) for comparisons with adjectives ending in '-ful'.",
  expUA: "З прикметниками на '-ful', як-от 'careful', вищий ступінь утворюється через 'more + прикметник + than' (more careful than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the + sıfat-st)",
  tr: "Bu caddedeki en güzel restoran hangisidir?",
  ua: "Яки́й рестора́н найкра́щий на цій ву́лиці?",
  uaPron: "yaKIY restoRAN nayKRAşçıy na tsiy VUlitsi",
  correctIndex: 2,
  options: [
    {
      en: "Which is nicest restaurant on this street?",
      pron: "viç iz NAYsıst REStırant on dis striit",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the nicest') bulunmalıdır."
    },
    {
      en: "Is this restaurant nicer than the cafe?",
      pron: "iz dis REStırant NAYsır den dı kaFEY",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak caddedeki en güzel restoranı değil, kafeyle kıyaslamayı sorar."
    },
    {
      en: "Which is the nicest restaurant on this street?",
      pron: "viç iz dı NAYsıst REStırant on dis striit",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is the most nicest restaurant on this street?",
      pron: "viç iz dı moust NAYsıst REStırant on dis striit",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-st' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "Which is the nicer restaurant on this street?",
      pron: "viç iz dı NAYsır REStırant on dis striit",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken '-r' değil '-st' ('the nicest') kullanılır."
    }
  ],
  expTR: "Kısa sıfatlarla bir yerdeki en üstün seçeneği sorarken 'Which is + the + sıfat-st' (the nicest) kalıbı kullanılır.",
  expEN: "Use 'Which is + the + adjective-st' (the nicest) to ask for the superlative choice among a group.",
  expUA: "Щоб запитати про найвищий ступінь серед групи, вживається 'Which is + the + прикметник-st' (the nicest)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Yatak odası akşamları oturma odasından daha sessizdir.",
  ua: "Спа́льня тихі́ша за віта́льню вве́чері.",
  uaPron: "SPALnya tıHİşa za viTALnyu VVEçeri",
  correctIndex: 2,
  options: [
    {
      en: "The bedroom is more quieter than the living room in the evening.",
      pron: "dı BEDruum iz moor KVAYıtır den dı Lİving ruum in di İİVning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'quiet' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "The bedroom is the quietest room in the apartment.",
      pron: "dı BEDruum iz dı KVAYıtıst ruum in di ıPAARTmınt",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak oturma odasıyla kıyaslama yapmaz, dairedeki en sessiz odayı bildirir."
    },
    {
      en: "The bedroom is quieter than the living room in the evening.",
      pron: "dı BEDruum iz KVAYıtır den dı Lİving ruum in di İİVning",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The bedroom is quiet than the living room in the evening.",
      pron: "dı BEDruum iz KVAYıt den dı Lİving ruum in di İİVning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki oda kıyaslanırken sıfat '-er' ('quieter') almalıdır."
    },
    {
      en: "The bedroom is quieter then the living room in the evening.",
      pron: "dı BEDruum iz KVAYıtır den dı Lİving ruum in di İİVning",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "'Quiet' kısa sıfat olarak kabul edilir; iki odayı kıyaslarken 'quieter than' kalıbı kullanılır.",
  expEN: "'Quiet' is treated as a short adjective; use 'quieter than' when comparing two rooms.",
  expUA: "'Quiet' вважається коротким прикметником; для порівняння двох кімнат вживається 'quieter than'."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu, alışveriş merkezindeki en ucuz cekettir.",
  ua: "Це найдеше́вша ку́ртка в торго́вому це́нтрі.",
  uaPron: "tse naydeŞEVşa KURtka v torHOvomu TSENtri",
  correctIndex: 4,
  options: [
    {
      en: "This is cheapest jacket in the shopping mall.",
      pron: "dis iz Çİİpıst CEkıt in dı ŞAping mool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the cheapest') bulunmalıdır."
    },
    {
      en: "This is the most cheapest jacket in the shopping mall.",
      pron: "dis iz dı moust Çİİpıst CEkıt in dı ŞAping mool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "This jacket is cheaper than the black jacket.",
      pron: "dis CEkıt iz Çİİpır den dı blek CEkıt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en ucuz ceketi değil, iki ceketin kıyaslamasını bildirir."
    },
    {
      en: "This is the cheaper jacket in the shopping mall.",
      pron: "dis iz dı Çİİpır CEkıt in dı ŞAping mool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en ucuz' anlamı için '-er' değil '-est' takısı ('the cheapest') kullanılmalıdır."
    },
    {
      en: "This is the cheapest jacket in the shopping mall.",
      pron: "dis iz dı Çİİpıst CEkıt in dı ŞAping mool",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    }
  ],
  expTR: "Kısa sıfatlarla bir yerdeki en üstün özelliği bildirirken 'the + sıfat-est' (the cheapest) kalıbı kullanılır.",
  expEN: "Use 'the + adjective-est' (the cheapest) with short adjectives to show the highest degree in a place.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the cheapest)."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Kuzenim kız kardeşim kadar sıkı çalışır.",
  ua: "Мій кузе́н вчи́ться так са́мо ста́ранно, як моя́ сестра́.",
  uaPron: "miy kuZEN VÇITsya tak SAmo staRANno, yak moYA seSTRA",
  correctIndex: 0,
  options: [
    {
      en: "My cousin studies as hard as my sister.",
      pron: "may KAzın STAdiz ez haard ez may SİStır",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My cousin studies as harder as my sister.",
      pron: "may KAzın STAdiz ez HAARdır ez may SİStır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış kelime ('harder') konmaz; yalın hal ('hard') gerekir."
    },
    {
      en: "My cousin studies harder than my sister.",
      pron: "may KAzın STAdiz HAARdır den may SİStır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha sıkı çalıştığını bildirir."
    },
    {
      en: "My cousin studies as hard than my sister.",
      pron: "may KAzın STAdiz ez haard den may SİStır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "My cousin studies as more hard as my sister.",
      pron: "may KAzın STAdiz ez moor haard ez may SİStır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    }
  ],
  expTR: "'Hard' düzensiz olmayan kısa bir zarftır ('sıkı'); eşitlik bildirirken 'as hard as' şeklinde kullanılır.",
  expEN: "'Hard' is a short adverb meaning with effort; use 'as hard as' to express equality.",
  expUA: "'Hard' — короткий прислівник; для вираження рівності вживається 'as hard as'."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Bugünkü sınav dünkü testten daha zordu.",
  ua: "І́спит сього́дні був складні́ший, ніж тест учо́ра.",
  uaPron: "İSpıt syoHODni buv skladNİşıy, nij test uÇOra",
  correctIndex: 3,
  options: [
    {
      en: "The exam today was difficulter than the test yesterday.",
      pron: "di igZEM tıDEY vaz Dİfıkıltır den dı test YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'difficult' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "The exam today was the most difficult test this month.",
      pron: "di igZEM tıDEY vaz dı moust Dİfıkılt test dis manθ",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak dünkü testle kıyaslama yapmaz, bu ayın en zor testini bildirir."
    },
    {
      en: "The exam today was more difficulter than the test yesterday.",
      pron: "di igZEM tıDEY vaz moor Dİfıkıltır den dı test YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "The exam today was more difficult than the test yesterday.",
      pron: "di igZEM tıDEY vaz moor Dİfıkılt den dı test YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The exam today was more difficult then the test yesterday.",
      pron: "di igZEM tıDEY vaz moor Dİfıkılt den dı test YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki şeyi kıyaslarken 'more + sıfat + than' (more difficult than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more difficult than) to compare two things with long adjectives.",
  expUA: "Для порівняння двох речей з довгими прикметниками вживається 'more + прикметник + than' (more difficult than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the most + sıfat)",
  tr: "Partideki en popüler şarkı hangisidir?",
  ua: "Яка́ пі́сня найпопуля́рніша на вечі́рці?",
  uaPron: "yaKA Pİsnya naypopuLYARnişa na veÇİRtsi",
  correctIndex: 1,
  options: [
    {
      en: "Which is most popular song at the party?",
      pron: "viç iz moust PApyulır song et dı PAARti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most popular') bulunmalıdır."
    },
    {
      en: "Which is the most popular song at the party?",
      pron: "viç iz dı moust PApyulır song et dı PAARti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is the popularest song at the party?",
      pron: "viç iz dı PApyulırıst song et dı PAARti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'popular' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most popular' olarak kullanılır."
    },
    {
      en: "Is this song more popular than the old song?",
      pron: "iz dis song moor PApyulır den di ould song",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en popüler şarkıyı değil, eski şarkıyla kıyaslamayı sorar."
    },
    {
      en: "Which is the more popular song at the party?",
      pron: "viç iz dı moor PApyulır song et dı PAARti",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Uzun sıfatlarla bir grup içindeki en üstün seçeneği sorarken 'Which is + the most + sıfat' kalıbı kullanılır.",
  expEN: "Use 'Which is + the most + adjective' to ask for the superlative choice with long adjectives.",
  expUA: "Щоб запитати про найвищий ступінь з довгим прикметником, вживається 'Which is + the most + прикметник'."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Sıfat Karşılaştırması (good → better than)",
  tr: "Kafedeki müzik sinemadaki müzikten daha iyidir.",
  ua: "Му́зика в кафе́ кра́ща за му́зику в кінотеа́трі.",
  uaPron: "MUzıka v kaFE KRAşça za MUzıku v kinoteATri",
  correctIndex: 3,
  options: [
    {
      en: "The music at the cafe is gooder than the music at the movie theater.",
      pron: "dı MYUUzik et dı kaFEY iz GUdır den dı MYUUzik et dı MUUvi Θİİtır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'good' düzensiz bir sıfattır; '-er' alarak 'gooder' olmaz, 'better' olur."
    },
    {
      en: "The music at the cafe is more better than the music at the movie theater.",
      pron: "dı MYUUzik et dı kaFEY iz moor BEtır den dı MYUUzik et dı MUUvi Θİİtır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'better' zaten karşılaştırma bildirdiği için önüne tekrar 'more' eklenmez."
    },
    {
      en: "The cafe has the best music in the city.",
      pron: "dı kaFEY hez dı best MYUUzik in dı Sİti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak sinemayla kıyaslama yapmaz, şehirdeki en iyi müziği bildirir."
    },
    {
      en: "The music at the cafe is better than the music at the movie theater.",
      pron: "dı MYUUzik et dı kaFEY iz BEtır den dı MYUUzik et dı MUUvi Θİİtır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The music at the cafe is better then the music at the movie theater.",
      pron: "dı MYUUzik et dı kaFEY iz BEtır den dı MYUUzik et dı MUUvi Θİİtır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "'Good' düzensiz bir sıfattır; iki şeyi kıyaslarken 'better than', en üstünlük bildirirken 'the best' kullanılır.",
  expEN: "'Good' is irregular; use 'better than' for comparisons and 'the best' for superlatives.",
  expUA: "'Good' — виняток; для порівняння вживається 'better than', а для найвищого ступеня — 'the best'."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "'-y' ile Biten Sıfat En Üstünlük (the -iest)",
  tr: "Metro hafta sonu en kalabalık yerdir.",
  ua: "Метро́ — найлю́дніше мі́сце на вихідни́х.",
  uaPron: "metRO — nayLYUDnişe MİStse na vıhidNIH",
  correctIndex: 0,
  options: [
    {
      en: "The subway is the busiest place on the weekend.",
      pron: "dı SABvey iz dı Bİziıst pleys on dı Vİİkend",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "The subway is busiest place on the weekend.",
      pron: "dı SABvey iz Bİziıst pleys on dı Vİİkend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the busiest') bulunmalıdır."
    },
    {
      en: "The subway is the most busiest place on the weekend.",
      pron: "dı SABvey iz dı moust Bİziıst pleys on dı Vİİkend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-iest' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "The subway is busier than the bus on the weekend.",
      pron: "dı SABvey iz Bİziır den dı bas on dı Vİİkend",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en kalabalık yeri değil, otobüsle kıyaslamayı bildirir."
    },
    {
      en: "The subway is the busyest place on the weekend.",
      pron: "dı SABvey iz dı Bİziıst pleys on dı Vİİkend",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: Ünsüz + 'y' ile biten sıfatlarda 'y' düşer ve '-iest' eklenir ('the busiest')."
    }
  ],
  expTR: "Ünsüz + 'y' ile biten sıfatların en üstünlük halinde 'y' düşer ve 'the + sıfat-iest' (the busiest) kullanılır.",
  expEN: "For adjectives ending in a consonant + 'y', drop the 'y' and use 'the + -iest' (the busiest).",
  expUA: "У прикметниках на приголосну + 'y' літера 'y' замінюється на '-iest': 'the busiest'."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Garson hemşire kadar nazik konuşuyor.",
  ua: "Офіціа́нт говори́ть так са́мо вві́чливо, як медсестра́.",
  uaPron: "ofitsiANT hoVOrit tak SAmo vVİÇlıvo, yak medsesTRA",
  correctIndex: 4,
  options: [
    {
      en: "The waiter speaks as polite as the nurse.",
      pron: "dı VEYtır spiiks ez pıLAYT ez dı nörs",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'speaks' fiilini nitelemek için sıfat ('polite') değil zarf ('politely') kullanılmalıdır."
    },
    {
      en: "The waiter speaks as more politely as the nurse.",
      pron: "dı VEYtır spiiks ez moor pıLAYTli ez dı nörs",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; yalın zarf ('politely') gerekir."
    },
    {
      en: "The waiter speaks more politely than the nurse.",
      pron: "dı VEYtır spiiks moor pıLAYTli den dı nörs",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha nazik konuştuğunu bildirir."
    },
    {
      en: "The waiter speaks as politely than the nurse.",
      pron: "dı VEYtır spiiks ez pıLAYTli den dı nörs",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "The waiter speaks as politely as the nurse.",
      pron: "dı VEYtır spiiks ez pıLAYTli ez dı nörs",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    }
  ],
  expTR: "Bir eylemin ('speaks') aynı biçimde yapıldığını anlatırken 'as + zarf + as' (as politely as) kalıbı kullanılır.",
  expEN: "Use 'as + adverb + as' (as politely as) to compare how an action is performed equally.",
  expUA: "Для порівняння способу дії на рівних вживається 'as + прислівник + as' (as politely as)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Tatil hakkındaki film kitaptan daha ilginçti.",
  ua: "Фільм про відпу́стку був цікаві́шим за кни́гу.",
  uaPron: "film pro vidPUSTku buv tsikaVİşim za KNIhu",
  correctIndex: 1,
  options: [
    {
      en: "The movie about vacation was interestinger than the book.",
      pron: "dı MUUvi ıBAUT veyKEYşın vaz İNtrıstingır den dı buk",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'interesting' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "The movie about vacation was more interesting than the book.",
      pron: "dı MUUvi ıBAUT veyKEYşın vaz moor İNtrısting den dı buk",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "That was the most interesting movie about vacation.",
      pron: "det vaz dı moust İNtrısting MUUvi ıBAUT veyKEYşın",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak kitapla kıyaslama yapmaz, en ilginç filmi bildirir."
    },
    {
      en: "The movie about vacation was more interestinger than the book.",
      pron: "dı MUUvi ıBAUT veyKEYşın vaz moor İNtrıstingır den dı buk",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "The movie about vacation was more interesting then the book.",
      pron: "dı MUUvi ıBAUT veyKEYşın vaz moor İNtrısting den dı buk",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki nesneyi kıyaslarken 'more + sıfat + than' (more interesting than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more interesting than) to compare two things with long adjectives.",
  expUA: "Для порівняння двох речей з довгими прикметниками вживається 'more + прикметник + than' (more interesting than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the + sıfat-est)",
  tr: "Havaalanı yakınındaki en temiz otel hangisidir?",
  ua: "Яки́й готе́ль найчисті́ший бі́ля аеропо́рту?",
  uaPron: "yaKIY hoTEL nayçısTİşıy Bİlya aeroPORtu",
  correctIndex: 2,
  options: [
    {
      en: "Which is cleanest hotel near the airport?",
      pron: "viç iz KLİİnıst houTEL niır di EERport",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the cleanest') bulunmalıdır."
    },
    {
      en: "Is this hotel cleaner than that hotel near the airport?",
      pron: "iz dis houTEL KLİİnır den det houTEL niır di EERport",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en temiz oteli değil, iki otelin kıyaslamasını sorar."
    },
    {
      en: "Which is the cleanest hotel near the airport?",
      pron: "viç iz dı KLİİnıst houTEL niır di EERport",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is the most cleanest hotel near the airport?",
      pron: "viç iz dı moust KLİİnıst houTEL niır di EERport",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "Which is the cleaner hotel near the airport?",
      pron: "viç iz dı KLİİnır houTEL niır di EERport",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken '-er' değil '-est' ('the cleanest') kullanılır."
    }
  ],
  expTR: "Kısa sıfatlarla bir yerdeki en üstün seçeneği sorarken 'Which is + the + sıfat-est' (the cleanest) kalıbı kullanılır.",
  expEN: "Use 'Which is + the + adjective-est' (the cleanest) to ask for the superlative choice in a place.",
  expUA: "Щоб запитати про найвищий ступінь у групі, вживається 'Which is + the + прикметник-est' (the cleanest)."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -er than)",
  tr: "Bu mektup dünkü e-postadan daha uzundu.",
  ua: "Цей лист був до́вшим за вчора́шній еме́йл.",
  uaPron: "tsey lıst buv DOVşım za vçoRAŞniy eMEYL",
  correctIndex: 2,
  options: [
    {
      en: "This letter was more longer than the email yesterday.",
      pron: "dis LEtır vaz moor LONGgır den di İİmeyl YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'long' kısa sıfatı '-er' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This letter was the longest message of the week.",
      pron: "dis LEtır vaz dı LONGgıst MEsıc ov dı viik",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak e-postayla kıyaslama yapmaz, haftanın en uzun mesajını bildirir."
    },
    {
      en: "This letter was longer than the email yesterday.",
      pron: "dis LEtır vaz LONGgır den di İİmeyl YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This letter was long than the email yesterday.",
      pron: "dis LEtır vaz long den di İİmeyl YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki şey kıyaslanırken sıfat '-er' ('longer') almalıdır."
    },
    {
      en: "This letter was longer then the email yesterday.",
      pron: "dis LEtır vaz LONGgır den di İİmeyl YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Tek heceli sıfatlarla iki nesneyi kıyaslarken 'sıfat-er + than' (longer than) kalıbı kullanılır.",
  expEN: "Use 'adjective-er + than' (longer than) to compare two things with short adjectives.",
  expUA: "Для порівняння двох речей з короткими прикметниками вживається 'прикметник-er + than' (longer than)."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Uzun Sıfat En Üstünlük (the most + sıfat)",
  tr: "O, mağazadaki en pahalı hediyeydi.",
  ua: "Це був найдоро́жчий подару́нок у магази́ні.",
  uaPron: "tse buv naydoROJçıy podaRUnok u mahaZIni",
  correctIndex: 4,
  options: [
    {
      en: "That was most expensive gift in the store.",
      pron: "det vaz moust iksPENsiv gift in dı stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most expensive') bulunmalıdır."
    },
    {
      en: "That was the expensivest gift in the store.",
      pron: "det vaz di iksPENsivıst gift in dı stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'expensive' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most expensive' olarak kurulur."
    },
    {
      en: "That gift was more expensive than the jacket.",
      pron: "det gift vaz moor iksPENsiv den dı CEkıt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en pahalı hediyeyi değil, ceketle yapılan kıyaslamayı bildirir."
    },
    {
      en: "That was the more expensive gift in the store.",
      pron: "det vaz dı moor iksPENsiv gift in dı stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: En üstünlük anlamı için 'the more' değil 'the most' kullanılır."
    },
    {
      en: "That was the most expensive gift in the store.",
      pron: "det vaz dı moust iksPENsiv gift in dı stoor",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    }
  ],
  expTR: "Çok heceli sıfatlarda en üstünlük derecesi her zaman 'the most + sıfat' (the most expensive) kalıbıyla kurulur.",
  expEN: "For multi-syllable adjectives, always form the superlative with 'the most + adjective' (the most expensive).",
  expUA: "Для багатоскладових прикметників найвищий ступінь утворюється за допомогою 'the most + прикметник' (the most expensive)."
},
{
  level: "A2",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Oda arkadaşım kuzenim kadar hızlı yüzüyor.",
  ua: "Мій сусі́д по кімна́ті пла́ває так са́мо шви́дко, як мій кузе́н.",
  uaPron: "miy suSİD po kimNAti PLAvaye tak SAmo ŞVIDko, yak miy kuZEN",
  correctIndex: 1,
  options: [
    {
      en: "My roommate swims as faster as my cousin.",
      pron: "may RUUMmeyt svimz ez FAStır ez may KAzın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış kelime ('faster') konmaz; yalın hal ('fast') gerekir."
    },
    {
      en: "My roommate swims as fast as my cousin.",
      pron: "may RUUMmeyt svimz ez fest ez may KAzın",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My roommate swims faster than my cousin.",
      pron: "may RUUMmeyt svimz FAStır den may KAzın",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha hızlı yüzdüğünü bildirir."
    },
    {
      en: "My roommate swims as fast than my cousin.",
      pron: "may RUUMmeyt svimz ez fest den may KAzın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "My roommate swims as more fast as my cousin.",
      pron: "may RUUMmeyt svimz ez moor fest ez may KAzın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    }
  ],
  expTR: "'Fast' kelimesi hem sıfat hem zarftır ('fastly' diye bir kelime yoktur); eşitlik bildirirken 'as fast as' kullanılır.",
  expEN: "'Fast' is both an adjective and an adverb; use 'as fast as' to express equality.",
  expUA: "'Fast' є і прикметником, і прислівником; для вираження рівності вживається 'as fast as'."
},
{
  level: "A2",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Sıfat Karşılaştırması (bad → worse than)",
  tr: "Bugünkü kar dünkü yağmurdan daha kötüdür.",
  ua: "Сніг сього́дні гі́рший, ніж дощ учо́ра.",
  uaPron: "snih syoHODni HİRşıy, nij doşç uÇOra",
  correctIndex: 3,
  options: [
    {
      en: "The snow today is badder than the rain yesterday.",
      pron: "dı snou tıDEY iz BEdır den dı reyn YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' düzensiz bir sıfattır; '-er' alarak 'badder' olmaz, 'worse' olur."
    },
    {
      en: "The snow today is more worse than the rain yesterday.",
      pron: "dı snou tıDEY iz moor vörs den dı reyn YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'worse' zaten karşılaştırma bildirdiği için önüne tekrar 'more' eklenmez."
    },
    {
      en: "Today has the worst snow of the year.",
      pron: "tıDEY hez dı vörst snou ov dı yiır",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak yağmurla kıyaslama yapmaz, yılın en kötü karını bildirir."
    },
    {
      en: "The snow today is worse than the rain yesterday.",
      pron: "dı snou tıDEY iz vörs den dı reyn YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The snow today is more bad than the rain yesterday.",
      pron: "dı snou tıDEY iz moor bed den dı reyn YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' sıfatı 'more bad' biçiminde değil 'worse' olarak çekimlenir."
    }
  ],
  expTR: "'Bad' düzensiz bir sıfattır; iki durumu kıyaslarken 'worse than', en üstünlük bildirirken 'the worst' kullanılır.",
  expEN: "'Bad' is irregular; use 'worse than' for comparisons and 'the worst' for superlatives.",
  expUA: "'Bad' — виняток; для порівняння вживається 'worse than', а для найвищого ступеня — 'the worst'."
},
{
  level: "A2",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu, alışveriş merkezindeki en sıcak cekettir.",
  ua: "Це найтеплі́ша ку́ртка в торго́вому це́нтрі.",
  uaPron: "tse naytepLİşa KURtka v torHOvomu TSENtri",
  correctIndex: 0,
  options: [
    {
      en: "This is the warmest jacket in the shopping mall.",
      pron: "dis iz dı VOORmıst CEkıt in dı ŞAping mool",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This is warmest jacket in the shopping mall.",
      pron: "dis iz VOORmıst CEkıt in dı ŞAping mool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the warmest') bulunmalıdır."
    },
    {
      en: "This is the most warmest jacket in the shopping mall.",
      pron: "dis iz dı moust VOORmıst CEkıt in dı ŞAping mool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "This jacket is warmer than the old jacket.",
      pron: "dis CEkıt iz VOORmır den di ould CEkıt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en sıcak ceketi değil, iki ceketin kıyaslamasını bildirir."
    },
    {
      en: "This is the warmer jacket in the shopping mall.",
      pron: "dis iz dı VOORmır CEkıt in dı ŞAping mool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en sıcak/ılık' anlamı için '-er' değil '-est' takısı ('the warmest') kullanılmalıdır."
    }
  ],
  expTR: "Kısa sıfatlarla en üstünlük bildirirken 'the + sıfat-est' (the warmest) kalıbı kullanılır; 'the' tanımlığı atlanmaz.",
  expEN: "Use 'the + adjective-est' (the warmest) for short superlative adjectives; always include 'the'.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the warmest); артикль 'the' не опускається."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Yeni müdürümüz eski müdürden daha düzenlidir.",
  ua: "Наш нови́й ме́неджер більш організо́ваний, ніж ста́рий ме́неджер.",
  uaPron: "naş noVIY MEnecer bilş orhaniZOVanıy, nij STAriy MEnecer",
  correctIndex: 1,
  options: [
    {
      en: "Our new manager is organizeder than the old manager.",
      pron: "aur nyuu MEnıcır iz OORgınayzdır den di ould MEnıcır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'organized' çok heceli bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "Our new manager is more organized than the old manager.",
      pron: "aur nyuu MEnıcır iz moor OORgınayzd den di ould MEnıcır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "Our new manager is the most organized person in the company.",
      pron: "aur nyuu MEnıcır iz dı moust OORgınayzd PÖRsın in dı KAMpıni",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eski müdürle kıyaslama yapmaz, şirketteki en düzenli kişiyi bildirir."
    },
    {
      en: "Our new manager is more organizeder than the old manager.",
      pron: "aur nyuu MEnıcır iz moor OORgınayzdır den di ould MEnıcır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "Our new manager is more organized then the old manager.",
      pron: "aur nyuu MEnıcır iz moor OORgınayzd den di ould MEnıcır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli ve '-ed' biçimli sıfatlarla iki kişiyi kıyaslarken 'more + sıfat + than' (more organized than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more organized than) to compare two people with multi-syllable adjectives.",
  expUA: "Для порівняння двох людей з багатоскладовими прикметниками вживається 'more + прикметник + than' (more organized than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Düzensiz En Üstünlük (bad → the worst)",
  tr: "O, projedeki en kötü hataydı.",
  ua: "Це була́ найгі́рша по́милка в проє́кті.",
  uaPron: "tse buLA nayHİRşa POmılka v proYEkti",
  correctIndex: 4,
  options: [
    {
      en: "That was worst mistake in the project.",
      pron: "det vaz vörst mısTEYK in dı PRAcekt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) yapılarda 'worst' kelimesinin önünde mutlaka 'the' bulunmalıdır."
    },
    {
      en: "That was the baddest mistake in the project.",
      pron: "det vaz dı BEdıst mısTEYK in dı PRAcekt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' düzensiz bir sıfattır; en üstünlük hali 'baddest' değil 'the worst' olur."
    },
    {
      en: "That mistake was worse than the mistake yesterday.",
      pron: "det mısTEYK vaz vörs den dı mısTEYK YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak projedeki en kötü hatayı değil, dünkü hatayla kıyaslamayı bildirir."
    },
    {
      en: "That was the most worst mistake in the project.",
      pron: "det vaz dı moust vörst mısTEYK in dı PRAcekt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'worst' zaten en üstünlük bildirdiği için önüne tekrar 'most' getirilmez."
    },
    {
      en: "That was the worst mistake in the project.",
      pron: "det vaz dı vörst mısTEYK in dı PRAcekt",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    }
  ],
  expTR: "'Bad' düzensiz bir sıfattır; en üstünlük hali her zaman 'the worst' şeklinde kurulur ve 'the' tanımlığı atlanmaz.",
  expEN: "'Bad' is irregular; its superlative form is 'the worst', and 'the' should not be omitted.",
  expUA: "'Bad' — виняток; його найвищий ступінь — 'the worst', і артикль 'the' не опускається."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "İş arkadaşım kuralları patronumuz kadar net açıklıyor.",
  ua: "Мій коле́га поясню́є пра́вила так са́мо чі́тко, як наш бос.",
  uaPron: "miy koLEha poYASnyuye PRAvıla tak SAmo ÇİTko, yak naş bos",
  correctIndex: 0,
  options: [
    {
      en: "My coworker explains the rules as clearly as our boss.",
      pron: "may KOUvörkır iksPLEYNZ dı ruulz ez KLİIrli ez aur bas",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My coworker explains the rules as clear as our boss.",
      pron: "may KOUvörkır iksPLEYNZ dı ruulz ez kliır ez aur bas",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: 'explains' fiilini nitelemek için sıfat ('clear') değil zarf ('clearly') kullanılmalıdır."
    },
    {
      en: "My coworker explains the rules as more clearly as our boss.",
      pron: "may KOUvörkır iksPLEYNZ dı ruulz ez moor KLİIrli ez aur bas",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; yalın zarf ('clearly') gerekir."
    },
    {
      en: "My coworker explains the rules more clearly than our boss.",
      pron: "may KOUvörkır iksPLEYNZ dı ruulz moor KLİIrli den aur bas",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha net açıkladığını bildirir."
    },
    {
      en: "My coworker explains the rules as clearly than our boss.",
      pron: "may KOUvörkır iksPLEYNZ dı ruulz ez KLİIrli den aur bas",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    }
  ],
  expTR: "Bir eylemin ('explains') aynı biçimde yapıldığını anlatırken 'as + zarf + as' (as clearly as) kalıbı kullanılır.",
  expEN: "Use 'as + adverb + as' (as clearly as) to compare how an action is performed equally.",
  expUA: "Для порівняння способу дії на рівних вживається 'as + прислівник + as' (as clearly as)."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Wh- Zarf Karşılaştırma Sorusu (Why ... more slowly)",
  tr: "Sürücüler yoğun trafikte köprüyü neden daha yavaş geçiyorlar?",
  ua: "Чому́ водії́ переїжджа́ють міст повільні́ше під час си́льного ру́ху?",
  uaPron: "çoMU vodiYİ pereyijdJAyut mist povilNİşe pid ças SILnoho RUhu",
  correctIndex: 2,
  options: [
    {
      en: "Why do drivers cross the bridge slowlier during heavy traffic?",
      pron: "vay duu DRAYvırz kroos dı bric SLOUliır DYUring HEvi TREfik",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Zarf Çekim Hatası: '-ly' ile biten zarflar '-er' almaz; 'more slowly' şeklinde kurulur."
    },
    {
      en: "Why do drivers cross the bridge more slow during heavy traffic?",
      pron: "vay duu DRAYvırz kroos dı bric moor slou DYUring HEvi TREfik",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'cross' fiilini nitelemek için sıfat ('slow') değil zarf ('more slowly') kullanılmalıdır."
    },
    {
      en: "Why do drivers cross the bridge more slowly during heavy traffic?",
      pron: "vay duu DRAYvırz kroos dı bric moor SLOuli DYUring HEvi TREfik",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "This bridge has the slowest traffic in the neighborhood.",
      pron: "dis bric hez dı SLOUıst TREfik in dı NEYbırhud",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak bir soru değildir, en yavaş trafiği bildirir."
    },
    {
      en: "Why drivers cross the bridge more slowly during heavy traffic?",
      pron: "vay DRAYvırz kroos dı bric moor SLOuli DYUring HEvi TREfik",
      tag: "Soru Hali",
      tagClass: "kt-trap",
      whyNotTR: "Soru Dizilimi Hatası: Wh- soru cümlelerinde yardımcı fiil ('do') özneden önce gelmelidir."
    }
  ],
  expTR: "Bir fiilin ('cross') daha yavaş yapıldığını sorarken Wh- soru dizilimiyle birlikte 'more slowly' zarfı kullanılır.",
  expEN: "Use 'more slowly' with proper Wh- question word order ('Why do drivers cross...') to compare an action.",
  expUA: "Щоб запитати про повільнішу дію, у правильному порядку слів спеціального питання вживається 'more slowly'."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Sıfat Karşılaştırması (good → better than)",
  tr: "Yeni dizüstü bilgisayarımın ekranı eskisinden daha iyidir.",
  ua: "Екра́н мого́ ново́го ноутбу́ка кра́щий за ста́рий.",
  uaPron: "ekRAN moHO noVOho noutBUka KRAşçıy za staRIY",
  correctIndex: 3,
  options: [
    {
      en: "My new laptop screen is gooder than the old one.",
      pron: "may nyuu LEptap skriin iz GUdır den di ould van",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'good' düzensiz bir sıfattır; '-er' alarak 'gooder' olmaz, 'better' olur."
    },
    {
      en: "My new laptop screen is more better than the old one.",
      pron: "may nyuu LEptap skriin iz moor BEtır den di ould van",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'better' zaten karşılaştırma bildirdiği için önüne tekrar 'more' eklenmez."
    },
    {
      en: "My new laptop has the best screen in the office.",
      pron: "may nyuu LEptap hez dı best skriin in di Ofis",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eski ekranla kıyaslama yapmaz, ofisteki en iyi ekranı bildirir."
    },
    {
      en: "My new laptop screen is better than the old one.",
      pron: "may nyuu LEptap skriin iz BEtır den di ould van",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "My new laptop screen is better then the old one.",
      pron: "may nyuu LEptap skriin iz BEtır den di ould van",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "'Good' düzensiz bir sıfattır; iki nesneyi kıyaslarken 'better than', en üstünlük bildirirken 'the best' kullanılır.",
  expEN: "'Good' is irregular; use 'better than' for comparisons and 'the best' for superlatives.",
  expUA: "'Good' — виняток; для порівняння вживається 'better than', а для найвищого ступеня — 'the best'."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Şehir merkezi hafta sonları mahallemizden daha kalabalıktır.",
  ua: "Центр мі́ста лю́дніший за наш райо́н на вихідни́х.",
  uaPron: "tsentr MİSta LYUDnişıy za naş raYON na vıhidNIH",
  correctIndex: 4,
  options: [
    {
      en: "Downtown is crowdeder than our neighborhood on weekends.",
      pron: "daunTAUN iz KRAUdıdır den aur NEYbırhud on Vİİkendz",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'crowded' sıfatı sonuna '-er' takısı almaz; önüne 'more' getirilerek 'more crowded' şeklinde kurulur."
    },
    {
      en: "Downtown is the most crowded place in the city on weekends.",
      pron: "daunTAUN iz dı moust KRAUdıd pleys in dı Sİti on Vİİkendz",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak mahallemizle kıyaslama yapmaz, şehirdeki en kalabalık yeri bildirir."
    },
    {
      en: "Downtown is more crowdeder than our neighborhood on weekends.",
      pron: "daunTAUN iz moor KRAUdıdır den aur NEYbırhud on Vİİkendz",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "Downtown is more crowded then our neighborhood on weekends.",
      pron: "daunTAUN iz moor KRAUdıd den aur NEYbırhud on Vİİkendz",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    },
    {
      en: "Downtown is more crowded than our neighborhood on weekends.",
      pron: "daunTAUN iz moor KRAUdıd den aur NEYbırhud on Vİİkendz",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "'Crowded' gibi çok heceli sıfatlarla iki yeri kıyaslarken 'more + sıfat + than' (more crowded than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more crowded than) to compare two places with multi-syllable adjectives.",
  expUA: "Для порівняння двох місць з багатоскладовими прикметниками вживається 'more + прикметник + than' (more crowded than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the most + sıfat)",
  tr: "Yüzme havuzundaki en zor kural hangisidir?",
  ua: "Яке́ пра́вило найскладні́ше в басе́йні?",
  uaPron: "yaKE PRAvılo nayskladNİşe v baSEYni",
  correctIndex: 1,
  options: [
    {
      en: "Which is most difficult rule at the swimming pool?",
      pron: "viç iz moust Dİfıkılt ruul et dı SVİming puul",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most difficult') bulunmalıdır."
    },
    {
      en: "Which is the most difficult rule at the swimming pool?",
      pron: "viç iz dı moust Dİfıkılt ruul et dı SVİming puul",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is the difficultest rule at the swimming pool?",
      pron: "viç iz dı Dİfıkıltıst ruul et dı SVİming puul",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'difficult' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most difficult' olarak kullanılır."
    },
    {
      en: "Is this rule more difficult than the old rule?",
      pron: "iz dis ruul moor Dİfıkılt den di ould ruul",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en zor kuralı değil, iki kuralın kıyaslamasını sorar."
    },
    {
      en: "Which is the more difficult rule at the swimming pool?",
      pron: "viç iz dı moor Dİfıkılt ruul et dı SVİming puul",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Uzun sıfatlarla bir yerdeki en üstün kuralı sorarken 'Which is + the most + sıfat' kalıbı kullanılır.",
  expEN: "Use 'Which is + the most + adjective' to ask for the superlative choice with long adjectives.",
  expUA: "Щоб запитати про найвищий ступінь з довгим прикметником, вживається 'Which is + the most + прикметник'."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Takım arkadaşım antrenörümüz kadar sıkı antrenman yapıyor.",
  ua: "Мій това́риш по кома́нді трену́ється так са́мо ста́ранно, як наш тре́нер.",
  uaPron: "miy toVArış po koMANdi treNUyetsya tak SAmo staRANno, yak naş TREner",
  correctIndex: 3,
  options: [
    {
      en: "My teammate trains as harder as our coach.",
      pron: "may Tİİmmeyt treynz ez HAARdır ez aur kouç",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış kelime ('harder') konmaz; yalın zarf ('hard') gerekir."
    },
    {
      en: "My teammate trains harder than our coach.",
      pron: "may Tİİmmeyt treynz HAARdır den aur kouç",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha sıkı antrenman yaptığını bildirir."
    },
    {
      en: "My teammate trains as hard than our coach.",
      pron: "may Tİİmmeyt treynz ez haard den aur kouç",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "My teammate trains as hard as our coach.",
      pron: "may Tİİmmeyt treynz ez haard ez aur kouç",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My teammate trains as more hard as our coach.",
      pron: "may Tİİmmeyt treynz ez moor haard ez aur kouç",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik kalıbının arasına 'more' kelimesi eklenmez."
    }
  ],
  expTR: "'Hard' kelimesi 'sıkı/yoğun' anlamında zarftır; eşitlik bildirirken 'as hard as' kalıbı kullanılır.",
  expEN: "'Hard' works as an adverb meaning with effort; use 'as hard as' to express equal action.",
  expUA: "'Hard' виступає як прислівник; для вираження однакової дії вживається 'as hard as'."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Sıfat Karşılaştırması (far → farther than)",
  tr: "Stadyum kütüphaneden spor salonuna göre daha uzaktır.",
  ua: "Стадіо́н да́лі від бібліоте́ки, ніж спортза́л.",
  uaPron: "stadiON DAli vid biblioTEkı, nij sportZAL",
  correctIndex: 0,
  options: [
    {
      en: "The stadium is farther from the library than the gym.",
      pron: "dı STEYdiyım iz FAArdır fram dı LAYbreri den dı cim",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The stadium is farer from the library than the gym.",
      pron: "dı STEYdiyım iz FAArır fram dı LAYbreri den dı cim",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'far' düzensiz bir sıfattır; '-er' alarak 'farer' olmaz, 'farther' olur."
    },
    {
      en: "The stadium is more far from the library than the gym.",
      pron: "dı STEYdiyım iz moor faar fram dı LAYbreri den dı cim",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'far' sıfatı 'more far' biçiminde değil 'farther' olarak çekimlenir."
    },
    {
      en: "The stadium is the farthest place from the library.",
      pron: "dı STEYdiyım iz dı FAARdıst pleys fram dı LAYbreri",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak spor salonuyla kıyaslama yapmaz, kütüphaneden en uzak yeri bildirir."
    },
    {
      en: "The stadium is farther from the library then the gym.",
      pron: "dı STEYdiyım iz FAArdır fram dı LAYbreri den dı cim",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "'Far' mesafe anlamında düzensiz bir sıfattır; iki yeri kıyaslarken 'farther than' kalıbı kullanılır.",
  expEN: "'Far' is irregular for distance; use 'farther than' when comparing two places.",
  expUA: "'Far' для відстані є винятком; для порівняння двох місць вживається 'farther than'."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Düzensiz En Üstünlük (good → the best)",
  tr: "O, meslektaşımdan aldığım en iyi tavsiyeydi.",
  ua: "Це була́ найкра́ща пора́да від мого́ коле́ги.",
  uaPron: "tse buLA nayKRAşça poRAda vid moHO koLEhı",
  correctIndex: 2,
  options: [
    {
      en: "That was best advice from my colleague.",
      pron: "det vaz best edVAYS fram may KAliig",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'best' kelimesinin önünde mutlaka 'the' ('the best') bulunmalıdır."
    },
    {
      en: "That was the goodest advice from my colleague.",
      pron: "det vaz dı GUdıst edVAYS fram may KAliig",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'good' düzensiz bir sıfattır; en üstünlük hali 'goodest' değil 'the best' olur."
    },
    {
      en: "That was the best advice from my colleague.",
      pron: "det vaz dı best edVAYS fram may KAliig",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Her advice was better than the advice from my boss.",
      pron: "hör edVAYS vaz BEtır den di edVAYS fram may bas",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en iyi tavsiyeyi değil, patronun tavsiyesiyle kıyaslamayı bildirir."
    },
    {
      en: "That was the most best advice from my colleague.",
      pron: "det vaz dı moust best edVAYS fram may KAliig",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'best' zaten en üstünlük bildirdiği için önüne tekrar 'most' getirilmez."
    }
  ],
  expTR: "'Good' düzensiz bir sıfattır; en üstünlük hali her zaman 'the best' şeklinde kurulur ve 'the' tanımlığı atlanmaz.",
  expEN: "'Good' is irregular; its superlative form is always 'the best', and 'the' must be included.",
  expUA: "'Good' — виняток; його найвищий ступінь завжди має форму 'the best', і артикль 'the' не опускається."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Bugünkü toplantı dünkü toplantıdan daha önemlidir.",
  ua: "Зу́стріч сього́дні важливі́ша за зу́стріч учо́ра.",
  uaPron: "ZUstriç syoHODni vajlıVİşa za ZUstriç uÇOra",
  correctIndex: 2,
  options: [
    {
      en: "The meeting today is importanter than the meeting yesterday.",
      pron: "dı Mİİting tıDEY iz imPOORtıntır den dı Mİİting YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'important' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "The meeting today is the most important event in the company.",
      pron: "dı Mİİting tıDEY iz dı moust imPOORtınt iVENT in dı KAMpıni",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak dünkü toplantıyla kıyaslama yapmaz, şirketteki en önemli etkinliği bildirir."
    },
    {
      en: "The meeting today is more important than the meeting yesterday.",
      pron: "dı Mİİting tıDEY iz moor imPOORtınt den dı Mİİting YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The meeting today is more importanter than the meeting yesterday.",
      pron: "dı Mİİting tıDEY iz moor imPOORtıntır den dı Mİİting YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "The meeting today is more important then the meeting yesterday.",
      pron: "dı Mİİting tıDEY iz moor imPOORtınt den dı Mİİting YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki durumu kıyaslarken 'more + sıfat + than' (more important than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more important than) to compare two events with multi-syllable adjectives.",
  expUA: "Для порівняння двох подій з багатоскладовими прикметниками вживається 'more + прикметник + than' (more important than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Bu, bugün üniversitedeki en uzun kuyruktur.",
  ua: "Це найдо́вша че́рга в університе́ті сього́дні.",
  uaPron: "tse nayDOVşa ÇERha v universiTEti syoHODni",
  correctIndex: 0,
  options: [
    {
      en: "This is the longest queue at the university today.",
      pron: "dis iz dı LONGgıst kyuu et dı yuuNİVÖRsıti tıDEY",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This is longest queue at the university today.",
      pron: "dis iz LONGgıst kyuu et dı yuuNİVÖRsıti tıDEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative (en üstünlük) sıfatların önünde mutlaka 'the' tanımlığı ('the longest') bulunmalıdır."
    },
    {
      en: "This is the most longest queue at the university today.",
      pron: "dis iz dı moust LONGgıst kyuu et dı yuuNİVÖRsıti tıDEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "This queue is longer than the line yesterday.",
      pron: "dis kyuu iz LONGgır den dı layn YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en uzun kuyruğu değil, dünkü sırayla kıyaslamayı bildirir."
    },
    {
      en: "This is the longer queue at the university today.",
      pron: "dis iz dı LONGgır kyuu et dı yuuNİVÖRsıti tıDEY",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en uzun' anlamı için '-er' değil '-est' takısı ('the longest') kullanılmalıdır."
    }
  ],
  expTR: "Kısa sıfatlarla bir yerdeki en üstün özelliği bildirirken 'the + sıfat-est' (the longest) kalıbı kullanılır.",
  expEN: "Use 'the + adjective-est' (the longest) with short adjectives to show the highest degree in a place.",
  expUA: "З короткими прикметниками для найвищого ступеня вживається 'the + прикметник-est' (the longest)."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Tamirci bisikleti müşteri kadar dikkatli kontrol ediyor.",
  ua: "Меха́нік перевіря́є велосипе́д так са́мо ува́жно, як кліє́нт.",
  uaPron: "meHAnik pereviRYAye velosıPED tak SAmo uVAJno, yak kliYENT",
  correctIndex: 4,
  options: [
    {
      en: "The mechanic checks the bicycle as careful as the customer.",
      pron: "dı mıKEnik çeks dı BAYsıkıl ez KEIRful ez dı KAStımır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'checks' fiilini nitelemek için sıfat ('careful') değil zarf ('carefully') kullanılmalıdır."
    },
    {
      en: "The mechanic checks the bicycle as more carefully as the customer.",
      pron: "dı mıKEnik çeks dı BAYsıkıl ez moor KEIRfuli ez dı KAStımır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; yalın zarf ('carefully') gerekir."
    },
    {
      en: "The mechanic checks the bicycle more carefully than the customer.",
      pron: "dı mıKEnik çeks dı BAYsıkıl moor KEIRfuli den dı KAStımır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha dikkatli kontrol ettiğini bildirir."
    },
    {
      en: "The mechanic checks the bicycle as carefully than the customer.",
      pron: "dı mıKEnik çeks dı BAYsıkıl ez KEIRfuli den dı KAStımır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "The mechanic checks the bicycle as carefully as the customer.",
      pron: "dı mıKEnik çeks dı BAYsıkıl ez KEIRfuli ez dı KAStımır",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    }
  ],
  expTR: "Bir eylemin ('checks') aynı biçimde yapıldığını anlatırken 'as + zarf + as' (as carefully as) kalıbı kullanılır.",
  expEN: "Use 'as + adverb + as' (as carefully as) to compare how an action is performed equally.",
  expUA: "Для порівняння способу дії на рівних вживається 'as + прислівник + as' (as carefully as)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Sıfat Karşılaştırması (bad → worse than)",
  tr: "Fabrika yakınındaki gürültü parktaki gürültüden daha kötüdür.",
  ua: "Шум бі́ля фа́брики гі́рший за шум у па́рку.",
  uaPron: "şum Bİlya FAbrikı HİRşıy za şum u PARku",
  correctIndex: 1,
  options: [
    {
      en: "The noise near the factory is badder than the noise in the park.",
      pron: "dı noyz niır dı FEKtıri iz BEdır den dı noyz in dı paark",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' düzensiz bir sıfattır; '-er' alarak 'badder' olmaz, 'worse' olur."
    },
    {
      en: "The noise near the factory is worse than the noise in the park.",
      pron: "dı noyz niır dı FEKtıri iz vörs den dı noyz in dı paark",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The noise near the factory is more worse than the noise in the park.",
      pron: "dı noyz niır dı FEKtıri iz moor vörs den dı noyz in dı paark",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'worse' zaten karşılaştırma bildirdiği için önüne tekrar 'more' eklenmez."
    },
    {
      en: "The factory has the worst noise in the city.",
      pron: "dı FEKtıri hez dı vörst noyz in dı Sİti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak parkla kıyaslama yapmaz, şehirdeki en kötü gürültüyü bildirir."
    },
    {
      en: "The noise near the factory is more bad than the noise in the park.",
      pron: "dı noyz niır dı FEKtıri iz moor bed den dı noyz in dı paark",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' sıfatı 'more bad' biçiminde değil 'worse' olarak çekimlenir."
    }
  ],
  expTR: "'Bad' düzensiz bir sıfattır; iki durumu kıyaslarken 'worse than', en üstünlük bildirirken 'the worst' kullanılır.",
  expEN: "'Bad' is irregular; use 'worse than' for comparisons and 'the worst' for superlatives.",
  expUA: "'Bad' — виняток; для порівняння вживається 'worse than', а для найвищого ступеня — 'the worst'."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Uzun Sıfat En Üstünlük (the most + sıfat)",
  tr: "O, arkadaşlığımızın en heyecan verici deneyimiydi.",
  ua: "Це був найзахопли́віший до́свід на́шої дру́жби.",
  uaPron: "tse buv nayzahopLIvişıy DOsvid NAşoyi DRUjbı",
  correctIndex: 3,
  options: [
    {
      en: "That was most exciting experience of our friendship.",
      pron: "det vaz moust ikSAYting iksPİRIıns ov aur FRENDşip",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most exciting') bulunmalıdır."
    },
    {
      en: "That was the excitingest experience of our friendship.",
      pron: "det vaz di ikSAYtingıst iksPİRIıns ov aur FRENDşip",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'exciting' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most exciting' olarak kurulur."
    },
    {
      en: "That trip was more exciting than our vacation last year.",
      pron: "det trip vaz moor ikSAYting den aur veyKEYşın last yiır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en heyecan verici deneyimi değil, geçen yılki tatille kıyaslamayı bildirir."
    },
    {
      en: "That was the most exciting experience of our friendship.",
      pron: "det vaz dı moust ikSAYting iksPİRIıns ov aur FRENDşip",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "That was the more exciting experience of our friendship.",
      pron: "det vaz dı moor ikSAYting iksPİRIıns ov aur FRENDşip",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: En üstünlük anlamı için 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Çok heceli sıfatlarda en üstünlük derecesi her zaman 'the most + sıfat' (the most exciting) kalıbıyla kurulur.",
  expEN: "For multi-syllable adjectives, always form the superlative with 'the most + adjective' (the most exciting).",
  expUA: "Для багатоскладових прикметників найвищий ступінь утворюється за допомогою 'the most + прикметник' (the most exciting)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Bu sözleşme eski sözleşmeden daha pahalıdır.",
  ua: "Цей контра́кт доро́жчий за ста́рий контра́кт.",
  uaPron: "tsey konTRAKT doROJçıy za staRIY konTRAKT",
  correctIndex: 0,
  options: [
    {
      en: "This contract is more expensive than the old contract.",
      pron: "dis KANtrekt iz moor iksPENsiv den di ould KANtrekt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This contract is expensiver than the old contract.",
      pron: "dis KANtrekt iz iksPENsivır den di ould KANtrekt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'expensive' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "This contract is the most expensive contract in the company.",
      pron: "dis KANtrekt iz dı moust iksPENsiv KANtrekt in dı KAMpıni",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eski sözleşmeyle kıyaslama yapmaz, şirketteki en pahalı sözleşmeyi bildirir."
    },
    {
      en: "This contract is more expensiver than the old contract.",
      pron: "dis KANtrekt iz moor iksPENsivır den di ould KANtrekt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "This contract is more expensive then the old contract.",
      pron: "dis KANtrekt iz moor iksPENsiv den di ould KANtrekt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki belgeyi veya nesneyi kıyaslarken 'more + sıfat + than' (more expensive than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more expensive than) to compare two things with multi-syllable adjectives.",
  expUA: "Для порівняння двох речей з багатоскладовими прикметниками вживається 'more + прикметник + than' (more expensive than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the + sıfat-est)",
  tr: "Otoyola ulaşmanın en hızlı yolu hangisidir?",
  ua: "Яки́й найшви́дший шлях діста́тися до шосе́?",
  uaPron: "yaKIY nayŞVIDşıy şlyah disTAtısya do şoSE",
  correctIndex: 3,
  options: [
    {
      en: "Which is fastest way to reach the highway?",
      pron: "viç iz FAStıst vey tu riiç dı HAYvey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the fastest') bulunmalıdır."
    },
    {
      en: "Is this road faster than the old street?",
      pron: "iz dis roud FAStır den di ould striit",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en hızlı yolu değil, iki yolun kıyaslamasını sorar."
    },
    {
      en: "Which is the most fastest way to reach the highway?",
      pron: "viç iz dı moust FAStıst vey tu riiç dı HAYvey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "Which is the fastest way to reach the highway?",
      pron: "viç iz dı FAStıst vey tu riiç dı HAYvey",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is the faster way to reach the highway?",
      pron: "viç iz dı FAStır vey tu riiç dı HAYvey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken '-er' değil '-est' ('the fastest') kullanılır."
    }
  ],
  expTR: "Kısa sıfatlarla tüm seçenekler arasından en üstün olanı sorarken 'Which is + the + sıfat-est' (the fastest) kalıbı kullanılır.",
  expEN: "Use 'Which is + the + adjective-est' (the fastest) to ask for the superlative choice among options.",
  expUA: "Щоб запитати про найвищий ступінь серед усіх варіантів, вживається 'Which is + the + прикметник-est' (the fastest)."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Olumsuz Eşitlik (not as + sıfat + as)",
  tr: "Buradaki internet bağlantısı şehir merkezindeki bağlantı kadar güçlü değil.",
  ua: "Інтерне́т-з'єдна́ння тут не таке́ си́льне, як у це́нтрі мі́ста.",
  uaPron: "interNET-zyedNANnya tut ne taKE SILne, yak u TSENtri MİSta",
  correctIndex: 1,
  options: [
    {
      en: "The internet connection here is not as stronger as the connection downtown.",
      pron: "di İNtırnet kıNEKşın hiır iz nat ez STRONGgır ez dı kıNEKşın daunTAUN",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış sıfat ('stronger') konmaz; yalın hal ('strong') gerekir."
    },
    {
      en: "The internet connection here is not as strong as the connection downtown.",
      pron: "di İNtırnet kıNEKşın hiır iz nat ez strong ez dı kıNEKşın daunTAUN",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "The connection downtown is stronger than the internet connection here.",
      pron: "dı kıNEKşın daunTAUN iz STRONGgır den di İNtırnet kıNEKşın hiır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak olumsuz eşitlik değil, daha güçlü olduğunu bildirir."
    },
    {
      en: "The internet connection here is not as strong than the connection downtown.",
      pron: "di İNtırnet kıNEKşın hiır iz nat ez strong den dı kıNEKşın daunTAUN",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "The internet connection here is not strong as the connection downtown.",
      pron: "di İNtırnet kıNEKşın hiır iz nat strong ez dı kıNEKşın daunTAUN",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Olumsuz eşitlik kalıbında sıfattan önceki ilk 'as' atlanamaz."
    }
  ],
  expTR: "'Kadar ... değil' anlamı vermek için 'not as + yalın sıfat + as' (not as strong as) kalıbı kullanılır.",
  expEN: "Use 'not as + base adjective + as' (not as strong as) to express an unequal comparison.",
  expUA: "Щоб сказати «не такий ..., як», вживається 'not as + початковий прикметник + as' (not as strong as)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Zarf Karşılaştırması (well → better than)",
  tr: "Takım arkadaşım koşu pistinde partnerinden daha iyi koşuyor.",
  ua: "Мій това́риш по кома́нді бі́гає на бігові́й дорі́жці кра́ще за свого́ партне́ра.",
  uaPron: "miy toVArış po koMANdi Bİhaye na bihoVİY doRİjtsi KRAşçe za svoHO partNEra",
  correctIndex: 4,
  options: [
    {
      en: "My teammate runs gooder than his partner on the running track.",
      pron: "may Tİİmmeyt ranz GUdır den hiz PAARTnır on dı RAning trek",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Zarf Hatası: 'well' zarfının karşılaştırma hali 'gooder' değil 'better' olur."
    },
    {
      en: "My teammate runs more well than his partner on the running track.",
      pron: "may Tİİmmeyt ranz moor vel den hiz PAARTnır on dı RAning trek",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Zarf Hatası: 'well' düzensizdir; 'more well' değil 'better' olarak kullanılır."
    },
    {
      en: "My teammate runs the best on the running track.",
      pron: "may Tİİmmeyt ranz dı best on dı RAning trek",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak partneriyle kıyaslama yapmaz, pistte en iyi koşan kişiyi bildirir."
    },
    {
      en: "My teammate runs more better than his partner on the running track.",
      pron: "may Tİİmmeyt ranz moor BEtır den hiz PAARTnır on dı RAning trek",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'better' zaten karşılaştırma bildirdiği için önüne tekrar 'more' eklenmez."
    },
    {
      en: "My teammate runs better than his partner on the running track.",
      pron: "may Tİİmmeyt ranz BEtır den hiz PAARTnır on dı RAning trek",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "'Well' (iyi) zarfı düzensizdir; bir eylemin ('runs') daha iyi yapıldığını anlatırken 'better than' kullanılır.",
  expEN: "'Well' is an irregular adverb; use 'better than' when comparing how well an action is performed.",
  expUA: "'Well' — неправильний прислівник; для порівняння якості дії вживається 'better than'."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Uzun Sıfat En Üstünlük (the most + sıfat)",
  tr: "Bu el feneri sırt çantamdaki en faydalı şeydir.",
  ua: "Цей ліхта́рик — найкори́сніша річ у моє́му рюкзаку́.",
  uaPron: "tsey lihTArik — naykoRİsnişa riç u moYEmu ryukzaKU",
  correctIndex: 2,
  options: [
    {
      en: "That flashlight is most useful thing in my backpack.",
      pron: "det FLEŞlayt iz moust YUUSfıl θing in may BEKpek",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most useful') bulunmalıdır."
    },
    {
      en: "That flashlight is the usefulest thing in my backpack.",
      pron: "det FLEŞlayt iz dı YUUSfılıst θing in may BEKpek",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'useful' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most useful' olarak kullanılır."
    },
    {
      en: "That flashlight is the most useful thing in my backpack.",
      pron: "det FLEŞlayt iz dı moust YUUSfıl θing in may BEKpek",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "That flashlight is more useful than my old phone.",
      pron: "det FLEŞlayt iz moor YUUSfıl den may ould foun",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak sırt çantasındaki en faydalı şeyi değil, telefonla kıyaslamayı bildirir."
    },
    {
      en: "That flashlight is the more useful thing in my backpack.",
      pron: "det FLEŞlayt iz dı moor YUUSfıl θing in may BEKpek",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: En üstünlük anlamı için 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Çok heceli sıfatlarda en üstünlük derecesi 'the most + sıfat' (the most useful) kalıbıyla kurulur.",
  expEN: "For multi-syllable adjectives, form the superlative with 'the most + adjective' (the most useful).",
  expUA: "Для багатоскладових прикметників найвищий ступінь утворюється за допомогою 'the most + прикметник' (the most useful)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Yeni program eski rapordan daha güvenilirdir.",
  ua: "Нови́й гра́фік наді́йніший за ста́рий звіт.",
  uaPron: "noVIY HRAfik naDİYnişıy za staRIY zvit",
  correctIndex: 2,
  options: [
    {
      en: "The new schedule is reliabler than the old report.",
      pron: "dı nyuu SKEcul iz riLAYıbılır den di ould riPOORT",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'reliable' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "The new schedule is the most reliable plan in the company.",
      pron: "dı nyuu SKEcul iz dı moust riLAYıbıl plen in dı KAMpıni",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eski raporla kıyaslama yapmaz, şirketteki en güvenilir planı bildirir."
    },
    {
      en: "The new schedule is more reliable than the old report.",
      pron: "dı nyuu SKEcul iz moor riLAYıbıl den di ould riPOORT",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The new schedule is more reliabler than the old report.",
      pron: "dı nyuu SKEcul iz moor riLAYıbılır den di ould riPOORT",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "The new schedule is more reliable then the old report.",
      pron: "dı nyuu SKEcul iz moor riLAYıbıl den di ould riPOORT",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki belgeyi veya planı kıyaslarken 'more + sıfat + than' (more reliable than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more reliable than) to compare two things with multi-syllable adjectives.",
  expUA: "Для порівняння двох речей з багатоскладовими прикметниками вживається 'more + прикметник + than' (more reliable than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Düzensiz En Üstünlük (bad → the worst)",
  tr: "Bu fatura şimdiye kadar gördüğüm en kötü faturaydı.",
  ua: "Цей раху́нок був найгі́ршим раху́нком, яки́й я ба́чив.",
  uaPron: "tsey raHUnok buv nayHİRşım raHUnkom, yaKIY ya BAçiv",
  correctIndex: 0,
  options: [
    {
      en: "This bill was the worst bill I saw.",
      pron: "dis bil vaz dı vörst bil ay soo",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "This bill was worst bill I saw.",
      pron: "dis bil vaz vörst bil ay soo",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'worst' kelimesinin önünde mutlaka 'the' ('the worst') bulunmalıdır."
    },
    {
      en: "This bill was the baddest bill I saw.",
      pron: "dis bil vaz dı BEdıst bil ay soo",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' düzensiz bir sıfattır; en üstünlük hali 'baddest' değil 'the worst' olur."
    },
    {
      en: "This bill was worse than the last receipt.",
      pron: "dis bil vaz vörs den dı lest riSİİT",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en kötü faturayı değil, son fişle kıyaslamayı bildirir."
    },
    {
      en: "This bill was the most worst bill I saw.",
      pron: "dis bil vaz dı moust vörst bil ay soo",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'worst' zaten en üstünlük bildirdiği için önüne tekrar 'most' getirilmez."
    }
  ],
  expTR: "'Bad' düzensiz bir sıfattır; en üstünlük hali 'the worst' şeklinde kurulur ve 'the' tanımlığı atlanmaz.",
  expEN: "'Bad' is irregular; its superlative form is 'the worst', and 'the' should always be included.",
  expUA: "'Bad' — виняток; його найвищий ступінь — 'the worst', і артикль 'the' не опускається."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Gönüllü polis memuru kadar nazik konuşuyor.",
  ua: "Волонте́р говори́ть так са́мо вві́чливо, як поліце́йський.",
  uaPron: "volonTER hoVOrit tak SAmo vVİÇlıvo, yak poliTSEYskıy",
  correctIndex: 4,
  options: [
    {
      en: "The volunteer speaks as polite as the police officer.",
      pron: "dı valınTİIr spiiks ez pıLAYT ez dı pıLİİS Ofisır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'speaks' fiilini nitelemek için sıfat ('polite') değil zarf ('politely') kullanılmalıdır."
    },
    {
      en: "The volunteer speaks as more politely as the police officer.",
      pron: "dı valınTİIr spiiks ez moor pıLAYTli ez dı pıLİİS Ofisır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; yalın zarf ('politely') gerekir."
    },
    {
      en: "The volunteer speaks more politely than the police officer.",
      pron: "dı valınTİIr spiiks moor pıLAYTli den dı pıLİİS Ofisır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha nazik konuştuğunu bildirir."
    },
    {
      en: "The volunteer speaks as politely than the police officer.",
      pron: "dı valınTİIr spiiks ez pıLAYTli den dı pıLİİS Ofisır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "The volunteer speaks as politely as the police officer.",
      pron: "dı valınTİIr spiiks ez pıLAYTli ez dı pıLİİS Ofisır",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    }
  ],
  expTR: "Bir eylemin ('speaks') eşit düzeyde yapıldığını belirtirken 'as + zarf + as' (as politely as) kalıbı kullanılır.",
  expEN: "Use 'as + adverb + as' (as politely as) to compare how an action is performed equally.",
  expUA: "Для порівняння способу дії на рівних вживається 'as + прислівник + as' (as politely as)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "'-y' ile Biten Sıfat Karşılaştırması (Comparative -ier than)",
  tr: "Bu şemsiye benim cüzdanımdan daha ağırdır.",
  ua: "Ця парасо́лька ва́жча за мій гамане́ць.",
  uaPron: "tsya paraSOLka VAJça za miy hamaNETS",
  correctIndex: 1,
  options: [
    {
      en: "This umbrella is more heavier than my wallet.",
      pron: "dis amBREla iz moor HEviır den may VAlıt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'heavy' sıfatı '-ier' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This umbrella is heavier than my wallet.",
      pron: "dis amBREla iz HEviır den may VAlıt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This umbrella is the heaviest item in my bag.",
      pron: "dis amBREla iz dı HEviıst AYtım in may beg",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak cüzdanla kıyaslama yapmaz, çantadaki en ağır eşyayı bildirir."
    },
    {
      en: "This umbrella is heavyer than my wallet.",
      pron: "dis amBREla iz HEviır den may VAlıt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Yazım Hatası: Ünsüz + 'y' ile biten sıfatlarda 'y' düşer ve '-ier' eklenir ('heavier')."
    },
    {
      en: "This umbrella is heavier then my wallet.",
      pron: "dis amBREla iz HEviır den may VAlıt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Ünsüz + 'y' ile biten sıfatlarda iki nesneyi kıyaslarken 'y' düşer ve '-ier + than' (heavier than) kullanılır.",
  expEN: "For adjectives ending in a consonant + 'y', drop the 'y' and add '-ier + than' (heavier than).",
  expUA: "У прикметниках на приголосну + 'y' літера 'y' замінюється на '-ier + than' (heavier than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the most + sıfat)",
  tr: "Bu şirketteki en dikkatli itfaiyeci kimdir?",
  ua: "Хто найобере́жніший поже́жник у цій компа́нії?",
  uaPron: "hto nayobeREJnışıy poJEjnık u tsiy komPAniyi",
  correctIndex: 3,
  options: [
    {
      en: "Who is most careful firefighter in this company?",
      pron: "huu iz moust KEIRful FAYırfaytır in dis KAMpıni",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most careful') bulunmalıdır."
    },
    {
      en: "Who is the carefulest firefighter in this company?",
      pron: "huu iz dı KEIRfulıst FAYırfaytır in dis KAMpıni",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'careful' sıfatı '-est' almaz; 'the most careful' şeklinde kurulur."
    },
    {
      en: "Is this firefighter more careful than the others?",
      pron: "iz dis FAYırfaytır moor KEIRful den di Adırz",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en dikkatli itfaiyeciyi sormaz, iki grubu kıyaslar."
    },
    {
      en: "Who is the most careful firefighter in this company?",
      pron: "huu iz dı moust KEIRful FAYırfaytır in dis KAMpıni",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Who is the more careful firefighter in this company?",
      pron: "huu iz dı moor KEIRful FAYırfaytır in dis KAMpıni",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün kişiyi sorarken 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "'Careful' gibi '-ful' ile biten sıfatlarla en üstün kişiyi sorarken 'Who is + the most + sıfat' kalıbı kullanılır.",
  expEN: "Use 'Who is + the most + adjective' to ask for the superlative person with adjectives ending in '-ful'.",
  expUA: "Щоб запитати про найвищий ступінь з прикметником на '-ful', вживається 'Who is + the most + прикметник'."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Antrenörümüz yeni takım arkadaşımızdan daha deneyimlidir.",
  ua: "Наш тре́нер більш досві́дчений, ніж наш нови́й това́риш по кома́нді.",
  uaPron: "naş TREner bilş dosVİDçenıy, nij naş noVIY toVArış po koMANdi",
  correctIndex: 4,
  options: [
    {
      en: "Our coach is experienceder than our new teammate.",
      pron: "aur kouç iz iksPİRIınstır den aur nyuu Tİİmmeyt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'experienced' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "Our coach is the most experienced person at the stadium.",
      pron: "aur kouç iz dı moust iksPİRIınst PÖRsın et dı STEYdiyım",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak takım arkadaşıyla kıyaslama yapmaz, stadyumdaki en deneyimli kişiyi bildirir."
    },
    {
      en: "Our coach is more experienceder than our new teammate.",
      pron: "aur kouç iz moor iksPİRIınstır den aur nyuu Tİİmmeyt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "Our coach is more experienced then our new teammate.",
      pron: "aur kouç iz moor iksPİRIınst den aur nyuu Tİİmmeyt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    },
    {
      en: "Our coach is more experienced than our new teammate.",
      pron: "aur kouç iz moor iksPİRIınst den aur nyuu Tİİmmeyt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki kişiyi kıyaslarken 'more + sıfat + than' (more experienced than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more experienced than) to compare two people with multi-syllable adjectives.",
  expUA: "Для порівняння двох людей з багатоскладовими прикметниками вживається 'more + прикметник + than' (more experienced than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Kısa Sıfat En Üstünlük (Superlative - the -est)",
  tr: "Kütüphane mahallemizdeki en sessiz yerdir.",
  ua: "Бібліоте́ка — найтихі́ше мі́сце в на́шому райо́ні.",
  uaPron: "biblioTEka — naytıHİşe MİStse v NAşomu raYOni",
  correctIndex: 2,
  options: [
    {
      en: "The library is quietest place in our neighborhood.",
      pron: "dı LAYbreri iz KVAYıtıst pleys in aur NEYbırhud",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the quietest') bulunmalıdır."
    },
    {
      en: "The library is the most quietest place in our neighborhood.",
      pron: "dı LAYbreri iz dı moust KVAYıtıst pleys in aur NEYbırhud",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "The library is the quietest place in our neighborhood.",
      pron: "dı LAYbreri iz dı KVAYıtıst pleys in aur NEYbırhud",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "The library is quieter than the gym.",
      pron: "dı LAYbreri iz KVAYıtır den dı cim",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en sessiz yeri değil, spor salonuyla kıyaslamayı bildirir."
    },
    {
      en: "The library is the quieter place in our neighborhood.",
      pron: "dı LAYbreri iz dı KVAYıtır pleys in aur NEYbırhud",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: 'en sessiz' anlamı için '-er' değil '-est' takısı ('the quietest') kullanılmalıdır."
    }
  ],
  expTR: "'Quiet' kısa sıfat olarak kabul edilir ve en üstünlük bildirirken 'the quietest' şeklinde kullanılır.",
  expEN: "'Quiet' is treated as a short adjective and takes 'the quietest' in the superlative form.",
  expUA: "'Quiet' вважається коротким прикметником і в найвищому ступені має форму 'the quietest'."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Patronum ekranı meslektaşım kadar hızlı kontrol ediyor.",
  ua: "Мій бос перевіря́є екра́н так са́мо шви́дко, як мій коле́га.",
  uaPron: "miy bos pereviRYAye ekRAN tak SAmo ŞVIDko, yak miy koLEha",
  correctIndex: 0,
  options: [
    {
      en: "My boss checks the screen as quickly as my colleague.",
      pron: "may bas çeks dı skriin ez KVİKli ez may KAliig",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My boss checks the screen as quick as my colleague.",
      pron: "may bas çeks dı skriin ez kvik ez may KAliig",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'checks' fiilini nitelemek için sıfat ('quick') değil zarf ('quickly') kullanılmalıdır."
    },
    {
      en: "My boss checks the screen as more quickly as my colleague.",
      pron: "may bas çeks dı skriin ez moor KVİKli ez may KAliig",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; yalın zarf ('quickly') gerekir."
    },
    {
      en: "My boss checks the screen more quickly than my colleague.",
      pron: "may bas çeks dı skriin moor KVİKli den may KAliig",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha hızlı kontrol ettiğini bildirir."
    },
    {
      en: "My boss checks the screen as quickly than my colleague.",
      pron: "may bas çeks dı skriin ez KVİKli den may KAliig",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    }
  ],
  expTR: "Bir eylemin ('checks') aynı hızda yapıldığını anlatırken 'as + zarf + as' (as quickly as) kalıbı kullanılır.",
  expEN: "Use 'as + adverb + as' (as quickly as) to compare how an action is performed equally.",
  expUA: "Щоб порівняти швидкість дії на рівних, вживається 'as + прислівник + as' (as quickly as)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Sıfat Karşılaştırması (bad → worse than)",
  tr: "Bugünkü trafik kazası dünkü trafikten daha kötüydü.",
  ua: "Дорожня ава́рія сього́дні була́ гі́ршою за вчора́шній рух.",
  uaPron: "doROJnya aVAriya syoHODni buLA HİRşoyu za vçoRAŞniy ruh",
  correctIndex: 3,
  options: [
    {
      en: "The traffic accident today was badder than the traffic yesterday.",
      pron: "dı TREfik EKsidınt tıDEY vaz BEdır den dı TREfik YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' düzensiz bir sıfattır; '-er' alarak 'badder' olmaz, 'worse' olur."
    },
    {
      en: "The traffic accident today was more worse than the traffic yesterday.",
      pron: "dı TREfik EKsidınt tıDEY vaz moor vörs den dı TREfik YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'worse' zaten karşılaştırma bildirdiği için önüne tekrar 'more' eklenmez."
    },
    {
      en: "Today had the worst traffic accident of the week.",
      pron: "tıDEY hed dı vörst TREfik EKsidınt ov dı viik",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak dünkü trafikle kıyaslama yapmaz, haftanın en kötü kazasını bildirir."
    },
    {
      en: "The traffic accident today was worse than the traffic yesterday.",
      pron: "dı TREfik EKsidınt tıDEY vaz vörs den dı TREfik YEStırdey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The traffic accident today was more bad than the traffic yesterday.",
      pron: "dı TREfik EKsidınt tıDEY vaz moor bed den dı TREfik YEStırdey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' sıfatı 'more bad' biçiminde değil 'worse' olarak çekimlenir."
    }
  ],
  expTR: "'Bad' düzensiz bir sıfattır; iki durumu kıyaslarken 'worse than', en üstünlük bildirirken 'the worst' kullanılır.",
  expEN: "'Bad' is irregular; use 'worse than' for comparisons and 'the worst' for superlatives.",
  expUA: "'Bad' — виняток; для порівняння вживається 'worse than', а для найвищого ступеня — 'the worst'."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the most + sıfat)",
  tr: "Üniversite kütüphanesindeki en ilginç kitap hangisidir?",
  ua: "Яка́ кни́га найцікаві́ша в університе́тській бібліоте́ці?",
  uaPron: "yaKA KNIha naytsikaVİşa v universiTETskiy biblioTEtsi",
  correctIndex: 1,
  options: [
    {
      en: "Which is most interesting book in the university library?",
      pron: "viç iz moust İNtrısting buk in dı yuuNİVÖRsıti LAYbreri",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most interesting') bulunmalıdır."
    },
    {
      en: "Which is the most interesting book in the university library?",
      pron: "viç iz dı moust İNtrısting buk in dı yuuNİVÖRsıti LAYbreri",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is the interestingest book in the university library?",
      pron: "viç iz di İNtrıstingıst buk in dı yuuNİVÖRsıti LAYbreri",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'interesting' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most interesting' olarak kullanılır."
    },
    {
      en: "Is this book more interesting than that report?",
      pron: "iz dis buk moor İNtrısting den det riPOORT",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en ilginç kitabı değil, raporla yapılan kıyaslamayı sorar."
    },
    {
      en: "Which is the more interesting book in the university library?",
      pron: "viç iz dı moor İNtrısting buk in dı yuuNİVÖRsıti LAYbreri",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Uzun sıfatlarla bir yerdeki en üstün seçeneği sorarken 'Which is + the most + sıfat' kalıbı kullanılır.",
  expEN: "Use 'Which is + the most + adjective' to ask for the superlative choice with long adjectives.",
  expUA: "Щоб запитати про найвищий ступінь з довгим прикметником, вживається 'Which is + the most + прикметник'."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Tamirci kasiyerden daha yardımseverdi.",
  ua: "Меха́нік був чуйні́шим за каси́ра.",
  uaPron: "meHAnik buv çuyNİşim za kaSIra",
  correctIndex: 3,
  options: [
    {
      en: "The mechanic was helpfuler than the cashier.",
      pron: "dı mıKEnik vaz HELPfılır den dı keŞİIr",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'helpful' sıfatı sonuna '-er' takısı almaz; önüne 'more' getirilerek 'more helpful' kurulur."
    },
    {
      en: "The mechanic was the most helpful person in the company.",
      pron: "dı mıKEnik vaz dı moust HELPfıl PÖRsın in dı KAMpıni",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak kasiyerle kıyaslama yapmaz, şirketteki en yardımsever kişiyi bildirir."
    },
    {
      en: "The mechanic was more helpfuler than the cashier.",
      pron: "dı mıKEnik vaz moor HELPfılır den dı keŞİIr",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "The mechanic was more helpful than the cashier.",
      pron: "dı mıKEnik vaz moor HELPfıl den dı keŞİIr",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The mechanic was more helpful then the cashier.",
      pron: "dı mıKEnik vaz moor HELPfıl den dı keŞİIr",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "'-ful' ile biten sıfatlarla iki kişiyi kıyaslarken 'more + sıfat + than' (more helpful than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more helpful than) to compare two people with adjectives ending in '-ful'.",
  expUA: "З прикметниками на '-ful' для порівняння двох людей вживається 'more + прикметник + than' (more helpful than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Düzensiz En Üstünlük (good → the best)",
  tr: "O, oyundaki en iyi goldü.",
  ua: "Це був найкра́щий гол у грі.",
  uaPron: "tse buv nayKRAşçıy hol u hri",
  correctIndex: 0,
  options: [
    {
      en: "That was the best goal of the game.",
      pron: "det vaz dı best goul ov dı geym",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "That was best goal of the game.",
      pron: "det vaz best goul ov dı geym",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'best' kelimesinin önünde mutlaka 'the' ('the best') bulunmalıdır."
    },
    {
      en: "That was the goodest goal of the game.",
      pron: "det vaz dı GUdıst goul ov dı geym",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'good' düzensiz bir sıfattır; en üstünlük hali 'goodest' değil 'the best' olur."
    },
    {
      en: "That goal was better than the first goal.",
      pron: "det goul vaz BEtır den dı först goul",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak oyundaki en iyi golü değil, ilk golle kıyaslamayı bildirir."
    },
    {
      en: "That was the most best goal of the game.",
      pron: "det vaz dı moust best goul ov dı geym",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'best' zaten en üstünlük bildirdiği için önüne tekrar 'most' getirilmez."
    }
  ],
  expTR: "'Good' düzensiz bir sıfattır; en üstünlük hali her zaman 'the best' şeklinde kurulur ve 'the' tanımlığı atlanmaz.",
  expEN: "'Good' is irregular; its superlative form is 'the best', and 'the' should not be omitted.",
  expUA: "'Good' — виняток; його найвищий ступінь — 'the best', і артикль 'the' не опускається."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Partnerim akrabam kadar iyi yüzüyor.",
  ua: "Мій партне́р пла́ває так са́мо до́бре, як мій ро́дич.",
  uaPron: "miy partNER PLAvaye tak SAmo DObre, yak miy ROdıç",
  correctIndex: 2,
  options: [
    {
      en: "My partner swims as good as my relative.",
      pron: "may PAARTnır svimz ez gud ez may RElıtiv",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'good' sıfattır; 'swims' fiilini nitelemek için zarf olan 'well' ('as well as') kullanılmalıdır."
    },
    {
      en: "My partner swims better than my relative.",
      pron: "may PAARTnır svimz BEtır den may RElıtiv",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha iyi yüzdüğünü bildirir."
    },
    {
      en: "My partner swims as well as my relative.",
      pron: "may PAARTnır svimz ez vel ez may RElıtiv",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "My partner swims as better as my relative.",
      pron: "may PAARTnır svimz ez BEtır ez may RElıtiv",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına karşılaştırma hali ('better') konmaz; yalın zarf ('well') gerekir."
    },
    {
      en: "My partner swims as well than my relative.",
      pron: "may PAARTnır svimz ez vel den may RElıtiv",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    }
  ],
  expTR: "Bir eylemin ('swims') eşit kalitede yapıldığını anlatırken sıfat ('good') değil zarf ('well') kullanılır: 'as well as'.",
  expEN: "Use the adverb 'well' instead of the adjective 'good' to compare an action equally: 'as well as'.",
  expUA: "Для порівняння дії на рівних замість прикметника 'good' вживається прислівник 'well': 'as well as'."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Kısa Sıfat Karşılaştırması (Comparative -r than)",
  tr: "Bu köprü eski otoyoldan daha güvenlidir.",
  ua: "Цей міст безпе́чніший за старе́ шосе́.",
  uaPron: "tsey mist bezPEÇnişıy za staRE şoSE",
  correctIndex: 4,
  options: [
    {
      en: "This bridge is more safer than the old highway.",
      pron: "dis bric iz moor SEYfır den di ould HAYvey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'safe' kısa sıfatı '-r' aldığı için önüne ayrıca 'more' getirilmez."
    },
    {
      en: "This bridge is the safest place in the city.",
      pron: "dis bric iz dı SEYfıst pleys in dı Sİti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak otoyolla kıyaslama yapmaz, şehirdeki en güvenli yeri bildirir."
    },
    {
      en: "This bridge is safe than the old highway.",
      pron: "dis bric iz seyf den di ould HAYvey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Karşılaştırma Eki Eksikliği: 'than' bağlacıyla iki yer kıyaslanırken sıfat '-r' ('safer') almalıdır."
    },
    {
      en: "This bridge is safer then the old highway.",
      pron: "dis bric iz SEYfır den di ould HAYvey",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    },
    {
      en: "This bridge is safer than the old highway.",
      pron: "dis bric iz SEYfır den di ould HAYvey",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "Sonu 'e' ile biten tek heceli sıfatlarda karşılaştırma 'sıfat-r + than' (safer than) kalıbıyla kurulur.",
  expEN: "For short adjectives ending in 'e', add '-r' to form the comparative: 'safer than'.",
  expUA: "У коротких прикметниках на 'e' вищий ступінь утворюється за допомогою '-r': 'safer than'."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the most + sıfat)",
  tr: "Mağazadaki en pahalı bisiklet hangisidir?",
  ua: "Яки́й велосипе́д найдоро́жчий у магази́ні?",
  uaPron: "yaKIY velosıPED naydoROJçıy u mahaZIni",
  correctIndex: 1,
  options: [
    {
      en: "Which is most expensive bicycle in the store?",
      pron: "viç iz moust iksPENsiv BAYsıkıl in dı stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most expensive') bulunmalıdır."
    },
    {
      en: "Which is the most expensive bicycle in the store?",
      pron: "viç iz dı moust iksPENsiv BAYsıkıl in dı stoor",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is the expensivest bicycle in the store?",
      pron: "viç iz di iksPENsivıst BAYsıkıl in dı stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'expensive' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most expensive' olarak kullanılır."
    },
    {
      en: "Is this bicycle more expensive than the blue one?",
      pron: "iz dis BAYsıkıl moor iksPENsiv den dı bluu van",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en pahalı bisikleti değil, mavi olanla kıyaslamayı sorar."
    },
    {
      en: "Which is the more expensive bicycle in the store?",
      pron: "viç iz dı moor iksPENsiv BAYsıkıl in dı stoor",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Uzun sıfatlarla bir yerdeki en üstün seçeneği sorarken 'Which is + the most + sıfat' kalıbı kullanılır.",
  expEN: "Use 'Which is + the most + adjective' to ask for the superlative choice with long adjectives.",
  expUA: "Щоб запитати про найвищий ступінь з довгим прикметником, вживається 'Which is + the most + прикметник'."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Yeni tiyatrodaki koltuklar eski salondaki koltuklardan daha rahattır.",
  ua: "Місця́ в ново́му теа́трі зручні́ші за місця́ в старо́му за́лі.",
  uaPron: "misTSYA v noVOmu teATri zručNİşi za misTSYA v staROmu ZAli",
  correctIndex: 0,
  options: [
    {
      en: "The seats in the new theater are more comfortable than the seats in the old hall.",
      pron: "dı siits in dı nyuu Θİİtır aar moor KAMfırtıbıl den dı siits in di ould hool",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The seats in the new theater are comfortabler than the seats in the old hall.",
      pron: "dı siits in dı nyuu Θİİtır aar KAMfırtıbılır den dı siits in di ould hool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'comfortable' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "The new theater has the most comfortable seats in the city.",
      pron: "dı nyuu Θİİtır hez dı moust KAMfırtıbıl siits in dı Sİti",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eski salonla kıyaslama yapmaz, şehirdeki en rahat koltukları bildirir."
    },
    {
      en: "The seats in the new theater are more comfortabler than the seats in the old hall.",
      pron: "dı siits in dı nyuu Θİİtır aar moor KAMfırtıbılır den dı siits in di ould hool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "The seats in the new theater are more comfortable then the seats in the old hall.",
      pron: "dı siits in dı nyuu Θİİtır aar moor KAMfırtıbıl den dı siits in di ould hool",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki yeri veya nesneyi kıyaslarken 'more + sıfat + than' (more comfortable than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more comfortable than) to compare two things with multi-syllable adjectives.",
  expUA: "Для порівняння двох речей з багатоскладовими прикметниками вживається 'more + прикметник + than' (more comfortable than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Düzensiz En Üstünlük (bad → the worst)",
  tr: "O fırtına kasabadaki en kötü sele neden oldu.",
  ua: "Той шторм спричини́в найгі́ршу по́вінь у місте́чку.",
  uaPron: "toy ştorm sprıçıNIV nayHİRşu POvin u misTEçku",
  correctIndex: 2,
  options: [
    {
      en: "That storm caused worst flood in the town.",
      pron: "det stoorm koozd vörst flad in dı taun",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'worst' kelimesinin önünde mutlaka 'the' ('the worst') bulunmalıdır."
    },
    {
      en: "That storm caused the baddest flood in the town.",
      pron: "det stoorm koozd dı BEdıst flad in dı taun",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' düzensiz bir sıfattır; en üstünlük hali 'baddest' değil 'the worst' olur."
    },
    {
      en: "That storm caused the worst flood in the town.",
      pron: "det stoorm koozd dı vörst flad in dı taun",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "That storm was worse than the storm last year.",
      pron: "det stoorm vaz vörs den dı stoorm last yiır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak en kötü seli değil, geçen yılki fırtınayla kıyaslamayı bildirir."
    },
    {
      en: "That storm caused the most worst flood in the town.",
      pron: "det stoorm koozd dı moust vörst flad in dı taun",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'worst' zaten en üstünlük bildirdiği için önüne tekrar 'most' getirilmez."
    }
  ],
  expTR: "'Bad' düzensiz bir sıfattır; en üstünlük hali 'the worst' şeklinde kurulur ve 'the' tanımlığı atlanmaz.",
  expEN: "'Bad' is irregular; its superlative form is 'the worst', and 'the' should not be omitted.",
  expUA: "'Bad' — виняток; його найвищий ступінь — 'the worst', і артикль 'the' не опускається."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Olumsuz Eşitlik (not as + sıfat + as)",
  tr: "Şehir merkezindeki kafe kütüphane kadar sessiz değil.",
  ua: "Кафе́ в це́нтрі мі́ста не таке́ ти́хе, як бібліоте́ка.",
  uaPron: "kaFE v TSENtri MİSta ne taKE TIhe, yak biblioTEka",
  correctIndex: 4,
  options: [
    {
      en: "The cafe downtown is not as quieter as the library.",
      pron: "dı kaFEY daunTAUN iz nat ez KVAYıtır ez dı LAYbreri",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına '-er' almış sıfat ('quieter') konmaz; yalın hal ('quiet') gerekir."
    },
    {
      en: "The library is quieter than the cafe downtown.",
      pron: "dı LAYbreri iz KVAYıtır den dı kaFEY daunTAUN",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak olumsuz eşitlik yerine kütüphanenin daha sessiz olduğunu bildirir."
    },
    {
      en: "The cafe downtown is not as quiet than the library.",
      pron: "dı kaFEY daunTAUN iz nat ez KVAYıt den dı LAYbreri",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "The cafe downtown is not quiet as the library.",
      pron: "dı kaFEY daunTAUN iz nat KVAYıt ez dı LAYbreri",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Olumsuz eşitlik kalıbında sıfattan önceki ilk 'as' atlanamaz."
    },
    {
      en: "The cafe downtown is not as quiet as the library.",
      pron: "dı kaFEY daunTAUN iz nat ez KVAYıt ez dı LAYbreri",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    }
  ],
  expTR: "'Kadar ... değil' anlamı vermek için 'not as + yalın sıfat + as' (not as quiet as) kalıbı kullanılır.",
  expEN: "Use 'not as + base adjective + as' (not as quiet as) to express an unequal comparison.",
  expUA: "Щоб сказати «не такий ..., як», вживається 'not as + початковий прикметник + as' (not as quiet as)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Zarf Karşılaştırması (more + zarf + than)",
  tr: "Hemşire etiketi hastadan daha dikkatli okuyor.",
  ua: "Медсестра́ чита́є етике́тку ува́жніше за паціє́нта.",
  uaPron: "medsesTRA çıTAye etıKETku uVAJnişe za patsiYEnta",
  correctIndex: 1,
  options: [
    {
      en: "The nurse reads the label carefullier than the patient.",
      pron: "dı nörs riidz dı LEYbıl KEIRfuliır den dı PEYşınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Zarf Çekim Hatası: '-ly' ile biten zarflar '-er' almaz; 'more carefully' şeklinde kurulur."
    },
    {
      en: "The nurse reads the label more carefully than the patient.",
      pron: "dı nörs riidz dı LEYbıl moor KEIRfuli den dı PEYşınt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The nurse is the most careful person at the hospital.",
      pron: "dı nörs iz dı moust KEIRful PÖRsın et dı HAspıtıl",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak hastayla kıyaslama yapmaz, hastanedeki en dikkatli kişiyi bildirir."
    },
    {
      en: "The nurse reads the label more careful than the patient.",
      pron: "dı nörs riidz dı LEYbıl moor KEIRful den dı PEYşınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'reads' fiilini nitelemek için sıfat ('careful') değil zarf ('more carefully') kullanılmalıdır."
    },
    {
      en: "The nurse reads the label more carefully then the patient.",
      pron: "dı nörs riidz dı LEYbıl moor KEIRfuli den dı PEYşınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Bir fiilin ('reads') nasıl yapıldığını kıyaslarken '-ly' ile biten zarfların önüne 'more' getirilir: 'more carefully than'.",
  expEN: "Use 'more + -ly adverb + than' (more carefully than) to compare how an action is performed.",
  expUA: "Для порівняння способу дії з прислівниками на '-ly' вживається 'more + прислівник + than' (more carefully than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the + sıfat-est)",
  tr: "Tren istasyonu yakınındaki en ucuz otel hangisidir?",
  ua: "Яки́й готе́ль найдеше́вший бі́ля залізни́чного вокза́лу?",
  uaPron: "yaKIY hoTEL naydeŞEVşıy Bİlya zalizNIÇnoho vokZAlu",
  correctIndex: 3,
  options: [
    {
      en: "Which is cheapest hotel near the train station?",
      pron: "viç iz Çİİpıst houTEL niır dı treyn STEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the cheapest') bulunmalıdır."
    },
    {
      en: "Which is the most cheapest hotel near the train station?",
      pron: "viç iz dı moust Çİİpıst houTEL niır dı treyn STEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "Is this hotel cheaper than the guest house?",
      pron: "iz dis houTEL Çİİpır den dı gest haus",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en ucuz oteli değil, konukeviyle kıyaslamayı sorar."
    },
    {
      en: "Which is the cheapest hotel near the train station?",
      pron: "viç iz dı Çİİpıst houTEL niır dı treyn STEYşın",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is the cheaper hotel near the train station?",
      pron: "viç iz dı Çİİpır houTEL niır dı treyn STEYşın",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken '-er' değil '-est' ('the cheapest') kullanılır."
    }
  ],
  expTR: "Kısa sıfatlarla bir yerdeki en üstün seçeneği sorarken 'Which is + the + sıfat-est' (the cheapest) kalıbı kullanılır.",
  expEN: "Use 'Which is + the + adjective-est' (the cheapest) to ask for the superlative choice in a place.",
  expUA: "Щоб запитати про найвищий ступінь у групі, вживається 'Which is + the + прикметник-est' (the cheapest)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Bu ayki teslimat hizmeti geçen ayki hizmetten daha güvenilirdir.",
  ua: "Слу́жба доста́вки цьо́го мі́сяця наді́йніша за слу́жбу мину́лого мі́сяця.",
  uaPron: "SLUJba dosTAVkı TSOho Mİsyatsya naDİYnişa za SLUJbu mıNUlloho Mİsyatsya",
  correctIndex: 2,
  options: [
    {
      en: "The delivery service this month is reliabler than the service last month.",
      pron: "dı diLİvıri SÖRvis dis manθ iz riLAYıbılır den dı SÖRvis lest manθ",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'reliable' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "This is the most reliable delivery service in the region.",
      pron: "dis iz dı moust riLAYıbıl diLİvıri SÖRvis in dı Rİİcın",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak geçen ayki hizmetle kıyaslama yapmaz, bölgedeki en güvenilir hizmeti bildirir."
    },
    {
      en: "The delivery service this month is more reliable than the service last month.",
      pron: "dı diLİvıri SÖRvis dis manθ iz moor riLAYıbıl den dı SÖRvis lest manθ",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "The delivery service this month is more reliabler than the service last month.",
      pron: "dı diLİvıri SÖRvis dis manθ iz moor riLAYıbılır den dı SÖRvis lest manθ",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "The delivery service this month is more reliable then the service last month.",
      pron: "dı diLİvıri SÖRvis dis manθ iz moor riLAYıbıl den dı SÖRvis lest manθ",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki hizmeti veya durumu kıyaslarken 'more + sıfat + than' (more reliable than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more reliable than) to compare two services with multi-syllable adjectives.",
  expUA: "Для порівняння двох послуг з багатоскладовими прикметниками вживається 'more + прикметник + than' (more reliable than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Wh- Düzensiz En Üstünlük Sorusu (far → the farthest)",
  tr: "Limandan en uzak ada hangisidir?",
  ua: "Яки́й о́стрів найда́лі від га́вані?",
  uaPron: "yaKIY OStriv nayDAli vid HAvani",
  correctIndex: 4,
  options: [
    {
      en: "Which is farthest island from the harbor?",
      pron: "viç iz FAARdıst AYlınd fram dı HAARbır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'farthest' kelimesinin önünde mutlaka 'the' ('the farthest') bulunmalıdır."
    },
    {
      en: "Which is the farest island from the harbor?",
      pron: "viç iz dı FAArıst AYlınd fram dı HAARbır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'far' düzensiz bir sıfattır; mesafe anlamında en üstünlük hali 'farest' değil 'the farthest' olur."
    },
    {
      en: "Is this island farther from the harbor than the bridge?",
      pron: "iz dis AYlınd FAArdır fram dı HAARbır den dı bric",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en uzak adayı değil, köprüyle yapılan kıyaslamayı sorar."
    },
    {
      en: "Which is the most farthest island from the harbor?",
      pron: "viç iz dı moust FAARdıst AYlınd fram dı HAARbır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'farthest' zaten en üstünlük bildirdiği için önüne tekrar 'most' getirilmez."
    },
    {
      en: "Which is the farthest island from the harbor?",
      pron: "viç iz dı FAARdıst AYlınd fram dı HAARbır",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    }
  ],
  expTR: "'Far' mesafe anlamında düzensiz bir sıfattır; en uzak olanı sorarken 'Which is + the farthest' kalıbı kullanılır.",
  expEN: "'Far' is irregular for distance; use 'Which is + the farthest' to ask for the most distant place.",
  expUA: "'Far' для відстані є винятком; щоб запитати про найвіддаленіше місце, вживається 'Which is + the farthest'."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Zarf Eşitliği (as + zarf + as)",
  tr: "Yeni gönüllü ekip lideri kadar sorunsuz çalışıyor.",
  ua: "Нови́й волонте́р працю́є так са́мо зла́годжено, як лі́дер кома́нди.",
  uaPron: "noVIY volonTER praTSUye tak SAmo ZLAhodjeno, yak Lİder koMANdı",
  correctIndex: 1,
  options: [
    {
      en: "The new volunteer works as smooth as the team leader.",
      pron: "dı nyuu valınTİIr vörks ez smuuθ ez dı tiim Lİİdır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'works' fiilini nitelemek için sıfat ('smooth') değil zarf ('smoothly') kullanılmalıdır."
    },
    {
      en: "The new volunteer works as smoothly as the team leader.",
      pron: "dı nyuu valınTİIr vörks ez SMUUθli ez dı tiim Lİİdır",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "The new volunteer works as more smoothly as the team leader.",
      pron: "dı nyuu valınTİIr vörks ez moor SMUUθli ez dı tiim Lİİdır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; yalın zarf ('smoothly') gerekir."
    },
    {
      en: "The new volunteer works more smoothly than the team leader.",
      pron: "dı nyuu valınTİIr vörks moor SMUUθli den dı tiim Lİİdır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eşitlik değil, daha sorunsuz çalıştığını bildirir."
    },
    {
      en: "The new volunteer works as smoothly than the team leader.",
      pron: "dı nyuu valınTİIr vörks ez SMUUθli den dı tiim Lİİdır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    }
  ],
  expTR: "Bir eylemin ('works') aynı akıcılıkta yapıldığını anlatırken 'as + zarf + as' (as smoothly as) kalıbı kullanılır.",
  expEN: "Use 'as + adverb + as' (as smoothly as) to compare how an action is performed equally.",
  expUA: "Для порівняння способу дії на рівних вживається 'as + прислівник + as' (as smoothly as)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Düzensiz Zarf Karşılaştırması (well → better than)",
  tr: "Geziden sonra Fransızcayı kuzeninden daha iyi konuşuyor.",
  ua: "Пі́сля по́дорожі вона́ говори́ть францу́зькою кра́ще за свого́ кузе́на.",
  uaPron: "Pİslya POdoroji voNA hoVOrit franTSUzkoyu KRAşçe za svoHO kuZEna",
  correctIndex: 0,
  options: [
    {
      en: "She speaks French better than her cousin after the trip.",
      pron: "şii spiiks frenç BEtır den hör KAzın EFtır dı trip",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "She speaks French gooder than her cousin after the trip.",
      pron: "şii spiiks frenç GUdır den hör KAzın EFtır dı trip",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Zarf Hatası: 'well' zarfının karşılaştırma hali 'gooder' değil 'better' olur."
    },
    {
      en: "She speaks French more well than her cousin after the trip.",
      pron: "şii spiiks frenç moor vel den hör KAzın EFtır dı trip",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Zarf Hatası: 'well' düzensizdir; 'more well' şeklinde değil 'better' olarak kullanılır."
    },
    {
      en: "She speaks French the best in her family.",
      pron: "şii spiiks frenç dı best in hör FEmıli",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak kuzeniyle kıyaslama yapmaz, ailesinde en iyi konuşanı bildirir."
    },
    {
      en: "She speaks French better then her cousin after the trip.",
      pron: "şii spiiks frenç BEtır den hör KAzın EFtır dı trip",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "'Well' (iyi) zarfı düzensizdir; bir eylemin ('speaks') daha iyi yapıldığını anlatırken 'better than' kalıbı kullanılır.",
  expEN: "'Well' is an irregular adverb; use 'better than' when comparing how well an action is performed.",
  expUA: "'Well' — неправильний прислівник; для порівняння якості дії вживається 'better than'."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Uzun Sıfat En Üstünlük (the most + sıfat)",
  tr: "O tablo müzedeki en değerli eserdir.",
  ua: "Та карти́на — найцінні́ший експона́т у музе́ї.",
  uaPron: "ta karTIna — naytsinNİşıy ekspoNAT u muZEyi",
  correctIndex: 3,
  options: [
    {
      en: "That painting is most valuable piece in the museum.",
      pron: "det PEYNting iz moust VELyuıbıl piis in dı myuuZİyım",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'most' kelimesinin önünde mutlaka 'the' ('the most valuable') bulunmalıdır."
    },
    {
      en: "That painting is the valuablest piece in the museum.",
      pron: "det PEYNting iz dı VELyuıbılıst piis in dı myuuZİyım",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'valuable' uzun bir sıfattır; sonuna '-est' takısı almaz, 'the most valuable' olarak kullanılır."
    },
    {
      en: "That painting is more valuable than the old clock.",
      pron: "det PEYNting iz moor VELyuıbıl den di ould klak",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak müzedeki en değerli eseri değil, eski saatle kıyaslamayı bildirir."
    },
    {
      en: "That painting is the most valuable piece in the museum.",
      pron: "det PEYNting iz dı moust VELyuıbıl piis in dı myuuZİyım",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "That painting is the more valuable piece in the museum.",
      pron: "det PEYNting iz dı moor VELyuıbıl piis in dı myuuZİyım",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: En üstünlük anlamı için 'the more' değil 'the most' kullanılır."
    }
  ],
  expTR: "Çok heceli sıfatlarda en üstünlük derecesi her zaman 'the most + sıfat' (the most valuable) kalıbıyla kurulur.",
  expEN: "For multi-syllable adjectives, always form the superlative with 'the most + adjective' (the most valuable).",
  expUA: "Для багатоскладових прикметників найвищий ступінь утворюється за допомогою 'the most + прикметник' (the most valuable)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Uzun Sıfat Karşılaştırması (Comparative - more ... than)",
  tr: "Bu yeni güneş paneli eski jeneratörden daha verimlidir.",
  ua: "Ця нова́ со́нячна пане́ль ефекти́вніша за ста́рий генера́тор.",
  uaPron: "tsya noVA SOnyaçna paNEL efekTIVnişa za staRIY heneRAtor",
  correctIndex: 1,
  options: [
    {
      en: "This new solar panel is efficienter than the old generator.",
      pron: "dis nyuu SOUlır PEnıl iz iFİşıntır den di ould CEnıreytır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Kalıp Hatası: 'efficient' çok heceli uzun bir sıfattır; sonuna '-er' almaz, önüne 'more' getirilir."
    },
    {
      en: "This new solar panel is more efficient than the old generator.",
      pron: "dis nyuu SOUlır PEnıl iz moor iFİşınt den di ould CEnıreytır",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    },
    {
      en: "This is the most efficient solar panel on the roof.",
      pron: "dis iz dı moust iFİşınt SOUlır PEnıl on dı ruuf",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak eski jeneratörle kıyaslama yapmaz, çatıdaki en verimli paneli bildirir."
    },
    {
      en: "This new solar panel is more efficienter than the old generator.",
      pron: "dis nyuu SOUlır PEnıl iz moor iFİşıntır den di ould CEnıreytır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'more' ve '-er' takısı aynı sıfat üzerinde birlikte kullanılmaz."
    },
    {
      en: "This new solar panel is more efficient then the old generator.",
      pron: "dis nyuu SOUlır PEnıl iz moor iFİşınt den di ould CEnıreytır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    }
  ],
  expTR: "Çok heceli uzun sıfatlarla iki cihazı kıyaslarken 'more + sıfat + than' (more efficient than) kalıbı kullanılır.",
  expEN: "Use 'more + adjective + than' (more efficient than) to compare two devices with multi-syllable adjectives.",
  expUA: "Для порівняння двох пристроїв з багатоскладовими прикметниками вживається 'more + прикметник + than' (more efficient than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Düzensiz En Üstünlük (bad → the worst)",
  tr: "O, bu kışın en kötü fırtınasıydı.",
  ua: "Це був найгі́рший шторм цієї́ зими́.",
  uaPron: "tse buv nayHİRşıy ştorm tsiYEyi zıMI",
  correctIndex: 3,
  options: [
    {
      en: "That was worst storm of this winter.",
      pron: "det vaz vörst stoorm ov dis VİNtır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda 'worst' kelimesinin önünde mutlaka 'the' ('the worst') bulunmalıdır."
    },
    {
      en: "That was the baddest storm of this winter.",
      pron: "det vaz dı BEdıst stoorm ov dis VİNtır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Düzensiz Sıfat Hatası: 'bad' düzensiz bir sıfattır; en üstünlük hali 'baddest' değil 'the worst' olur."
    },
    {
      en: "That storm was worse than the storm last week.",
      pron: "det stoorm vaz vörs den dı stoorm lest viik",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak bu kışın en kötü fırtınasını değil, geçen haftakiyle kıyaslamayı bildirir."
    },
    {
      en: "That was the worst storm of this winter.",
      pron: "det vaz dı vörst stoorm ov dis VİNtır",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "That was the most worst storm of this winter.",
      pron: "det vaz dı moust vörst stoorm ov dis VİNtır",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: 'worst' zaten en üstünlük bildirdiği için önüne tekrar 'most' getirilmez."
    }
  ],
  expTR: "'Bad' düzensiz bir sıfattır; en üstünlük hali 'the worst' şeklinde kurulur ve 'the' tanımlığı atlanmaz.",
  expEN: "'Bad' is irregular; its superlative form is 'the worst', and 'the' must be included.",
  expUA: "'Bad' — виняток; його найвищий ступінь — 'the worst', і артикль 'the' не опускається."
},
{
  level: "B1",
  sentenceType: "EQUAL_ADVERB",
  category: "Olumsuz Eşitlik (not as + sıfat + as)",
  tr: "Tren istasyonu havaalanı kadar kalabalık değil.",
  ua: "Залізни́чний вокза́л не таки́й лю́дний, як аеропо́рт.",
  uaPron: "zalizNIÇnıy vokZAL ne taKIY LYUDnıy, yak aeroPORT",
  correctIndex: 0,
  options: [
    {
      en: "The train station is not as crowded as the airport.",
      pron: "dı treyn STEYşın iz nat ez KRAUdıd ez di EERport",
      tag: "Equality / Adverb",
      tagClass: "kt-equal",
      whyNotTR: ""
    },
    {
      en: "The train station is not as more crowded as the airport.",
      pron: "dı treyn STEYşın iz nat ez moor KRAUdıd ez di EERport",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: İki 'as' arasına 'more' kelimesi konmaz; sıfat yalın ('crowded') olmalıdır."
    },
    {
      en: "The airport is more crowded than the train station.",
      pron: "di EERport iz moor KRAUdıd den dı treyn STEYşın",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak olumsuz eşitlik yerine havaalanının daha kalabalık olduğunu bildirir."
    },
    {
      en: "The train station is not as crowded than the airport.",
      pron: "dı treyn STEYşın iz nat ez KRAUdıd den di EERport",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Eşitlik yapısında ikinci bağlaç olarak 'than' değil 'as' kullanılmalıdır."
    },
    {
      en: "The train station is not crowded as the airport.",
      pron: "dı treyn STEYşın iz nat KRAUdıd ez di EERport",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'as ... as' Tuzağı: Olumsuz eşitlik kalıbında sıfattan önceki ilk 'as' atlanamaz."
    }
  ],
  expTR: "'Kadar ... değil' anlamı vermek için 'not as + yalın sıfat + as' (not as crowded as) kalıbı kullanılır.",
  expEN: "Use 'not as + base adjective + as' (not as crowded as) to express an unequal comparison.",
  expUA: "Щоб сказати «не такий ..., як», вживається 'not as + початковий прикметник + as' (not as crowded as)."
},
{
  level: "B1",
  sentenceType: "COMPARATIVE",
  category: "Zarf Karşılaştırması (more + zarf + than)",
  tr: "Mimar planı asistandan daha dikkatli inceliyor.",
  ua: "Архіте́ктор перевіря́є план ува́жніше за асисте́нта.",
  uaPron: "arhiTEKtor pereviRYAye plan uVAJnişe za asısTEnta",
  correctIndex: 4,
  options: [
    {
      en: "The architect checks the plan carefullier than the assistant.",
      pron: "di AARkıtekt çeks dı plen KEIRfuliır den di ıSİStınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Zarf Çekim Hatası: '-ly' ile biten zarflar '-er' almaz; 'more carefully' şeklinde kurulur."
    },
    {
      en: "The architect checks the plan more careful than the assistant.",
      pron: "di AARkıtekt çeks dı plen moor KEIRful den di ıSİStınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Sıfat/Zarf Hatası: 'checks' fiilini nitelemek için sıfat ('careful') değil zarf ('more carefully') kullanılmalıdır."
    },
    {
      en: "The architect is the most careful person on the team.",
      pron: "di AARkıtekt iz dı moust KEIRful PÖRsın on dı tiim",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu cümle kurallıdır ancak asistanla kıyaslama yapmaz, ekipteki en dikkatli kişiyi bildirir."
    },
    {
      en: "The architect checks the plan more carefully then the assistant.",
      pron: "di AARkıtekt çeks dı plen moor KEIRfuli den di ıSİStınt",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Bağlaç Hatası: Karşılaştırma yaparken 'then' (sonra) değil 'than' kullanılır."
    },
    {
      en: "The architect checks the plan more carefully than the assistant.",
      pron: "di AARkıtekt çeks dı plen moor KEIRfuli den di ıSİStınt",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: ""
    }
  ],
  expTR: "Bir fiilin ('checks') nasıl yapıldığını kıyaslarken '-ly' ile biten zarfların önüne 'more' getirilir: 'more carefully than'.",
  expEN: "Use 'more + -ly adverb + than' (more carefully than) to compare how an action is performed.",
  expUA: "Для порівняння способу дії з прислівниками на '-ly' вживається 'more + прислівник + than' (more carefully than)."
},
{
  level: "B1",
  sentenceType: "SUPERLATIVE",
  category: "Wh- En Üstünlük Sorusu (the + sıfat-est)",
  tr: "Şehir merkezindeki en yüksek bina hangisidir?",
  ua: "Яка́ будівля найви́ща в це́нтрі мі́ста?",
  uaPron: "yaKA buDİvlya nayVIşça v TSENtri MİSta",
  correctIndex: 2,
  options: [
    {
      en: "Which is tallest building downtown?",
      pron: "viç iz TOOLıst BİLding daunTAUN",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "'the' Eksikliği: Superlative yapılarda sıfatın önünde mutlaka 'the' ('the tallest') bulunmalıdır."
    },
    {
      en: "Is this building taller than the hotel?",
      pron: "iz dis BİLding TOOLır den dı houTEL",
      tag: "Comparative (-er / more)",
      tagClass: "kt-comp",
      whyNotTR: "Zıt Yapı Çeldiricisi: Bu soru kurallıdır ancak en yüksek binayı değil, otelle kıyaslamayı sorar."
    },
    {
      en: "Which is the tallest building downtown?",
      pron: "viç iz dı TOOLıst BİLding daunTAUN",
      tag: "Superlative (the -est / most)",
      tagClass: "kt-sup",
      whyNotTR: ""
    },
    {
      en: "Which is the most tallest building downtown?",
      pron: "viç iz dı moust TOOLıst BİLding daunTAUN",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Çift Karşılaştırma Hatası: '-est' takısı almış sıfatın önüne tekrar 'most' getirilmez."
    },
    {
      en: "Which is the taller building downtown?",
      pron: "viç iz dı TOOLır BİLding daunTAUN",
      tag: "Hatalı Kalıp",
      tagClass: "kt-trap",
      whyNotTR: "Derece Hatası: Grup içindeki en üstün seçeneği sorarken '-er' değil '-est' ('the tallest') kullanılır."
    }
  ],
  expTR: "Kısa sıfatlarla bir yerdeki en üstün seçeneği sorarken 'Which is + the + sıfat-est' (the tallest) kalıbı kullanılır.",
  expEN: "Use 'Which is + the + adjective-est' (the tallest) to ask for the superlative choice in a place.",
  expUA: "Щоб запитати про найвищий ступінь у групі, вживається 'Which is + the + прикметник-est' (the tallest)."
},
  ];
