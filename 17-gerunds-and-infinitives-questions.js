  const GI_QUESTION_BANK = [
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Kafe ve Dostluk (enjoy + V-ing)",
      tr: "Deniz kenarındaki kafede arkadaşlarımla buluşmaktan keyif alırım.",
      ua: "Я люблю́ зустріча́тися з дру́зями в кафе́ бі́ля мо́ря.",
      uaPron: "ya lyubLYU zustriÇAtısya z DRUzyamı v kaFE Bİlya MOrya",
      correctIndex: 0,
      options: [
        {
          en: "I enjoy meeting my friends at the seaside cafe.",
          pron: "ay inCOY Mİİting may frendz et dı Sİİsayd keFEY",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "I enjoy to meet my friends at the seaside cafe.",
          pron: "ay inCOY tuu miit may frendz et dı Sİİsayd keFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'enjoy' fiilinden sonra 'to + V1' (to meet) değil, mutlaka '-ing' (meeting) gelir."
        },
        {
          en: "I enjoy meet my friends at the seaside cafe.",
          pron: "ay inCOY miit may frendz et dı Sİİsayd keFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'enjoy' fiilinden sonra gelen ikinci fiil yalın (meet) bırakılamaz, '-ing' almalıdır."
        },
        {
          en: "I am enjoy meeting my friends at the seaside cafe.",
          pron: "ay em inCOY Mİİting may frendz et dı Sİİsayd keFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu cümlelerinde fiilden önce 'am' yardımcı fiili getirilmez."
        },
        {
          en: "I enjoy for meeting my friends at the seaside cafe.",
          pron: "ay inCOY for Mİİting may frendz et dı Sİİsayd keFEY",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'enjoy' fiili araya 'for' edatı almadan doğrudan '-ing' alır (enjoy meeting)."
        }
      ],
      expTR: "'Enjoy' (keyif almak) fiilinden sonra gelen eylem her zaman Gerund (-ing) formunda kullanılır (enjoy meeting).",
      expEN: "Verbs like 'enjoy' are always followed by a gerund (-ing), never by 'to + infinitive' (enjoy meeting).",
      expUA: "Після дієслова 'enjoy' завжди вживається герундій із закінченням -ing (enjoy meeting)."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Seyahat Kararı (decide + to V1)",
      tr: "Arkadaşlarım bu hafta sonu trenle sahile gitmeye karar verdiler.",
      ua: "Мої́ дру́зі вирі́шили пої́хати по́їздом на узбере́жжя ци́ми вихідни́ми.",
      uaPron: "moYİ DRUzi VIrışıli poYİhatı POyizdom na uzbeREJjya TSImı vıhidNImı",
      correctIndex: 1,
      options: [
        {
          en: "My friends decided going to the coast by train this weekend.",
          pron: "may frendz diSAYdıd GOUing tuu dı koust bay treyn dis Vİİkend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'decide' (karar vermek) fiilinden sonra '-ing' (going) değil 'to + V1' (to go) kullanılır."
        },
        {
          en: "My friends decided to go to the coast by train this weekend.",
          pron: "may frendz diSAYdıd tuu gou tuu dı koust bay treyn dis Vİİkend",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "My friends decided go to the coast by train this weekend.",
          pron: "may frendz diSAYdıd gou tuu dı koust bay treyn dis Vİİkend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'decide' fiilinden sonra araya 'to' eklenmeden yalın fiil (go) kullanılmaz."
        },
        {
          en: "My friends decided for going to the coast by train this weekend.",
          pron: "may frendz diSAYdıd for GOUing tuu dı koust bay treyn dis Vİİkend",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'decide' fiili 'for going' değil 'to + V1' (to go) yapısıyla kullanılır."
        },
        {
          en: "My friends decided to going to the coast by train this weekend.",
          pron: "may frendz diSAYdıd tuu GOUing tuu dı koust bay treyn dis Vİİkend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'decide' sonrasında 'to + V1' gelir; 'to' mastar ekinden sonra fiil '-ing' almaz."
        }
      ],
      expTR: "'Decide' (karar vermek) fiili kendisinden sonra gelen fiili 'to + V1' (Infinitive) olarak alır (decided to go).",
      expEN: "The verb 'decide' is followed by the infinitive 'to + base verb' (decided to go).",
      expUA: "Після дієслова 'decide' вживається інфінітив із часткою 'to' (decided to go)."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Görev/Hatırlama (remember + to V1)",
      tr: "Havaalanına gitmeden önce pasaportunu almayı unutma (hatırla).",
      ua: "Не забу́дь взя́ти свій па́спорт пе́ред пої́здкою в аеропо́рт.",
      uaPron: "ne zaBUD VZYAtı sviy PASport PEred poYİZDkoyu v aeroPORT",
      correctIndex: 2,
      options: [
        {
          en: "Remember taking your passport before going to the airport.",
          pron: "riMEMbır TEYking yor PASport biFOOR GOUing tuu dı EERport",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'remember + V-ing' geçmişte yapılmış bir olayı hatırlamak demektir; burada henüz yapılmamış bir görevi hatırlatma ('to take') vardır."
        },
        {
          en: "Remember take your passport before going to the airport.",
          pron: "riMEMbır teyk yor PASport biFOOR GOUing tuu dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra yalın fiil (take) değil, görev bildirirken 'to take' kullanılır."
        },
        {
          en: "Remember to take your passport before going to the airport.",
          pron: "riMEMbır tuu teyk yor PASport biFOOR GOUing tuu dı EERport",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "Remember for taking your passport before going to the airport.",
          pron: "riMEMbır for TEYking yor PASport biFOOR GOUing tuu dı EERport",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiili 'for' edatı almaz; yapılacak bir işi hatırlatırken 'remember to + V1' kullanılır."
        },
        {
          en: "Remember to taking your passport before going to the airport.",
          pron: "riMEMbır tuu TEYking yor PASport biFOOR GOUing tuu dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın (take) kalır."
        }
      ],
      expTR: "'Remember + to + V1' henüz yapılmamış bir görevi veya sorumluluğu unutmamayı ifade eder (Remember to take).",
      expEN: "'Remember + to + V1' means not forgetting to do a necessary task or duty (Remember to take).",
      expUA: "'Remember + to + V1' означає не забути виконати важливу дію чи обов'язок (Remember to take)."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund Özne Konumu - Spor ve Sağlık (V-ing Subject)",
      tr: "Açık havada koşmak bana her zaman büyük bir enerji verir.",
      ua: "Біг на сві́жому пові́трі завжди́ дає́ мені́ бага́то ене́ргії.",
      uaPron: "bih na SVİjomu poVİTri zavjDI daYE meNİ baHAto eNERhiyi",
      correctIndex: 3,
      options: [
        {
          en: "Run in the fresh air always gives me great energy.",
          pron: "ran in dı freş eer OOLveyz givz mii greyt Enırci",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir eylemi cümlenin öznesi yaparken yalın fiil ('Run') değil, isimleşmiş '-ing' ('Running') hali kullanılır."
        },
        {
          en: "Running in the fresh air always give me great energy.",
          pron: "RAning in dı freş eer OOLveyz giv mii greyt Enırci",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Gerund özne ('Running') tekil kabul edilir, bu yüzden fiil '-s' takısı (gives) almalıdır."
        },
        {
          en: "For running in the fresh air always gives me great energy.",
          pron: "for RAning in dı freş eer OOLveyz givz mii greyt Enırci",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund yapısının başına 'For' edatı getirilmez."
        },
        {
          en: "Running in the fresh air always gives me great energy.",
          pron: "RAning in dı freş eer OOLveyz givz mii greyt Enırci",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "To running in the fresh air always gives me great energy.",
          pron: "tuu RAning in dı freş eer OOLveyz givz mii greyt Enırci",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'To' ile '-ing' aynı anda kullanılmaz; özne konumunda doğrudan 'Running' kullanılır."
        }
      ],
      expTR: "Bir fiil cümlenin öznesi olduğunda '-ing' (Gerund) alarak isimleşir ve tekil fiil ile çekimlenir (Running ... gives).",
      expEN: "When a verb acts as the subject of a sentence, it takes the -ing form (Gerund) and uses a singular verb (Running ... gives).",
      expUA: "Коли дієслово виступає підметом у реченні, воно вживається у формі герундія (-ing) і узгоджується з дієсловом в однині."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive - Wh- Sorusu & İstek (want + to V1)",
      tr: "Bu akşam yeni şehirde nerede yemek yemek istiyorsun?",
      ua: "Де ти хо́чеш повече́ряти сього́дні вве́чері в ново́му мі́сті?",
      uaPron: "de tı HOçeş poveÇEryatı syoHODni VVEçeri v noVOmu MİSti",
      correctIndex: 4,
      options: [
        {
          en: "Where do you want eating dinner tonight in the new city?",
          pron: "veer duu yuu vont İİting Dİnır tuNAYT in dı nyuu Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' (istemek) fiilinden sonra '-ing' (eating) değil 'to + V1' (to eat) gelir."
        },
        {
          en: "Where do you want eat dinner tonight in the new city?",
          pron: "veer duu yuu vont iit Dİnır tuNAYT in dı nyuu Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz (want to eat)."
        },
        {
          en: "Where you want to eat dinner tonight in the new city?",
          pron: "veer yuu vont tuu iit Dİnır tuNAYT in dı nyuu Sİti",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman Wh- sorularında özneden ('you') önce 'do' yardımcı fiili gelmelidir."
        },
        {
          en: "Where are you wanting to eat dinner tonight in the new city?",
          pron: "veer aar yuu VONting tuu iit Dİnır tuNAYT in dı nyuu Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' durum fiilidir; '-ing' almaz ve soru 'do' ile sorulur."
        },
        {
          en: "Where do you want to eat dinner tonight in the new city?",
          pron: "veer duu yuu vont tuu iit Dİnır tuNAYT in dı nyuu Sİti",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        }
      ],
      expTR: "'Want' (istemek) fiilinden sonra gelen fiil her zaman 'to + V1' yapısını alır (want to eat).",
      expEN: "The verb 'want' is always followed by 'to + base verb' (want to eat).",
      expUA: "Після дієслова 'want' завжди вживається інфінітив із часткою 'to' (want to eat)."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Amaç İçin Durmak (stop + to V1)",
      tr: "Feribota binmeden önce sıcak çay almak için durduk.",
      ua: "Ми зупини́лися, щоб купи́ти те́плого ча́ю пе́ред поса́дкою на поро́м.",
      uaPron: "mı zupıNılısya, şçob kuPItı TEPloho ÇAyu PEred poSADkoyu na poROM",
      correctIndex: 0,
      options: [
        {
          en: "We stopped to buy warm tea before boarding the ferry.",
          pron: "vii stopt tuu bay vorm tii biFOOR BOORding dı FEri",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "We stopped buying warm tea before boarding the ferry.",
          pron: "vii stopt BAYing vorm tii biFOOR BOORding dı FEri",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stopped buying' çay alma alışkanlığını tamamen bıraktık anlamına gelir; bir şey yapmak için durmayı 'stopped to buy' anlatır."
        },
        {
          en: "We stopped buy warm tea before boarding the ferry.",
          pron: "vii stopt bay vorm tii biFOOR BOORding dı FEri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiilinden sonra amaç bildirirken 'to' eki mutlaka kullanılmalıdır (stopped to buy)."
        },
        {
          en: "We stopped for buying warm tea before boarding the ferry.",
          pron: "vii stopt for BAYing vorm tii biFOOR BOORding dı FEri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir eylemi yapmak amacıyla durmayı ifade ederken 'for buying' değil 'to buy' kullanılır."
        },
        {
          en: "We stopped to buying warm tea before boarding the ferry.",
          pron: "vii stopt tuu BAYing vorm tii biFOOR BOORding dı FEri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın (buy) kalır."
        }
      ],
      expTR: "'Stop + to + V1' başka bir eylemi yapmak amacıyla durmayı (stopped to buy), 'stop + V-ing' ise bir eylemi bırakmayı anlatır.",
      expEN: "'Stop + to + V1' means pausing in order to do something (stopped to buy), whereas 'stop + V-ing' means quitting an action.",
      expUA: "'Stop + to + V1' означає зупинитися, щоб щось зробити (stopped to buy), а 'stop + V-ing' — припинити дію."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Teşekkür (for + V-ing)",
      tr: "Doğru otobüs durağını bulmama yardım ettiğin için teşekkür ederim.",
      ua: "Дя́кую, що допомі́г мені́ знайти́ потрі́бну зупи́нку авто́буса.",
      uaPron: "DYAku-yu, şço dopoMİH meNİ znayTI potRİBnu zuPINku avTObusa",
      correctIndex: 1,
      options: [
        {
          en: "Thank you for to help me find the right bus stop.",
          pron: "tenk yuu for tuu help mii faynd dı rayt bas stop",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'for' bir edattır; edattan sonra 'to help' kullanılamaz, 'helping' olmalıdır."
        },
        {
          en: "Thank you for helping me find the right bus stop.",
          pron: "tenk yuu for HELping mii faynd dı rayt bas stop",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "Thank you for help me find the right bus stop.",
          pron: "tenk yuu for help mii faynd dı rayt bas stop",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'for' edatından sonra fiil yalın (help) değil '-ing' (helping) olmalıdır."
        },
        {
          en: "Thank you to helping me find the right bus stop.",
          pron: "tenk yuu tuu HELping mii faynd dı rayt bas stop",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Teşekkür ederken 'to' değil 'for' edatı kullanılır (thank you for helping)."
        },
        {
          en: "Thank you about help me find the right bus stop.",
          pron: "tenk yuu ıBAUT help mii faynd dı rayt bas stop",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Hem 'for' edatı kullanılmalı hem de fiil '-ing' almalıdır."
        }
      ],
      expTR: "Tüm edatlardan ('for', 'about', 'without' vb.) sonra gelen fiil mutlaka '-ing' (Gerund) alır (for helping).",
      expEN: "Any verb that immediately follows a preposition like 'for' must take the -ing form (for helping).",
      expUA: "Після прийменника 'for' дієслово завжди вживається у формі герундія (-ing): 'for helping'."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Yeni Dil Öğrenme (learn + to V1)",
      tr: "Kız kardeşim yeni arkadaşlarıyla konuşmak için İspanyolca öğreniyor.",
      ua: "Моя́ сестра́ вивча́є іспа́нську мо́ву, щоб спілкува́тися з нови́ми дру́зями.",
      uaPron: "moYA sesTRA vıvÇAye isPANsku MOvu, şçob spilkuVAtısya z noVImı DRUzyamı",
      correctIndex: 2,
      options: [
        {
          en: "My sister is learning Spanish for speak with her new friends.",
          pron: "may SİSdır iz LÖRning SPEniş for spiik vit hör nyuu frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Amaç bildirirken ('konuşmak için') 'for speak' değil 'to speak' (to + V1) kullanılır."
        },
        {
          en: "My sister is learning Spanish speaking with her new friends.",
          pron: "may SİSdır iz LÖRning SPEniş SPİİking vit hör nyuu frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Amaç cümlelerinde '-ing' yerine 'to + V1' (to speak) yapısı tercih edilir."
        },
        {
          en: "My sister is learning Spanish to speak with her new friends.",
          pron: "may SİSdır iz LÖRning SPEniş tuu spiik vit hör nyuu frendz",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "My sister is learning Spanish speak with her new friends.",
          pron: "may SİSdır iz LÖRning SPEniş spiik vit hör nyuu frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Amaç bildiren ikinci fiilin önüne mutlaka 'to' eklenmelidir (to speak)."
        },
        {
          en: "My sister is learning Spanish to speaking with her new friends.",
          pron: "may SİSdır iz LÖRning SPEniş tuu SPİİking vit hör nyuu frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın (speak) kalır."
        }
      ],
      expTR: "İngilizcede amaç bildirirken ('-mek / -mak için') fiilin önüne 'to' getirilir: 'to speak'.",
      expEN: "Use the infinitive of purpose ('to + V1') to explain why someone does something: 'to speak'.",
      expUA: "Для вираження мети дії ('щоб...') в англійській мові вживається інфінітив із часткою 'to': 'to speak'."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Geçmiş Anı (remember + V-ing)",
      tr: "Geçen yaz bu güzel adayı ziyaret ettiğimi çok net hatırlıyorum.",
      ua: "Я ду́же чі́тко пам'ята́ю, як відві́дував цей чудо́вий о́стрів мину́лого лі́та.",
      uaPron: "ya DUje ÇİTko pamyaTAyu, yak vidVİduvav tsey çuDOvıy OStriv mıNUloło Lİta",
      correctIndex: 3,
      options: [
        {
          en: "I clearly remember to visit this lovely island last summer.",
          pron: "ay KLİİRli riMEMbır tuu Vİzit dis LAVli AYlınd laast SAmır",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'last summer' (geçen yaz) geçmişte yaşanmış bir anıyı gösterir; geçmiş anılar için 'to visit' değil 'visiting' kullanılır."
        },
        {
          en: "I clearly remember visit this lovely island last summer.",
          pron: "ay KLİİRli riMEMbır Vİzit dis LAVli AYlınd laast SAmır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra yalın fiil (visit) kullanılamaz, geçmiş anı olduğu için '-ing' (visiting) almalıdır."
        },
        {
          en: "I am clearly remembering visiting this lovely island last summer.",
          pron: "ay em KLİİRli riMEMbıring Vİziting dis LAVli AYlınd laast SAmır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' bir durum fiilidir; '-ing' almaz ('I clearly remember')."
        },
        {
          en: "I clearly remember visiting this lovely island last summer.",
          pron: "ay KLİİRli riMEMbır Vİziting dis LAVli AYlınd laast SAmır",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "I clearly remember for visiting this lovely island last summer.",
          pron: "ay KLİİRli riMEMbır for Vİziting dis LAVli AYlınd laast SAmır",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra 'for' edatı kullanılmaz, doğrudan 'visiting' gelir."
        }
      ],
      expTR: "Geçmişte yaşanmış bir olayı veya anıyı hatırlamaktan bahsederken 'remember + V-ing' kullanılır (remember visiting).",
      expEN: "When recalling a past experience or memory, use 'remember + V-ing' (remember visiting).",
      expUA: "Коли йдеться про спогади з минулого, після дієслова 'remember' вживається форма -ing (remember visiting)."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Wh- Sorusu & Öneri (suggest + V-ing)",
      tr: "Yarın öğleden sonra arkadaşlarımızla ne yapmayı öneriyorsun?",
      ua: "Що ти пропону́єш зроби́ти за́втра пі́сля обі́ду з на́шими дру́зями?",
      uaPron: "şço tı propoNUyeş zroBItı ZAVtra PİSLya oBİdu z NAşımı DRUzyamı",
      correctIndex: 4,
      options: [
        {
          en: "What do you suggest to do tomorrow afternoon with our friends?",
          pron: "vat duu yuu sıCEST tuu duu tuMArou AAFtırnuun vit aur frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'suggest' (önermek) fiilinden sonra 'to + V1' (to do) değil, '-ing' (doing) kullanılır."
        },
        {
          en: "What do you suggest do tomorrow afternoon with our friends?",
          pron: "vat duu yuu sıCEST duu tuMArou AAFtırnuun vit aur frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'suggest' sonrasında fiil yalın (do) bırakılamaz, '-ing' (doing) almalıdır."
        },
        {
          en: "What you suggest doing tomorrow afternoon with our friends?",
          pron: "vat yuu sıCEST DUUing tuMArou AAFtırnuun vit aur frendz",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman Wh- sorularında özneden ('you') önce 'do' yardımcı fiili gelmelidir."
        },
        {
          en: "What does you suggest doing tomorrow afternoon with our friends?",
          pron: "vat daz yuu sıCEST DUUing tuMArou AAFtırnuun vit aur frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile 'does' değil 'do' yardımcı fiili kullanılır."
        },
        {
          en: "What do you suggest doing tomorrow afternoon with our friends?",
          pron: "vat duu yuu sıCEST DUUing tuMArou AAFtırnuun vit aur frendz",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "'Suggest' (önermek) fiilinden sonra doğrudan fiil geliyorsa '-ing' (Gerund) alır (suggest doing).",
      expEN: "The verb 'suggest' is followed directly by a gerund (-ing), not 'to + V1' (suggest doing).",
      expUA: "Після дієслова 'suggest' (пропонувати) вживається герундій із закінченням -ing (suggest doing)."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Sıfat Sonrası Duygu (happy + to V1)",
      tr: "Seni tren istasyonunda tekrar gördüğüme çok mutluyum!",
      ua: "Я ду́же ради́й зно́ву поба́чити тебе́ на залізни́чному вокза́лі!",
      uaPron: "ya DUje raDIY ZNOvu poBAçıtı teBE na zalizNIÇnomu vokZAli",
      correctIndex: 0,
      options: [
        {
          en: "I am so happy to see you again at the train station!",
          pron: "ay em sou HEpi tuu sii yuu ıGEN et dı treyn STEYşın",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "I am so happy seeing you again at the train station!",
          pron: "ay em sou HEpi Sİİing yuu ıGEN et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Duygu bildiren sıfatlardan ('happy', 'glad', 'excited') sonra genellikle 'to + V1' (to see) kullanılır."
        },
        {
          en: "I am so happy see you again at the train station!",
          pron: "ay em sou HEpi sii yuu ıGEN et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'happy' sıfatından sonra fiil yalın (see) gelemez, araya 'to' eklenmelidir (happy to see)."
        },
        {
          en: "I am so happy for see you again at the train station!",
          pron: "ay em sou HEpi for sii yuu ıGEN et dı treyn STEYşın",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Sıfatlardan sonra sebep/duygu belirtirken 'for see' değil 'to see' kullanılır."
        },
        {
          en: "I am so happy to seeing you again at the train station!",
          pron: "ay em sou HEpi tuu Sİİing yuu ıGEN et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın (see) kalır."
        }
      ],
      expTR: "'Happy', 'glad', 'surprised' gibi duygu bildiren sıfatlardan sonra 'to + V1' (Infinitive) yapısı kullanılır (happy to see).",
      expEN: "Adjectives expressing feelings like 'happy' are followed by 'to + base verb' (happy to see).",
      expUA: "Після прикметників, що виражають емоції (наприклад, 'happy'), вживається інфінітив 'to + V1' (happy to see)."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Eylemi Bırakmak (stop + V-ing)",
      tr: "Yolcular uçak kalkarken konuşmayı bıraktılar (kestiler).",
      ua: "Пасажи́ри припини́ли розмовля́ти, коли́ літа́к зліта́в.",
      uaPron: "pasaJIrı prıpıNIli rozmovLYAtı, koLI liTAK zliTAV",
      correctIndex: 1,
      options: [
        {
          en: "The passengers stopped to talk when the plane took off.",
          pron: "dı PEsıncırz stopt tuu took ven dı pleyn tuk of",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stopped to talk' konuşmak için durdular anlamına gelir; devam eden konuşmayı kesmek 'stopped talking' demektir."
        },
        {
          en: "The passengers stopped talking when the plane took off.",
          pron: "dı PEsıncırz stopt TOKing ven dı pleyn tuk of",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "The passengers stopped talk when the plane took off.",
          pron: "dı PEsıncırz stopt took ven dı pleyn tuk of",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiilinden sonra yalın fiil (talk) kullanılamaz, '-ing' (talking) almalıdır."
        },
        {
          en: "The passengers stopped for talking when the plane took off.",
          pron: "dı PEsıncırz stopt for TOKing ven dı pleyn tuk of",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiili araya 'for' edatı almadan doğrudan '-ing' alır (stopped talking)."
        },
        {
          en: "The passengers stopped to talking when the plane took off.",
          pron: "dı PEsıncırz stopt tuu TOKing ven dı pleyn tuk of",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir eylemi bırakmayı anlatırken 'to' kullanılmaz, doğrudan 'talking' gelir."
        }
      ],
      expTR: "Yapılmakta olan bir eylemi durdurmak veya bırakmak için 'stop + V-ing' kalıbı kullanılır (stopped talking).",
      expEN: "Use 'stop + V-ing' when an ongoing action comes to an end (stopped talking).",
      expUA: "Щоб сказати про припинення дії, після дієслова 'stop' вживається форма -ing (stopped talking)."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Pratik Yapma (practice + V-ing)",
      tr: "Her akşam arkadaşlarımızla İngilizce konuşma pratiği yaparız.",
      ua: "Щове́чора ми практику́ємося розмовля́ти англі́йською з на́шими дру́зями.",
      uaPron: "şçoVEçora mı praktıKUyemosya rozmovLYAtı anhLİYskoyu z NAşımı DRUzyamı",
      correctIndex: 2,
      options: [
        {
          en: "We practice to speak English with our friends every evening.",
          pron: "vii PREKtis tuu spiik İNGliş vit aur frendz EVri İİVning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'practice' (pratik yapmak) fiilinden sonra 'to + V1' (to speak) değil '-ing' (speaking) gelir."
        },
        {
          en: "We practice speak English with our friends every evening.",
          pron: "vii PREKtis spiik İNGliş vit aur frendz EVri İİVning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'practice' fiilinden sonra fiil yalın (speak) bırakılamaz, '-ing' (speaking) almalıdır."
        },
        {
          en: "We practice speaking English with our friends every evening.",
          pron: "vii PREKtis SPİİking İNGliş vit aur frendz EVri İİVning",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "We practice for speaking English with our friends every evening.",
          pron: "vii PREKtis for SPİİking İNGliş vit aur frendz EVri İİVning",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'practice' fiili araya 'for' edatı almaz, doğrudan 'speaking' gelir."
        },
        {
          en: "We are practice speaking English with our friends every evening.",
          pron: "vii aar PREKtis SPİİking İNGliş vit aur frendz EVri İİVning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile fiil arasına 'are' getirilmez."
        }
      ],
      expTR: "'Practice' (alıştırma / pratik yapmak) fiilinden sonra gelen fiil her zaman '-ing' alır (practice speaking).",
      expEN: "The verb 'practice' is always followed by a gerund (-ing): 'practice speaking'.",
      expUA: "Після дієслова 'practice' (практикуватися) завжди вживається герундій із закінченням -ing (practice speaking)."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Bare Infinitive (Yalın V1) - İzin Verme (let + nesne + V1)",
      tr: "Antrenörümüz antrenmandan sonra parkta dinlenmemize izin verir.",
      ua: "Наш тре́нер дозволя́є нам відпочи́ти в па́рку пі́сля тренува́ння.",
      uaPron: "naş TREnır dozvoLYAye nam vidpoÇItı v PARku PİSLya trenuVANnya",
      correctIndex: 3,
      options: [
        {
          en: "Our coach lets us to rest in the park after training.",
          pron: "aur kouç lets as tuu rest in dı paark AAFtır TREYning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'let + nesne' yapısından sonra araya 'to' konulmaz; fiil yalın (rest) kullanılmalıdır."
        },
        {
          en: "Our coach lets us resting in the park after training.",
          pron: "aur kouç lets as RESting in dı paark AAFtır TREYning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'let' fiilinden sonra '-ing' (resting) değil yalın fiil (rest) gelir."
        },
        {
          en: "Our coach let us rest in the park after training.",
          pron: "aur kouç let as rest in dı paark AAFtır TREYning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Our coach' tekil özne (he/she) olduğu için Geniş Zamanda fiile '-s' (lets) eklenmelidir."
        },
        {
          en: "Our coach lets us rest in the park after training.",
          pron: "aur kouç lets as rest in dı paark AAFtır TREYning",
          tag: "Bare Infinitive (V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Our coach lets to us rest in the park after training.",
          pron: "aur kouç lets tuu as rest in dı paark AAFtır TREYning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'let' doğrudan nesne alır ('lets us rest'), araya 'to' girmez."
        }
      ],
      expTR: "'Let + nesne + yalın fiil (V1)' (izin vermek) yapısında 'to' veya '-ing' kullanılmaz (lets us rest).",
      expEN: "The structure 'let + object + base verb' takes the bare infinitive without 'to' (lets us rest).",
      expUA: "У конструкції 'let + додаток + V1' (дозволяти комусь щось робити) інфінітив вживається без частки 'to' (lets us rest)."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Yöntem Denemek (try + V-ing)",
      tr: "Yol tarifi için taksi şoförüne sormayı deneyebilirsin.",
      ua: "Ти мо́жеш спро́бувати запита́ти доро́гу у воді́я таксі́.",
      uaPron: "tı MOjeş SPRObuvatı zapıTAtı doROhu u voDİya takSİ",
      correctIndex: 4,
      options: [
        {
          en: "You can try ask the taxi driver for directions.",
          pron: "yuu ken tray aask dı TEKsi DRAYvır for dıREKşınz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'try' fiilinden sonra yalın fiil (ask) kullanılamaz; çözüm/yöntem önerirken 'asking' kullanılır."
        },
        {
          en: "You can try for asking the taxi driver for directions.",
          pron: "yuu ken tray for AASking dı TEKsi DRAYvır for dıREKşınz",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'try' fiili araya 'for' edatı almaz, doğrudan 'asking' gelir."
        },
        {
          en: "You can try to asking the taxi driver for directions.",
          pron: "yuu ken tray tuu AASking dı TEKsi DRAYvır for dıREKşınz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' ile '-ing' aynı anda kullanılmaz."
        },
        {
          en: "You can trying asking the taxi driver for directions.",
          pron: "yuu ken TRAYing AASking dı TEKsi DRAYvır for dıREKşınz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'can' modal yardımcı fiilinden sonra fiil yalın (try) kalmalıdır."
        },
        {
          en: "You can try asking the taxi driver for directions.",
          pron: "yuu ken tray AASking dı TEKsi DRAYvır for dıREKşınz",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        }
      ],
      expTR: "Bir sorunu çözmek için yeni bir yöntem veya yol denemeyi önerirken 'try + V-ing' kullanılır (try asking).",
      expEN: "Use 'try + V-ing' when suggesting an experiment or method to see if it works (try asking).",
      expUA: "Конструкція 'try + V-ing' вживається, коли ми пропонуємо спробувати певний спосіб для вирішення ситуації (try asking)."
    },

// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Açık Hava ve Yürüyüş (love + V-ing)",
      tr: "Kız kardeşim parkta yürümeyi sever.",
      ua: "Моя́ сестра́ лю́бить гуля́ти в па́рку.",
      uaPron: "moYA sesTRA LYUbıt huLYAtı v PARku",
      correctIndex: 2,
      options: [
        {
          en: "My sister loves walk in the park.",
          pron: "may SİSdır lavz vook in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('walk') bırakılamaz, '-ing' ('walking') almalıdır."
        },
        {
          en: "My sister love walking in the park.",
          pron: "may SİSdır lav VOOking in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My sister' tekil özne (she) olduğu için Geniş Zamanda fiile '-s' takısı ('loves') eklenmelidir."
        },
        {
          en: "My sister loves walking in the park.",
          pron: "may SİSdır lavz VOOking in dı paark",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My sister is love walking in the park.",
          pron: "may SİSdır iz lav VOOking in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "My sister loves for walking in the park.",
          pron: "may SİSdır lavz for VOOking in dı paark",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('loves walking')."
        }
      ],
      expTR: "Genel sevgi ve hoşlanma bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) yapısıyla kullanılır ('loves walking').",
      expEN: "Use the gerund (-ing) form after 'love' when expressing general enjoyment ('loves walking').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('loves walking')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Günlük İstek (want + to V1)",
      tr: "Bugün ekmek almak istiyorlar.",
      ua: "Вони́ хо́чуть купи́ти хліб сього́дні.",
      uaPron: "voNI HOçut kuPItı hlib syoHODni",
      correctIndex: 0,
      options: [
        {
          en: "They want to buy bread today.",
          pron: "dey vont tuu bay bred tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "They want buying bread today.",
          pron: "dey vont BAYing bred tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('buying') değil 'to + V1' ('to buy') kullanılır."
        },
        {
          en: "They want buy bread today.",
          pron: "dey vont bay bred tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('want to buy')."
        },
        {
          en: "They wants to buy bread today.",
          pron: "dey vonts tuu bay bred tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'They' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez."
        },
        {
          en: "They want to buying bread today.",
          pron: "dey vont tuu BAYing bred tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('buy') kalır."
        }
      ],
      expTR: "'Want' (istemek) fiili kendisinden sonra gelen fiili her zaman 'to + V1' (Infinitive) yapısıyla alır ('want to buy').",
      expEN: "The verb 'want' is always followed by the infinitive 'to + base verb' ('want to buy').",
      expUA: "Після дієслова 'want' завжди вживається інфінітив із часткою 'to' ('want to buy')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Ev Yaşamı ve Alışkanlık (like + V-ing)",
      tr: "Kedi yatakta uyumayı sever.",
      ua: "Кіт лю́бить спа́ти на лі́жку.",
      uaPron: "kit LYUbıt SPAtı na LİJku",
      correctIndex: 4,
      options: [
        {
          en: "The cat likes sleep on the bed.",
          pron: "dı ket layks sliip on dı bed",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra fiil yalın ('sleep') bırakılamaz, '-ing' ('sleeping') almalıdır."
        },
        {
          en: "The cat like sleeping on the bed.",
          pron: "dı ket layk SLİİping on dı bed",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The cat' tekil özne (it) olduğu için Geniş Zamanda fiile '-s' takısı ('likes') eklenmelidir."
        },
        {
          en: "The cat is liking sleeping on the bed.",
          pron: "dı ket iz LAYking SLİİping on dı bed",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'like' durum fiilidir; '-ing' alarak 'is liking' şeklinde kullanılmaz."
        },
        {
          en: "The cat likes for sleeping on the bed.",
          pron: "dı ket layks for SLİİping on dı bed",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'like' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('likes sleeping')."
        },
        {
          en: "The cat likes sleeping on the bed.",
          pron: "dı ket layks SLİİping on dı bed",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "Alışkanlık ve beğeni bildiren 'like' fiilinden sonra eylem '-ing' (Gerund) formunda kullanılır ('likes sleeping').",
      expEN: "Use the gerund (-ing) form after 'like' to describe habitual preferences ('likes sleeping').",
      expUA: "Після дієслова 'like' для опису звичних уподобань вживається герундій (-ing): 'likes sleeping'."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Gereklilik (need + to V1)",
      tr: "Evde akşam yemeği pişirmemiz gerekiyor.",
      ua: "Нам потрі́бно приготува́ти вече́рю вдо́ма.",
      uaPron: "nam potRİBno prıhotuVAtı veÇEryu VDOma",
      correctIndex: 1,
      options: [
        {
          en: "We need cooking dinner at home.",
          pron: "vii niid KUking Dİnır et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'need' fiilinden sonra '-ing' ('cooking') değil 'to + V1' ('to cook') kullanılır."
        },
        {
          en: "We need to cook dinner at home.",
          pron: "vii niid tuu kuk Dİnır et houm",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "We need cook dinner at home.",
          pron: "vii niid kuk Dİnır et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('need to cook')."
        },
        {
          en: "We needs to cook dinner at home.",
          pron: "vii niidz tuu kuk Dİnır et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'We' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez."
        },
        {
          en: "We need to cooking dinner at home.",
          pron: "vii niid tuu KUking Dİnır et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('cook') kalır."
        }
      ],
      expTR: "Bir gerekliliği ifade eden 'need' fiilinden sonra 'to + V1' (Infinitive) yapısı kullanılır ('need to cook').",
      expEN: "Use 'to + base verb' after 'need' to express necessity ('need to cook').",
      expUA: "Після дієслова 'need' для вираження необхідності вживається інфінітив 'to + V1' ('need to cook')."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Özne Konumu (Subject Gerund) - Eğitim ve Rutin",
      tr: "Kitap okumak öğrenciye her gün yardım eder.",
      ua: "Чита́ння книжо́к допомага́є у́чневі щодня́.",
      uaPron: "çıTANnya knıJOK dopomaHAye UÇnevi şçoDNYA",
      correctIndex: 3,
      options: [
        {
          en: "Read books helps the student every day.",
          pron: "riid buks helps dı STUUdınt EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Cümle Başında Özne Konumu Tuzağı: Bir eylem cümlenin öznesi olduğunda yalın fiil ('Read') değil, isimleşmiş '-ing' ('Reading') kullanılır."
        },
        {
          en: "Reading books help the student every day.",
          pron: "Rİİding buks help dı STUUdınt EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund ('Reading books') tekil kabul edilir, bu yüzden fiil '-s' ('helps') almalıdır."
        },
        {
          en: "For reading books helps the student every day.",
          pron: "for Rİİding buks helps dı STUUdınt EVri dey",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund yapısının başına 'For' edatı getirilmez."
        },
        {
          en: "Reading books helps the student every day.",
          pron: "Rİİding buks helps dı STUUdınt EVri dey",
          tag: "Subject Gerund (V-ing)",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "To reading books helps the student every day.",
          pron: "tuu Rİİding buks helps dı STUUdınt EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'To' ile '-ing' aynı anda kullanılmaz; özne konumunda doğrudan 'Reading' kullanılır."
        }
      ],
      expTR: "Bir fiil cümlenin öznesi olduğunda '-ing' (Gerund) alarak isimleşir ve tekil fiil ile çekimlenir ('Reading books helps').",
      expEN: "When a verb acts as the subject of a sentence, it takes the -ing form (Gerund) and takes a singular verb ('Reading books helps').",
      expUA: "Коли дієслово виступає підметом у реченні, воно вживається у формі герундія (-ing) і узгоджується з дієсловом в однині ('Reading books helps')."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Günlük İçecek ve Rutin (love + V-ing)",
      tr: "Arkadaşım her sabah çay içmeyi sever.",
      ua: "Мій друг лю́бить пи́ти чай щора́нку.",
      uaPron: "miy druh LYUbıt PItı çay şçoRANku",
      correctIndex: 3,
      options: [
        {
          en: "My friend loves drink tea every morning.",
          pron: "may frend lavz drink tii EVri MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('drink') bırakılamaz, '-ing' ('drinking') almalıdır."
        },
        {
          en: "My friend love drinking tea every morning.",
          pron: "may frend lav DRİNking tii EVri MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My friend' tekil özne (he/she) olduğu için Geniş Zamanda fiile '-s' takısı ('loves') eklenmelidir."
        },
        {
          en: "My friend is love drinking tea every morning.",
          pron: "may frend iz lav DRİNking tii EVri MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "My friend loves drinking tea every morning.",
          pron: "may frend lavz DRİNking tii EVri MOORning",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My friend loves for drinking tea every morning.",
          pron: "may frend lavz for DRİNking tii EVri MOORning",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('loves drinking')."
        }
      ],
      expTR: "Alışkanlık ve genel beğeni bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) yapısıyla kullanılır ('loves drinking').",
      expEN: "Use the gerund (-ing) form after 'love' to describe habitual enjoyment ('loves drinking').",
      expUA: "Після дієслова 'love' для вираження звичних уподобань вживається герундій із закінченням -ing ('loves drinking')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Sınıf Ortamı ve İstek (want + to V1)",
      tr: "Öğretmen kapıyı açmak istiyor.",
      ua: "Вчи́тель хо́че відчини́ти две́рі.",
      uaPron: "VÇItel HOçe vidçıNItı DV Eri",
      correctIndex: 1,
      options: [
        {
          en: "The teacher wants opening the door.",
          pron: "dı Tİİçır vonts OUpıning dı door",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('opening') değil 'to + V1' ('to open') kullanılır."
        },
        {
          en: "The teacher wants to open the door.",
          pron: "dı Tİİçır vonts tuu OUpın dı door",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "The teacher wants open the door.",
          pron: "dı Tİİçır vonts OUpın dı door",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('wants to open')."
        },
        {
          en: "The teacher want to open the door.",
          pron: "dı Tİİçır vont tuu OUpın dı door",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The teacher' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('wants') eklenmelidir."
        },
        {
          en: "The teacher wants to opening the door.",
          pron: "dı Tİİçır vonts tuu OUpıning dı door",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('open') kalır."
        }
      ],
      expTR: "'Want' (istemek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('wants to open').",
      expEN: "The verb 'want' is always followed by the infinitive 'to + base verb' ('wants to open').",
      expUA: "Після дієслова 'want' завжди вживається інфінітив із часткою 'to' ('wants to open')."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Özne Konumu (Subject Gerund) - Sağlık ve Günlük Yaşam",
      tr: "Su içmek her gün bize yardım eder.",
      ua: "Вжива́ння води́ допомага́є нам щодня́.",
      uaPron: "vjıVANnya voDI dopomaHAye nam şçoDNYA",
      correctIndex: 0,
      options: [
        {
          en: "Drinking water helps us every day.",
          pron: "DRİNking VOOtır helps as EVri dey",
          tag: "Subject Gerund (V-ing)",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "Drink water helps us every day.",
          pron: "drink VOOtır helps as EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Cümle Başında Özne Konumu Tuzağı: Bir eylem cümlenin öznesi olduğunda yalın fiil ('Drink') değil, isimleşmiş '-ing' ('Drinking') kullanılır."
        },
        {
          en: "Drinking water help us every day.",
          pron: "DRİNking VOOtır help as EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund ('Drinking water') tekil kabul edilir, bu yüzden fiil '-s' ('helps') almalıdır."
        },
        {
          en: "For drinking water helps us every day.",
          pron: "for DRİNking VOOtır helps as EVri dey",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund yapısının başına 'For' edatı getirilmez."
        },
        {
          en: "To drinking water helps us every day.",
          pron: "tuu DRİNking VOOtır helps as EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'To' ile '-ing' aynı anda kullanılmaz; özne konumunda doğrudan 'Drinking' kullanılır."
        }
      ],
      expTR: "Bir fiil cümlenin öznesi olduğunda '-ing' (Gerund) alarak isimleşir ve tekil fiil ile çekimlenir ('Drinking water helps').",
      expEN: "When a verb acts as the subject of a sentence, it takes the -ing form (Gerund) and uses a singular verb ('Drinking water helps').",
      expUA: "Коли дієслово виступає підметом у реченні, воно вживається у формі герундія (-ing) і узгоджується з дієсловом в однині ('Drinking water helps')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Günlük Temizlik ve Gereklilik (need + to V1)",
      tr: "Annemin arabayı yıkaması gerekiyor.",
      ua: "Мої́й ма́мі потрі́бно поми́ти маши́ну.",
      uaPron: "moYİY MAmi potRİBno poMItı maŞInu",
      correctIndex: 4,
      options: [
        {
          en: "My mother needs washing the car.",
          pron: "may MAdır niidz VOşing dı kaar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Kişinin bir işi yapması gerektiğini anlatırken 'need' sonrasında 'to + V1' ('to wash') kullanılır."
        },
        {
          en: "My mother needs wash the car.",
          pron: "may MAdır niidz voş dı kaar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('needs to wash')."
        },
        {
          en: "My mother need to wash the car.",
          pron: "may MAdır niid tuu voş dı kaar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My mother' tekil özne (she) olduğu için Geniş Zamanda fiile '-s' takısı ('needs') eklenmelidir."
        },
        {
          en: "My mother needs to washing the car.",
          pron: "may MAdır niidz tuu VOşing dı kaar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('wash') kalır."
        },
        {
          en: "My mother needs to wash the car.",
          pron: "may MAdır niidz tuu voş dı kaar",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        }
      ],
      expTR: "Bir gerekliliği ifade eden 'need' fiilinden sonra 'to + V1' (Infinitive) yapısı kullanılır ('needs to wash').",
      expEN: "Use 'to + base verb' after 'need' to express necessity ('needs to wash').",
      expUA: "Після дієслова 'need' для вираження необхідності вживається інфінітив 'to + V1' ('needs to wash')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Okul Ortamı ve Soru Yapısı (like + V-ing)",
      tr: "Öğrenci okulda konuşmayı sever mi?",
      ua: "Чи лю́бить у́чень розмовля́ти в шко́лі?",
      uaPron: "çı LYUbıt Uçen rozmovLYAtı v ŞKOli",
      correctIndex: 2,
      options: [
        {
          en: "Does the student like speak at school?",
          pron: "daz dı STUUdınt layk spiik et skuul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra fiil yalın ('speak') bırakılamaz, '-ing' ('speaking') almalıdır."
        },
        {
          en: "Do the student like speaking at school?",
          pron: "duu dı STUUdınt layk SPİİking et skuul",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'the student' tekil özne olduğu için Geniş Zaman sorularında 'Do' yerine 'Does' yardımcı fiili kullanılır."
        },
        {
          en: "Does the student like speaking at school?",
          pron: "daz dı STUUdınt layk SPİİking et skuul",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "Is the student liking speaking at school?",
          pron: "iz dı STUUdınt LAYking SPİİking et skuul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'like' durum fiilidir; '-ing' almaz ve Geniş Zaman sorusu 'Does' ile kurulur."
        },
        {
          en: "Does the student like for speaking at school?",
          pron: "daz dı STUUdınt layk for SPİİking et skuul",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'like' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('like speaking')."
        }
      ],
      expTR: "Geniş Zaman sorularında da 'like' fiilinden sonra gelen eylem '-ing' (Gerund) formunu korur ('Does ... like speaking').",
      expEN: "Even in Present Simple questions, the verb following 'like' takes the -ing form ('Does ... like speaking').",
      expUA: "У питальних реченнях теперішнього часу дієслово після 'like' також зберігає форму герундія (-ing): 'Does ... like speaking'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - İletişim ve İstek (want + to V1)",
      tr: "O (kadın) bugün doktoru aramak istiyor.",
      ua: "Вона́ хо́че зателефонува́ти лі́карю сього́дні.",
      uaPron: "voNA HOçe zatelefonuVAtı Lİkaryu syoHODni",
      correctIndex: 1,
      options: [
        {
          en: "She wants calling the doctor today.",
          pron: "şii vonts KOOling dı DOKtır tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('calling') değil 'to + V1' ('to call') kullanılır."
        },
        {
          en: "She wants to call the doctor today.",
          pron: "şii vonts tuu kool dı DOKtır tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "She wants call the doctor today.",
          pron: "şii vonts kool dı DOKtır tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('wants to call')."
        },
        {
          en: "She want to call the doctor today.",
          pron: "şii vont tuu kool dı DOKtır tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı ('wants') eklenmelidir."
        },
        {
          en: "She wants to calling the doctor today.",
          pron: "şii vonts tuu KOOling dı DOKtır tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('call') kalır."
        }
      ],
      expTR: "'Want' (istemek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('wants to call').",
      expEN: "The verb 'want' is always followed by the infinitive 'to + base verb' ('wants to call').",
      expUA: "Після дієслова 'want' завжди вживається інфінітив із часткою 'to' ('wants to call')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Ev İçi Alışkanlık (like + V-ing)",
      tr: "O (erkek) odada kitap okumayı sever.",
      ua: "Він лю́бить чита́ти книжки́ в кімна́ті.",
      uaPron: "vin LYUbıt çıTAtı knıjKI v kimNAti",
      correctIndex: 4,
      options: [
        {
          en: "He likes read books in the room.",
          pron: "hii layks riid buks in dı ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('read') bırakılamaz, '-ing' ('reading') almalıdır."
        },
        {
          en: "He like reading books in the room.",
          pron: "hii layk Rİİding buks in dı ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'He' tekil öznesi ile Geniş Zamanda fiile '-s' takısı ('likes') eklenmelidir."
        },
        {
          en: "He is like reading books in the room.",
          pron: "hii iz layk Rİİding buks in dı ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "He likes for reading books in the room.",
          pron: "hii layks for Rİİding buks in dı ruum",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'like' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('likes reading')."
        },
        {
          en: "He likes reading books in the room.",
          pron: "hii layks Rİİding buks in dı ruum",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "Alışkanlık ve beğeni bildiren 'like' fiilinden sonra gelen eylem '-ing' (Gerund) formunda kullanılır ('likes reading').",
      expEN: "Use the gerund (-ing) form after 'like' to express general enjoyment ('likes reading').",
      expUA: "Після дієслова 'like' для вираження уподобань вживається герундій із закінченням -ing ('likes reading')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Soru Yapısı ve İhtiyaç (need + to V1)",
      tr: "Bugün kahve satın alman gerekiyor mu?",
      ua: "Тобі́ потрі́бно купи́ти ка́ву сього́дні?",
      uaPron: "toBİ potRİBno kuPItı KAvu syoHODni",
      correctIndex: 0,
      options: [
        {
          en: "Do you need to buy coffee today?",
          pron: "duu yuu niid tuu bay KOO-fii tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Do you need buying coffee today?",
          pron: "duu yuu niid BAYing KOO-fii tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'need' fiilinden sonra '-ing' ('buying') değil 'to + V1' ('to buy') kullanılır."
        },
        {
          en: "Do you need buy coffee today?",
          pron: "duu yuu niid bay KOO-fii tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('need to buy')."
        },
        {
          en: "Does you need to buy coffee today?",
          pron: "daz yuu niid tuu bay KOO-fii tıDEY",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile Geniş Zaman sorularında 'Does' yerine 'Do' yardımcı fiili kullanılır."
        },
        {
          en: "Are you need to buy coffee today?",
          pron: "aar yuu niid tuu bay KOO-fii tıDEY",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'need' bir ana fiildir; Geniş Zaman sorusu 'Are' ile değil 'Do' ile kurulur."
        }
      ],
      expTR: "'Need' (ihtiyaç duymak / gerekmek) fiili soru cümlelerinde de kendisinden sonra 'to + V1' alır ('Do you need to buy').",
      expEN: "In questions, the verb 'need' is still followed by 'to + base verb' ('Do you need to buy').",
      expUA: "У питальних реченнях дієслово 'need' також вимагає інфінітива з часткою 'to' ('Do you need to buy')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Sabah Rutini (like + V-ing)",
      tr: "Sabahları elma yemeyi severim.",
      ua: "Я люблю́ ї́сти я́блука вра́нці.",
      uaPron: "ya lyubLYU YİStı YAbluka VRANtsi",
      correctIndex: 3,
      options: [
        {
          en: "I like eat apples in the morning.",
          pron: "ay layk iit Epılz in dı MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('eat') bırakılamaz, '-ing' ('eating') almalıdır."
        },
        {
          en: "I am like eating apples in the morning.",
          pron: "ay em layk İİting Epılz in dı MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde 'I' öznesinden sonra 'am' yardımcı fiili getirilmez."
        },
        {
          en: "I like for eating apples in the morning.",
          pron: "ay layk for İİting Epılz in dı MOORning",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'like' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('like eating')."
        },
        {
          en: "I like eating apples in the morning.",
          pron: "ay layk İİting Epılz in dı MOORning",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "I likes eating apples in the morning.",
          pron: "ay layks İİting Epılz in dı MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'I' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('I like')."
        }
      ],
      expTR: "'I' öznesiyle kurulan Geniş Zaman cümlelerinde 'like' fiili ek almaz ve arkasından '-ing' (Gerund) gelir ('I like eating').",
      expEN: "With the subject 'I', 'like' stays in base form and is followed by a gerund (-ing): 'I like eating'.",
      expUA: "Із займенником 'I' дієслово 'like' не має закінчення, а наступне дієслово вживається у формі -ing ('I like eating')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Evcil Hayvan ve Dinlenme (like + V-ing)",
      tr: "O (hayvan/nesne) sandalyede uyumayı sever.",
      ua: "Воно́ (кошеня́) лю́бить спа́ти на стільці́.",
      uaPron: "voNO LYUbıt SPAtı na stilTSİ",
      correctIndex: 2,
      options: [
        {
          en: "It likes sleep on the chair.",
          pron: "it layks sliip on dı çeer",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('sleep') bırakılamaz, '-ing' ('sleeping') almalıdır."
        },
        {
          en: "It like sleeping on the chair.",
          pron: "it layk SLİİping on dı çeer",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'It' tekil öznesi ile Geniş Zamanda fiile '-s' takısı ('likes') eklenmelidir."
        },
        {
          en: "It likes sleeping on the chair.",
          pron: "it layks SLİİping on dı çeer",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "It is like sleeping on the chair.",
          pron: "it iz layk SLİİping on dı çeer",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde 'It' öznesi ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "It likes for sleeping on the chair.",
          pron: "it layks for SLİİping on dı çeer",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'like' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('likes sleeping')."
        }
      ],
      expTR: "Hayvanlar veya cansız varlıklar için kullanılan 'It' tekil öznesiyle fiile '-s' gelir ve ardından '-ing' (Gerund) kullanılır ('It likes sleeping').",
      expEN: "With the singular pronoun 'It', add '-s' to 'like' and follow it with a gerund (-ing): 'It likes sleeping'.",
      expUA: "Із займенником 'It' до дієслова 'like' додається закінчення -s, а далі вживається герундій (-ing): 'It likes sleeping'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Günlük Gezinti ve Alışkanlık (love + V-ing)",
      tr: "Sokakta yürümeyi severiz.",
      ua: "Ми лю́бимо гуля́ти на ву́лиці.",
      uaPron: "mı LYUbımo huLYAtı na VUlıtsi",
      correctIndex: 4,
      options: [
        {
          en: "We love walk on the street.",
          pron: "vii lav vook on dı striit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('walk') bırakılamaz, '-ing' ('walking') almalıdır."
        },
        {
          en: "We loves walking on the street.",
          pron: "vii lavz VOOking on dı striit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'We' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('We love')."
        },
        {
          en: "We are love walking on the street.",
          pron: "vii aar lav VOOking on dı striit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'are' yardımcı fiili getirilmez."
        },
        {
          en: "We love for walking on the street.",
          pron: "vii lav for VOOking on dı striit",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('love walking')."
        },
        {
          en: "We love walking on the street.",
          pron: "vii lav VOOking on dı striit",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "Genel sevgi ve hoşlanma bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) yapısıyla kullanılır ('love walking').",
      expEN: "Use the gerund (-ing) form after 'love' when expressing general enjoyment ('love walking').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('love walking')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Günlük Gereklilik (need + to V1)",
      tr: "Babamın bugün ödeme yapması gerekiyor.",
      ua: "Моє́му та́тові потрі́бно заплати́ти сього́дні.",
      uaPron: "moYEmu TAtovi potRİBno zaplaTItı syoHODni",
      correctIndex: 2,
      options: [
        {
          en: "My father needs paying today.",
          pron: "may FAdır niidz PEYing tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Kişinin bir işi yapması gerektiğini anlatırken 'need' sonrasında 'to + V1' ('to pay') kullanılır."
        },
        {
          en: "My father needs pay today.",
          pron: "may FAdır niidz pey tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('needs to pay')."
        },
        {
          en: "My father needs to pay today.",
          pron: "may FAdır niidz tuu pey tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "My father need to pay today.",
          pron: "may FAdır niid tuu pey tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My father' tekil özne (he) olduğu için Geniş Zamanda fiile '-s' takısı ('needs') eklenmelidir."
        },
        {
          en: "My father needs to paying today.",
          pron: "may FAdır niidz tuu PEYing tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('pay') kalır."
        }
      ],
      expTR: "Bir gerekliliği ifade eden 'need' fiilinden sonra 'to + V1' (Infinitive) yapısı kullanılır ('needs to pay').",
      expEN: "Use 'to + base verb' after 'need' to express necessity ('needs to pay').",
      expUA: "Після дієслова 'need' для вираження необхідності вживається інфінітив 'to + V1' ('needs to pay')."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Özne Konumu (Subject Gerund) - Ev Yaşamı ve Yardımlaşma",
      tr: "Mutfağı temizlemek anneme yardım eder.",
      ua: "Прибира́ння ку́хні допомага́є мої́й ма́мі.",
      uaPron: "prıbıRANnya KUHni dopomaHAye moYİY MAmi",
      correctIndex: 0,
      options: [
        {
          en: "Cleaning the kitchen helps my mother.",
          pron: "KLİİning dı Kİçın helps may MAdır",
          tag: "Subject Gerund (V-ing)",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "Clean the kitchen helps my mother.",
          pron: "kliin dı Kİçın helps may MAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Cümle Başında Özne Konumu Tuzağı: Bir eylem cümlenin öznesi olduğunda yalın fiil ('Clean') değil, isimleşmiş '-ing' ('Cleaning') kullanılır."
        },
        {
          en: "Cleaning the kitchen help my mother.",
          pron: "KLİİning dı Kİçın help may MAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund ('Cleaning the kitchen') tekil kabul edilir, bu yüzden fiil '-s' ('helps') almalıdır."
        },
        {
          en: "For cleaning the kitchen helps my mother.",
          pron: "for KLİİning dı Kİçın helps may MAdır",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund yapısının başına 'For' edatı getirilmez."
        },
        {
          en: "To cleaning the kitchen helps my mother.",
          pron: "tuu KLİİning dı Kİçın helps may MAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'To' ile '-ing' aynı anda kullanılmaz; özne konumunda doğrudan 'Cleaning' kullanılır."
        }
      ],
      expTR: "Bir fiil cümlenin öznesi olduğunda '-ing' (Gerund) alarak isimleşir ve tekil fiil ile çekimlenir ('Cleaning the kitchen helps').",
      expEN: "When a verb acts as the subject of a sentence, it takes the -ing form (Gerund) and uses a singular verb ('Cleaning the kitchen helps').",
      expUA: "Коли дієслово виступає підметом у реченні, воно вживається у формі герундія (-ing) і узгоджується з дієсловом в однині ('Cleaning the kitchen helps')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Ders Çalışma İsteği (want + to V1)",
      tr: "Onlar evde ders çalışmak istiyorlar.",
      ua: "Вони́ хо́чуть вчи́тися вдо́ма.",
      uaPron: "voNI HOçut VÇItısya VDOma",
      correctIndex: 3,
      options: [
        {
          en: "They want studying at home.",
          pron: "dey vont STAdi-ing et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('studying') değil 'to + V1' ('to study') kullanılır."
        },
        {
          en: "They want study at home.",
          pron: "dey vont STAdi et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('want to study')."
        },
        {
          en: "They wants to study at home.",
          pron: "dey vonts tuu STAdi et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'They' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez."
        },
        {
          en: "They want to study at home.",
          pron: "dey vont tuu STAdi et houm",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "They want to studying at home.",
          pron: "dey vont tuu STAdi-ing et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('study') kalır."
        }
      ],
      expTR: "'Want' (istemek) fiili kendisinden sonra gelen fiili her zaman 'to + V1' (Infinitive) yapısıyla alır ('want to study').",
      expEN: "The verb 'want' is always followed by the infinitive 'to + base verb' ('want to study').",
      expUA: "Після дієслова 'want' завжди вживається інфінітив із часткою 'to' ('want to study')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Mutfak Alışkanlığı ve Soru Yapısı (like + V-ing)",
      tr: "O (erkek) kahvaltı pişirmeyi sever mi?",
      ua: "Чи лю́бить він готува́ти сніда́нок?",
      uaPron: "çı LYUbıt vin hotuVAtı sniDAnok",
      correctIndex: 1,
      options: [
        {
          en: "Does he like cook breakfast?",
          pron: "daz hii layk kuk BREKfıst",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('cook') bırakılamaz, '-ing' ('cooking') almalıdır."
        },
        {
          en: "Does he like cooking breakfast?",
          pron: "daz hii layk KUking BREKfıst",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "Do he like cooking breakfast?",
          pron: "duu hii layk KUking BREKfıst",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'he' tekil özne olduğu için Geniş Zaman sorularında 'Do' yerine 'Does' yardımcı fiili kullanılır."
        },
        {
          en: "Is he liking cooking breakfast?",
          pron: "iz hii LAYking KUking BREKfıst",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'like' durum fiilidir; '-ing' almaz ve Geniş Zaman sorusu 'Does' ile kurulur."
        },
        {
          en: "Does he likes cooking breakfast?",
          pron: "daz hii layks KUking BREKfıst",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'Does' yardımcı fiili varken ana fiil yalın kalır, '-s' takısı almaz ('like')."
        }
      ],
      expTR: "Geniş Zaman sorularında 'Does + he + like + V-ing?' yapısıyla fiil '-ing' (Gerund) formunda kullanılır ('Does he like cooking breakfast?').",
      expEN: "In Present Simple questions, use 'Does + he + like + V-ing?' ('Does he like cooking breakfast?').",
      expUA: "У питальних реченнях теперішнього часу дієслово після 'like' також вживається у формі герундія (-ing): 'Does he like cooking breakfast?'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Oyun ve Açık Hava (like + V-ing)",
      tr: "Çocuk parkta oynamayı sever.",
      ua: "Дити́на лю́бить гра́тися в па́рку.",
      uaPron: "dıTIna LYUbıt HRAtısya v PARku",
      correctIndex: 0,
      options: [
        {
          en: "The child likes playing in the park.",
          pron: "dı çayld layks PLEYing in dı paark",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "The child likes play in the park.",
          pron: "dı çayld layks pley in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('play') bırakılamaz, '-ing' ('playing') almalıdır."
        },
        {
          en: "The child like playing in the park.",
          pron: "dı çayld layk PLEYing in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The child' tekil özne (he/she) olduğu için Geniş Zamanda fiile '-s' takısı ('likes') eklenmelidir."
        },
        {
          en: "The child is like playing in the park.",
          pron: "dı çayld iz layk PLEYing in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "The child likes for playing in the park.",
          pron: "dı çayld layks for PLEYing in dı paark",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'like' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('likes playing')."
        }
      ],
      expTR: "Genel hoşlanma bildiren 'like' fiilinden sonra gelen eylem '-ing' (Gerund) formunda kullanılır ('likes playing').",
      expEN: "Use the gerund (-ing) form after 'like' to express general enjoyment ('likes playing').",
      expUA: "Після дієслова 'like' для вираження уподобань вживається герундій із закінченням -ing ('likes playing')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Soru Yapısı ve İstek (want + to V1)",
      tr: "Bugün eve gitmek istiyor musun?",
      ua: "Ти хо́чеш піти́ додо́му сього́дні?",
      uaPron: "tı HOçeş piTI doDOmu syoHODni",
      correctIndex: 4,
      options: [
        {
          en: "Do you want going home today?",
          pron: "duu yuu vont GOUing houm tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('going') değil 'to + V1' ('to go') kullanılır."
        },
        {
          en: "Do you want go home today?",
          pron: "duu yuu vont gou houm tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('want to go')."
        },
        {
          en: "Does you want to go home today?",
          pron: "daz yuu vont tuu gou houm tıDEY",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile Geniş Zaman sorularında 'Does' yerine 'Do' yardımcı fiili kullanılır."
        },
        {
          en: "Are you want to go home today?",
          pron: "aar yuu vont tuu gou houm tıDEY",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'want' bir ana fiildir; Geniş Zaman sorusu 'Are' ile değil 'Do' ile kurulur."
        },
        {
          en: "Do you want to go home today?",
          pron: "duu yuu vont tuu gou houm tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        }
      ],
      expTR: "'Want' (istemek) fiili soru cümlelerinde de kendisinden sonra 'to + V1' (Infinitive) alır ('Do you want to go').",
      expEN: "In questions, the verb 'want' is still followed by 'to + base verb' ('Do you want to go').",
      expUA: "У питальних реченнях дієслово 'want' також вимагає інфінітива з часткою 'to' ('Do you want to go')."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Özne Konumu (Subject Gerund) - Okul ve Günlük Hareket",
      tr: "Okula yürümek çocuğa yardım eder.",
      ua: "Ходьба́ пі́шки до шко́ли допомага́є дити́ні.",
      uaPron: "hodBA PİŞkı do ŞKOlı dopomaHAye dıTIni",
      correctIndex: 2,
      options: [
        {
          en: "Walk to school helps the child.",
          pron: "vook tuu skuul helps dı çayld",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Cümle Başında Özne Konumu Tuzağı: Bir eylem cümlenin öznesi olduğunda yalın fiil ('Walk') değil, isimleşmiş '-ing' ('Walking') kullanılır."
        },
        {
          en: "Walking to school help the child.",
          pron: "VOOking tuu skuul help dı çayld",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund ('Walking to school') tekil kabul edilir, bu yüzden fiil '-s' ('helps') almalıdır."
        },
        {
          en: "Walking to school helps the child.",
          pron: "VOOking tuu skuul helps dı çayld",
          tag: "Subject Gerund (V-ing)",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "For walking to school helps the child.",
          pron: "for VOOking tuu skuul helps dı çayld",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund yapısının başına 'For' edatı getirilmez."
        },
        {
          en: "To walking to school helps the child.",
          pron: "tuu VOOking tuu skuul helps dı çayld",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'To' ile '-ing' aynı anda kullanılmaz; özne konumunda doğrudan 'Walking' kullanılır."
        }
      ],
      expTR: "Bir fiil cümlenin öznesi olduğunda '-ing' (Gerund) alarak isimleşir ve tekil fiil ile çekimlenir ('Walking to school helps').",
      expEN: "When a verb acts as the subject of a sentence, it takes the -ing form (Gerund) and uses a singular verb ('Walking to school helps').",
      expUA: "Коли дієслово виступає підметом у реченні, воно вживається у формі герундія (-ing) і узгоджується з дієсловом в однині ('Walking to school helps')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Ev İçi Gereklilik (need + to V1)",
      tr: "Onun (kadın) bugün pencereyi kapatması gerekiyor.",
      ua: "Їй потрі́бно зачини́ти вікно́ сього́дні.",
      uaPron: "yiy potRİBno zaçıNItı vikNO syoHODni",
      correctIndex: 1,
      options: [
        {
          en: "She needs closing the window today.",
          pron: "şii niidz KLOUzing dı VİNdou tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Kişinin bir işi yapması gerektiğini anlatırken 'need' sonrasında 'to + V1' ('to close') kullanılır."
        },
        {
          en: "She needs to close the window today.",
          pron: "şii niidz tuu klouz dı VİNdou tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "She needs close the window today.",
          pron: "şii niidz klouz dı VİNdou tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('needs to close')."
        },
        {
          en: "She need to close the window today.",
          pron: "şii niid tuu klouz dı VİNdou tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı ('needs') eklenmelidir."
        },
        {
          en: "She needs to closing the window today.",
          pron: "şii niidz tuu KLOUzing dı VİNdou tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('close') kalır."
        }
      ],
      expTR: "Bir gerekliliği ifade eden 'need' fiilinden sonra 'to + V1' (Infinitive) yapısı kullanılır ('needs to close').",
      expEN: "Use 'to + base verb' after 'need' to express necessity ('needs to close').",
      expUA: "Після дієслова 'need' для вираження необхідності вживається інфінітив 'to + V1' ('needs to close')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Evcil Hayvan ve Ev Yaşamı (love + V-ing)",
      tr: "Onlar evde köpeği izlemeyi severler.",
      ua: "Вони́ лю́блять спостеріга́ти за соба́кою вдо́ма.",
      uaPron: "voNI LYUbıyat sposteriHAtı za soBAkoyu VDOma",
      correctIndex: 3,
      options: [
        {
          en: "They love watch the dog at home.",
          pron: "dey lav vaç dı doog et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('watch') bırakılamaz, '-ing' ('watching') almalıdır."
        },
        {
          en: "They loves watching the dog at home.",
          pron: "dey lavz VAçing dı doog et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'They' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('They love')."
        },
        {
          en: "They are love watching the dog at home.",
          pron: "dey aar lav VAçing dı doog et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'are' yardımcı fiili getirilmez."
        },
        {
          en: "They love watching the dog at home.",
          pron: "dey lav VAçing dı doog et houm",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "They love for watching the dog at home.",
          pron: "dey lav for VAçing dı doog et houm",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('love watching')."
        }
      ],
      expTR: "Genel sevgi ve hoşlanma bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) yapısıyla kullanılır ('love watching').",
      expEN: "Use the gerund (-ing) form after 'love' when expressing general enjoyment ('love watching').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('love watching')."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Sınıf İçi Alışkanlık (like + V-ing)",
      tr: "Öğretmeni dinlemeyi severim.",
      ua: "Я люблю́ слу́хати вчи́теля.",
      uaPron: "ya lyubLYU SLUhatı VÇItelya",
      correctIndex: 2,
      options: [
        {
          en: "I like listen to the teacher.",
          pron: "ay layk Lİsın tuu dı Tİİçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('listen') bırakılamaz, '-ing' ('listening') almalıdır."
        },
        {
          en: "I am like listening to the teacher.",
          pron: "ay em layk Lİsıning tuu dı Tİİçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde 'I' öznesinden sonra 'am' yardımcı fiili getirilmez."
        },
        {
          en: "I like listening to the teacher.",
          pron: "ay layk Lİsıning tuu dı Tİİçır",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "I likes listening to the teacher.",
          pron: "ay layks Lİsıning tuu dı Tİİçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'I' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('I like')."
        },
        {
          en: "I like for listening to the teacher.",
          pron: "ay layk for Lİsıning tuu dı Tİİçır",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'like' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('like listening')."
        }
      ],
      expTR: "'I' öznesiyle kurulan Geniş Zaman cümlelerinde 'like' fiilinden sonra gelen eylem '-ing' (Gerund) formunda kullanılır ('I like listening').",
      expEN: "With the subject 'I', follow 'like' with the gerund (-ing) form ('I like listening').",
      expUA: "Після дієслова 'like' із займенником 'I' вживається герундій із закінченням -ing ('I like listening')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Ev Düzeni ve İstek (want + to V1)",
      tr: "Erkek kardeşim odayı temizlemek istiyor.",
      ua: "Мій брат хо́че прибра́ти кімна́ту.",
      uaPron: "miy brat HOçe prıbRAtı kimNAtu",
      correctIndex: 4,
      options: [
        {
          en: "My brother wants cleaning the room.",
          pron: "may BRAdır vonts KLİİning dı ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('cleaning') değil 'to + V1' ('to clean') kullanılır."
        },
        {
          en: "My brother wants clean the room.",
          pron: "may BRAdır vonts kliin dı ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('wants to clean')."
        },
        {
          en: "My brother want to clean the room.",
          pron: "may BRAdır vont tuu kliin dı ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My brother' tekil özne (he) olduğu için Geniş Zamanda fiile '-s' takısı ('wants') eklenmelidir."
        },
        {
          en: "My brother wants to cleaning the room.",
          pron: "may BRAdır vonts tuu KLİİning dı ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('clean') kalır."
        },
        {
          en: "My brother wants to clean the room.",
          pron: "may BRAdır vonts tuu kliin dı ruum",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        }
      ],
      expTR: "'Want' (istemek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('wants to clean').",
      expEN: "The verb 'want' is always followed by the infinitive 'to + base verb' ('wants to clean').",
      expUA: "Після дієслова 'want' завжди вживається інфінітив із часткою 'to' ('wants to clean')."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Özne Konumu (Subject Gerund) - Şehir Yaşamı ve Hareket",
      tr: "Şehirde yürümek erkek kardeşime yardım eder.",
      ua: "Прогу́лянка мі́стом допомага́є моє́му бра́тові.",
      uaPron: "proHUlyanka MİStom dopomaHAye moYEmu BRAtovi",
      correctIndex: 1,
      options: [
        {
          en: "Walk in the city helps my brother.",
          pron: "vook in dı Sİti helps may BRAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Cümle Başında Özne Konumu Tuzağı: Bir eylem cümlenin öznesi olduğunda yalın fiil ('Walk') değil, isimleşmiş '-ing' ('Walking') kullanılır."
        },
        {
          en: "Walking in the city helps my brother.",
          pron: "VOOking in dı Sİti helps may BRAdır",
          tag: "Subject Gerund (V-ing)",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "Walking in the city help my brother.",
          pron: "VOOking in dı Sİti help may BRAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund ('Walking in the city') tekil kabul edilir, bu yüzden fiil '-s' ('helps') almalıdır."
        },
        {
          en: "For walking in the city helps my brother.",
          pron: "for VOOking in dı Sİti helps may BRAdır",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund yapısının başına 'For' edatı getirilmez."
        },
        {
          en: "To walking in the city helps my brother.",
          pron: "tuu VOOking in dı Sİti helps may BRAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'To' ile '-ing' aynı anda kullanılmaz; özne konumunda doğrudan 'Walking' kullanılır."
        }
      ],
      expTR: "Bir fiil cümlenin öznesi olduğunda '-ing' (Gerund) alarak isimleşir ve tekil fiil ile çekimlenir ('Walking in the city helps').",
      expEN: "When a verb acts as the subject of a sentence, it takes the -ing form (Gerund) and uses a singular verb ('Walking in the city helps').",
      expUA: "Коли дієслово виступає підметом у реченні, воно вживається у формі герундія (-ing) і узгоджується з дієсловом в однині ('Walking in the city helps')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Hastane ve Gereklilik (need + to V1)",
      tr: "Doktorun çocuğu görmesi gerekiyor.",
      ua: "Лі́кареві потрі́бно огля́нути дити́ну.",
      uaPron: "Lİkarevi potRİBno ohLYAnutı dıTInu",
      correctIndex: 3,
      options: [
        {
          en: "The doctor needs seeing the child.",
          pron: "dı DOKtır niidz Sİİing dı çayld",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Kişinin bir işi yapması gerektiğini anlatırken 'need' sonrasında 'to + V1' ('to see') kullanılır."
        },
        {
          en: "The doctor needs see the child.",
          pron: "dı DOKtır niidz sii dı çayld",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('needs to see')."
        },
        {
          en: "The doctor need to see the child.",
          pron: "dı DOKtır niid tuu sii dı çayld",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The doctor' tekil özne (he/she) olduğu için Geniş Zamanda fiile '-s' takısı ('needs') eklenmelidir."
        },
        {
          en: "The doctor needs to see the child.",
          pron: "dı DOKtır niidz tuu sii dı çayld",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "The doctor needs to seeing the child.",
          pron: "dı DOKtır niidz tuu Sİİing dı çayld",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('see') kalır."
        }
      ],
      expTR: "Bir gerekliliği ifade eden 'need' fiilinden sonra 'to + V1' (Infinitive) yapısı kullanılır ('needs to see').",
      expEN: "Use 'to + base verb' after 'need' to express necessity ('needs to see').",
      expUA: "Після дієслова 'need' для вираження необхідності вживається інфінітив 'to + V1' ('needs to see')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Şehir Yaşamı ve Soru Yapısı (like + V-ing)",
      tr: "Şehirde yaşamayı sever misin?",
      ua: "Тобі́ подо́бається жи́ти в мі́сті?",
      uaPron: "toBİ poDObayetsya JItı v MİSti",
      correctIndex: 0,
      options: [
        {
          en: "Do you like living in the city?",
          pron: "duu yuu layk Lİving in dı Sİti",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "Do you like live in the city?",
          pron: "duu yuu layk liv in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('live') bırakılamaz, '-ing' ('living') almalıdır."
        },
        {
          en: "Does you like living in the city?",
          pron: "daz yuu layk Lİving in dı Sİti",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile Geniş Zaman sorularında 'Does' yerine 'Do' yardımcı fiili kullanılır."
        },
        {
          en: "Are you liking living in the city?",
          pron: "aar yuu LAYking Lİving in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'like' durum fiilidir; '-ing' almaz ve Geniş Zaman sorusu 'Do' ile kurulur."
        },
        {
          en: "Do you like for living in the city?",
          pron: "duu yuu layk for Lİving in dı Sİti",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'like' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('like living')."
        }
      ],
      expTR: "'you' öznesiyle kurulan Geniş Zaman sorularında 'Do you like + V-ing?' yapısıyla fiil '-ing' (Gerund) formunda kullanılır ('Do you like living').",
      expEN: "In Present Simple questions with 'you', use 'Do you like + V-ing?' ('Do you like living').",
      expUA: "У питальних реченнях теперішнього часу із займенником 'you' після 'like' вживається герундій (-ing): 'Do you like living'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Yazma ve Günlük İstek (want + to V1)",
      tr: "O (kadın) bugün bir kitap yazmak istiyor.",
      ua: "Вона́ хо́че написа́ти кни́гу сього́дні.",
      uaPron: "voNA HOçe napıSAtı KNIhu syoHODni",
      correctIndex: 3,
      options: [
        {
          en: "She wants writing a book today.",
          pron: "şii vonts RAYting ı buk tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('writing') değil 'to + V1' ('to write') kullanılır."
        },
        {
          en: "She wants write a book today.",
          pron: "şii vonts rayt ı buk tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('wants to write')."
        },
        {
          en: "She want to write a book today.",
          pron: "şii vont tuu rayt ı buk tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı ('wants') eklenmelidir."
        },
        {
          en: "She wants to write a book today.",
          pron: "şii vonts tuu rayt ı buk tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "She wants to writing a book today.",
          pron: "şii vonts tuu RAYting ı buk tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('write') kalır."
        }
      ],
      expTR: "'Want' (istemek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('wants to write').",
      expEN: "The verb 'want' is always followed by the infinitive 'to + base verb' ('wants to write').",
      expUA: "Після дієслова 'want' завжди вживається інфінітив із часткою 'to' ('wants to write')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Açık Hava ve Hareket (love + V-ing)",
      tr: "Köpek parkta koşmayı sever.",
      ua: "Соба́ка лю́бить бі́гати в па́рку.",
      uaPron: "soBAka LYUbıt Bİhatı v PARku",
      correctIndex: 1,
      options: [
        {
          en: "The dog loves run in the park.",
          pron: "dı doog lavz ran in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('run') bırakılamaz, '-ing' ('running') almalıdır."
        },
        {
          en: "The dog loves running in the park.",
          pron: "dı doog lavz RAning in dı paark",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "The dog love running in the park.",
          pron: "dı doog lav RAning in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The dog' tekil özne (it) olduğu için Geniş Zamanda fiile '-s' takısı ('loves') eklenmelidir."
        },
        {
          en: "The dog is love running in the park.",
          pron: "dı doog iz lav RAning in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "The dog loves for running in the park.",
          pron: "dı doog lavz for RAning in dı paark",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('loves running')."
        }
      ],
      expTR: "Genel sevgi ve hoşlanma bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) yapısıyla kullanılır ('loves running').",
      expEN: "Use the gerund (-ing) form after 'love' when expressing general enjoyment ('loves running').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('loves running')."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Özne Konumu (Subject Gerund) - Beslenme ve Sağlık",
      tr: "Elma yemek çocuğa her gün yardım eder.",
      ua: "Вжива́ння я́блук допомага́є дити́ні щодня́.",
      uaPron: "vjıVANnya YAbluk dopomaHAye dıTIni şçoDNYA",
      correctIndex: 4,
      options: [
        {
          en: "Eat apples helps the child every day.",
          pron: "iit Epılz helps dı çayld EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Cümle Başında Özne Konumu Tuzağı: Bir eylem cümlenin öznesi olduğunda yalın fiil ('Eat') değil, isimleşmiş '-ing' ('Eating') kullanılır."
        },
        {
          en: "Eating apples help the child every day.",
          pron: "İİting Epılz help dı çayld EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund ('Eating apples') tekil kabul edilir, bu yüzden fiil '-s' ('helps') almalıdır."
        },
        {
          en: "For eating apples helps the child every day.",
          pron: "for İİting Epılz helps dı çayld EVri dey",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund yapısının başına 'For' edatı getirilmez."
        },
        {
          en: "To eating apples helps the child every day.",
          pron: "tuu İİting Epılz helps dı çayld EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'To' ile '-ing' aynı anda kullanılmaz; özne konumunda doğrudan 'Eating' kullanılır."
        },
        {
          en: "Eating apples helps the child every day.",
          pron: "İİting Epılz helps dı çayld EVri dey",
          tag: "Subject Gerund (V-ing)",
          tagClass: "kt-meaning",
          whyNotTR: ""
        }
      ],
      expTR: "Bir fiil cümlenin öznesi olduğunda '-ing' (Gerund) alarak isimleşir ve tekil fiil ile çekimlenir ('Eating apples helps').",
      expEN: "When a verb acts as the subject of a sentence, it takes the -ing form (Gerund) and uses a singular verb ('Eating apples helps').",
      expUA: "Коли дієслово виступає підметом у реченні, воно вживається у формі герундія (-ing) і узгоджується з дієсловом в однині ('Eating apples helps')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Ulaşım ve Gereklilik (need + to V1)",
      tr: "Otobüsü beklememiz gerekiyor.",
      ua: "Нам потрі́бно почека́ти на авто́бус.",
      uaPron: "nam potRİBno poçeKAtı na avTObus",
      correctIndex: 0,
      options: [
        {
          en: "We need to wait for the bus.",
          pron: "vii niid tuu veyt for dı bas",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "We need waiting for the bus.",
          pron: "vii niid VEYting for dı bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Kişilerin bir işi yapması gerektiğini anlatırken 'need' sonrasında 'to + V1' ('to wait') kullanılır."
        },
        {
          en: "We need wait for the bus.",
          pron: "vii niid veyt for dı bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('need to wait')."
        },
        {
          en: "We needs to wait for the bus.",
          pron: "vii niidz tuu veyt for dı bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'We' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('We need')."
        },
        {
          en: "We need to waiting for the bus.",
          pron: "vii niid tuu VEYting for dı bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('wait') kalır."
        }
      ],
      expTR: "Bir gerekliliği ifade eden 'need' fiilinden sonra 'to + V1' (Infinitive) yapısı kullanılır ('need to wait').",
      expEN: "Use 'to + base verb' after 'need' to express necessity ('need to wait').",
      expUA: "Після дієслова 'need' для вираження необхідності вживається інфінітив 'to + V1' ('need to wait')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Ev Yaşamı ve Soru Yapısı (like + V-ing)",
      tr: "Onlar evde akşam yemeği yemeyi severler mi?",
      ua: "Чи лю́блять вони́ вече́ряти вдо́ма?",
      uaPron: "çı LYUbıyat voNI veÇEryatı VDOma",
      correctIndex: 2,
      options: [
        {
          en: "Do they like eat dinner at home?",
          pron: "duu dey layk iit Dİnır et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('eat') bırakılamaz, '-ing' ('eating') almalıdır."
        },
        {
          en: "Does they like eating dinner at home?",
          pron: "daz dey layk İİting Dİnır et houm",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'they' çoğul özne olduğu için Geniş Zaman sorularında 'Does' yerine 'Do' yardımcı fiili kullanılır."
        },
        {
          en: "Do they like eating dinner at home?",
          pron: "duu dey layk İİting Dİnır et houm",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "Are they liking eating dinner at home?",
          pron: "aar dey LAYking İİting Dİnır et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'like' durum fiilidir; '-ing' almaz ve Geniş Zaman sorusu 'Do' ile kurulur."
        },
        {
          en: "Do they like for eating dinner at home?",
          pron: "duu dey layk for İİting Dİnır et houm",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'like' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('like eating')."
        }
      ],
      expTR: "'they' öznesiyle kurulan Geniş Zaman sorularında 'Do they like + V-ing?' yapısıyla fiil '-ing' (Gerund) formunda kullanılır ('Do they like eating').",
      expEN: "In Present Simple questions with 'they', use 'Do they like + V-ing?' ('Do they like eating').",
      expUA: "У питальних реченнях теперішнього часу із займенником 'they' після 'like' вживається герундій (-ing): 'Do they like eating'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - İş Yaşamı ve Alışkanlık (love + V-ing)",
      tr: "Mağazada çalışmayı severim.",
      ua: "Я люблю́ працюва́ти в магази́ні.",
      uaPron: "ya lyubLYU pratsyuVAtı v mahaZIni",
      correctIndex: 1,
      options: [
        {
          en: "I love work at the store.",
          pron: "ay lav vörk et dı stoor",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('work') bırakılamaz, '-ing' ('working') almalıdır."
        },
        {
          en: "I love working at the store.",
          pron: "ay lav VÖRking et dı stoor",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "I am love working at the store.",
          pron: "ay em lav VÖRking et dı stoor",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde 'I' öznesinden sonra 'am' yardımcı fiili getirilmez."
        },
        {
          en: "I loves working at the store.",
          pron: "ay lavz VÖRking et dı stoor",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'I' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('I love')."
        },
        {
          en: "I love for working at the store.",
          pron: "ay lav for VÖRking et dı stoor",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('love working')."
        }
      ],
      expTR: "'I' öznesiyle kurulan Geniş Zaman cümlelerinde 'love' fiilinden sonra gelen eylem '-ing' (Gerund) formunda kullanılır ('I love working').",
      expEN: "With the subject 'I', follow 'love' with the gerund (-ing) form ('I love working').",
      expUA: "Після дієслова 'love' із займенником 'I' вживається герундій із закінченням -ing ('I love working')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Ziyaret ve İstek (want + to V1)",
      tr: "Arkadaşım bugün eve gelmek istiyor.",
      ua: "Мій друг хо́че прийти́ додо́му сього́дні.",
      uaPron: "miy druh HOçe prıyTI doDOmu syoHODni",
      correctIndex: 4,
      options: [
        {
          en: "My friend wants coming home today.",
          pron: "may frend vonts KAming houm tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('coming') değil 'to + V1' ('to come') kullanılır."
        },
        {
          en: "My friend wants come home today.",
          pron: "may frend vonts kam houm tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('wants to come')."
        },
        {
          en: "My friend want to come home today.",
          pron: "may frend vont tuu kam houm tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My friend' tekil özne (he/she) olduğu için Geniş Zamanda fiile '-s' takısı ('wants') eklenmelidir."
        },
        {
          en: "My friend wants to coming home today.",
          pron: "may frend vonts tuu KAming houm tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('come') kalır."
        },
        {
          en: "My friend wants to come home today.",
          pron: "may frend vonts tuu kam houm tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        }
      ],
      expTR: "'Want' (istemek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('wants to come').",
      expEN: "The verb 'want' is always followed by the infinitive 'to + base verb' ('wants to come').",
      expUA: "Після дієслова 'want' завжди вживається інфінітив із часткою 'to' ('wants to come')."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Özne Konumu (Subject Gerund) - Dinlenme ve Sağlık",
      tr: "Yatakta uyumak babama yardım eder.",
      ua: "Сон у лі́жку допомага́є моє́му та́тові.",
      uaPron: "son u LİJku dopomaHAye moYEmu TAtovi",
      correctIndex: 0,
      options: [
        {
          en: "Sleeping in bed helps my father.",
          pron: "SLİİping in bed helps may FAdır",
          tag: "Subject Gerund (V-ing)",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "Sleep in bed helps my father.",
          pron: "sliip in bed helps may FAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Cümle Başında Özne Konumu Tuzağı: Bir eylem cümlenin öznesi olduğunda yalın fiil ('Sleep') değil, isimleşmiş '-ing' ('Sleeping') kullanılır."
        },
        {
          en: "Sleeping in bed help my father.",
          pron: "SLİİping in bed help may FAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund ('Sleeping in bed') tekil kabul edilir, bu yüzden fiil '-s' ('helps') almalıdır."
        },
        {
          en: "For sleeping in bed helps my father.",
          pron: "for SLİİping in bed helps may FAdır",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund yapısının başına 'For' edatı getirilmez."
        },
        {
          en: "To sleeping in bed helps my father.",
          pron: "tuu SLİİping in bed helps may FAdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'To' ile '-ing' aynı anda kullanılmaz; özne konumunda doğrudan 'Sleeping' kullanılır."
        }
      ],
      expTR: "Bir fiil cümlenin öznesi olduğunda '-ing' (Gerund) alarak isimleşir ve tekil fiil ile çekimlenir ('Sleeping in bed helps').",
      expEN: "When a verb acts as the subject of a sentence, it takes the -ing form (Gerund) and uses a singular verb ('Sleeping in bed helps').",
      expUA: "Коли дієслово виступає підметом у реченні, воно вживається у формі герундія (-ing) і узгоджується з дієсловом в однині ('Sleeping in bed helps')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Ders ve Gereklilik (need + to V1)",
      tr: "Onun (erkek) bugün sınıfa gitmesi gerekiyor.",
      ua: "Йому́ потрі́бно піти́ на уро́к сього́дні.",
      uaPron: "yoMU potRİBno piTI na uROK syoHODni",
      correctIndex: 3,
      options: [
        {
          en: "He needs going to class today.",
          pron: "hii niidz GOUing tuu klaas tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Kişinin bir işi yapması gerektiğini anlatırken 'need' sonrasında 'to + V1' ('to go') kullanılır."
        },
        {
          en: "He needs go to class today.",
          pron: "hii niidz gou tuu klaas tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('needs to go')."
        },
        {
          en: "He need to go to class today.",
          pron: "hii niid tuu gou tuu klaas tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'He' tekil öznesi ile Geniş Zamanda fiile '-s' takısı ('needs') eklenmelidir."
        },
        {
          en: "He needs to go to class today.",
          pron: "hii niidz tuu gou tuu klaas tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "He needs to going to class today.",
          pron: "hii niidz tuu GOUing tuu klaas tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('go') kalır."
        }
      ],
      expTR: "Bir gerekliliği ifade eden 'need' fiilinden sonra 'to + V1' (Infinitive) yapısı kullanılır ('needs to go').",
      expEN: "Use 'to + base verb' after 'need' to express necessity ('needs to go').",
      expUA: "Після дієслова 'need' для вираження необхідності вживається інфінітив 'to + V1' ('needs to go')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Günlük Alışkanlık ve Soru Yapısı (like + V-ing)",
      tr: "Her gün su içmeyi sever misin?",
      ua: "Ти лю́биш пи́ти во́ду щодня́?",
      uaPron: "tı LYUbış PItı VOdu şçoDNYA",
      correctIndex: 2,
      options: [
        {
          en: "Do you like drink water every day?",
          pron: "duu yuu layk drink VOOtır EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('drink') bırakılamaz, '-ing' ('drinking') almalıdır."
        },
        {
          en: "Does you like drinking water every day?",
          pron: "daz yuu layk DRİNking VOOtır EVri dey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile Geniş Zaman sorularında 'Does' yerine 'Do' yardımcı fiili kullanılır."
        },
        {
          en: "Do you like drinking water every day?",
          pron: "duu yuu layk DRİNking VOOtır EVri dey",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "Are you liking drinking water every day?",
          pron: "aar yuu LAYking DRİNking VOOtır EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'like' durum fiilidir; '-ing' almaz ve Geniş Zaman sorusu 'Do' ile kurulur."
        },
        {
          en: "Are you like drinking water every day?",
          pron: "aar yuu layk DRİNking VOOtır EVri dey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'like' bir ana fiildir; Geniş Zaman sorusu 'Are' ile değil 'Do' ile kurulur."
        }
      ],
      expTR: "'you' öznesiyle kurulan Geniş Zaman sorularında 'Do you like + V-ing?' yapısıyla fiil '-ing' (Gerund) formunda kullanılır ('Do you like drinking').",
      expEN: "In Present Simple questions with 'you', use 'Do you like + V-ing?' ('Do you like drinking').",
      expUA: "У питальних реченнях теперішнього часу із займенником 'you' після 'like' вживається герундій (-ing): 'Do you like drinking'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Ev Yaşamı ve Okuma Alışkanlığı (love + V-ing)",
      tr: "O (kadın) masada okumayı sever.",
      ua: "Вона́ лю́бить чита́ти за столо́м.",
      uaPron: "voNA LYUbıt çıTAtı za stoLOM",
      correctIndex: 4,
      options: [
        {
          en: "She loves read at the table.",
          pron: "şii lavz riid et dı TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('read') bırakılamaz, '-ing' ('reading') almalıdır."
        },
        {
          en: "She love reading at the table.",
          pron: "şii lav Rİİding et dı TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı ('loves') eklenmelidir."
        },
        {
          en: "She is love reading at the table.",
          pron: "şii iz lav Rİİding et dı TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "She loves for reading at the table.",
          pron: "şii lavz for Rİİding et dı TEYbıl",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('loves reading')."
        },
        {
          en: "She loves reading at the table.",
          pron: "şii lavz Rİİding et dı TEYbıl",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "Genel sevgi ve hoşlanma bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) yapısıyla kullanılır ('loves reading').",
      expEN: "Use the gerund (-ing) form after 'love' when expressing general enjoyment ('loves reading').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('loves reading')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Günlük İstek (want + to V1)",
      tr: "Onlar pencereyi açmak istiyorlar.",
      ua: "Вони́ хо́чуть відчини́ти вікно́.",
      uaPron: "voNI HOçut vidçıNItı vikNO",
      correctIndex: 0,
      options: [
        {
          en: "They want to open the window.",
          pron: "dey vont tuu OUpın dı VİNdou",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "They want opening the window.",
          pron: "dey vont OUpıning dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('opening') değil 'to + V1' ('to open') kullanılır."
        },
        {
          en: "They want open the window.",
          pron: "dey vont OUpın dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('want to open')."
        },
        {
          en: "They wants to open the window.",
          pron: "dey vonts tuu OUpın dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'They' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('They want')."
        },
        {
          en: "They want to opening the window.",
          pron: "dey vont tuu OUpıning dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('open') kalır."
        }
      ],
      expTR: "'Want' (istemek) fiili kendisinden sonra gelen fiili her zaman 'to + V1' (Infinitive) yapısıyla alır ('want to open').",
      expEN: "The verb 'want' is always followed by the infinitive 'to + base verb' ('want to open').",
      expUA: "Після дієслова 'want' завжди вживається інфінітив із часткою 'to' ('want to open')."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Özne Konumu (Subject Gerund) - Açık Hava ve Evcil Hayvan",
      tr: "Parkta oynamak köpeğe yardım eder.",
      ua: "Гра в па́рку допомага́є соба́ці.",
      uaPron: "hra v PARku dopomaHAye soBAtsi",
      correctIndex: 2,
      options: [
        {
          en: "Play in the park helps the dog.",
          pron: "pley in dı paark helps dı doog",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Cümle Başında Özne Konumu Tuzağı: Bir eylem cümlenin öznesi olduğunda yalın fiil ('Play') değil, isimleşmiş '-ing' ('Playing') kullanılır."
        },
        {
          en: "Playing in the park help the dog.",
          pron: "PLEYing in dı paark help dı doog",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund ('Playing in the park') tekil kabul edilir, bu yüzden fiil '-s' ('helps') almalıdır."
        },
        {
          en: "Playing in the park helps the dog.",
          pron: "PLEYing in dı paark helps dı doog",
          tag: "Subject Gerund (V-ing)",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "For playing in the park helps the dog.",
          pron: "for PLEYing in dı paark helps dı doog",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund yapısının başına 'For' edatı getirilmez."
        },
        {
          en: "To playing in the park helps the dog.",
          pron: "tuu PLEYing in dı paark helps dı doog",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'To' ile '-ing' aynı anda kullanılmaz; özne konumunda doğrudan 'Playing' kullanılır."
        }
      ],
      expTR: "Bir fiil cümlenin öznesi olduğunda '-ing' (Gerund) alarak isimleşir ve tekil fiil ile çekimlenir ('Playing in the park helps').",
      expEN: "When a verb acts as the subject of a sentence, it takes the -ing form (Gerund) and uses a singular verb ('Playing in the park helps').",
      expUA: "Коли дієслово виступає підметом у реченні, воно вживається у формі герундія (-ing) і узгоджується з дієсловом в однині ('Playing in the park helps')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Günlük İhtiyaç (need + to V1)",
      tr: "Bugün bir kalem satın almam gerekiyor.",
      ua: "Мені́ потрі́бно купи́ти ру́чку сього́дні.",
      uaPron: "meNİ potRİBno kuPItı RUÇku syoHODni",
      correctIndex: 1,
      options: [
        {
          en: "I need buying a pen today.",
          pron: "ay niid BAYing ı pen tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Kişinin bir işi yapması gerektiğini anlatırken 'need' sonrasında 'to + V1' ('to buy') kullanılır."
        },
        {
          en: "I need to buy a pen today.",
          pron: "ay niid tuu bay ı pen tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "I need buy a pen today.",
          pron: "ay niid bay ı pen tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('need to buy')."
        },
        {
          en: "I needs to buy a pen today.",
          pron: "ay niidz tuu bay ı pen tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'I' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('I need')."
        },
        {
          en: "I need to buying a pen today.",
          pron: "ay niid tuu BAYing ı pen tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('buy') kalır."
        }
      ],
      expTR: "Bir gerekliliği ifade eden 'need' fiilinden sonra 'to + V1' (Infinitive) yapısı kullanılır ('need to buy').",
      expEN: "Use 'to + base verb' after 'need' to express necessity ('need to buy').",
      expUA: "Після дієслова 'need' для вираження необхідності вживається інфінітив 'to + V1' ('need to buy')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Sınıf Ortamı ve Soru Yapısı (like + V-ing)",
      tr: "Öğretmen sınıfta oturmayı sever mi?",
      ua: "Чи лю́бить вчи́тель сиді́ти в кла́сі?",
      uaPron: "çı LYUbıt VÇItel sıDİtı v KLAsi",
      correctIndex: 3,
      options: [
        {
          en: "Does the teacher like sit in class?",
          pron: "daz dı Tİİçır layk sit in klaas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('sit') bırakılamaz, '-ing' ('sitting') almalıdır."
        },
        {
          en: "Do the teacher like sitting in class?",
          pron: "duu dı Tİİçır layk Sİting in klaas",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'the teacher' tekil özne olduğu için Geniş Zaman sorularında 'Do' yerine 'Does' yardımcı fiili kullanılır."
        },
        {
          en: "Is the teacher liking sitting in class?",
          pron: "iz dı Tİİçır LAYking Sİting in klaas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'like' durum fiilidir; '-ing' almaz ve Geniş Zaman sorusu 'Does' ile kurulur."
        },
        {
          en: "Does the teacher like sitting in class?",
          pron: "daz dı Tİİçır layk Sİting in klaas",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "Does the teacher likes sitting in class?",
          pron: "daz dı Tİİçır layks Sİting in klaas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'Does' yardımcı fiili varken ana fiil yalın kalır, '-s' takısı almaz ('like')."
        }
      ],
      expTR: "Tekil öznelerle kurulan Geniş Zaman sorularında 'Does + özne + like + V-ing?' yapısıyla fiil '-ing' (Gerund) formunda kullanılır ('Does the teacher like sitting').",
      expEN: "In Present Simple questions with singular subjects, use 'Does + subject + like + V-ing?' ('Does the teacher like sitting').",
      expUA: "У питальних реченнях теперішнього часу з підметом в однині після 'like' вживається герундій (-ing): 'Does the teacher like sitting'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 10 (SORULAR: 46 - 50 / HEDEF: 50 - TAMAMLANDI)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - İletişim ve Günlük İstek (want + to V1)",
      tr: "O (erkek) bugün arkadaşımı aramak istiyor.",
      ua: "Він хо́че зателефонува́ти моє́му дру́гові сього́дні.",
      uaPron: "vin HOçe zatelefonuVAtı moYEmu DRUhovi syoHODni",
      correctIndex: 1,
      options: [
        {
          en: "He wants calling my friend today.",
          pron: "hii vonts KOOling may frend tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('calling') değil 'to + V1' ('to call') kullanılır."
        },
        {
          en: "He wants to call my friend today.",
          pron: "hii vonts tuu kool may frend tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "He wants call my friend today.",
          pron: "hii vonts kool may frend tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('wants to call')."
        },
        {
          en: "He want to call my friend today.",
          pron: "hii vont tuu kool may frend tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'He' tekil öznesi ile Geniş Zamanda fiile '-s' takısı ('wants') eklenmelidir."
        },
        {
          en: "He wants to calling my friend today.",
          pron: "hii vonts tuu KOOling may frend tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('call') kalır."
        }
      ],
      expTR: "'Want' (istemek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('wants to call').",
      expEN: "The verb 'want' is always followed by the infinitive 'to + base verb' ('wants to call').",
      expUA: "Після дієслова 'want' завжди вживається інфінітив із часткою 'to' ('wants to call')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Ev Yaşamı ve Mutfak (love + V-ing)",
      tr: "Evde öğle yemeği pişirmeyi severiz.",
      ua: "Ми лю́бимо готува́ти обі́д вдо́ма.",
      uaPron: "mı LYUbımo hotuVAtı oBİD VDOma",
      correctIndex: 3,
      options: [
        {
          en: "We love cook lunch at home.",
          pron: "vii lav kuk lanç et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('cook') bırakılamaz, '-ing' ('cooking') almalıdır."
        },
        {
          en: "We loves cooking lunch at home.",
          pron: "vii lavz KUking lanç et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'We' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('We love')."
        },
        {
          en: "We are love cooking lunch at home.",
          pron: "vii aar lav KUking lanç et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'are' yardımcı fiili getirilmez."
        },
        {
          en: "We love cooking lunch at home.",
          pron: "vii lav KUking lanç et houm",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "We love for cooking lunch at home.",
          pron: "vii lav for KUking lanç et houm",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('love cooking')."
        }
      ],
      expTR: "Genel sevgi ve hoşlanma bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) yapısıyla kullanılır ('love cooking').",
      expEN: "Use the gerund (-ing) form after 'love' when expressing general enjoyment ('love cooking').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('love cooking')."
    },
    {
      level: "A1",
      sentenceType: "MEANING",
      category: "Özne Konumu (Subject Gerund) - Spor ve Açık Hava",
      tr: "Parkta koşmak kız kardeşime yardım eder.",
      ua: "Біг у па́рку допомага́є мої́й сестрі́.",
      uaPron: "bih u PARku dopomaHAye moYİY sesTRİ",
      correctIndex: 4,
      options: [
        {
          en: "Run in the park helps my sister.",
          pron: "ran in dı paark helps may SİSdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Cümle Başında Özne Konumu Tuzağı: Bir eylem cümlenin öznesi olduğunda yalın fiil ('Run') değil, isimleşmiş '-ing' ('Running') kullanılır."
        },
        {
          en: "Running in the park help my sister.",
          pron: "RAning in dı paark help may SİSdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund ('Running in the park') tekil kabul edilir, bu yüzden fiil '-s' ('helps') almalıdır."
        },
        {
          en: "For running in the park helps my sister.",
          pron: "for RAning in dı paark helps may SİSdır",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Özne konumundaki Gerund yapısının başına 'For' edatı getirilmez."
        },
        {
          en: "To running in the park helps my sister.",
          pron: "tuu RAning in dı paark helps may SİSdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'To' ile '-ing' aynı anda kullanılmaz; özne konumunda doğrudan 'Running' kullanılır."
        },
        {
          en: "Running in the park helps my sister.",
          pron: "RAning in dı paark helps may SİSdır",
          tag: "Subject Gerund (V-ing)",
          tagClass: "kt-meaning",
          whyNotTR: ""
        }
      ],
      expTR: "Bir fiil cümlenin öznesi olduğunda '-ing' (Gerund) alarak isimleşir ve tekil fiil ile çekimlenir ('Running in the park helps').",
      expEN: "When a verb acts as the subject of a sentence, it takes the -ing form (Gerund) and uses a singular verb ('Running in the park helps').",
      expUA: "Коли дієслово виступає підметом у реченні, воно вживається у формі герундія (-ing) і узгоджується з дієсловом в однині ('Running in the park helps')."
    },
    {
      level: "A1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Günlük Sorumluluk (need + to V1)",
      tr: "Bugün arabayı yıkaman gerekiyor.",
      ua: "Тобі́ потрі́бно поми́ти маши́ну сього́дні.",
      uaPron: "toBİ potRİBno poMItı maŞInu syoHODni",
      correctIndex: 0,
      options: [
        {
          en: "You need to wash the car today.",
          pron: "yuu niid tuu voş dı kaar tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "You need washing the car today.",
          pron: "yuu niid VOşing dı kaar tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Bir işi yapma gerekliliğini anlatırken 'need' sonrasında 'to + V1' ('to wash') kullanılır."
        },
        {
          en: "You need wash the car today.",
          pron: "yuu niid voş dı kaar tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('need to wash')."
        },
        {
          en: "You needs to wash the car today.",
          pron: "yuu niidz tuu voş dı kaar tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'You' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('You need')."
        },
        {
          en: "You need to washing the car today.",
          pron: "yuu niid tuu VOşing dı kaar tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('wash') kalır."
        }
      ],
      expTR: "Bir gerekliliği ifade eden 'need' fiilinden sonra 'to + V1' (Infinitive) yapısı kullanılır ('need to wash').",
      expEN: "Use 'to + base verb' after 'need' to express necessity ('need to wash').",
      expUA: "Після дієслова 'need' для вираження необхідності вживається інфінітив 'to + V1' ('need to wash')."
    },
    {
      level: "A1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Açık Hava ve Soru Yapısı (like + V-ing)",
      tr: "Onlar parkta yürümeyi severler mi?",
      ua: "Чи лю́блять вони́ гуля́ти в па́рку?",
      uaPron: "çı LYUbıyat voNI huLYAtı v PARku",
      correctIndex: 2,
      options: [
        {
          en: "Do they like walk in the park?",
          pron: "duu dey layk vook in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'like' fiilinden sonra gelen ikinci fiil yalın ('walk') bırakılamaz, '-ing' ('walking') almalıdır."
        },
        {
          en: "Does they like walking in the park?",
          pron: "daz dey layk VOOking in dı paark",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'they' çoğul özne olduğu için Geniş Zaman sorularında 'Does' yerine 'Do' yardımcı fiili kullanılır."
        },
        {
          en: "Do they like walking in the park?",
          pron: "duu dey layk VOOking in dı paark",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "Are they liking walking in the park?",
          pron: "aar dey LAYking VOOking in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'like' durum fiilidir; '-ing' almaz ve Geniş Zaman sorusu 'Do' ile kurulur."
        },
        {
          en: "Do they like for walking in the park?",
          pron: "duu dey layk for VOOking in dı paark",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'like' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('like walking')."
        }
      ],
      expTR: "'they' öznesiyle kurulan Geniş Zaman sorularında 'Do they like + V-ing?' yapısıyla fiil '-ing' (Gerund) formunda kullanılır ('Do they like walking').",
      expEN: "In Present Simple questions with 'they', use 'Do they like + V-ing?' ('Do they like walking').",
      expUA: "У питальних реченнях теперішнього часу із займенником 'they' після 'like' вживається герундій (-ing): 'Do they like walking'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Seyahat Hazırlığı ve Eylem Tamamlama (finish + V-ing)",
      tr: "Kuzenim akşam yemeğinden önce valizini toplamayı bitirdi.",
      ua: "Мій двою́рідний брат закінчи́в пакува́ти свою́ валі́зу пе́ред вече́рею.",
      uaPron: "miy dvoYUrıdnıy brat zakinÇIV pakuVAtı svoYU vaLİzu PEred veÇEreyu",
      correctIndex: 2,
      options: [
        {
          en: "My cousin finished to pack his suitcase before dinner.",
          pron: "may KAzın Fİnişt tuu pek hiz SUUTkeys biFOOR Dİnır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'finish' (bitirmek) fiilinden sonra 'to + V1' ('to pack') değil, mutlaka '-ing' ('packing') kullanılır."
        },
        {
          en: "My cousin finished pack his suitcase before dinner.",
          pron: "may KAzın Fİnişt pek hiz SUUTkeys biFOOR Dİnır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'finish' fiilinden sonra gelen ikinci fiil yalın ('pack') bırakılamaz, '-ing' ('packing') almalıdır."
        },
        {
          en: "My cousin finished packing his suitcase before dinner.",
          pron: "may KAzın Fİnişt PEking hiz SUUTkeys biFOOR Dİnır",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My cousin finished for packing his suitcase before dinner.",
          pron: "may KAzın Fİnişt for PEking hiz SUUTkeys biFOOR Dİnır",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'finish' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('finished packing')."
        },
        {
          en: "My cousin finished to packing his suitcase before dinner.",
          pron: "may KAzın Fİnişt tuu PEking hiz SUUTkeys biFOOR Dİnır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'finish' sonrasında 'to' kullanılmaz; doğrudan Gerund ('packing') gelir."
        }
      ],
      expTR: "'Finish' (bitirmek / tamamlamak) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('finished packing').",
      expEN: "The verb 'finish' is always followed by a gerund (-ing), never by 'to + infinitive' ('finished packing').",
      expUA: "Після дієслова 'finish' (закінчувати) завжди вживається герундій із закінченням -ing ('finished packing')."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Beceri Öğrenme (learn + to V1)",
      tr: "Turist nerede araba kullanmayı öğrendi?",
      ua: "Де тури́ст навчи́вся води́ти маши́ну?",
      uaPron: "de tuRIST navÇIVsya voDItı maŞInu",
      correctIndex: 0,
      options: [
        {
          en: "Where did the tourist learn to drive a car?",
          pron: "veer did dı TUrist lörn tuu drayv ı kaar",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Where did the tourist learn driving a car?",
          pron: "veer did dı TUrist lörn DRAYving ı kaar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Bir beceriyi öğrenmeyi anlatırken 'learn' fiilinden sonra '-ing' ('driving') değil 'to + V1' ('to drive') kullanılır."
        },
        {
          en: "Where did the tourist learn drive a car?",
          pron: "veer did dı TUrist lörn drayv ı kaar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'learn' fiilinden sonra 'to' mastar eki atlanamaz ('learn to drive')."
        },
        {
          en: "Where the tourist learned to drive a car?",
          pron: "veer dı TUrist lörnd tuu drayv ı kaar",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('the tourist') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Where did the tourist learned to drive a car?",
          pron: "veer did dı TUrist lörnd tuu drayv ı kaar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('learn') kalır."
        }
      ],
      expTR: "Bir beceri veya eylemi yapmayı öğrenmekten bahsederken 'learn' fiilinden sonra 'to + V1' (Infinitive) kullanılır ('learn to drive').",
      expEN: "Use 'to + base verb' after 'learn' when talking about acquiring a skill ('learn to drive').",
      expUA: "Після дієслова 'learn' (вчитися) вживається інфінітив із часткою 'to' ('learn to drive')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Mola ve Amaç Bildirme (stop + to V1)",
      tr: "Annem ve babam bir kafede kahve içmek için durdular.",
      ua: "Мої́ батьки́ зупини́лися, щоб ви́пити ка́ви в кафе́.",
      uaPron: "moYİ batKI zupıNılısya, şçob VIpıtı KAvı v kaFE",
      correctIndex: 4,
      options: [
        {
          en: "My parents stopped drinking coffee at a cafe.",
          pron: "may PErınts stopt DRİNking KOO-fii et ı keFEY",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'stopped drinking' kahve içme alışkanlığını bıraktılar anlamına gelir; bir şey yapmak için durmayı 'stopped to drink' anlatır."
        },
        {
          en: "My parents stopped drink coffee at a cafe.",
          pron: "may PErınts stopt drink KOO-fii et ı keFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiilinden sonra amaç bildirirken 'to' mastar eki mutlaka kullanılmalıdır ('stopped to drink')."
        },
        {
          en: "My parents stopped for drinking coffee at a cafe.",
          pron: "may PErınts stopt for DRİNking KOO-fii et ı keFEY",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Bir eylemi yapmak amacıyla durmayı ifade ederken 'for drinking' değil 'to drink' kullanılır."
        },
        {
          en: "My parents stopped to drinking coffee at a cafe.",
          pron: "may PErınts stopt tuu DRİNking KOO-fii et ı keFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('drink') kalır."
        },
        {
          en: "My parents stopped to drink coffee at a cafe.",
          pron: "may PErınts stopt tuu drink KOO-fii et ı keFEY",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        }
      ],
      expTR: "'Stop + to + V1' başka bir eylemi yapmak amacıyla durmayı ('stopped to drink'), 'stop + V-ing' ise bir eylemi tamamen bırakmayı ifade eder.",
      expEN: "'Stop + to + V1' means pausing in order to do something ('stopped to drink'), whereas 'stop + V-ing' means quitting an action.",
      expUA: "'Stop + to + V1' означає зупинитися, щоб щось зробити ('stopped to drink'), тоді як 'stop + V-ing' — припинити дію."
    },
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Müzik ve Hazırlık Alışkanlığı (practice + V-ing)",
      tr: "O (kadın) partiden önce şarkıyı çalma pratiği yapar.",
      ua: "Вона́ практику́ється гра́ти цю пі́сню пе́ред вечі́ркою.",
      uaPron: "voNA praktıKUyetsya HRAtı tsyu PİSnyu PEred veÇİRkoyu",
      correctIndex: 1,
      options: [
        {
          en: "She practices to play the song before the party.",
          pron: "şii PREKtisiz tuu pley dı soong biFOOR dı PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'practice' (pratik yapmak) fiilinden sonra 'to + V1' ('to play') değil, '-ing' ('playing') kullanılır."
        },
        {
          en: "She practices playing the song before the party.",
          pron: "şii PREKtisiz PLEYing dı soong biFOOR dı PAARti",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "She practices play the song before the party.",
          pron: "şii PREKtisiz pley dı soong biFOOR dı PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'practice' fiilinden sonra gelen ikinci fiil yalın ('play') bırakılamaz, '-ing' ('playing') almalıdır."
        },
        {
          en: "She practice playing the song before the party.",
          pron: "şii PREKtis PLEYing dı soong biFOOR dı PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı ('practices') eklenmelidir."
        },
        {
          en: "She practices for playing the song before the party.",
          pron: "şii PREKtisiz for PLEYing dı soong biFOOR dı PAARti",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'practice' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('practices playing')."
        }
      ],
      expTR: "'Practice' (pratik / alıştırma yapmak) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('practices playing').",
      expEN: "The verb 'practice' is always followed by a gerund (-ing), not an infinitive ('practices playing').",
      expUA: "Після дієслова 'practice' (практикуватися) завжди вживається герундій із закінченням -ing ('practices playing')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Unutulan Görev ve Soru (forget + to V1)",
      tr: "Havaalanına pasaportlarını getirmeyi unuttular mı?",
      ua: "Вони́ забу́ли взя́ти свої́ паспорти́ в аеропо́рт?",
      uaPron: "voNI zaBUlı VZYAtı svoYİ pasporTI v aeroPORT",
      correctIndex: 3,
      options: [
        {
          en: "Did they forget bringing their passports to the airport?",
          pron: "did dey fırGET BRİNging deer PASports tuu dı EERport",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: Yapılması gereken bir görevi veya eşya getirmeyi unutmak 'forget + to + V1' ('forget to bring') ile anlatılır."
        },
        {
          en: "Did they forget bring their passports to the airport?",
          pron: "did dey fırGET bring deer PASports tuu dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiilinden sonra 'to' mastar eki atlanamaz ('forget to bring')."
        },
        {
          en: "Did they forgot to bring their passports to the airport?",
          pron: "did dey fırGOT tuu bring deer PASports tuu dı EERport",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman sorularında 'Did' yardımcı fiili varken ana fiil yalın ('forget') kalmalıdır."
        },
        {
          en: "Did they forget to bring their passports to the airport?",
          pron: "did dey fırGET tuu bring deer PASports tuu dı EERport",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "Did they forget to bringing their passports to the airport?",
          pron: "did dey fırGET tuu BRİNging deer PASports tuu dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('bring') kalır."
        }
      ],
      expTR: "Yapılması gereken bir işi veya yanında bir eşya getirmeyi unutmak için 'forget + to + V1' kalıbı kullanılır ('forget to bring').",
      expEN: "Use 'forget + to + V1' when someone fails to do a necessary task or duty ('forget to bring').",
      expUA: "Коли хтось забуває виконати необхідну дію або взяти річ, вживається 'forget + to + V1' ('forget to bring')."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Tatil ve Yüzme Alışkanlığı (love + V-ing)",
      tr: "Teyzem oteli ziyaret ettiğinde yüzmeyi sever.",
      ua: "Моя́ ті́тка лю́бить пла́вати, коли́ вона́ відві́дує готе́ль.",
      uaPron: "moYA TİTka LYUbıt PLAvatı, koLI voNA vidVİduye hoTEL",
      correctIndex: 3,
      options: [
        {
          en: "My aunt loves swim when she visits the hotel.",
          pron: "may aant lavz svim ven şii Vİzits dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('swim') bırakılamaz, '-ing' ('swimming') almalıdır."
        },
        {
          en: "My aunt love swimming when she visits the hotel.",
          pron: "may aant lav SVİming ven şii Vİzits dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My aunt' tekil özne (she) olduğu için Geniş Zamanda fiile '-s' takısı ('loves') eklenmelidir."
        },
        {
          en: "My aunt is love swimming when she visits the hotel.",
          pron: "may aant iz lav SVİming ven şii Vİzits dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "My aunt loves swimming when she visits the hotel.",
          pron: "may aant lavz SVİming ven şii Vİzits dı houTEL",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My aunt loves for swimming when she visits the hotel.",
          pron: "may aant lavz for SVİming ven şii Vİzits dı houTEL",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('loves swimming')."
        }
      ],
      expTR: "Genel sevgi ve hoşlanma bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) formunda kullanılır ('loves swimming').",
      expEN: "Use the gerund (-ing) form after 'love' when expressing general enjoyment ('loves swimming').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('loves swimming')."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Seyahat Hazırlığı (need + to V1)",
      tr: "Tatilin için ne paketlemen (valize koyman) gerekiyor?",
      ua: "Що тобі́ потрі́бно спакува́ти для твоє́ї відпу́стки?",
      uaPron: "şço toBİ potRİBno spakuVAtı dlya tvoYEyi vidPUSTkı",
      correctIndex: 1,
      options: [
        {
          en: "What do you need packing for your vacation?",
          pron: "vat duu yuu niid PEking for yor veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'need' fiilinden sonra '-ing' ('packing') değil 'to + V1' ('to pack') kullanılır."
        },
        {
          en: "What do you need to pack for your vacation?",
          pron: "vat duu yuu niid tuu pek for yor veyKEYşın",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "What do you need pack for your vacation?",
          pron: "vat duu yuu niid pek for yor veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('need to pack')."
        },
        {
          en: "What you need to pack for your vacation?",
          pron: "vat yuu niid tuu pek for yor veyKEYşın",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman Wh- sorularında özneden ('you') önce 'do' yardımcı fiili gelmelidir."
        },
        {
          en: "What does you need to pack for your vacation?",
          pron: "vat daz yuu niid tuu pek for yor veyKEYşın",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesi ile Geniş Zaman sorularında 'Does' yerine 'Do' yardımcı fiili kullanılır."
        }
      ],
      expTR: "Bir gerekliliği soran Wh- sorularında da 'need' fiilinden sonra 'to + V1' (Infinitive) yapısı kullanılır ('need to pack').",
      expEN: "In Wh- questions asking about necessity, follow 'need' with 'to + base verb' ('need to pack').",
      expUA: "У спеціальних запитаннях після дієслова 'need' для вираження необхідності вживається інфінітив 'to + V1' ('need to pack')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Görevi Hatırlama (remember + to V1)",
      tr: "Garson masamıza su getirmeyi hatırladı (unutmadı).",
      ua: "Офіціа́нт не забу́в принести́ во́ду до на́шого сто́лу.",
      uaPron: "ofitsiANT ne zaBUV prınesTI VOdu do NAşoho STOlu",
      correctIndex: 4,
      options: [
        {
          en: "The waiter remembered bringing water to our table.",
          pron: "dı VEYtır riMEMbırd BRİNging VOOtır tuu aur TEYbıl",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'remembered bringing' geçmişte su getirdiğini anımsadı demektir; görevini yerine getirmeyi unutmamak 'remembered to bring' ile anlatılır."
        },
        {
          en: "The waiter remembered bring water to our table.",
          pron: "dı VEYtır riMEMbırd bring VOOtır tuu aur TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra 'to' mastar eki atlanamaz ('remembered to bring')."
        },
        {
          en: "The waiter remembered for bringing water to our table.",
          pron: "dı VEYtır riMEMbırd for BRİNging VOOtır tuu aur TEYbıl",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiili araya 'for' edatı almaz; görev bildirirken 'remembered to bring' kullanılır."
        },
        {
          en: "The waiter remembered to bringing water to our table.",
          pron: "dı VEYtır riMEMbırd tuu BRİNging VOOtır tuu aur TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('bring') kalır."
        },
        {
          en: "The waiter remembered to bring water to our table.",
          pron: "dı VEYtır riMEMbırd tuu bring VOOtır tuu aur TEYbıl",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        }
      ],
      expTR: "'Remember + to + V1' yapılması gereken bir görevi veya sorumluluğu unutmamayı ifade eder ('remembered to bring').",
      expEN: "'Remember + to + V1' means not forgetting to do a required task or duty ('remembered to bring').",
      expUA: "'Remember + to + V1' означає не забути виконати свій обов'язок чи необхідну дію ('remembered to bring')."
    },
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Fiil (after + V-ing)",
      tr: "O (erkek) mesajı gönderdikten sonra ofisten ayrıldı.",
      ua: "Він пішо́в з о́фісу пі́сля відпра́влення повідо́млення.",
      uaPron: "vin piŞOV z Ofisu PİSLya vidPRAVlennya poviDOMlennya",
      correctIndex: 0,
      options: [
        {
          en: "He left the office after sending the message.",
          pron: "hii left dı OOfis AAFtır SENding dı MEsıc",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "He left the office after send the message.",
          pron: "hii left dı OOfis AAFtır send dı MEsıc",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'after' edatından sonra fiil yalın ('send') kullanılamaz, '-ing' ('sending') almalıdır."
        },
        {
          en: "He left the office after to send the message.",
          pron: "hii left dı OOfis AAFtır tuu send dı MEsıc",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'after' gibi edatlardan sonra 'to + V1' ('to send') gelmez, Gerund ('sending') kullanılır."
        },
        {
          en: "He leave the office after sending the message.",
          pron: "hii liiv dı OOfis AAFtır SENding dı MEsıc",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'leave' fiilinin 2. hâli olan 'left' kullanılmalıdır."
        },
        {
          en: "He left the office for sending the message.",
          pron: "hii left dı OOfis for SENding dı MEsıc",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Zaman sıralaması ('gönderdikten sonra') bildirmek için 'for' değil 'after' edatı kullanılır."
        }
      ],
      expTR: "'After' ve 'before' gibi zaman edatlarından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('after sending').",
      expEN: "Verbs immediately following prepositions such as 'after' or 'before' always take the -ing form ('after sending').",
      expUA: "Після прийменників 'after' та 'before' дієслово завжди вживається у формі герундія (-ing): 'after sending'."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Çaba ve Gayret (try + to V1)",
      tr: "Ev arkadaşım dersten önce ev ödevini anlamaya çalıştı.",
      ua: "Мій сусі́д по кімна́ті намага́вся зрозумі́ти дома́шнє завда́ння пе́ред уро́ком.",
      uaPron: "miy suSİD po kimNAti namaHAVsya zrozuMİtı doMAŞnye zavDANnya PEred uROkom",
      correctIndex: 2,
      options: [
        {
          en: "My roommate tried understanding the homework before class.",
          pron: "may RUUMmeyt trayd andırSTENding dı HOUMvörk biFOOR klaas",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'try + V-ing' bir yöntemi test etmek demektir; zor bir işi başarmak için çaba göstermek 'tried to understand' ile anlatılır."
        },
        {
          en: "My roommate tried understand the homework before class.",
          pron: "may RUUMmeyt trayd andırSTEND dı HOUMvörk biFOOR klaas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'try' fiilinden sonra 'to' mastar eki atlanamaz ('tried to understand')."
        },
        {
          en: "My roommate tried to understand the homework before class.",
          pron: "may RUUMmeyt trayd tuu andırSTEND dı HOUMvörk biFOOR klaas",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "My roommate tried for understanding the homework before class.",
          pron: "may RUUMmeyt trayd for andırSTENding dı HOUMvörk biFOOR klaas",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'try' fiili araya 'for' edatı almaz; çaba bildirirken 'tried to understand' kullanılır."
        },
        {
          en: "My roommate tried to understanding the homework before class.",
          pron: "may RUUMmeyt trayd tuu andırSTENding dı HOUMvörk biFOOR klaas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('understand') kalır."
        }
      ],
      expTR: "'Try + to + V1' zor veya özen gerektiren bir şeyi başarmak için çaba göstermek anlamına gelir ('tried to understand').",
      expEN: "'Try + to + V1' means making an effort to achieve something difficult ('tried to understand').",
      expUA: "Конструкція 'try + to + V1' означає докладати зусиль, щоб щось зробити або зрозуміти ('tried to understand')."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Eylem ve Alışveriş (before + V-ing)",
      tr: "Amcam süpermarketten ayrılmadan önce kasiyere ödeme yaptı.",
      ua: "Мій дя́дько заплати́в каси́рові пе́ред тим, як піти́ з суперма́ркету.",
      uaPron: "miy DYADko zaplaTIV kaSIrovi PEred tım, yak piTI z superMARketu",
      correctIndex: 4,
      options: [
        {
          en: "My uncle paid the cashier before leave the supermarket.",
          pron: "may ANkıl peyd dı keŞİİR biFOOR liiv dı SUUpırmaarkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'before' edatından sonra fiil yalın ('leave') kullanılamaz, mutlaka '-ing' ('leaving') almalıdır."
        },
        {
          en: "My uncle paid the cashier before to leave the supermarket.",
          pron: "may ANkıl peyd dı keŞİİR biFOOR tuu liiv dı SUUpırmaarkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'before' gibi zaman edatlarından sonra 'to + V1' ('to leave') gelmez, Gerund ('leaving') kullanılır."
        },
        {
          en: "My uncle pay the cashier before leaving the supermarket.",
          pron: "may ANkıl pey dı keŞİİR biFOOR Lİİving dı SUUpırmaarkıt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'pay' fiilinin 2. hâli olan 'paid' kullanılmalıdır."
        },
        {
          en: "My uncle paid the cashier for leaving the supermarket.",
          pron: "may ANkıl peyd dı keŞİİR for Lİİving dı SUUpırmaarkıt",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Zaman önceliği ('ayrılmadan önce') bildirmek için 'for' değil 'before' edatı kullanılır."
        },
        {
          en: "My uncle paid the cashier before leaving the supermarket.",
          pron: "may ANkıl peyd dı keŞİİR biFOOR Lİİving dı SUUpırmaarkıt",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "'Before' ve 'after' gibi zaman edatlarından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('before leaving').",
      expEN: "Verbs immediately following prepositions such as 'before' or 'after' always take the -ing form ('before leaving').",
      expUA: "Після прийменників 'before' та 'after' дієслово завжди вживається у формі герундія (-ing): 'before leaving'."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Konaklama (need + to V1)",
      tr: "Misafirin neden oteli araması gerekti?",
      ua: "Чому́ го́стеві знадоби́лося зателефонува́ти в готе́ль?",
      uaPron: "çoMU HOStevi znadoBIlosya zatelefonuVAtı v hoTEL",
      correctIndex: 2,
      options: [
        {
          en: "Why did the guest need calling the hotel?",
          pron: "vay did dı gest niid KOOling dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'need' fiilinden sonra '-ing' ('calling') değil 'to + V1' ('to call') kullanılır."
        },
        {
          en: "Why did the guest need call the hotel?",
          pron: "vay did dı gest niid kool dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'need' fiilinden sonra 'to' mastar eki atlanamaz ('need to call')."
        },
        {
          en: "Why did the guest need to call the hotel?",
          pron: "vay did dı gest niid tuu kool dı houTEL",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Why the guest needed to call the hotel?",
          pron: "vay dı gest Nİİdıd tuu kool dı houTEL",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('the guest') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Why did the guest needed to call the hotel?",
          pron: "vay did dı gest Nİİdıd tuu kool dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('need') kalır."
        }
      ],
      expTR: "Geçmiş Zaman Wh- sorularında da 'need' fiili kendisinden sonra 'to + V1' (Infinitive) yapısını alır ('need to call').",
      expEN: "In Past Simple Wh- questions, the verb 'need' is still followed by 'to + base verb' ('need to call').",
      expUA: "У спеціальних запитаннях минулого часу дієслово 'need' також вимагає інфінітива 'to + V1' ('need to call')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Geçmiş Anıyı Hatırlama (remember + V-ing)",
      tr: "Komşumuzla tren istasyonunda tanıştığımızı (buluştuğumuzu) hatırlıyoruz.",
      ua: "Ми пам'ята́ємо, як зустрі́лися з на́шим сусі́дом на залізни́чному вокза́лі.",
      uaPron: "mı pamyaTAyemo, yak zustRİlısya z NAşım suSİdom na zalizNIÇnomu vokZAli",
      correctIndex: 0,
      options: [
        {
          en: "We remember meeting our neighbor at the train station.",
          pron: "vii riMEMbır Mİİting aur NEYbır et dı treyn STEYşın",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "We remember to meet our neighbor at the train station.",
          pron: "vii riMEMbır tuu miit aur NEYbır et dı treyn STEYşın",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'remember to meet' gelecekteki bir buluşmayı unutmamak demektir; geçmişteki bir anıyı hatırlamak 'remember meeting' ile anlatılır."
        },
        {
          en: "We remember meet our neighbor at the train station.",
          pron: "vii riMEMbır miit aur NEYbır et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra yalın fiil ('meet') kullanılamaz; geçmiş anı olduğu için '-ing' ('meeting') almalıdır."
        },
        {
          en: "We are remembering meeting our neighbor at the train station.",
          pron: "vii aar riMEMbıring Mİİting aur NEYbır et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' durum fiilidir; '-ing' alarak şimdiki zamanda çekimlenmez ('We remember')."
        },
        {
          en: "We remember for meeting our neighbor at the train station.",
          pron: "vii riMEMbır for Mİİting aur NEYbır et dı treyn STEYşın",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('remember meeting')."
        }
      ],
      expTR: "Geçmişte yaşanmış bir olayı veya anıyı zihinde canlandırırken 'remember + V-ing' yapısı kullanılır ('remember meeting').",
      expEN: "When recalling a past event or memory, use 'remember + V-ing' ('remember meeting').",
      expUA: "Коли йдеться про спогади з минулого, після дієслова 'remember' вживається форма -ing ('remember meeting')."
    },
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Sağlık ve Görev Tamamlama (finish + V-ing)",
      tr: "Hemşire hastanede ilacı hazırlamayı bitirdi.",
      ua: "Медсестра́ закінчи́ла готува́ти лі́ки в ліка́рні.",
      uaPron: "medsestRA zakinÇIla hotuVAtı Lİkı v liKARni",
      correctIndex: 3,
      options: [
        {
          en: "The nurse finished to prepare the medicine in the hospital.",
          pron: "dı nörs Fİnişt tuu priPEER dı MEdisın in dı HOSpitıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'finish' (bitirmek) fiilinden sonra 'to + V1' ('to prepare') değil, '-ing' ('preparing') kullanılır."
        },
        {
          en: "The nurse finished prepare the medicine in the hospital.",
          pron: "dı nörs Fİnişt priPEER dı MEdisın in dı HOSpitıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'finish' fiilinden sonra gelen ikinci fiil yalın ('prepare') bırakılamaz, '-ing' ('preparing') almalıdır."
        },
        {
          en: "The nurse finished for preparing the medicine in the hospital.",
          pron: "dı nörs Fİnişt for priPEEring dı MEdisın in dı HOSpitıl",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'finish' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('finished preparing')."
        },
        {
          en: "The nurse finished preparing the medicine in the hospital.",
          pron: "dı nörs Fİnişt priPEEring dı MEdisın in dı HOSpitıl",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "The nurse finished to preparing the medicine in the hospital.",
          pron: "dı nörs Fİnişt tuu priPEEring dı MEdisın in dı HOSpitıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'finish' sonrasında 'to' kullanılmaz; doğrudan Gerund ('preparing') gelir."
        }
      ],
      expTR: "'Finish' (bitirmek) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('finished preparing').",
      expEN: "The verb 'finish' is always followed by a gerund (-ing), never by an infinitive ('finished preparing').",
      expUA: "Після дієслова 'finish' (закінчувати) завжди вживається герундій із закінченням -ing ('finished preparing')."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Amaç Bildirme ve Yemek Siparişi (to + V1)",
      tr: "Birisi herkes için akşam yemeği sipariş etmek amacıyla restoranı aradı.",
      ua: "Хтось зателефонува́в у рестора́н, щоб замо́вити вече́рю для всіх.",
      uaPron: "htos zatelefonuVAV u restoRAN, şçob zaMOvıtı veÇEryu dlya vsih",
      correctIndex: 1,
      options: [
        {
          en: "Someone called the restaurant ordering dinner for everybody.",
          pron: "SAMvan koold dı REStırant OORdıring Dİnır for EVribadi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Bir eylemin yapılma amacını ('sipariş etmek için') bildirirken '-ing' değil 'to + V1' ('to order') kullanılır."
        },
        {
          en: "Someone called the restaurant to order dinner for everybody.",
          pron: "SAMvan koold dı REStırant tuu OORdır Dİnır for EVribadi",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Someone called the restaurant order dinner for everybody.",
          pron: "SAMvan koold dı REStırant OORdır Dİnır for EVribadi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Amaç bildiren ikinci fiilin önüne mutlaka 'to' mastar eki getirilmelidir ('to order')."
        },
        {
          en: "Someone called the restaurant for order dinner for everybody.",
          pron: "SAMvan koold dı REStırant for OORdır Dİnır for EVribadi",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Fiil ile amaç bildirirken 'for + V1' ('for order') kullanılmaz; doğrusu 'to order' yapısıdır."
        },
        {
          en: "Someone called the restaurant to ordering dinner for everybody.",
          pron: "SAMvan koold dı REStırant tuu OORdıring Dİnır for EVribadi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('order') kalır."
        }
      ],
      expTR: "Bir işin yapılma amacını ('-mek / -mak için') belirtirken fiilin başına 'to' getirilir: 'to order'.",
      expEN: "Use the infinitive of purpose ('to + V1') to express why an action is done: 'to order'.",
      expUA: "Для вираження мети дії ('щоб...') в англійській мові вживається інфінітив із часткою 'to': 'to order'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Ulaşım ve Eylem Tamamlama (finish + V-ing)",
      tr: "Şoför yağmurda şehre araba sürmeyi bitirdi.",
      ua: "Воді́й закінчи́в ї́хати в мі́сто під доще́м.",
      uaPron: "voDİY zakinÇIV Yİhatı v MİSto pid doşÇEM",
      correctIndex: 1,
      options: [
        {
          en: "The driver finished to drive to the city in the rain.",
          pron: "dı DRAYvır Fİnişt tuu drayv tuu dı Sİti in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'finish' (bitirmek) fiilinden sonra 'to + V1' ('to drive') değil, mutlaka '-ing' ('driving') kullanılır."
        },
        {
          en: "The driver finished driving to the city in the rain.",
          pron: "dı DRAYvır Fİnişt DRAYving tuu dı Sİti in dı reyn",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "The driver finished drive to the city in the rain.",
          pron: "dı DRAYvır Fİnişt drayv tuu dı Sİti in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'finish' fiilinden sonra gelen ikinci fiil yalın ('drive') bırakılamaz, '-ing' ('driving') almalıdır."
        },
        {
          en: "The driver finished for driving to the city in the rain.",
          pron: "dı DRAYvır Fİnişt for DRAYving tuu dı Sİti in dı reyn",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'finish' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('finished driving')."
        },
        {
          en: "The driver finished to driving to the city in the rain.",
          pron: "dı DRAYvır Fİnişt tuu DRAYving tuu dı Sİti in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'finish' sonrasında 'to' kullanılmaz; doğrudan Gerund ('driving') gelir."
        }
      ],
      expTR: "'Finish' (bitirmek / tamamlamak) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('finished driving').",
      expEN: "The verb 'finish' is always followed by a gerund (-ing), never by 'to + infinitive' ('finished driving').",
      expUA: "Після дієслова 'finish' (закінчувати) завжди вживається герундій із закінченням -ing ('finished driving')."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Sinema Tercihi (want + to V1)",
      tr: "O (kadın) sinemada hangi filmi izlemek istedi?",
      ua: "Яки́й фільм вона́ хоті́ла подиви́тися в кінотеа́трі?",
      uaPron: "yaKIY film voNA hoTİla podıVItısya v kinoteATri",
      correctIndex: 3,
      options: [
        {
          en: "Which movie did she want watching at the movie theater?",
          pron: "viç MUUvi did şii vont VAçing et dı MUUvi THİİıtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('watching') değil 'to + V1' ('to watch') kullanılır."
        },
        {
          en: "Which movie did she want watch at the movie theater?",
          pron: "viç MUUvi did şii vont vaç et dı MUUvi THİİıtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('want to watch')."
        },
        {
          en: "Which movie she wanted to watch at the movie theater?",
          pron: "viç MUUvi şii VONtıd tuu vaç et dı MUUvi THİİıtır",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('she') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Which movie did she want to watch at the movie theater?",
          pron: "viç MUUvi did şii vont tuu vaç et dı MUUvi THİİıtır",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Which movie did she wanted to watch at the movie theater?",
          pron: "viç MUUvi did şii VONtıd tuu vaç et dı MUUvi THİİıtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('want') kalır."
        }
      ],
      expTR: "Geçmiş Zaman Wh- sorularında da 'want' fiili kendisinden sonra 'to + V1' (Infinitive) yapısını alır ('want to watch').",
      expEN: "In Past Simple Wh- questions, the verb 'want' is still followed by 'to + base verb' ('want to watch').",
      expUA: "У спеціальних запитаннях минулого часу дієслово 'want' також вимагає інфінітива 'to + V1' ('want to watch')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Geçmiş Anıyı Unutmamak (forget + V-ing)",
      tr: "Çocuk doğum günü partisinde oyun oynadığını asla unutmaz.",
      ua: "Дити́на ніко́ли не забува́є, як гра́лася в і́гри на святкува́нні дня наро́дження.",
      uaPron: "dıTIna niKOlI ne zabuVAye, yak HRAlasya v İhrı na svyatkuVANni dnya naRODjennya",
      correctIndex: 0,
      options: [
        {
          en: "The child never forgets playing games at the birthday party.",
          pron: "dı çayld NEvır fırGETS PLEYing geymz et dı BÖRTHdey PAARti",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "The child never forgets to play games at the birthday party.",
          pron: "dı çayld NEvır fırGETS tuu pley geymz et dı BÖRTHdey PAARti",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'forgets to play' bir görevi yapmayı unutmak demektir; yaşanmış güzel bir anıyı unutmamak 'forgets playing' ile anlatılır."
        },
        {
          en: "The child never forgets play games at the birthday party.",
          pron: "dı çayld NEvır fırGETS pley geymz et dı BÖRTHdey PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiilinden sonra yalın fiil ('play') kullanılamaz; geçmiş anı olduğu için '-ing' ('playing') almalıdır."
        },
        {
          en: "The child never forget playing games at the birthday party.",
          pron: "dı çayld NEvır fırGET PLEYing geymz et dı BÖRTHdey PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The child' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('forgets') eklenmelidir."
        },
        {
          en: "The child never forgets for playing games at the birthday party.",
          pron: "dı çayld NEvır fırGETS for PLEYing geymz et dı BÖRTHdey PAARti",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('forgets playing')."
        }
      ],
      expTR: "Geçmişte yaşanmış ve hafızada yer etmiş bir anıyı unutmamaktan bahsederken 'forget + V-ing' yapısı kullanılır ('never forgets playing').",
      expEN: "When talking about never forgetting a past memory or experience, use 'forget + V-ing' ('never forgets playing').",
      expUA: "Коли йдеться про спогади з минулого, які не забуваються, після 'forget' вживається форма -ing ('never forgets playing')."
    },
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Eylem ve Toplu Taşıma (without + V-ing)",
      tr: "Onlar metroda bilet satın almadan seyahat etmezler.",
      ua: "Вони́ не подорожу́ють у метро́, не купи́вши квито́к.",
      uaPron: "voNI ne podoroJUyut u metRO, ne kuPIVşı kvıTOK",
      correctIndex: 4,
      options: [
        {
          en: "They do not travel on the subway without buy a ticket.",
          pron: "dey duu nat TREvıl on dı SABvey viDAUT bay ı Tİkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'without' bir edattır; edattan sonra fiil yalın ('buy') kullanılamaz, '-ing' ('buying') almalıdır."
        },
        {
          en: "They do not travel on the subway without to buy a ticket.",
          pron: "dey duu nat TREvıl on dı SABvey viDAUT tuu bay ı Tİkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'without' edatından sonra 'to + V1' ('to buy') gelmez, Gerund ('buying') kullanılır."
        },
        {
          en: "They does not travel on the subway without buying a ticket.",
          pron: "dey daz nat TREvıl on dı SABvey viDAUT BAYing ı Tİkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'They' çoğul özne olduğu için olumsuz cümlede 'does not' yerine 'do not' kullanılır."
        },
        {
          en: "They do not travel on the subway for buying a ticket.",
          pron: "dey duu nat TREvıl on dı SABvey for BAYing ı Tİkıt",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Olumsuz koşul ('satın almadan') bildirmek için 'for' değil 'without' edatı kullanılır."
        },
        {
          en: "They do not travel on the subway without buying a ticket.",
          pron: "dey duu nat TREvıl on dı SABvey viDAUT BAYing ı Tİkıt",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "'Without' (-maksızın / -madan) edatından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('without buying').",
      expEN: "Verbs immediately following the preposition 'without' always take the -ing form ('without buying').",
      expUA: "Після прийменника 'without' (без) дієслово завжди вживається у формі герундія (-ing): 'without buying'."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Yeni Oyun Öğrenme (learn + to V1)",
      tr: "Bahçede arkadaşlarımla yeni bir oyun oynamayı öğrendim.",
      ua: "Я навчи́вся гра́ти в нову́ гру зі свої́ми дру́зями в саду́.",
      uaPron: "ya navÇIVsya HRAtı v noVU hru zi svoYİmı DRUzyamı v saDU",
      correctIndex: 2,
      options: [
        {
          en: "I learned playing a new game with my friends in the garden.",
          pron: "ay lörnd PLEYing ı nyuu geym vit may frendz in dı GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'learn' fiilinden sonra '-ing' ('playing') değil 'to + V1' ('to play') kullanılır."
        },
        {
          en: "I learned play a new game with my friends in the garden.",
          pron: "ay lörnd pley ı nyuu geym vit may frendz in dı GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'learn' fiilinden sonra 'to' mastar eki atlanamaz ('learned to play')."
        },
        {
          en: "I learned to play a new game with my friends in the garden.",
          pron: "ay lörnd tuu pley ı nyuu geym vit may frendz in dı GAARdın",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "I learned for playing a new game with my friends in the garden.",
          pron: "ay lörnd for PLEYing ı nyuu geym vit may frendz in dı GAARdın",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'learn' fiili araya 'for' edatı almadan doğrudan 'to + V1' ('to play') alır."
        },
        {
          en: "I learned to playing a new game with my friends in the garden.",
          pron: "ay lörnd tuu PLEYing ı nyuu geym vit may frendz in dı GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('play') kalır."
        }
      ],
      expTR: "'Learn' (öğrenmek) fiilinden sonra gelen eylem her zaman 'to + V1' (Infinitive) yapısıyla kullanılır ('learned to play').",
      expEN: "The verb 'learn' is always followed by the infinitive 'to + base verb' ('learned to play').",
      expUA: "Після дієслова 'learn' (вчитися) завжди вживається інфінітив із часткою 'to' ('learned to play')."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Fiil ve Taşınma (about + V-ing)",
      tr: "Komşum şehre taşınmaktan (taşınma hakkında) bahsetti.",
      ua: "Мій сусі́д говори́в про переї́зд до мі́ста.",
      uaPron: "miy suSİD hovoRIV pro pereYİZD do MİSta",
      correctIndex: 3,
      options: [
        {
          en: "My neighbor talked about move to the city.",
          pron: "may NEYbır tookt ıBAUT muuv tuu dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'about' bir edattır; edattan sonra fiil yalın ('move') kullanılamaz, mutlaka '-ing' ('moving') almalıdır."
        },
        {
          en: "My neighbor talked about to move to the city.",
          pron: "may NEYbır tookt ıBAUT tuu muuv tuu dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'about' edatından sonra 'to + V1' ('to move') gelmez, Gerund ('moving') kullanılır."
        },
        {
          en: "My neighbor talk about moving to the city.",
          pron: "may NEYbır took ıBAUT MUUving tuu dı Sİti",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'talk' fiilinin 2. hâli olan 'talked' kullanılmalıdır."
        },
        {
          en: "My neighbor talked about moving to the city.",
          pron: "may NEYbır tookt ıBAUT MUUving tuu dı Sİti",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My neighbor talked for moving to the city.",
          pron: "may NEYbır tookt for MUUving tuu dı Sİti",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'talk' fiili bir konudan bahsederken 'for' değil 'about' edatıyla kullanılır ('talked about moving')."
        }
      ],
      expTR: "'About' edatından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('talked about moving').",
      expEN: "Verbs immediately following the preposition 'about' always take the -ing form ('talked about moving').",
      expUA: "Після прийменника 'about' (про) дієслово завжди вживається у формі герундія (-ing): 'talked about moving'."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Tercih (choose + to V1)",
      tr: "Partide hangi ceketi giymeyi seçtin?",
      ua: "Яку́ ку́ртку ти ви́брав одягну́ти на вечі́рку?",
      uaPron: "yaKU KURTku tı VIbrav odyahNUtı na veÇİRku",
      correctIndex: 0,
      options: [
        {
          en: "Which jacket did you choose to wear at the party?",
          pron: "viç CEkıt did yuu çuuz tuu veer et dı PAARti",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Which jacket did you choose wearing at the party?",
          pron: "viç CEkıt did yuu çuuz VEEring et dı PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'choose' (seçmek) fiilinden sonra '-ing' ('wearing') değil 'to + V1' ('to wear') kullanılır."
        },
        {
          en: "Which jacket did you choose wear at the party?",
          pron: "viç CEkıt did yuu çuuz veer et dı PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'choose' fiilinden sonra 'to' mastar eki atlanamaz ('choose to wear')."
        },
        {
          en: "Which jacket you chose to wear at the party?",
          pron: "viç CEkıt yuu çouz tuu veer et dı PAARti",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('you') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Which jacket did you chose to wear at the party?",
          pron: "viç CEkıt did yuu çouz tuu veer et dı PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('choose') kalır."
        }
      ],
      expTR: "'Choose' (seçmek / tercih etmek) fiilinden sonra gelen eylem her zaman 'to + V1' (Infinitive) yapısıyla kullanılır ('choose to wear').",
      expEN: "The verb 'choose' is always followed by the infinitive 'to + base verb' ('choose to wear').",
      expUA: "Після дієслова 'choose' (обирати) завжди вживається інфінітив із часткою 'to' ('choose to wear')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Yöntem Denemek (try + V-ing)",
      tr: "Herkes sorunu çözmek için e-posta göndermeyi denedi.",
      ua: "Усі́ спро́бували надісла́ти електро́нний лист, щоб вирі́шити пробле́му.",
      uaPron: "uSİ SPRObuvalı nadisLAtı elektRONnıy lıst, şçob VIrışıtı probLEmu",
      correctIndex: 2,
      options: [
        {
          en: "Everybody tried send an email to fix the problem.",
          pron: "EVribadi trayd send en İİmeyl tuu fiks dı PROBlım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'try' fiilinden sonra fiil yalın ('send') bırakılamaz; bir çözüm yolu denerken '-ing' ('sending') almalıdır."
        },
        {
          en: "Everybody tried for sending an email to fix the problem.",
          pron: "EVribadi trayd for SENding en İİmeyl tuu fiks dı PROBlım",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'try' fiili araya 'for' edatı almaz, doğrudan 'sending' gelir."
        },
        {
          en: "Everybody tried sending an email to fix the problem.",
          pron: "EVribadi trayd SENding en İİmeyl tuu fiks dı PROBlım",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "Everybody tried to sending an email to fix the problem.",
          pron: "EVribadi trayd tuu SENding en İİmeyl tuu fiks dı PROBlım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' ile '-ing' aynı anda kullanılmaz."
        },
        {
          en: "Everybody try sending an email to fix the problem.",
          pron: "EVribadi tray SENding en İİmeyl tuu fiks dı PROBlım",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte yaşanmış bir deneme için 'try' fiilinin 2. hâli olan 'tried' kullanılmalıdır."
        }
      ],
      expTR: "Bir sorunu çözmek amacıyla alternatif bir yöntem veya yol denemekten bahsederken 'try + V-ing' kullanılır ('tried sending').",
      expEN: "Use 'try + V-ing' when testing a method or solution to see if it solves a problem ('tried sending').",
      expUA: "Конструкція 'try + V-ing' вживається, коли хтось пробує певний спосіб для вирішення проблеми ('tried sending')."
    },
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Alışveriş ve Eyleme Başlama (start + V-ing)",
      tr: "Kasiyer kıyafetleri çantaya koymaya (paketlemeye) başladı.",
      ua: "Каси́р поча́в пакува́ти о́дяг у су́мку.",
      uaPron: "kaSIR poÇAV pakuVAtı Odyah u SUMku",
      correctIndex: 4,
      options: [
        {
          en: "The cashier started pack the clothes in the bag.",
          pron: "dı keŞİİR STAARtıd pek dı kloudz in dı beg",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'start' fiilinden sonra gelen ikinci fiil yalın ('pack') bırakılamaz, '-ing' ('packing') almalıdır."
        },
        {
          en: "The cashier start packing the clothes in the bag.",
          pron: "dı keŞİİR staart PEking dı kloudz in dı beg",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte başlamış bir eylem için 'start' fiilinin 2. hâli olan 'started' kullanılmalıdır."
        },
        {
          en: "The cashier started for packing the clothes in the bag.",
          pron: "dı keŞİİR STAARtıd for PEking dı kloudz in dı beg",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'start' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('started packing')."
        },
        {
          en: "The cashier started to packing the clothes in the bag.",
          pron: "dı keŞİİR STAARtıd tuu PEking dı kloudz in dı beg",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' ile '-ing' aynı anda kullanılmaz; burada doğrudan Gerund ('packing') kullanılır."
        },
        {
          en: "The cashier started packing the clothes in the bag.",
          pron: "dı keŞİİR STAARtıd PEking dı kloudz in dı beg",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "'Start' (başlamak) fiilinden sonra bir eylemin sürdüğünü veya başladığını anlatırken '-ing' (Gerund) yapısı kullanılır ('started packing').",
      expEN: "The verb 'start' can be followed directly by a gerund (-ing) to describe beginning an action ('started packing').",
      expUA: "Після дієслова 'start' (починати) для позначення початку дії вживається герундій (-ing): 'started packing'."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Seyahat ve İstek (want + to V1)",
      tr: "Hiç kimse havaalanında zaman kaybetmek istemez.",
      ua: "Ніхто́ не хо́че втрача́ти час в аеропорту́.",
      uaPron: "nihTO ne HOçe vtraÇAtı ças v aeroporTU",
      correctIndex: 1,
      options: [
        {
          en: "Nobody wants losing time at the airport.",
          pron: "NOU-badi vonts LUUzing taym et dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'want' fiilinden sonra '-ing' ('losing') değil 'to + V1' ('to lose') kullanılır."
        },
        {
          en: "Nobody wants to lose time at the airport.",
          pron: "NOU-badi vonts tuu luuz taym et dı EERport",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Nobody wants lose time at the airport.",
          pron: "NOU-badi vonts luuz taym et dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'want' fiilinden sonra 'to' mastar eki atlanamaz ('wants to lose')."
        },
        {
          en: "Nobody want to lose time at the airport.",
          pron: "NOU-badi vont tuu luuz taym et dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Nobody' belgisiz zamiri tekil kabul edildiği için Geniş Zamanda fiile '-s' takısı ('wants') eklenmelidir."
        },
        {
          en: "Nobody wants to losing time at the airport.",
          pron: "NOU-badi vonts tuu LUUzing taym et dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('lose') kalır."
        }
      ],
      expTR: "'Nobody' tekil öznesiyle 'wants' çekimi yapılır ve 'want' fiili kendisinden sonra her zaman 'to + V1' alır ('wants to lose').",
      expEN: "'Nobody' takes a singular verb ('wants'), and 'want' is always followed by 'to + base verb' ('wants to lose').",
      expUA: "Займенник 'Nobody' узгоджується з дієсловом в однині ('wants'), а після 'want' завжди вживається інфінітив 'to + V1' ('wants to lose')."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Hafta Sonu Rutini ve Spor Alışkanlığı (love + V-ing)",
      tr: "Annem ve babam hafta sonu parkta egzersiz yapmayı severler.",
      ua: "Мої́ батьки́ лю́блять займа́тися спо́ртом у па́рку на вихідни́х.",
      uaPron: "moYİ batKI LYUbıyat zayMAtısya SPORtom u PARku na vıhidNIH",
      correctIndex: 2,
      options: [
        {
          en: "My parents love exercise in the park on the weekend.",
          pron: "may PErınts lav EKşırsayz in dı paark on dı Vİİkend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('exercise') bırakılamaz, '-ing' ('exercising') almalıdır."
        },
        {
          en: "My parents loves exercising in the park on the weekend.",
          pron: "may PErınts lavz EKşırsayzing in dı paark on dı Vİİkend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My parents' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('My parents love')."
        },
        {
          en: "My parents love exercising in the park on the weekend.",
          pron: "may PErınts lav EKşırsayzing in dı paark on dı Vİİkend",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My parents are love exercising in the park on the weekend.",
          pron: "may PErınts aar lav EKşırsayzing in dı paark on dı Vİİkend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'are' yardımcı fiili getirilmez."
        },
        {
          en: "My parents love for exercising in the park on the weekend.",
          pron: "may PErınts lav for EKşırsayzing in dı paark on dı Vİİkend",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('love exercising')."
        }
      ],
      expTR: "Genel sevgi ve düzenli alışkanlık bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) formunda kullanılır ('love exercising').",
      expEN: "Use the gerund (-ing) form after 'love' to describe general enjoyment and routines ('love exercising').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('love exercising')."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Karar Verme (choose + to V1)",
      tr: "O (kadın) dün ofisten ne zaman ayrılmayı seçti?",
      ua: "Коли́ вона́ ви́рішила піти́ з о́фісу вчо́ра?",
      uaPron: "koLI voNA VIrışıla piTI z Ofisu VÇOra",
      correctIndex: 4,
      options: [
        {
          en: "When did she choose leaving the office yesterday?",
          pron: "ven did şii çuuz Lİİving dı OOfis YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'choose' (seçmek) fiilinden sonra '-ing' ('leaving') değil 'to + V1' ('to leave') kullanılır."
        },
        {
          en: "When did she choose leave the office yesterday?",
          pron: "ven did şii çuuz liiv dı OOfis YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'choose' fiilinden sonra 'to' mastar eki atlanamaz ('choose to leave')."
        },
        {
          en: "When she chose to leave the office yesterday?",
          pron: "ven şii çouz tuu liiv dı OOfis YEStırdey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('she') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "When did she chose to leave the office yesterday?",
          pron: "ven did şii çouz tuu liiv dı OOfis YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('choose') kalır."
        },
        {
          en: "When did she choose to leave the office yesterday?",
          pron: "ven did şii çuuz tuu liiv dı OOfis YEStırdey",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        }
      ],
      expTR: "'Choose' (seçmek / tercih etmek) fiilinden sonra gelen eylem her zaman 'to + V1' (Infinitive) yapısıyla kullanılır ('choose to leave').",
      expEN: "The verb 'choose' is always followed by the infinitive 'to + base verb' ('choose to leave').",
      expUA: "Після дієслова 'choose' (обирати) завжди вживається інфінітив із часткою 'to' ('choose to leave')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Eylemi Bırakmak (stop + V-ing)",
      tr: "Turist film başladığında arkadaşına mesaj yazmayı bıraktı (kesti).",
      ua: "Тури́ст припини́в писа́ти повідо́млення сво́єму дру́гові, коли́ поча́вся фільм.",
      uaPron: "tuRIST prıpıNIV pıSAtı poviDOMlennya SVOyemu DRUhovi, koLI poÇAVsya film",
      correctIndex: 0,
      options: [
        {
          en: "The tourist stopped texting his friend when the movie started.",
          pron: "dı TUrist stopt TEKSting hiz frend ven dı MUUvi STAARtıd",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "The tourist stopped to text his friend when the movie started.",
          pron: "dı TUrist stopt tuu tekst hiz frend ven dı MUUvi STAARtıd",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'stopped to text' arkadaşına mesaj atmak için durdu anlamına gelir; devam eden mesajlaşmayı kesmek 'stopped texting' demektir."
        },
        {
          en: "The tourist stopped text his friend when the movie started.",
          pron: "dı TUrist stopt tekst hiz frend ven dı MUUvi STAARtıd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiilinden sonra fiil yalın ('text') bırakılamaz, '-ing' ('texting') almalıdır."
        },
        {
          en: "The tourist stopped for texting his friend when the movie started.",
          pron: "dı TUrist stopt for TEKSting hiz frend ven dı MUUvi STAARtıd",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('stopped texting')."
        },
        {
          en: "The tourist stopped to texting his friend when the movie started.",
          pron: "dı TUrist stopt tuu TEKSting hiz frend ven dı MUUvi STAARtıd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Devam eden bir eylemi sonlandırırken 'to' kullanılmaz, doğrudan 'texting' gelir."
        }
      ],
      expTR: "Yapılmakta olan bir eylemi kesmek veya bırakmak için 'stop + V-ing' kalıbı kullanılır ('stopped texting').",
      expEN: "Use 'stop + V-ing' when an ongoing action comes to an end ('stopped texting').",
      expUA: "Щоб сказати про припинення поточної дії, після дієслова 'stop' вживається форма -ing ('stopped texting')."
    },
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Eylem ve Restoran (after + V-ing)",
      tr: "Restoranda yemeğimizi seçtikten sonra garsonu çağırdık.",
      ua: "Ми покли́кали офіціа́нта пі́сля того, як ви́брали ї́жу в рестора́ні.",
      uaPron: "mı pokLIkalı ofitsiANta PİSLya TOho, yak VIbralı Yİju v restoRAni",
      correctIndex: 3,
      options: [
        {
          en: "We called the waiter after choose our food at the restaurant.",
          pron: "vii koold dı VEYtır AAFtır çuuz aur fuud et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'after' bir edattır; edattan sonra fiil yalın ('choose') kullanılamaz, '-ing' ('choosing') almalıdır."
        },
        {
          en: "We called the waiter after to choose our food at the restaurant.",
          pron: "vii koold dı VEYtır AAFtır tuu çuuz aur fuud et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'after' gibi zaman edatlarından sonra 'to + V1' ('to choose') gelmez, Gerund ('choosing') kullanılır."
        },
        {
          en: "We call the waiter after choosing our food at the restaurant.",
          pron: "vii kool dı VEYtır AAFtır ÇUUzing aur fuud et dı REStırant",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'call' fiilinin 2. hâli olan 'called' kullanılmalıdır."
        },
        {
          en: "We called the waiter after choosing our food at the restaurant.",
          pron: "vii koold dı VEYtır AAFtır ÇUUzing aur fuud et dı REStırant",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "We called the waiter for choosing our food at the restaurant.",
          pron: "vii koold dı VEYtır for ÇUUzing aur fuud et dı REStırant",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Zaman sıralaması ('seçtikten sonra') bildirmek için 'for' değil 'after' edatı kullanılır."
        }
      ],
      expTR: "'After' ve 'before' gibi zaman edatlarından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('after choosing').",
      expEN: "Verbs immediately following prepositions such as 'after' or 'before' always take the -ing form ('after choosing').",
      expUA: "Після прийменників 'after' та 'before' дієслово завжди вживається у формі герундія (-ing): 'after choosing'."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Amaç Bildirme ve Alışveriş (to + V1)",
      tr: "Misafir ayakkabı satın almak için alışveriş merkezine gitti.",
      ua: "Гість пішо́в у торго́вий центр, щоб купи́ти взуття́.",
      uaPron: "hist piŞOV u torHOvıy tsentr, şçob kuPItı vzutTYA",
      correctIndex: 1,
      options: [
        {
          en: "The guest went to the shopping mall buying shoes.",
          pron: "dı gest vent tuu dı ŞOping mool BAYing şuuz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Bir eylemin yapılma amacını ('satın almak için') bildirirken '-ing' değil 'to + V1' ('to buy') kullanılır."
        },
        {
          en: "The guest went to the shopping mall to buy shoes.",
          pron: "dı gest vent tuu dı ŞOping mool tuu bay şuuz",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "The guest went to the shopping mall buy shoes.",
          pron: "dı gest vent tuu dı ŞOping mool bay şuuz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Amaç bildiren ikinci fiilin önüne mutlaka 'to' mastar eki getirilmelidir ('to buy')."
        },
        {
          en: "The guest went to the shopping mall for buy shoes.",
          pron: "dı gest vent tuu dı ŞOping mool for bay şuuz",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Fiil ile amaç bildirirken 'for + V1' ('for buy') kullanılmaz; doğrusu 'to buy' yapısıdır."
        },
        {
          en: "The guest went to the shopping mall to buying shoes.",
          pron: "dı gest vent tuu dı ŞOping mool tuu BAYing şuuz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('buy') kalır."
        }
      ],
      expTR: "Bir işin yapılma amacını ('-mek / -mak için') belirtirken fiilin başına 'to' getirilir: 'to buy'.",
      expEN: "Use the infinitive of purpose ('to + V1') to express why someone goes somewhere: 'to buy'.",
      expUA: "Для вираження мети дії ('щоб...') в англійській мові вживається інфінітив із часткою 'to': 'to buy'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Sosyal Hayat ve Sohbet Alışkanlığı (love + V-ing)",
      tr: "Amcam tren istasyonunda arkadaşlarıyla sohbet etmeyi sever.",
      ua: "Мій дя́дько лю́бить бала́кати зі свої́ми дру́зями на залізни́чному вокза́лі.",
      uaPron: "miy DYADko LYUbıt baLAkatı zi svoYİmı DRUzyamı na zalizNIÇnomu vokZAli",
      correctIndex: 4,
      options: [
        {
          en: "My uncle loves chat with his friends at the train station.",
          pron: "may ANkıl lavz çet vit hiz frendz et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('chat') bırakılamaz, '-ing' ('chatting') almalıdır."
        },
        {
          en: "My uncle love chatting with his friends at the train station.",
          pron: "may ANkıl lav ÇEting vit hiz frendz et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My uncle' tekil özne (he) olduğu için Geniş Zamanda fiile '-s' takısı ('loves') eklenmelidir."
        },
        {
          en: "My uncle is love chatting with his friends at the train station.",
          pron: "may ANkıl iz lav ÇEting vit hiz frendz et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "My uncle loves for chatting with his friends at the train station.",
          pron: "may ANkıl lavz for ÇEting vit hiz frendz et dı treyn STEYşın",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('loves chatting')."
        },
        {
          en: "My uncle loves chatting with his friends at the train station.",
          pron: "may ANkıl lavz ÇEting vit hiz frendz et dı treyn STEYşın",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "Genel sevgi ve hoşlanma bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) formunda kullanılır ('loves chatting').",
      expEN: "Use the gerund (-ing) form after 'love' when expressing general enjoyment ('loves chatting').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('loves chatting')."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Konaklama Tercihi (choose + to V1)",
      tr: "Turist tatilde nerede kalmayı seçti?",
      ua: "Де тури́ст ви́брав зупини́тися під час відпу́стки?",
      uaPron: "de tuRIST VIbrav zupıNItısya pid ças vidPUSTkı",
      correctIndex: 0,
      options: [
        {
          en: "Where did the tourist choose to stay on vacation?",
          pron: "veer did dı TUrist çuuz tuu stey on veyKEYşın",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Where did the tourist choose staying on vacation?",
          pron: "veer did dı TUrist çuuz STEYing on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'choose' (seçmek) fiilinden sonra '-ing' ('staying') değil 'to + V1' ('to stay') kullanılır."
        },
        {
          en: "Where did the tourist choose stay on vacation?",
          pron: "veer did dı TUrist çuuz stey on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'choose' fiilinden sonra 'to' mastar eki atlanamaz ('choose to stay')."
        },
        {
          en: "Where the tourist chose to stay on vacation?",
          pron: "veer dı TUrist çouz tuu stey on veyKEYşın",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('the tourist') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Where did the tourist chose to stay on vacation?",
          pron: "veer did dı TUrist çouz tuu stey on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('choose') kalır."
        }
      ],
      expTR: "'Choose' (seçmek / tercih etmek) fiilinden sonra gelen eylem her zaman 'to + V1' (Infinitive) yapısıyla kullanılır ('choose to stay').",
      expEN: "The verb 'choose' is always followed by the infinitive 'to + base verb' ('choose to stay').",
      expUA: "Після дієслова 'choose' (обирати) завжди вживається інфінітив із часткою 'to' ('choose to stay')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Unutulan Görev (forget + to V1)",
      tr: "O (kadın) dün akşam arkadaşına mektubu göndermeyi unuttu.",
      ua: "Вона́ забу́ла надісла́ти листа́ своє́му дру́гові вчо́ра вве́чері.",
      uaPron: "voNA zaBUla nadisLAtı lısTA svoYEmu DRUhovi VÇOra VVEçeri",
      correctIndex: 2,
      options: [
        {
          en: "She forgot sending the letter to her friend yesterday evening.",
          pron: "şii fırGOT SENding dı LEtır tuu hör frend YEStırdey İİVning",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'forgot sending' geçmişte gönderdiği bir şeyi unuttu demektir; yapılması gereken bir işi unutmak 'forgot to send' ile anlatılır."
        },
        {
          en: "She forgot send the letter to her friend yesterday evening.",
          pron: "şii fırGOT send dı LEtır tuu hör frend YEStırdey İİVning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiilinden sonra 'to' mastar eki atlanamaz ('forgot to send')."
        },
        {
          en: "She forgot to send the letter to her friend yesterday evening.",
          pron: "şii fırGOT tuu send dı LEtır tuu hör frend YEStırdey İİVning",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "She forgot for sending the letter to her friend yesterday evening.",
          pron: "şii fırGOT for SENding dı LEtır tuu hör frend YEStırdey İİVning",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiili araya 'for' edatı almaz; görev bildirirken 'forgot to send' kullanılır."
        },
        {
          en: "She forgot to sending the letter to her friend yesterday evening.",
          pron: "şii fırGOT tuu SENding dı LEtır tuu hör frend YEStırdey İİVning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('send') kalır."
        }
      ],
      expTR: "Yapılması gereken bir görevi veya sorumluluğu yerine getirmeyi unutmak için 'forget + to + V1' yapısı kullanılır ('forgot to send').",
      expEN: "Use 'forget + to + V1' when someone fails to do a necessary task or duty ('forgot to send').",
      expUA: "Коли хтось забуває виконати необхідну дію чи обов'язок, вживається 'forget + to + V1' ('forgot to send')."
    },
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Eylem ve Alışveriş (before + V-ing)",
      tr: "Eve gelmeden önce marketten ekmek ve elma satın aldık.",
      ua: "Ми купи́ли хліб та я́блука в продукто́вому магази́ні пе́ред тим, як прийти́ додо́му.",
      uaPron: "mı kuPIlı hlib ta YAbluka v produkTOvomu mahaZIni PEred tım, yak prıyTI doDOmu",
      correctIndex: 1,
      options: [
        {
          en: "We bought bread and apples at the grocery store before come home.",
          pron: "vii boot bred end Epılz et dı GROUsıri stoor biFOOR kam houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'before' bir edattır; edattan sonra fiil yalın ('come') kullanılamaz, '-ing' ('coming') almalıdır."
        },
        {
          en: "We bought bread and apples at the grocery store before coming home.",
          pron: "vii boot bred end Epılz et dı GROUsıri stoor biFOOR KAming houm",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "We bought bread and apples at the grocery store before to come home.",
          pron: "vii boot bred end Epılz et dı GROUsıri stoor biFOOR tuu kam houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'before' gibi zaman edatlarından sonra 'to + V1' ('to come') gelmez, Gerund ('coming') kullanılır."
        },
        {
          en: "We buy bread and apples at the grocery store before coming home.",
          pron: "vii bay bred end Epılz et dı GROUsıri stoor biFOOR KAming houm",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir alışveriş için 'buy' fiilinin 2. hâli olan 'bought' kullanılmalıdır."
        },
        {
          en: "We bought bread and apples at the grocery store for coming home.",
          pron: "vii boot bred end Epılz et dı GROUsıri stoor for KAming houm",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Zaman önceliği ('gelmeden önce') bildirmek için 'for' değil 'before' edatı kullanılır."
        }
      ],
      expTR: "'Before' ve 'after' gibi zaman edatlarından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('before coming').",
      expEN: "Verbs immediately following prepositions such as 'before' or 'after' always take the -ing form ('before coming').",
      expUA: "Після прийменників 'before' та 'after' дієслово завжди вживається у формі герундія (-ing): 'before coming'."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Amaç Bildirme ve Davet (to + V1)",
      tr: "O (erkek) arkadaşını partiye davet etmek için bir mesaj gönderdi.",
      ua: "Він надісла́в повідо́млення, щоб запроси́ти свого́ дру́га на вечі́рку.",
      uaPron: "vin nadisLAV poviDOMlennya, şçob zaproSItı svoHO DRUha na veÇİRku",
      correctIndex: 3,
      options: [
        {
          en: "He sent a message inviting his friend to the party.",
          pron: "hii sent ı MEsıc inVAYting hiz frend tuu dı PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Bir eylemin yapılma amacını ('davet etmek için') vurgularken '-ing' değil 'to + V1' ('to invite') kullanılır."
        },
        {
          en: "He sent a message invite his friend to the party.",
          pron: "hii sent ı MEsıc inVAYT hiz frend tuu dı PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Amaç bildiren ikinci fiilin önüne mutlaka 'to' mastar eki getirilmelidir ('to invite')."
        },
        {
          en: "He sent a message for invite his friend to the party.",
          pron: "hii sent ı MEsıc for inVAYT hiz frend tuu dı PAARti",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Fiil ile amaç bildirirken 'for + V1' ('for invite') kullanılmaz; doğrusu 'to invite' yapısıdır."
        },
        {
          en: "He sent a message to invite his friend to the party.",
          pron: "hii sent ı MEsıc tuu inVAYT hiz frend tuu dı PAARti",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "He sent a message to inviting his friend to the party.",
          pron: "hii sent ı MEsıc tuu inVAYting hiz frend tuu dı PAARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('invite') kalır."
        }
      ],
      expTR: "Bir işin yapılma amacını ('-mek / -mak için') belirtirken fiilin başına 'to' getirilir: 'to invite'.",
      expEN: "Use the infinitive of purpose ('to + V1') to explain why an action is performed: 'to invite'.",
      expUA: "Для вираження мети дії ('щоб...') в англійській мові вживається інфінітив із часткою 'to': 'to invite'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Eylem ve Ev Yaşamı (after + V-ing)",
      tr: "Kuzenim daireyi temizledikten sonra oturma odasında dinlendi.",
      ua: "Мій двою́рідний брат відпочи́в у віта́льні пі́сля прибира́ння кварти́ри.",
      uaPron: "miy dvoYUrıdnıy brat vidpoÇIV u viTALni PİSLya prıbıRANnya kvarTIrı",
      correctIndex: 1,
      options: [
        {
          en: "My cousin rested in the living room after clean the apartment.",
          pron: "may KAzın REStıd in dı Lİving ruum AAFtır kliin di ıPAARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'after' bir edattır; edattan sonra fiil yalın ('clean') kullanılamaz, mutlaka '-ing' ('cleaning') almalıdır."
        },
        {
          en: "My cousin rested in the living room after cleaning the apartment.",
          pron: "may KAzın REStıd in dı Lİving ruum AAFtır KLİİning di ıPAARTmınt",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My cousin rested in the living room after to clean the apartment.",
          pron: "may KAzın REStıd in dı Lİving ruum AAFtır tuu kliin di ıPAARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'after' gibi zaman edatlarından sonra 'to + V1' ('to clean') gelmez, Gerund ('cleaning') kullanılır."
        },
        {
          en: "My cousin rest in the living room after cleaning the apartment.",
          pron: "may KAzın rest in dı Lİving ruum AAFtır KLİİning di ıPAARTmınt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir dinlenme eylemi için 'rest' fiilinin 2. hâli olan 'rested' kullanılmalıdır."
        },
        {
          en: "My cousin rested in the living room for cleaning the apartment.",
          pron: "may KAzın REStıd in dı Lİving ruum for KLİİning di ıPAARTmınt",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Zaman sıralaması ('temizledikten sonra') bildirmek için 'for' değil 'after' edatı kullanılır."
        }
      ],
      expTR: "'After' ve 'before' gibi zaman edatlarından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('after cleaning').",
      expEN: "Verbs immediately following prepositions such as 'after' or 'before' always take the -ing form ('after cleaning').",
      expUA: "Після прийменників 'after' та 'before' дієслово завжди вживається у формі герундія (-ing): 'after cleaning'."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Ulaşım Tercihi (choose + to V1)",
      tr: "Bugün neden otobüse binmeyi seçtin?",
      ua: "Чому́ ти ви́брав пої́хати авто́бусом сього́дні?",
      uaPron: "çoMU tı VIbrav poYİhatı avTObusom syoHODni",
      correctIndex: 4,
      options: [
        {
          en: "Why did you choose taking the bus today?",
          pron: "vay did yuu çuuz TEYking dı bas tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'choose' (seçmek) fiilinden sonra '-ing' ('taking') değil 'to + V1' ('to take') kullanılır."
        },
        {
          en: "Why did you choose take the bus today?",
          pron: "vay did yuu çuuz teyk dı bas tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'choose' fiilinden sonra 'to' mastar eki atlanamaz ('choose to take')."
        },
        {
          en: "Why you chose to take the bus today?",
          pron: "vay yuu çouz tuu teyk dı bas tıDEY",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('you') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Why did you chose to take the bus today?",
          pron: "vay did yuu çouz tuu teyk dı bas tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('choose') kalır."
        },
        {
          en: "Why did you choose to take the bus today?",
          pron: "vay did yuu çuuz tuu teyk dı bas tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        }
      ],
      expTR: "'Choose' (seçmek / tercih etmek) fiilinden sonra gelen eylem her zaman 'to + V1' (Infinitive) yapısıyla kullanılır ('choose to take').",
      expEN: "The verb 'choose' is always followed by the infinitive 'to + base verb' ('choose to take').",
      expUA: "Після дієслова 'choose' (обирати) завжди вживається інфінітив із часткою 'to' ('choose to take')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Görevi Hatırlama (remember + to V1)",
      tr: "Şoför havaalanına pasaportunu almayı (götürmeyi) hatırladı.",
      ua: "Воді́й не забу́в взя́ти свій па́спорт в аеропо́рт.",
      uaPron: "voDİY ne zaBUV VZYAtı sviy PASport v aeroPORT",
      correctIndex: 2,
      options: [
        {
          en: "The driver remembered taking his passport to the airport.",
          pron: "dı DRAYvır riMEMbırd TEYking hiz PASport tuu dı EERport",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'remembered taking' geçmişteki bir olayı zihinde canlandırmak demektir; gereken bir işi unutmamak 'remembered to take' ile anlatılır."
        },
        {
          en: "The driver remembered take his passport to the airport.",
          pron: "dı DRAYvır riMEMbırd teyk hiz PASport tuu dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra 'to' mastar eki atlanamaz ('remembered to take')."
        },
        {
          en: "The driver remembered to take his passport to the airport.",
          pron: "dı DRAYvır riMEMbırd tuu teyk hiz PASport tuu dı EERport",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "The driver remembered for taking his passport to the airport.",
          pron: "dı DRAYvır riMEMbırd for TEYking hiz PASport tuu dı EERport",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiili araya 'for' edatı almaz; görev bildirirken 'remembered to take' kullanılır."
        },
        {
          en: "The driver remembered to taking his passport to the airport.",
          pron: "dı DRAYvır riMEMbırd tuu TEYking hiz PASport tuu dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('take') kalır."
        }
      ],
      expTR: "'Remember + to + V1' yapılması gereken bir görevi veya sorumluluğu unutmamayı ifade eder ('remembered to take').",
      expEN: "'Remember + to + V1' means not forgetting to do a required task or duty ('remembered to take').",
      expUA: "'Remember + to + V1' означає не забути виконати важливу дію чи обов'язок ('remembered to take')."
    },
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Mutfak ve Eylem Tamamlama (finish + V-ing)",
      tr: "Mutfakta kahvaltıyı hazırlamayı bitirdiler.",
      ua: "Вони́ закінчи́ли готува́ти сніда́нок на ку́хні.",
      uaPron: "voNI zakinÇIlı hotuVAtı sniDAnok na KUHni",
      correctIndex: 0,
      options: [
        {
          en: "They finished preparing breakfast in the kitchen.",
          pron: "dey Fİnişt priPEEring BREKfıst in dı Kİçın",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "They finished to prepare breakfast in the kitchen.",
          pron: "dey Fİnişt tuu priPEER BREKfıst in dı Kİçın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'finish' (bitirmek) fiilinden sonra 'to + V1' ('to prepare') değil, mutlaka '-ing' ('preparing') kullanılır."
        },
        {
          en: "They finished prepare breakfast in the kitchen.",
          pron: "dey Fİnişt priPEER BREKfıst in dı Kİçın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'finish' fiilinden sonra gelen ikinci fiil yalın ('prepare') bırakılamaz, '-ing' ('preparing') almalıdır."
        },
        {
          en: "They finished for preparing breakfast in the kitchen.",
          pron: "dey Fİnişt for priPEEring BREKfıst in dı Kİçın",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'finish' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('finished preparing')."
        },
        {
          en: "They finished to preparing breakfast in the kitchen.",
          pron: "dey Fİnişt tuu priPEEring BREKfıst in dı Kİçın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'finish' sonrasında 'to' kullanılmaz; doğrudan Gerund ('preparing') gelir."
        }
      ],
      expTR: "'Finish' (bitirmek / tamamlamak) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('finished preparing').",
      expEN: "The verb 'finish' is always followed by a gerund (-ing), never by an infinitive ('finished preparing').",
      expUA: "Після дієслова 'finish' (закінчувати) завжди вживається герундій із закінченням -ing ('finished preparing')."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Amaç Bildirme ve Alışveriş (to + V1)",
      tr: "Kız kardeşim bir hediye satın almak için mağazaya gitti.",
      ua: "Моя́ сестра́ пішла́ в магази́н, щоб купи́ти подару́нок.",
      uaPron: "moYA sesTRA pişLA v mahaZIN, şçob kuPItı podaRUnok",
      correctIndex: 3,
      options: [
        {
          en: "My sister went to the store buying a gift.",
          pron: "may SİSdır vent tuu dı stoor BAYing ı gift",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Bir eylemin yapılma amacını ('satın almak için') bildirirken '-ing' değil 'to + V1' ('to buy') kullanılır."
        },
        {
          en: "My sister went to the store buy a gift.",
          pron: "may SİSdır vent tuu dı stoor bay ı gift",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Amaç bildiren ikinci fiilin önüne mutlaka 'to' mastar eki getirilmelidir ('to buy')."
        },
        {
          en: "My sister went to the store for buy a gift.",
          pron: "may SİSdır vent tuu dı stoor for bay ı gift",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Fiil ile amaç bildirirken 'for + V1' ('for buy') kullanılmaz; doğrusu 'to buy' yapısıdır."
        },
        {
          en: "My sister went to the store to buy a gift.",
          pron: "may SİSdır vent tuu dı stoor tuu bay ı gift",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "My sister went to the store to buying a gift.",
          pron: "may SİSdır vent tuu dı stoor tuu BAYing ı gift",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('buy') kalır."
        }
      ],
      expTR: "Bir işin yapılma amacını ('-mek / -mak için') belirtirken fiilin başına 'to' getirilir: 'to buy'.",
      expEN: "Use the infinitive of purpose ('to + V1') to express why someone goes somewhere: 'to buy'.",
      expUA: "Для вираження мети дії ('щоб...') в англійській мові вживається інфінітив із часткою 'to': 'to buy'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Açık Hava ve Dinlenme Alışkanlığı (love + V-ing)",
      tr: "Teyzem bahçede müzik dinlemeyi sever.",
      ua: "Моя́ ті́тка лю́бить слу́хати му́зику в саду́.",
      uaPron: "moYA TİTka LYUbıt SLUhatı MUzıku v saDU",
      correctIndex: 2,
      options: [
        {
          en: "My aunt loves listen to music in the garden.",
          pron: "may aant lavz Lİsın tuu MYUUzik in dı GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('listen') bırakılamaz, '-ing' ('listening') almalıdır."
        },
        {
          en: "My aunt love listening to music in the garden.",
          pron: "may aant lav Lİsıning tuu MYUUzik in dı GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My aunt' tekil özne (she) olduğu için Geniş Zamanda fiile '-s' takısı ('loves') eklenmelidir."
        },
        {
          en: "My aunt loves listening to music in the garden.",
          pron: "may aant lavz Lİsıning tuu MYUUzik in dı GAARdın",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My aunt is love listening to music in the garden.",
          pron: "may aant iz lav Lİsıning tuu MYUUzik in dı GAARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "My aunt loves for listening to music in the garden.",
          pron: "may aant lavz for Lİsıning tuu MYUUzik in dı GAARdın",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('loves listening')."
        }
      ],
      expTR: "Genel sevgi ve hoşlanma bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) formunda kullanılır ('loves listening').",
      expEN: "Use the gerund (-ing) form after 'love' when expressing general enjoyment ('loves listening').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('loves listening')."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Beceri Öğrenme (learn + to V1)",
      tr: "O (erkek) mutfakta ne yapmayı öğrendi?",
      ua: "Що він навчи́вся готува́ти (роби́ти) на ку́хні?",
      uaPron: "şço vin navÇIVsya hotuVAtı na KUHni",
      correctIndex: 4,
      options: [
        {
          en: "What did he learn making in the kitchen?",
          pron: "vat did hii lörn MEYking in dı Kİçın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'learn' (öğrenmek) fiilinden sonra '-ing' ('making') değil 'to + V1' ('to make') kullanılır."
        },
        {
          en: "What did he learn make in the kitchen?",
          pron: "vat did hii lörn meyk in dı Kİçın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'learn' fiilinden sonra 'to' mastar eki atlanamaz ('learn to make')."
        },
        {
          en: "What he learned to make in the kitchen?",
          pron: "vat hii lörnd tuu meyk in dı Kİçın",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('he') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "What did he learned to make in the kitchen?",
          pron: "vat did hii lörnd tuu meyk in dı Kİçın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('learn') kalır."
        },
        {
          en: "What did he learn to make in the kitchen?",
          pron: "vat did hii lörn tuu meyk in dı Kİçın",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        }
      ],
      expTR: "'Learn' (öğrenmek) fiilinden sonra gelen eylem her zaman 'to + V1' (Infinitive) yapısıyla kullanılır ('learn to make').",
      expEN: "The verb 'learn' is always followed by the infinitive 'to + base verb' ('learn to make').",
      expUA: "Після дієслова 'learn' (вчитися) завжди вживається інфінітив із часткою 'to' ('learn to make')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Eylemi Bırakmak (stop + V-ing)",
      tr: "Öğretmen sınıfa geldiğinde herkes konuşmayı bıraktı.",
      ua: "Усі́ припини́ли розмовля́ти, коли́ вчи́тель прийшо́в у клас.",
      uaPron: "uSİ prıpıNIlı rozmovLYAtı, koLI VÇItel prıyŞOV u klas",
      correctIndex: 0,
      options: [
        {
          en: "Everybody stopped talking when the teacher arrived in class.",
          pron: "EVribadi stopt TOKing ven dı Tİİçır ıRAYVD in klaas",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "Everybody stopped to talk when the teacher arrived in class.",
          pron: "EVribadi stopt tuu took ven dı Tİİçır ıRAYVD in klaas",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'stopped to talk' konuşmak için durdu anlamına gelir; devam eden konuşmayı kesmek 'stopped talking' demektir."
        },
        {
          en: "Everybody stopped talk when the teacher arrived in class.",
          pron: "EVribadi stopt took ven dı Tİİçır ıRAYVD in klaas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiilinden sonra fiil yalın ('talk') bırakılamaz, '-ing' ('talking') almalıdır."
        },
        {
          en: "Everybody stopped for talking when the teacher arrived in class.",
          pron: "EVribadi stopt for TOKing ven dı Tİİçır ıRAYVD in klaas",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('stopped talking')."
        },
        {
          en: "Everybody stopped to talking when the teacher arrived in class.",
          pron: "EVribadi stopt tuu TOKing ven dı Tİİçır ıRAYVD in klaas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Devam eden bir eylemi sonlandırırken 'to' kullanılmaz, doğrudan 'talking' gelir."
        }
      ],
      expTR: "Yapılmakta olan bir eylemi kesmek veya bırakmak için 'stop + V-ing' kalıbı kullanılır ('stopped talking').",
      expEN: "Use 'stop + V-ing' when an ongoing action comes to an end ('stopped talking').",
      expUA: "Щоб сказати про припинення поточної дії, після дієслова 'stop' вживається форма -ing ('stopped talking')."
    },
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Eylem ve Seyahat (before + V-ing)",
      tr: "Otelden ayrılmadan önce e-postayı aldık.",
      ua: "Ми отри́мали електро́нний лист пе́ред тим, як пої́хати з готе́лю.",
      uaPron: "mı otRImalı elektRONnıy lıst PEred tım, yak poYİhatı z hoTElyu",
      correctIndex: 3,
      options: [
        {
          en: "We received the email before leave the hotel.",
          pron: "vii riSİİVD di İİmeyl biFOOR liiv dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'before' bir edattır; edattan sonra fiil yalın ('leave') kullanılamaz, '-ing' ('leaving') almalıdır."
        },
        {
          en: "We received the email before to leave the hotel.",
          pron: "vii riSİİVD di İİmeyl biFOOR tuu liiv dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'before' gibi zaman edatlarından sonra 'to + V1' ('to leave') gelmez, Gerund ('leaving') kullanılır."
        },
        {
          en: "We receive the email before leaving the hotel.",
          pron: "vii riSİİV di İİmeyl biFOOR Lİİving dı houTEL",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'receive' fiilinin 2. hâli olan 'received' kullanılmalıdır."
        },
        {
          en: "We received the email before leaving the hotel.",
          pron: "vii riSİİVD di İİmeyl biFOOR Lİİving dı houTEL",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "We received the email for leaving the hotel.",
          pron: "vii riSİİVD di İİmeyl for Lİİving dı houTEL",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Zaman önceliği ('ayrılmadan önce') bildirmek için 'for' değil 'before' edatı kullanılır."
        }
      ],
      expTR: "'Before' ve 'after' gibi zaman edatlarından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('before leaving').",
      expEN: "Verbs immediately following prepositions such as 'before' or 'after' always take the -ing form ('before leaving').",
      expUA: "Після прийменників 'before' та 'after' дієслово завжди вживається у формі герундія (-ing): 'before leaving'."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Amaç Bildirme ve Yemek Siparişi (to + V1)",
      tr: "Turist öğle yemeği sipariş etmek için restorana gitti.",
      ua: "Тури́ст пішо́в у рестора́н, щоб замо́вити обі́д.",
      uaPron: "tuRIST piŞOV u restoRAN, şçob zaMOvıtı oBİD",
      correctIndex: 1,
      options: [
        {
          en: "The tourist went to the restaurant ordering lunch.",
          pron: "dı TUrist vent tuu dı REStırant OORdıring lanç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Bir eylemin yapılma amacını ('sipariş etmek için') bildirirken '-ing' değil 'to + V1' ('to order') kullanılır."
        },
        {
          en: "The tourist went to the restaurant to order lunch.",
          pron: "dı TUrist vent tuu dı REStırant tuu OORdır lanç",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "The tourist went to the restaurant order lunch.",
          pron: "dı TUrist vent tuu dı REStırant OORdır lanç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Amaç bildiren ikinci fiilin önüne mutlaka 'to' mastar eki getirilmelidir ('to order')."
        },
        {
          en: "The tourist went to the restaurant for order lunch.",
          pron: "dı TUrist vent tuu dı REStırant for OORdır lanç",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Fiil ile amaç bildirirken 'for + V1' ('for order') kullanılmaz; doğrusu 'to order' yapısıdır."
        },
        {
          en: "The tourist went to the restaurant to ordering lunch.",
          pron: "dı TUrist vent tuu dı REStırant tuu OORdıring lanç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('order') kalır."
        }
      ],
      expTR: "Bir işin yapılma amacını ('-mek / -mak için') belirtirken fiilin başına 'to' getirilir: 'to order'.",
      expEN: "Use the infinitive of purpose ('to + V1') to express why someone goes somewhere: 'to order'.",
      expUA: "Для вираження мети дії ('щоб...') в англійській мові вживається інфінітив із часткою 'to': 'to order'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 10 (SORULAR: 46 - 50 / HEDEF: 50 - TAMAMLANDI)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Tatil ve Yüzme Alışkanlığı (love + V-ing)",
      tr: "Ev arkadaşım tatilde sabahları yüzmeyi sever.",
      ua: "Мій сусі́д по кімна́ті лю́бить пла́вати вра́нці під час відпу́стки.",
      uaPron: "miy suSİD po kimNAti LYUbıt PLAvatı VRANtsi pid ças vidPUSTkı",
      correctIndex: 4,
      options: [
        {
          en: "My roommate loves swim in the morning on vacation.",
          pron: "may RUUMmeyt lavz svim in dı MOORning on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'love' fiilinden sonra gelen ikinci fiil yalın ('swim') bırakılamaz, '-ing' ('swimming') almalıdır."
        },
        {
          en: "My roommate love swimming in the morning on vacation.",
          pron: "may RUUMmeyt lav SVİming in dı MOORning on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My roommate' tekil özne (he/she) olduğu için Geniş Zamanda fiile '-s' takısı ('loves') eklenmelidir."
        },
        {
          en: "My roommate is love swimming in the morning on vacation.",
          pron: "may RUUMmeyt iz lav SVİming in dı MOORning on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "My roommate loves for swimming in the morning on vacation.",
          pron: "may RUUMmeyt lavz for SVİming in dı MOORning on veyKEYşın",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'love' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('loves swimming')."
        },
        {
          en: "My roommate loves swimming in the morning on vacation.",
          pron: "may RUUMmeyt lavz SVİming in dı MOORning on veyKEYşın",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "Genel sevgi ve hoşlanma bildiren 'love' fiilinden sonra gelen eylem '-ing' (Gerund) formunda kullanılır ('loves swimming').",
      expEN: "Use the gerund (-ing) form after 'love' when expressing general enjoyment ('loves swimming').",
      expUA: "Після дієслова 'love' для вираження уподобань вживається герундій із закінченням -ing ('loves swimming')."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Buluşma Kararı (choose + to V1)",
      tr: "Dün arkadaşlarınla nerede buluşmayı seçtin?",
      ua: "Де ти ви́брав зустрі́тися зі свої́ми дру́зями вчо́ра?",
      uaPron: "de tı VIbrav zustRİtısya zi svoYİmı DRUzyamı VÇOra",
      correctIndex: 0,
      options: [
        {
          en: "Where did you choose to meet your friends yesterday?",
          pron: "veer did yuu çuuz tuu miit yor frendz YEStırdey",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Where did you choose meeting your friends yesterday?",
          pron: "veer did yuu çuuz Mİİting yor frendz YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'choose' (seçmek) fiilinden sonra '-ing' ('meeting') değil 'to + V1' ('to meet') kullanılır."
        },
        {
          en: "Where did you choose meet your friends yesterday?",
          pron: "veer did yuu çuuz miit yor frendz YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'choose' fiilinden sonra 'to' mastar eki atlanamaz ('choose to meet')."
        },
        {
          en: "Where you chose to meet your friends yesterday?",
          pron: "veer yuu çouz tuu miit yor frendz YEStırdey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('you') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Where did you chose to meet your friends yesterday?",
          pron: "veer did yuu çouz tuu miit yor frendz YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('choose') kalır."
        }
      ],
      expTR: "'Choose' (seçmek / tercih etmek) fiilinden sonra gelen eylem her zaman 'to + V1' (Infinitive) yapısıyla kullanılır ('choose to meet').",
      expEN: "The verb 'choose' is always followed by the infinitive 'to + base verb' ('choose to meet').",
      expUA: "Після дієслова 'choose' (обирати) завжди вживається інфінітив із часткою 'to' ('choose to meet')."
    },
    {
      level: "A2",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Geçmiş Anıyı Hatırlama (remember + V-ing)",
      tr: "Misafir tatilde şehrimizi ziyaret ettiğini hatırlıyor.",
      ua: "Гість пам'ята́є, як відві́дував на́ше мі́сто під час відпу́стки.",
      uaPron: "hist pamyaTAye, yak vidVİduvav NAşe MİSto pid ças vidPUSTkı",
      correctIndex: 2,
      options: [
        {
          en: "The guest remembers to visit our city on vacation.",
          pron: "dı gest riMEMbırz tuu Vİzit aur Sİti on veyKEYşın",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'remembers to visit' gelecekteki bir ziyareti unutmamak demektir; geçmişteki bir anıyı hatırlamak 'remembers visiting' ile anlatılır."
        },
        {
          en: "The guest remembers visit our city on vacation.",
          pron: "dı gest riMEMbırz Vİzit aur Sİti on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra yalın fiil ('visit') kullanılamaz; geçmiş anı olduğu için '-ing' ('visiting') almalıdır."
        },
        {
          en: "The guest remembers visiting our city on vacation.",
          pron: "dı gest riMEMbırz Vİziting aur Sİti on veyKEYşın",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "The guest remember visiting our city on vacation.",
          pron: "dı gest riMEMbır Vİziting aur Sİti on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The guest' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('remembers') eklenmelidir."
        },
        {
          en: "The guest remembers for visiting our city on vacation.",
          pron: "dı gest riMEMbırz for Vİziting aur Sİti on veyKEYşın",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('remembers visiting')."
        }
      ],
      expTR: "Geçmişte yaşanmış bir olayı veya anıyı hatırlamaktan bahsederken 'remember + V-ing' yapısı kullanılır ('remembers visiting').",
      expEN: "When recalling a past experience or memory, use 'remember + V-ing' ('remembers visiting').",
      expUA: "Коли йдеться про спогади з минулого, після дієслова 'remember' вживається форма -ing ('remembers visiting')."
    },
    {
      level: "A2",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Eylem ve Konaklama (without + V-ing)",
      tr: "Çantalarını almadan otelden ayrıldılar.",
      ua: "Вони́ пішли́ з готе́лю, не взя́вши свої́ су́мки.",
      uaPron: "voNI pişLI z hoTElyu, ne VZYAVşı svoYİ SUMkı",
      correctIndex: 1,
      options: [
        {
          en: "They left the hotel without take their bags.",
          pron: "dey left dı houTEL viDAUT teyk deer begz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'without' bir edattır; edattan sonra fiil yalın ('take') kullanılamaz, mutlaka '-ing' ('taking') almalıdır."
        },
        {
          en: "They left the hotel without taking their bags.",
          pron: "dey left dı houTEL viDAUT TEYking deer begz",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "They left the hotel without to take their bags.",
          pron: "dey left dı houTEL viDAUT tuu teyk deer begz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'without' edatından sonra 'to + V1' ('to take') gelmez, Gerund ('taking') kullanılır."
        },
        {
          en: "They leave the hotel without taking their bags.",
          pron: "dey liiv dı houTEL viDAUT TEYking deer begz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'leave' fiilinin 2. hâli olan 'left' kullanılmalıdır."
        },
        {
          en: "They left the hotel for taking their bags.",
          pron: "dey left dı houTEL for TEYking deer begz",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Olumsuz koşul ('almadan') bildirmek için 'for' değil 'without' edatı kullanılır."
        }
      ],
      expTR: "'Without' (-maksızın / -madan) edatından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('without taking').",
      expEN: "Verbs immediately following the preposition 'without' always take the -ing form ('without taking').",
      expUA: "Після прийменника 'without' (без) дієслово завжди вживається у формі герундія (-ing): 'without taking'."
    },
    {
      level: "A2",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Amaç Bildirme ve Karşılama (to + V1)",
      tr: "Kuzenim teyzesiyle buluşmak (onu karşılamak) için havaalanına gitti.",
      ua: "Мій двою́рідний брат пої́хав в аеропо́рт, щоб зустрі́ти свою́ ті́тку.",
      uaPron: "miy dvoYUrıdnıy brat poYİhav v aeroPORT, şçob zustRİtı svoYU TİTku",
      correctIndex: 3,
      options: [
        {
          en: "My cousin went to the airport meeting his aunt.",
          pron: "may KAzın vent tuu di EERport Mİİting hiz aant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: Bir eylemin yapılma amacını ('buluşmak için') bildirirken '-ing' değil 'to + V1' ('to meet') kullanılır."
        },
        {
          en: "My cousin went to the airport meet his aunt.",
          pron: "may KAzın vent tuu di EERport miit hiz aant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Amaç bildiren ikinci fiilin önüne mutlaka 'to' mastar eki getirilmelidir ('to meet')."
        },
        {
          en: "My cousin went to the airport for meet his aunt.",
          pron: "may KAzın vent tuu di EERport for miit hiz aant",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Fiil ile amaç bildirirken 'for + V1' ('for meet') kullanılmaz; doğrusu 'to meet' yapısıdır."
        },
        {
          en: "My cousin went to the airport to meet his aunt.",
          pron: "may KAzın vent tuu di EERport tuu miit hiz aant",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "My cousin went to the airport to meeting his aunt.",
          pron: "may KAzın vent tuu di EERport tuu Mİİting hiz aant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('meet') kalır."
        }
      ],
      expTR: "Bir işin yapılma amacını ('-mek / -mak için') belirtirken fiilin başına 'to' getirilir: 'to meet'.",
      expEN: "Use the infinitive of purpose ('to + V1') to express why someone goes somewhere: 'to meet'.",
      expUA: "Для вираження мети дії ('щоб...') в англійській мові вживається інфінітив із часткою 'to': 'to meet'."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Spor ve Öneri Bildirme (suggest + V-ing)",
      tr: "Antrenörüm toplantıdan önce koşu pistinde antrenman yapmayı önerdi.",
      ua: "Мій тре́нер запропонува́в потренува́тися на бігові́й дорі́жці пе́ред зустрі́ччю.",
      uaPron: "miy TREnır zaproponuVAV potrenuVAtısya na bihoVİY doRİJtsi PEred ZUSTriçyu",
      correctIndex: 2,
      options: [
        {
          en: "My coach suggested to train on the running track before the meeting.",
          pron: "may kouç sıCEStıd tuu treyn on dı RAning trek biFOOR dı Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'suggest' (önermek) fiilinden sonra 'to + V1' ('to train') değil, mutlaka '-ing' ('training') kullanılır."
        },
        {
          en: "My coach suggested train on the running track before the meeting.",
          pron: "may kouç sıCEStıd treyn on dı RAning trek biFOOR dı Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'suggest' fiilinden sonra gelen ikinci fiil yalın ('train') bırakılamaz, '-ing' ('training') almalıdır."
        },
        {
          en: "My coach suggested training on the running track before the meeting.",
          pron: "may kouç sıCEStıd TREYning on dı RAning trek biFOOR dı Mİİting",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My coach suggested for training on the running track before the meeting.",
          pron: "may kouç sıCEStıd for TREYning on dı RAning trek biFOOR dı Mİİting",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'suggest' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('suggested training')."
        },
        {
          en: "My coach suggested to training on the running track before the meeting.",
          pron: "may kouç sıCEStıd tuu TREYning on dı RAning trek biFOOR dı Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'suggest' sonrasında 'to' mastar eki kullanılmaz; doğrudan Gerund ('training') gelir."
        }
      ],
      expTR: "'Suggest' (önermek / tavsiye etmek) fiilinden sonra doğrudan eylem geliyorsa her zaman '-ing' (Gerund) formunda kullanılır ('suggested training').",
      expEN: "The verb 'suggest' is followed directly by a gerund (-ing), never by 'to + infinitive' ('suggested training').",
      expUA: "Після дієслова 'suggest' (пропонувати) безпосередньо вживається герундій із закінченням -ing ('suggested training')."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Söz Verme ve Tamir (promise + to V1)",
      tr: "Tamirci hafta sonundan önce bisikletimi tamir etmeye söz verdi.",
      ua: "Меха́нік пообіця́в відремонтува́ти мій велосипе́д до вихідни́х.",
      uaPron: "meHAnik poobiTSYAV vidremontuVAtı miy velosıPED do vıhidNIH",
      correctIndex: 0,
      options: [
        {
          en: "The mechanic promised to repair my bicycle before the weekend.",
          pron: "dı mıKEnik PROmist tuu riPEER may BAYsıkıl biFOOR dı Vİİkend",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "The mechanic promised repairing my bicycle before the weekend.",
          pron: "dı mıKEnik PROmist riPEEring may BAYsıkıl biFOOR dı Vİİkend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'promise' (söz vermek) fiilinden sonra '-ing' ('repairing') değil 'to + V1' ('to repair') kullanılır."
        },
        {
          en: "The mechanic promised repair my bicycle before the weekend.",
          pron: "dı mıKEnik PROmist riPEER may BAYsıkıl biFOOR dı Vİİkend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'promise' fiilinden sonra 'to' mastar eki atlanamaz ('promised to repair')."
        },
        {
          en: "The mechanic promised for repairing my bicycle before the weekend.",
          pron: "dı mıKEnik PROmist for riPEEring may BAYsıkıl biFOOR dı Vİİkend",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'promise' fiili araya 'for' edatı almaz; doğrudan 'to + V1' ('to repair') ile kullanılır."
        },
        {
          en: "The mechanic promised to repairing my bicycle before the weekend.",
          pron: "dı mıKEnik PROmist tuu riPEEring may BAYsıkıl biFOOR dı Vİİkend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('repair') kalır."
        }
      ],
      expTR: "'Promise' (söz vermek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('promised to repair').",
      expEN: "The verb 'promise' is always followed by the infinitive 'to + base verb' ('promised to repair').",
      expUA: "Після дієслова 'promise' (обіцяти) завжди вживається інфінітив із часткою 'to' ('promised to repair')."
    },
    {
      level: "B1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Amaç İçin Durmak (stop + to V1)",
      tr: "Köprünün üzerinde sırt çantalarımızı kontrol etmek için durduk.",
      ua: "Ми зупини́лися на мосту́, щоб переві́рити на́ші рюкзаки́.",
      uaPron: "mı zupıNılısya na mosTU, şçob pereVİrıtı NAşi ryukzaKI",
      correctIndex: 4,
      options: [
        {
          en: "We stopped checking our backpacks on the bridge.",
          pron: "vii stopt ÇEking aur BEKpeks on dı bric",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'stopped checking' kontrol etmeyi bıraktık anlamına gelir; bir şey yapmak için durmayı 'stopped to check' anlatır."
        },
        {
          en: "We stopped check our backpacks on the bridge.",
          pron: "vii stopt çek aur BEKpeks on dı bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiilinden sonra amaç bildirirken 'to' mastar eki mutlaka kullanılmalıdır ('stopped to check')."
        },
        {
          en: "We stopped for checking our backpacks on the bridge.",
          pron: "vii stopt for ÇEking aur BEKpeks on dı bric",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Bir eylemi yapmak amacıyla durmayı ifade ederken 'for checking' değil 'to check' kullanılır."
        },
        {
          en: "We stopped to checking our backpacks on the bridge.",
          pron: "vii stopt tuu ÇEking aur BEKpeks on dı bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('check') kalır."
        },
        {
          en: "We stopped to check our backpacks on the bridge.",
          pron: "vii stopt tuu çek aur BEKpeks on dı bric",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        }
      ],
      expTR: "'Stop + to + V1' başka bir eylemi yapmak amacıyla durmayı ('stopped to check'), 'stop + V-ing' ise süregelen bir eylemi bırakmayı anlatır.",
      expEN: "'Stop + to + V1' means pausing in order to do something ('stopped to check'), whereas 'stop + V-ing' means quitting an action.",
      expUA: "'Stop + to + V1' означає зупинитися, щоб щось зробити ('stopped to check'), а 'stop + V-ing' — припинити дію."
    },
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Şikayet (complain about + V-ing)",
      tr: "Müşteri ofiste sırada beklemekten şikayet etti.",
      ua: "Кліє́нт поска́ржився на очі́кування в че́рзі в о́фісі.",
      uaPron: "kliYENT posKARjıvsya na oÇİkuvannya v ÇERzi v Ofisi",
      correctIndex: 1,
      options: [
        {
          en: "The customer complained about wait in line at the office.",
          pron: "dı KAStımır kımPLEYND ıBAUT veyt in layn et di OOfis",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'about' bir edattır; edattan sonra fiil yalın ('wait') kullanılamaz, mutlaka '-ing' ('waiting') almalıdır."
        },
        {
          en: "The customer complained about waiting in line at the office.",
          pron: "dı KAStımır kımPLEYND ıBAUT VEYting in layn et di OOfis",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "The customer complained about to wait in line at the office.",
          pron: "dı KAStımır kımPLEYND ıBAUT tuu veyt in layn et di OOfis",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'about' edatından sonra 'to + V1' ('to wait') gelmez, Gerund ('waiting') kullanılır."
        },
        {
          en: "The customer complain about waiting in line at the office.",
          pron: "dı KAStımır kımPLEYN ıBAUT VEYting in layn et di OOfis",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'complain' fiilinin 2. hâli olan 'complained' kullanılmalıdır."
        },
        {
          en: "The customer complained for waiting in line at the office.",
          pron: "dı KAStımır kımPLEYND for VEYting in layn et di OOfis",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'complain' fiili bir durumdan şikayet ederken 'for' değil 'about' edatıyla kullanılır ('complained about waiting')."
        }
      ],
      expTR: "'Complain about' (bir şeyden şikayet etmek) kalıbındaki 'about' edatından sonra fiil her zaman '-ing' (Gerund) alır ('complained about waiting').",
      expEN: "In the phrase 'complain about', the preposition 'about' is always followed by a gerund (-ing): 'complained about waiting'.",
      expUA: "У конструкції 'complain about' (скаржитися на щось) після прийменника 'about' завжди вживається герундій (-ing): 'complained about waiting'."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Karar Verme (decide + to V1)",
      tr: "İş arkadaşın bugün toplantıyı neden iptal etmeye karar verdi?",
      ua: "Чому́ твій коле́га ви́рішив скасува́ти зу́стріч сього́дні?",
      uaPron: "çoMU tviy koLEha VIrışıv skasuVAtı ZUSTriç syoHODni",
      correctIndex: 3,
      options: [
        {
          en: "Why did your colleague decide canceling the meeting today?",
          pron: "vay did yor KOliig diSAYD KENsıling dı Mİİting tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'decide' (karar vermek) fiilinden sonra '-ing' ('canceling') değil 'to + V1' ('to cancel') kullanılır."
        },
        {
          en: "Why did your colleague decide cancel the meeting today?",
          pron: "vay did yor KOliig diSAYD KENsıl dı Mİİting tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'decide' fiilinden sonra 'to' mastar eki atlanamaz ('decide to cancel')."
        },
        {
          en: "Why your colleague decided to cancel the meeting today?",
          pron: "vay yor KOliig diSAYdıd tuu KENsıl dı Mİİting tıDEY",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('your colleague') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Why did your colleague decide to cancel the meeting today?",
          pron: "vay did yor KOliig diSAYD tuu KENsıl dı Mİİting tıDEY",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Why did your colleague decided to cancel the meeting today?",
          pron: "vay did yor KOliig diSAYdıd tuu KENsıl dı Mİİting tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('decide') kalır."
        }
      ],
      expTR: "Geçmiş Zaman Wh- sorularında da 'decide' fiili kendisinden sonra 'to + V1' (Infinitive) yapısını alır ('decide to cancel').",
      expEN: "In Past Simple Wh- questions, the verb 'decide' is still followed by 'to + base verb' ('decide to cancel').",
      expUA: "У спеціальних запитаннях минулого часу дієслово 'decide' також вимагає інфінітива 'to + V1' ('decide to cancel')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - İş Ortamı ve Kaçınma (avoid + V-ing)",
      tr: "İş arkadaşım otoyolda yoğun trafikte araba kullanmaktan kaçınır.",
      ua: "Мій коле́га уника́є воді́ння маши́ни в си́льному тра́фіку на шосе́.",
      uaPron: "miy koLEha unıKAye voDİNnya maŞInı v SILnomu TRAfiku na şoSE",
      correctIndex: 3,
      options: [
        {
          en: "My coworker avoids to drive in heavy traffic on the highway.",
          pron: "may KOUvörkır ıVOYDZ tuu drayv in HEvi TREfik on dı HAYvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'avoid' (kaçınmak) fiilinden sonra 'to + V1' ('to drive') değil, mutlaka '-ing' ('driving') kullanılır."
        },
        {
          en: "My coworker avoids drive in heavy traffic on the highway.",
          pron: "may KOUvörkır ıVOYDZ drayv in HEvi TREfik on dı HAYvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'avoid' fiilinden sonra gelen ikinci fiil yalın ('drive') bırakılamaz, '-ing' ('driving') almalıdır."
        },
        {
          en: "My coworker avoid driving in heavy traffic on the highway.",
          pron: "may KOUvörkır ıVOYD DRAYving in HEvi TREfik on dı HAYvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My coworker' tekil özne (he/she) olduğu için Geniş Zamanda fiile '-s' takısı ('avoids') eklenmelidir."
        },
        {
          en: "My coworker avoids driving in heavy traffic on the highway.",
          pron: "may KOUvörkır ıVOYDZ DRAYving in HEvi TREfik on dı HAYvey",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My coworker avoids for driving in heavy traffic on the highway.",
          pron: "may KOUvörkır ıVOYDZ for DRAYving in HEvi TREfik on dı HAYvey",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'avoid' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('avoids driving')."
        }
      ],
      expTR: "'Avoid' (kaçınmak / sakınmak) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('avoids driving').",
      expEN: "The verb 'avoid' is always followed by a gerund (-ing), never by 'to + infinitive' ('avoids driving').",
      expUA: "Після дієслова 'avoid' (уникати) завжди вживається герундій із закінченням -ing ('avoids driving')."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Ulaşım Beklentisi (expect + to V1)",
      tr: "Yolcu şehir merkezine ne zaman ulaşmayı (varmayı) umuyordu / bekliyordu?",
      ua: "Коли́ пасажи́р очі́кував прибу́ти в центр мі́ста?",
      uaPron: "koLI pasaJIR oÇİkuvav prıBUtı v tsentr MİSta",
      correctIndex: 1,
      options: [
        {
          en: "When did the passenger expect reaching downtown?",
          pron: "ven did dı PEsıncır ikSPEKT Rİİçing DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'expect' (ummak / beklemek) fiilinden sonra '-ing' ('reaching') değil 'to + V1' ('to reach') kullanılır."
        },
        {
          en: "When did the passenger expect to reach downtown?",
          pron: "ven did dı PEsıncır ikSPEKT tuu riiç DAUNtaun",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "When did the passenger expect reach downtown?",
          pron: "ven did dı PEsıncır ikSPEKT riiç DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'expect' fiilinden sonra 'to' mastar eki atlanamaz ('expect to reach')."
        },
        {
          en: "When the passenger expected to reach downtown?",
          pron: "ven dı PEsıncır ikSPEKtıd tuu riiç DAUNtaun",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('the passenger') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "When did the passenger expected to reach downtown?",
          pron: "ven did dı PEsıncır ikSPEKtıd tuu riiç DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('expect') kalır."
        }
      ],
      expTR: "'Expect' (ummak / beklemek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('expect to reach').",
      expEN: "The verb 'expect' is always followed by the infinitive 'to + base verb' ('expect to reach').",
      expUA: "Після дієслова 'expect' (очікувати) завжди вживається інфінітив із часткою 'to' ('expect to reach')."
    },
    {
      level: "B1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Geçmiş Anıyı Hatırlama (remember + V-ing)",
      tr: "Gönüllü geçen yıl üniversitedeki projeyi paylaştığımızı hatırlıyor.",
      ua: "Волонте́р пам'ята́є, як ми діли́лися проє́ктом в університе́ті мину́лого ро́ку.",
      uaPron: "volonTER pamyaTAye, yak mı diLılısya proYEKtom v universıTEti mıNUloło ROku",
      correctIndex: 4,
      options: [
        {
          en: "The volunteer remembers to share the project at the university last year.",
          pron: "dı valınTİİR riMEMbırz tuu şeer dı PROcekt et dı yuunıVÖRsıti laast yiır",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'last year' geçmiş bir anıyı gösterir; geçmişte yaşanmış bir olayı hatırlamak 'remembers sharing' ile anlatılır."
        },
        {
          en: "The volunteer remembers share the project at the university last year.",
          pron: "dı valınTİİR riMEMbırz şeer dı PROcekt et dı yuunıVÖRsıti laast yiır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra yalın fiil ('share') kullanılamaz; geçmiş anı olduğu için '-ing' ('sharing') almalıdır."
        },
        {
          en: "The volunteer remember sharing the project at the university last year.",
          pron: "dı valınTİİR riMEMbır ŞEEring dı PROcekt et dı yuunıVÖRsıti laast yiır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The volunteer' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('remembers') eklenmelidir."
        },
        {
          en: "The volunteer remembers for sharing the project at the university last year.",
          pron: "dı valınTİİR riMEMbırz for ŞEEring dı PROcekt et dı yuunıVÖRsıti laast yiır",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('remembers sharing')."
        },
        {
          en: "The volunteer remembers sharing the project at the university last year.",
          pron: "dı valınTİİR riMEMbırz ŞEEring dı PROcekt et dı yuunıVÖRsıti laast yiır",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        }
      ],
      expTR: "Geçmişte yaşanmış bir olayı veya ortak bir anıyı hatırlamaktan bahsederken 'remember + V-ing' yapısı kullanılır ('remembers sharing').",
      expEN: "When recalling a past event or shared memory, use 'remember + V-ing' ('remembers sharing').",
      expUA: "Коли йдеться про спогади з минулого, після дієслова 'remember' вживається форма -ing ('remembers sharing')."
    },
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Özür Dileme ve Edat Sonrası (apologize for + V-ing)",
      tr: "Müdürüm raporu şirkete geç gönderdiği için özür diledi.",
      ua: "Мій ме́неджер ви́бачився за пі́знє надсила́ння зві́ту до компа́нії.",
      uaPron: "miy MEnecer VIbaçıvsya za PİZnye nadsıLANnya ZVİtu do komPAniyi",
      correctIndex: 0,
      options: [
        {
          en: "My manager apologized for sending the report late to the company.",
          pron: "may MEnıcır ıPOlıcayzd for SENding dı riPOORT leyt tuu dı KAMpıni",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My manager apologized for send the report late to the company.",
          pron: "may MEnıcır ıPOlıcayzd for send dı riPOORT leyt tuu dı KAMpıni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'for' bir edattır; edattan sonra fiil yalın ('send') kullanılamaz, mutlaka '-ing' ('sending') almalıdır."
        },
        {
          en: "My manager apologized for to send the report late to the company.",
          pron: "may MEnıcır ıPOlıcayzd for tuu send dı riPOORT leyt tuu dı KAMpıni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'for' edatından sonra 'to + V1' ('to send') gelmez, Gerund ('sending') kullanılır."
        },
        {
          en: "My manager apologize for sending the report late to the company.",
          pron: "may MEnıcır ıPOlıcayz for SENding dı riPOORT leyt tuu dı KAMpıni",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'apologize' fiilinin 2. hâli olan 'apologized' kullanılmalıdır."
        },
        {
          en: "My manager apologized about send the report late to the company.",
          pron: "may MEnıcır ıPOlıcayzd ıBAUT send dı riPOORT leyt tuu dı KAMpıni",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Bir davranış için özür dilerken 'apologize for + V-ing' kalıbı kullanılır ('apologized for sending')."
        }
      ],
      expTR: "'Apologize for' (bir şey için özür dilemek) kalıbındaki 'for' edatından sonra gelen fiil her zaman '-ing' (Gerund) alır ('apologized for sending').",
      expEN: "In the phrase 'apologize for', the preposition 'for' is always followed by a gerund (-ing): 'apologized for sending'.",
      expUA: "У конструкції 'apologize for' (вибачатися за щось) після прийменника 'for' завжди вживається герундій (-ing): 'apologized for sending'."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Sıfat Sonrası Kural ve Güvenlik (important + to V1)",
      tr: "Polis memuru mahallede trafik kurallarına uymanın (takip etmenin) önemli olduğunu açıkladı.",
      ua: "Офіце́р полі́ції поясни́в, що важли́во дотри́муватися пра́вил доро́жнього ру́ху в райо́ні.",
      uaPron: "ofiTSER poLİtsiyi poyasNIV, şço vajLIvo dotRImuvatısya PRAvıl doROJnyoho RUhu v raYOni",
      correctIndex: 2,
      options: [
        {
          en: "The police officer explained that it is important following traffic rules in the neighborhood.",
          pron: "dı pıLİİS OOfisır ikSPLEYND det it iz imPOORtınt FOlouing TREfik ruulz in dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Cümle Başında Özne Konumu ve Sıfat Sonrası Kuralı Tuzağı: 'It is + sıfat (important)' kalıbından sonra '-ing' değil 'to + V1' ('to follow') kullanılır."
        },
        {
          en: "The police officer explained that it is important follow traffic rules in the neighborhood.",
          pron: "dı pıLİİS OOfisır ikSPLEYND det it iz imPOORtınt FOlou TREfik ruulz in dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'important' sıfatından sonra 'to' mastar eki atlanamaz ('important to follow')."
        },
        {
          en: "The police officer explained that it is important to follow traffic rules in the neighborhood.",
          pron: "dı pıLİİS OOfisır ikSPLEYND det it iz imPOORtınt tuu FOlou TREfik ruulz in dı NEYbırhud",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "The police officer explained that it is important for follow traffic rules in the neighborhood.",
          pron: "dı pıLİİS OOfisır ikSPLEYND det it iz imPOORtınt for FOlou TREfik ruulz in dı NEYbırhud",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Sıfattan sonra fiil gelirken 'for follow' değil 'to follow' yapısı kullanılır."
        },
        {
          en: "The police officer explained that it is important to following traffic rules in the neighborhood.",
          pron: "dı pıLİİS OOfisır ikSPLEYND det it iz imPOORtınt tuu FOlouing TREfik ruulz in dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('follow') kalır."
        }
      ],
      expTR: "'It is + sıfat (important, easy, safe)' yapısından sonra gelen fiil her zaman 'to + V1' (Infinitive) formunda kullanılır ('important to follow').",
      expEN: "After 'It is + adjective (important, easy, safe)', always use the infinitive 'to + base verb' ('important to follow').",
      expUA: "Після конструкції 'It is + прикметник (important)' завжди вживається інфінітив із часткою 'to' ('important to follow')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Günlük Sabır ve Tercihler (hate + V-ing)",
      tr: "Gençler şehir merkezinde kuyrukta zaman harcamaktan nefret ederler.",
      ua: "Мо́лодь ненави́дить витрача́ти час у че́рзі в це́нтрі мі́ста.",
      uaPron: "MOlod nenaVIdıt vıtraÇAtı ças u ÇERzi v TSENtri MİSta",
      correctIndex: 0,
      options: [
        {
          en: "Young people hate wasting time in a queue downtown.",
          pron: "yang Pİİpıl heyt VEYSting taym in ı kyuu DAUNtaun",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "Young people hate waste time in a queue downtown.",
          pron: "yang Pİİpıl heyt veyst taym in ı kyuu DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'hate' (nefret etmek) fiilinden sonra gelen ikinci fiil yalın ('waste') bırakılamaz, '-ing' ('wasting') almalıdır."
        },
        {
          en: "Young people hates wasting time in a queue downtown.",
          pron: "yang Pİİpıl heyts VEYSting taym in ı kyuu DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Young people' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('Young people hate')."
        },
        {
          en: "Young people hate for wasting time in a queue downtown.",
          pron: "yang Pİİpıl heyt for VEYSting taym in ı kyuu DAUNtaun",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'hate' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('hate wasting')."
        },
        {
          en: "Young people are hate wasting time in a queue downtown.",
          pron: "yang Pİİpıl aar heyt VEYSting taym in ı kyuu DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'are' yardımcı fiili getirilmez."
        }
      ],
      expTR: "Güçlü hoşnutsuzluk bildiren 'hate' (nefret etmek) fiilinden sonra genel durumlardan bahsederken '-ing' (Gerund) yapısı kullanılır ('hate wasting').",
      expEN: "Use the gerund (-ing) form after 'hate' when talking about general dislikes ('hate wasting').",
      expUA: "Після дієслова 'hate' (ненавидіти) для вираження загальної неприязні вживається герундій із закінченням -ing ('hate wasting')."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Maddi İmkan (afford + to V1)",
      tr: "Ortağın proje için bir dizüstü bilgisayar satın almaya nasıl güç yetirebildi?",
      ua: "Як твій партне́р зміг дозво́лити собі́ купи́ти ноутбу́к для проє́кту?",
      uaPron: "yak tviy partNER zmih dozVOlıtı soBİ kuPItı noutBUK dlya proYEKtu",
      correctIndex: 4,
      options: [
        {
          en: "How did your partner afford buying a laptop for the project?",
          pron: "hau did yor PAARTnır ıFOORD BAYing ı LEPtop for dı PROcekt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'afford' (maddi gücü yetmek) fiilinden sonra '-ing' ('buying') değil 'to + V1' ('to buy') kullanılır."
        },
        {
          en: "How did your partner afford buy a laptop for the project?",
          pron: "hau did yor PAARTnır ıFOORD bay ı LEPtop for dı PROcekt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'afford' fiilinden sonra 'to' mastar eki atlanamaz ('afford to buy')."
        },
        {
          en: "How your partner afforded to buy a laptop for the project?",
          pron: "hau yor PAARTnır ıFOORdıd tuu bay ı LEPtop for dı PROcekt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('your partner') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "How did your partner afforded to buy a laptop for the project?",
          pron: "hau did yor PAARTnır ıFOORdıd tuu bay ı LEPtop for dı PROcekt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('afford') kalır."
        },
        {
          en: "How did your partner afford to buy a laptop for the project?",
          pron: "hau did yor PAARTnır ıFOORD tuu bay ı LEPtop for dı PROcekt",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        }
      ],
      expTR: "'Afford' (maddi gücü yetmek / karşılayabilmek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('afford to buy').",
      expEN: "The verb 'afford' is always followed by the infinitive 'to + base verb' ('afford to buy').",
      expUA: "Після дієслова 'afford' (дозволити собі) завжди вживається інфінітив із часткою 'to' ('afford to buy')."
    },
    {
      level: "B1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Geçmiş Anıyı Unutmamak (forget + V-ing)",
      tr: "İtfaiyeci kazadan sonra yerel sakinlere yardım ettiğini asla unutmayacak.",
      ua: "Поже́жник ніко́ли не забу́де, як допомага́в місце́вим жи́телям пі́сля ава́рії.",
      uaPron: "poJEJnık niKOlI ne zaBUde, yak dopomaHAV misTSEvım JItelyam PİSLya aVAriyi",
      correctIndex: 2,
      options: [
        {
          en: "The firefighter will never forget to help local residents after the accident.",
          pron: "dı FAYırfaytır vil NEvır fırGET tuu help LOUkıl REzıdınts AAFtır di EKsıdınt",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'forget to help' yapılması gereken bir görevi unutmak demektir; yaşanmış anlamlı bir anıyı unutmamak 'forget helping' ile anlatılır."
        },
        {
          en: "The firefighter will never forget help local residents after the accident.",
          pron: "dı FAYırfaytır vil NEvır fırGET help LOUkıl REzıdınts AAFtır di EKsıdınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiilinden sonra yalın fiil ('help') kullanılamaz; geçmiş anı olduğu için '-ing' ('helping') almalıdır."
        },
        {
          en: "The firefighter will never forget helping local residents after the accident.",
          pron: "dı FAYırfaytır vil NEvır fırGET HELping LOUkıl REzıdınts AAFtır di EKsıdınt",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "The firefighter will never forget for helping local residents after the accident.",
          pron: "dı FAYırfaytır vil NEvır fırGET for HELping LOUkıl REzıdınts AAFtır di EKsıdınt",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('forget helping')."
        },
        {
          en: "The firefighter will never forgets helping local residents after the accident.",
          pron: "dı FAYırfaytır vil NEvır fırGETS HELping LOUkıl REzıdınts AAFtır di EKsıdınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'will' yardımcı fiilinden sonra ana fiil yalın ('forget') kalır, '-s' takısı almaz."
        }
      ],
      expTR: "Geçmişte yaşanmış unutulmaz bir anı veya deneyimden bahsederken 'never forget + V-ing' yapısı kullanılır ('never forget helping').",
      expEN: "When talking about never forgetting a past memory or experience, use 'never forget + V-ing' ('never forget helping').",
      expUA: "Коли йдеться про пам'ятний досвід із минулого, після 'never forget' вживається форма -ing ('never forget helping')."
    },
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Endişe (worry about + V-ing)",
      tr: "Akrabam metroda cüzdanını ve anahtarlarını kaybetmekten endişelendi.",
      ua: "Мій ро́дич хвилюва́вся че́рез те, що мо́же загуби́ти гамане́ць і ключі́ в метро́.",
      uaPron: "miy ROdıç hvılyuVAVsya ÇErez te, şço MOje zahuBItı hamaNETS i klyuÇİ v metRO",
      correctIndex: 1,
      options: [
        {
          en: "My relative worried about lose his wallet and keys on the subway.",
          pron: "may RElıtıv VÖriid ıBAUT luuz hiz VOlIt end kiiz on dı SABvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'about' bir edattır; edattan sonra fiil yalın ('lose') kullanılamaz, mutlaka '-ing' ('losing') almalıdır."
        },
        {
          en: "My relative worried about losing his wallet and keys on the subway.",
          pron: "may RElıtıv VÖriid ıBAUT LUUzing hiz VOlIt end kiiz on dı SABvey",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My relative worried about to lose his wallet and keys on the subway.",
          pron: "may RElıtıv VÖriid ıBAUT tuu luuz hiz VOlIt end kiiz on dı SABvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'about' edatından sonra 'to + V1' ('to lose') gelmez, Gerund ('losing') kullanılır."
        },
        {
          en: "My relative worry about losing his wallet and keys on the subway.",
          pron: "may RElıtıv VÖri ıBAUT LUUzing hiz VOlIt end kiiz on dı SABvey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte yaşanmış bir endişe durumu için 'worry' fiilinin 2. hâli olan 'worried' kullanılmalıdır."
        },
        {
          en: "My relative worried for losing his wallet and keys on the subway.",
          pron: "may RElıtıv VÖriid for LUUzing hiz VOlIt end kiiz on dı SABvey",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'worry' fiili bir konuda endişelenirken 'for' değil 'about' edatıyla kullanılır ('worried about losing')."
        }
      ],
      expTR: "'Worry about' (bir şey konusunda endişelenmek) kalıbındaki 'about' edatından sonra gelen fiil her zaman '-ing' (Gerund) alır ('worried about losing').",
      expEN: "In the phrase 'worry about', the preposition 'about' is always followed by a gerund (-ing): 'worried about losing'.",
      expUA: "У конструкції 'worry about' (хвилюватися через щось) після прийменника 'about' завжди вживається герундій (-ing): 'worried about losing'."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Gelecek Umudu ve İnşa (hope + to V1)",
      tr: "Yerel sakinler mahallede bir yüzme havuzu inşa etmeyi umuyorlar.",
      ua: "Місце́ві жи́телі сподіва́ються побудува́ти басе́йн у райо́ні.",
      uaPron: "misTSEvi JIteli spodiVAyutsya pobuduVAtı baSEYN u raYOni",
      correctIndex: 3,
      options: [
        {
          en: "Local residents hope building a swimming pool in the neighborhood.",
          pron: "LOUkıl REzıdınts houp BİLding ı SVİming puul in dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'hope' (ummak) fiilinden sonra '-ing' ('building') değil 'to + V1' ('to build') kullanılır."
        },
        {
          en: "Local residents hope build a swimming pool in the neighborhood.",
          pron: "LOUkıl REzıdınts houp bild ı SVİming puul in dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'hope' fiilinden sonra 'to' mastar eki atlanamaz ('hope to build')."
        },
        {
          en: "Local residents hopes to build a swimming pool in the neighborhood.",
          pron: "LOUkıl REzıdınts houps tuu bild ı SVİming puul in dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Local residents' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('hope')."
        },
        {
          en: "Local residents hope to build a swimming pool in the neighborhood.",
          pron: "LOUkıl REzıdınts houp tuu bild ı SVİming puul in dı NEYbırhud",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Local residents hope to building a swimming pool in the neighborhood.",
          pron: "LOUkıl REzıdınts houp tuu BİLding ı SVİming puul in dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('build') kalır."
        }
      ],
      expTR: "'Hope' (ummak / ümit etmek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('hope to build').",
      expEN: "The verb 'hope' is always followed by the infinitive 'to + base verb' ('hope to build').",
      expUA: "Після дієслова 'hope' (сподіватися) завжди вживається інфінітив із часткою 'to' ('hope to build')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Planlama ve Görüşme (discuss + V-ing)",
      tr: "Takım arkadaşım spor salonunda bir toplantı düzenlemeyi görüştü (tartıştı).",
      ua: "Мій това́риш по кома́нді обговори́в організа́цію зу́стрічі в спортза́лі.",
      uaPron: "miy toVArış po koMANdi obhovoRIV orhaniZAtsiyu ZUSTriçi v sportZAli",
      correctIndex: 4,
      options: [
        {
          en: "My teammate discussed to organize a meeting at the gym.",
          pron: "may TİİMmeyt disKAST tuu OORgınayz ı Mİİting et dı cim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'discuss' (görüşmek / tartışmak) fiilinden sonra 'to + V1' ('to organize') değil, mutlaka '-ing' ('organizing') kullanılır."
        },
        {
          en: "My teammate discussed organize a meeting at the gym.",
          pron: "may TİİMmeyt disKAST OORgınayz ı Mİİting et dı cim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'discuss' fiilinden sonra gelen ikinci fiil yalın ('organize') bırakılamaz, '-ing' ('organizing') almalıdır."
        },
        {
          en: "My teammate discuss organizing a meeting at the gym.",
          pron: "may TİİMmeyt disKAS OORgınayzing ı Mİİting et dı cim",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir görüşme için 'discuss' fiilinin 2. hâli olan 'discussed' kullanılmalıdır."
        },
        {
          en: "My teammate discussed for organizing a meeting at the gym.",
          pron: "may TİİMmeyt disKAST for OORgınayzing ı Mİİting et dı cim",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'discuss' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('discussed organizing')."
        },
        {
          en: "My teammate discussed organizing a meeting at the gym.",
          pron: "may TİİMmeyt disKAST OORgınayzing ı Mİİting et dı cim",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "'Discuss' (görüşmek / tartışmak) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('discussed organizing').",
      expEN: "The verb 'discuss' is always followed by a gerund (-ing), never by 'to + infinitive' ('discussed organizing').",
      expUA: "Після дієслова 'discuss' (обговорювати) завжди вживається герундій із закінченням -ing ('discussed organizing')."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Proje Planı (plan + to V1)",
      tr: "Patronun fabrikayı nerede inşa etmeyi planladı?",
      ua: "Де твій бос планува́в побудува́ти фа́брику?",
      uaPron: "de tviy bos planuVAV pobuduVAtı FAbriku",
      correctIndex: 1,
      options: [
        {
          en: "Where did your boss plan building the factory?",
          pron: "veer did yor boos plen BİLding dı FEKtıri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'plan' (planlamak) fiilinden sonra '-ing' ('building') değil 'to + V1' ('to build') kullanılır."
        },
        {
          en: "Where did your boss plan to build the factory?",
          pron: "veer did yor boos plen tuu bild dı FEKtıri",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Where did your boss plan build the factory?",
          pron: "veer did yor boos plen bild dı FEKtıri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'plan' fiilinden sonra 'to' mastar eki atlanamaz ('plan to build')."
        },
        {
          en: "Where your boss planned to build the factory?",
          pron: "veer yor boos plend tuu bild dı FEKtıri",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('your boss') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Where did your boss planned to build the factory?",
          pron: "veer did yor boos plend tuu bild dı FEKtıri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('plan') kalır."
        }
      ],
      expTR: "'Plan' (planlamak) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('plan to build').",
      expEN: "The verb 'plan' is always followed by the infinitive 'to + base verb' ('plan to build').",
      expUA: "Після дієслова 'plan' (планувати) завжди вживається інфінітив із часткою 'to' ('plan to build')."
    },
    {
      level: "B1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Eylemi Bırakmak (stop + V-ing)",
      tr: "İnternet bağlantısı bozulduğunda yolcular bilet satın almayı bıraktılar.",
      ua: "Пасажи́ри припини́ли купува́ти квитки́, коли́ зник інтерне́т-зв'язо́к.",
      uaPron: "pasaJIri prıpıNIli kupuVAtı kvıtKI, koLI znık interNET-zvyaZOK",
      correctIndex: 3,
      options: [
        {
          en: "The passengers stopped to buy tickets when the internet connection broke.",
          pron: "dı PEsıncırz stopt tuu bay Tİkıts ven di İNtırnet kıNEKşın brouk",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'stopped to buy' bilet almak için durdular anlamına gelir; süregelen satın alma işlemini durdurmak 'stopped buying' demektir."
        },
        {
          en: "The passengers stopped buy tickets when the internet connection broke.",
          pron: "dı PEsıncırz stopt bay Tİkıts ven di İNtırnet kıNEKşın brouk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiilinden sonra fiil yalın ('buy') bırakılamaz, '-ing' ('buying') almalıdır."
        },
        {
          en: "The passengers stopped for buying tickets when the internet connection broke.",
          pron: "dı PEsıncırz stopt for BAYing Tİkıts ven di İNtırnet kıNEKşın brouk",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('stopped buying')."
        },
        {
          en: "The passengers stopped buying tickets when the internet connection broke.",
          pron: "dı PEsıncırz stopt BAYing Tİkıts ven di İNtırnet kıNEKşın brouk",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "The passengers stopped to buying tickets when the internet connection broke.",
          pron: "dı PEsıncırz stopt tuu BAYing Tİkıts ven di İNtırnet kıNEKşın brouk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Devam eden bir eylemi sonlandırırken 'to' kullanılmaz, doğrudan 'buying' gelir."
        }
      ],
      expTR: "Yapılmakta olan bir eylemi kesmek veya bırakmak için 'stop + V-ing' kalıbı kullanılır ('stopped buying').",
      expEN: "Use 'stop + V-ing' when an ongoing action comes to an end ('stopped buying').",
      expUA: "Щоб сказати про припинення поточної дії, після дієслова 'stop' вживається форма -ing ('stopped buying')."
    },
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Kontrol ve Tamir (before + V-ing)",
      tr: "Tamirci el fenerini tamir etmeden önce pili kontrol etti.",
      ua: "Меха́нік переві́рив батаре́йку пе́ред ремонто́м ліхта́рика.",
      uaPron: "meHAnik pereVİrıv bataREYku PEred reMONtom lihTArıka",
      correctIndex: 0,
      options: [
        {
          en: "The mechanic checked the battery before repairing the flashlight.",
          pron: "dı mıKEnik çekt dı BEtıri biFOOR riPEEring dı FLEŞlayt",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "The mechanic checked the battery before repair the flashlight.",
          pron: "dı mıKEnik çekt dı BEtıri biFOOR riPEER dı FLEŞlayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'before' bir edattır; edattan sonra fiil yalın ('repair') kullanılamaz, mutlaka '-ing' ('repairing') almalıdır."
        },
        {
          en: "The mechanic checked the battery before to repair the flashlight.",
          pron: "dı mıKEnik çekt dı BEtıri biFOOR tuu riPEER dı FLEŞlayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'before' gibi zaman edatlarından sonra 'to + V1' ('to repair') gelmez, Gerund ('repairing') kullanılır."
        },
        {
          en: "The mechanic check the battery before repairing the flashlight.",
          pron: "dı mıKEnik çek dı BEtıri biFOOR riPEEring dı FLEŞlayt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'check' fiilinin 2. hâli olan 'checked' kullanılmalıdır."
        },
        {
          en: "The mechanic checked the battery for repairing the flashlight.",
          pron: "dı mıKEnik çekt dı BEtıri for riPEEring dı FLEŞlayt",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Zaman önceliği ('tamir etmeden önce') bildirmek için 'for' değil 'before' edatı kullanılır."
        }
      ],
      expTR: "'Before' ve 'after' gibi zaman edatlarından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('before repairing').",
      expEN: "Verbs immediately following prepositions such as 'before' or 'after' always take the -ing form ('before repairing').",
      expUA: "Після прийменників 'before' та 'after' дієслово завжди вживається у формі герундія (-ing): 'before repairing'."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Onay ve Ödeme (agree + to V1)",
      tr: "Müşteri faturayı kredi kartıyla ödemeyi kabul etti.",
      ua: "Кліє́нт пого́дився оплати́ти раху́нок креди́тною ка́рткою.",
      uaPron: "kliYENT poHOdıvsya oplaTItı raHUnok kreDITnoyu KARTkoyu",
      correctIndex: 2,
      options: [
        {
          en: "The customer agreed paying the bill with a credit card.",
          pron: "dı KAStımır ıGRİİD PEYing dı bil vit ı KREdit kaard",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'agree' (kabul etmek / anlaşmak) fiilinden sonra '-ing' ('paying') değil 'to + V1' ('to pay') kullanılır."
        },
        {
          en: "The customer agreed pay the bill with a credit card.",
          pron: "dı KAStımır ıGRİİD pey dı bil vit ı KREdit kaard",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'agree' fiilinden sonra 'to' mastar eki atlanamaz ('agreed to pay')."
        },
        {
          en: "The customer agreed to pay the bill with a credit card.",
          pron: "dı KAStımır ıGRİİD tuu pey dı bil vit ı KREdit kaard",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "The customer agree to pay the bill with a credit card.",
          pron: "dı KAStımır ıGRİİ tuu pey dı bil vit ı KREdit kaard",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir onay için 'agree' fiilinin 2. hâli olan 'agreed' kullanılmalıdır."
        },
        {
          en: "The customer agreed to paying the bill with a credit card.",
          pron: "dı KAStımır ıGRİİD tuu PEYing dı bil vit ı KREdit kaard",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('pay') kalır."
        }
      ],
      expTR: "'Agree' (kabul etmek / razı olmak) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('agreed to pay').",
      expEN: "The verb 'agree' is always followed by the infinitive 'to + base verb' ('agreed to pay').",
      expUA: "Після дієслова 'agree' (погоджуватися) завжди вживається інфінітив із часткою 'to' ('agreed to pay')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - İş Akışı ve Erteleme (delay + V-ing)",
      tr: "İş arkadaşım internet bağlantısı koptuğu için raporu göndermeyi erteledi.",
      ua: "Мій коле́га відкла́в надсила́ння зві́ту, тому́ що зник інтерне́т-зв'язо́к.",
      uaPron: "miy koLEha vidKLAV nadsıLANnya ZVİtu, toMU şço znık interNET-zvyaZOK",
      correctIndex: 1,
      options: [
        {
          en: "My colleague delayed to send the report because the internet connection broke.",
          pron: "may KOliig diLEYD tuu send dı riPOORT biKOZ di İNtırnet kıNEKşın brouk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'delay' (ertelemek) fiilinden sonra 'to + V1' ('to send') değil, mutlaka '-ing' ('sending') kullanılır."
        },
        {
          en: "My colleague delayed sending the report because the internet connection broke.",
          pron: "may KOliig diLEYD SENding dı riPOORT biKOZ di İNtırnet kıNEKşın brouk",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My colleague delayed send the report because the internet connection broke.",
          pron: "may KOliig diLEYD send dı riPOORT biKOZ di İNtırnet kıNEKşın brouk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'delay' fiilinden sonra gelen ikinci fiil yalın ('send') bırakılamaz, '-ing' ('sending') almalıdır."
        },
        {
          en: "My colleague delay sending the report because the internet connection broke.",
          pron: "may KOliig diLEY SENding dı riPOORT biKOZ di İNtırnet kıNEKşın brouk",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte gerçekleşmiş bir erteleme için 'delay' fiilinin 2. hâli olan 'delayed' kullanılmalıdır."
        },
        {
          en: "My colleague delayed for sending the report because the internet connection broke.",
          pron: "may KOliig diLEYD for SENding dı riPOORT biKOZ di İNtırnet kıNEKşın brouk",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'delay' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('delayed sending')."
        }
      ],
      expTR: "'Delay' (ertelemek / geciktirmek) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('delayed sending').",
      expEN: "The verb 'delay' is always followed by a gerund (-ing), never by 'to + infinitive' ('delayed sending').",
      expUA: "Після дієслова 'delay' (відкладати) завжди вживається герундій із закінченням -ing ('delayed sending')."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Söz Verme (promise + to V1)",
      tr: "Gönüllü kütüphane toplantısında ne paylaşmaya söz verdi?",
      ua: "Чим волонте́р пообіця́в поділи́тися на зу́стрічі в бібліоте́ці?",
      uaPron: "çım volonTER poobiTSYAV podiLItısya na ZUSTriçi v biblioTEtsi",
      correctIndex: 3,
      options: [
        {
          en: "What did the volunteer promise sharing at the library meeting?",
          pron: "vat did dı valınTİİR PROmis ŞEEring et dı LAYbreri Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'promise' (söz vermek) fiilinden sonra '-ing' ('sharing') değil 'to + V1' ('to share') kullanılır."
        },
        {
          en: "What did the volunteer promise share at the library meeting?",
          pron: "vat did dı valınTİİR PROmis şeer et dı LAYbreri Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'promise' fiilinden sonra 'to' mastar eki atlanamaz ('promise to share')."
        },
        {
          en: "What the volunteer promised to share at the library meeting?",
          pron: "vat dı valınTİİR PROmist tuu şeer et dı LAYbreri Mİİting",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('the volunteer') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "What did the volunteer promise to share at the library meeting?",
          pron: "vat did dı valınTİİR PROmis tuu şeer et dı LAYbreri Mİİting",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "What did the volunteer promised to share at the library meeting?",
          pron: "vat did dı valınTİİR PROmist tuu şeer et dı LAYbreri Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('promise') kalır."
        }
      ],
      expTR: "Geçmiş Zaman Wh- sorularında da 'promise' fiili kendisinden sonra 'to + V1' (Infinitive) yapısını alır ('promise to share').",
      expEN: "In Past Simple Wh- questions, the verb 'promise' is still followed by 'to + base verb' ('promise to share').",
      expUA: "У спеціальних запитаннях минулого часу дієслово 'promise' також вимагає інфінітива 'to + V1' ('promise to share')."
    },
    {
      level: "B1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Görevi Hatırlama (remember + to V1)",
      tr: "Yolcu yağmur yüzünden yanında şemsiye taşımayı hatırladı (unutmadı).",
      ua: "Пасажи́р не забу́в взя́ти парасо́льку че́рез дощ.",
      uaPron: "pasaJIR ne zaBUV VZYAtı paraSOLku ÇErez doşç",
      correctIndex: 0,
      options: [
        {
          en: "The passenger remembered to carry an umbrella because of the rain.",
          pron: "dı PEsıncır riMEMbırd tuu KEri en amBRElı biKOZ av dı reyn",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "The passenger remembered carrying an umbrella because of the rain.",
          pron: "dı PEsıncır riMEMbırd KEri-ing en amBRElı biKOZ av dı reyn",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'remembered carrying' geçmişte taşıdığı bir anıyı hatırlamak demektir; gerekli bir önlemi almayı unutmamak 'remembered to carry' ile anlatılır."
        },
        {
          en: "The passenger remembered carry an umbrella because of the rain.",
          pron: "dı PEsıncır riMEMbırd KEri en amBRElı biKOZ av dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra 'to' mastar eki atlanamaz ('remembered to carry')."
        },
        {
          en: "The passenger remembered for carrying an umbrella because of the rain.",
          pron: "dı PEsıncır riMEMbırd for KEri-ing en amBRElı biKOZ av dı reyn",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiili araya 'for' edatı almaz; görev bildirirken 'remembered to carry' kullanılır."
        },
        {
          en: "The passenger remembered to carrying an umbrella because of the rain.",
          pron: "dı PEsıncır riMEMbırd tuu KEri-ing en amBRElı biKOZ av dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('carry') kalır."
        }
      ],
      expTR: "'Remember + to + V1' yapılması gereken bir önlemi veya görevi unutmamayı ifade eder ('remembered to carry').",
      expEN: "'Remember + to + V1' means not forgetting to do a necessary task or precaution ('remembered to carry').",
      expUA: "'Remember + to + V1' означає не забути виконати необхідну дію чи вжити заходів ('remembered to carry')."
    },
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Özlem ve Spor Deneyimi (miss + V-ing)",
      tr: "Takım arkadaşım antrenörümüzle stadyumda yarışmayı özlüyor.",
      ua: "Мій това́риш по кома́нді суму́є за змага́ннями на стадіо́ні з на́шим тре́нером.",
      uaPron: "miy toVArış po koMANdi suMUye za zmaHANnyamı na stadiOni z NAşım TREnerom",
      correctIndex: 4,
      options: [
        {
          en: "My teammate misses to compete at the stadium with our coach.",
          pron: "may TİİMmeyt Mİsız tuu kımPİİT et dı STEYdiım vit aur kouç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'miss' (özlemek) fiilinden sonra 'to + V1' ('to compete') değil, mutlaka '-ing' ('competing') kullanılır."
        },
        {
          en: "My teammate misses compete at the stadium with our coach.",
          pron: "may TİİMmeyt Mİsız kımPİİT et dı STEYdiım vit aur kouç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'miss' fiilinden sonra gelen ikinci fiil yalın ('compete') bırakılamaz, '-ing' ('competing') almalıdır."
        },
        {
          en: "My teammate miss competing at the stadium with our coach.",
          pron: "may TİİMmeyt mis kımPİİting et dı STEYdiım vit aur kouç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My teammate' tekil özne olduğu için Geniş Zamanda fiile '-es' takısı ('misses') eklenmelidir."
        },
        {
          en: "My teammate misses for competing at the stadium with our coach.",
          pron: "may TİİMmeyt Mİsız for kımPİİting et dı STEYdiım vit aur kouç",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'miss' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('misses competing')."
        },
        {
          en: "My teammate misses competing at the stadium with our coach.",
          pron: "may TİİMmeyt Mİsız kımPİİting et dı STEYdiım vit aur kouç",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "Bir etkinliği özlemek anlamındaki 'miss' fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('misses competing').",
      expEN: "The verb 'miss' is always followed by a gerund (-ing), never by 'to + infinitive' ('misses competing').",
      expUA: "Після дієслова 'miss' (сумувати за чимось) завжди вживається герундій із закінченням -ing ('misses competing')."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Alışveriş ve Beklenti (expect + to V1)",
      tr: "Müşteri kasiyerden bir fiş (makbuz) almayı bekliyor.",
      ua: "Кліє́нт очі́кує отри́мати чек від каси́ра.",
      uaPron: "kliYENT oÇİkuye otRImatı çek vid kaSIra",
      correctIndex: 2,
      options: [
        {
          en: "The customer expects receiving a receipt from the cashier.",
          pron: "dı KAStımır ikSPEKTS riSİİving ı riSİİT fram dı keŞİİR",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'expect' (ummak / beklemek) fiilinden sonra '-ing' ('receiving') değil 'to + V1' ('to receive') kullanılır."
        },
        {
          en: "The customer expects receive a receipt from the cashier.",
          pron: "dı KAStımır ikSPEKTS riSİİV ı riSİİT fram dı keŞİİR",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'expect' fiilinden sonra 'to' mastar eki atlanamaz ('expects to receive')."
        },
        {
          en: "The customer expects to receive a receipt from the cashier.",
          pron: "dı KAStımır ikSPEKTS tuu riSİİV ı riSİİT fram dı keŞİİR",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "The customer expect to receive a receipt from the cashier.",
          pron: "dı KAStımır ikSPEKT tuu riSİİV ı riSİİT fram dı keŞİİR",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The customer' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('expects') eklenmelidir."
        },
        {
          en: "The customer expects to receiving a receipt from the cashier.",
          pron: "dı KAStımır ikSPEKTS tuu riSİİving ı riSİİT fram dı keŞİİR",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('receive') kalır."
        }
      ],
      expTR: "'Expect' (ummak / beklemek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('expects to receive').",
      expEN: "The verb 'expect' is always followed by the infinitive 'to + base verb' ('expects to receive').",
      expUA: "Після дієслова 'expect' (очікувати) завжди вживається інфінітив із часткою 'to' ('expects to receive')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - İş Düzeni ve Genel Tercih (prefer + V-ing)",
      tr: "Müdür toplantıyı sabah yapmayı (düzenlemeyi) tercih eder.",
      ua: "Ме́неджер волі́є проводи́ти зу́стріч вра́нці.",
      uaPron: "MEnejer voLİye provoDItı ZUSTriç VRANtsi",
      correctIndex: 3,
      options: [
        {
          en: "The manager prefers hold the meeting in the morning.",
          pron: "dı MEnıcır priFÖRZ hould dı Mİİting in dı MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'prefer' fiilinden sonra gelen ikinci fiil yalın ('hold') bırakılamaz, '-ing' ('holding') almalıdır."
        },
        {
          en: "The manager prefer holding the meeting in the morning.",
          pron: "dı MEnıcır priFÖR HOULding dı Mİİting in dı MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The manager' tekil özne (he/she) olduğu için Geniş Zamanda fiile '-s' takısı ('prefers') eklenmelidir."
        },
        {
          en: "The manager is prefer holding the meeting in the morning.",
          pron: "dı MEnıcır iz priFÖR HOULding dı Mİİting in dı MOORning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Geniş Zaman olumlu fiil cümlelerinde özne ile ana fiil arasına 'is' yardımcı fiili getirilmez."
        },
        {
          en: "The manager prefers holding the meeting in the morning.",
          pron: "dı MEnıcır priFÖRZ HOULding dı Mİİting in dı MOORning",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "The manager prefers for holding the meeting in the morning.",
          pron: "dı MEnıcır priFÖRZ for HOULding dı Mİİting in dı MOORning",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'prefer' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('prefers holding')."
        }
      ],
      expTR: "Genel bir tercihi ifade eden 'prefer' fiilinden sonra gelen eylem '-ing' (Gerund) formunda kullanılır ('prefers holding').",
      expEN: "Use the gerund (-ing) form after 'prefer' when expressing a general preference ('prefers holding').",
      expUA: "Після дієслова 'prefer' (надавати перевагу) для вираження загальної звички вживається герундій (-ing): 'prefers holding'."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Teşvik ve Spor Hedefi (encourage + nesne + to V1)",
      tr: "Antrenörüm yüzme havuzunda yarışmam için beni cesaretlendirdi.",
      ua: "Мій тре́нер заохо́тив мене́ змага́тися в басе́йні.",
      uaPron: "miy TREnır zaoHOtıv meNE zmaHAtısya v baSEYni",
      correctIndex: 1,
      options: [
        {
          en: "My coach encouraged me competing at the swimming pool.",
          pron: "may kouç inKÖrıcd mii kımPİİting et dı SVİming puul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'encourage + nesne' yapısından sonra '-ing' ('competing') değil 'to + V1' ('to compete') kullanılır."
        },
        {
          en: "My coach encouraged me to compete at the swimming pool.",
          pron: "may kouç inKÖrıcd mii tuu kımPİİT et dı SVİming puul",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "My coach encouraged me compete at the swimming pool.",
          pron: "may kouç inKÖrıcd mii kımPİİT et dı SVİming puul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'encourage + nesne' yapısından sonra 'to' mastar eki atlanamaz ('encouraged me to compete')."
        },
        {
          en: "My coach encouraged me for competing at the swimming pool.",
          pron: "may kouç inKÖrıcd mii for kımPİİting et dı SVİming puul",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Birini bir eyleme teşvik ederken 'for + V-ing' değil 'to + V1' ('to compete') kullanılır."
        },
        {
          en: "My coach encouraged me to competing at the swimming pool.",
          pron: "may kouç inKÖrıcd mii tuu kımPİİting et dı SVİming puul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('compete') kalır."
        }
      ],
      expTR: "'Encourage + nesne + to + V1' (birini bir şey yapmaya teşvik etmek) kalıbında ikinci fiil mutlaka 'to + V1' alır ('encouraged me to compete').",
      expEN: "The pattern 'encourage + object + to + base verb' always requires the to-infinitive ('encouraged me to compete').",
      expUA: "У конструкції 'encourage + додаток + to + V1' (заохочувати когось щось робити) вживається інфінітив із часткою 'to' ('encouraged me to compete')."
    },
    {
      level: "B1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Unutulan Görev (forget + to V1)",
      tr: "Gönüllü mahalleye el feneri getirmeyi unuttu.",
      ua: "Волонте́р забу́в принести́ ліхта́рик у райо́н.",
      uaPron: "volonTER zaBUV prınesTI lihTArık u raYON",
      correctIndex: 4,
      options: [
        {
          en: "The volunteer forgot bringing a flashlight to the neighborhood.",
          pron: "dı valınTİİR fırGOT BRİNging ı FLEŞlayt tuu dı NEYbırhud",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'forgot bringing' geçmişte getirdiği bir olayı unuttu demektir; yapılması gereken bir görevi unutmak 'forgot to bring' ile anlatılır."
        },
        {
          en: "The volunteer forgot bring a flashlight to the neighborhood.",
          pron: "dı valınTİİR fırGOT bring ı FLEŞlayt tuu dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiilinden sonra 'to' mastar eki atlanamaz ('forgot to bring')."
        },
        {
          en: "The volunteer forgot for bringing a flashlight to the neighborhood.",
          pron: "dı valınTİİR fırGOT for BRİNging ı FLEŞlayt tuu dı NEYbırhud",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiili araya 'for' edatı almaz; görev bildirirken 'forgot to bring' kullanılır."
        },
        {
          en: "The volunteer forgot to bringing a flashlight to the neighborhood.",
          pron: "dı valınTİİR fırGOT tuu BRİNging ı FLEŞlayt tuu dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('bring') kalır."
        },
        {
          en: "The volunteer forgot to bring a flashlight to the neighborhood.",
          pron: "dı valınTİİR fırGOT tuu bring ı FLEŞlayt tuu dı NEYbırhud",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        }
      ],
      expTR: "Yapılması gereken bir görevi veya yanında bir eşya getirmeyi unutmak için 'forget + to + V1' kalıbı kullanılır ('forgot to bring').",
      expEN: "Use 'forget + to + V1' when someone fails to do a necessary task or bring something ('forgot to bring').",
      expUA: "Коли хтось забуває виконати необхідну дію або принести річ, вживається 'forget + to + V1' ('forgot to bring')."
    },
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Yöntem Bildirme (by + V-ing)",
      tr: "Spor salonunda egzersiz yaparak enerjini artırabilirsin (geliştirebilirsin).",
      ua: "Ти мо́жеш покра́щити свою́ ене́ргію, займа́ючись у спортза́лі.",
      uaPron: "tı MOjeş pokRAşçıtı svoYU eNERhiyu, zayMAyuçıs u sportZAli",
      correctIndex: 0,
      options: [
        {
          en: "You can improve your energy by exercising at the gym.",
          pron: "yuu ken imPRUUV yor Enırci bay EKşırsayzing et dı cim",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "You can improve your energy by exercise at the gym.",
          pron: "yuu ken imPRUUV yor Enırci bay EKşırsayz et dı cim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'by' bir edattır; bir işin nasıl yapıldığını anlatırken 'by' edatından sonra fiil yalın ('exercise') değil '-ing' ('exercising') almalıdır."
        },
        {
          en: "You can improve your energy by to exercise at the gym.",
          pron: "yuu ken imPRUUV yor Enırci bay tuu EKşırsayz et dı cim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'by' edatından sonra 'to + V1' ('to exercise') gelmez, Gerund ('exercising') kullanılır."
        },
        {
          en: "You can improving your energy by exercising at the gym.",
          pron: "yuu ken imPRUUving yor Enırci bay EKşırsayzing et dı cim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'can' modal yardımcı fiilinden sonra ana fiil yalın ('improve') kalmalıdır."
        },
        {
          en: "You can improve your energy to exercising at the gym.",
          pron: "yuu ken imPRUUV yor Enırci tuu EKşırsayzing et dı cim",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Yöntem veya araç ('-erek / -arak') bildirirken 'to' değil 'by + V-ing' yapısı kullanılır."
        }
      ],
      expTR: "Bir sonuca nasıl ulaşıldığını ('-erek / -arak') anlatan 'by' edatından hemen sonra gelen fiil her zaman '-ing' (Gerund) alır ('by exercising').",
      expEN: "When explaining how something is achieved, the preposition 'by' is always followed by a gerund (-ing): 'by exercising'.",
      expUA: "Щоб пояснити спосіб досягнення результату, після прийменника 'by' завжди вживається герундій (-ing): 'by exercising'."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Tamir Planı (plan + to V1)",
      tr: "Tamirci dizüstü bilgisayarı nasıl tamir etmeyi planladı?",
      ua: "Як меха́нік планува́в відремонтува́ти ноутбу́к?",
      uaPron: "yak meHAnik planuVAV vidremontuVAtı noutBUK",
      correctIndex: 2,
      options: [
        {
          en: "How did the mechanic plan repairing the laptop?",
          pron: "hau did dı mıKEnik plen riPEEring dı LEPtop",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'plan' (planlamak) fiilinden sonra '-ing' ('repairing') değil 'to + V1' ('to repair') kullanılır."
        },
        {
          en: "How did the mechanic plan repair the laptop?",
          pron: "hau did dı mıKEnik plen riPEER dı LEPtop",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'plan' fiilinden sonra 'to' mastar eki atlanamaz ('plan to repair')."
        },
        {
          en: "How did the mechanic plan to repair the laptop?",
          pron: "hau did dı mıKEnik plen tuu riPEER dı LEPtop",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "How the mechanic planned to repair the laptop?",
          pron: "hau dı mıKEnik plend tuu riPEER dı LEPtop",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('the mechanic') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "How did the mechanic planned to repair the laptop?",
          pron: "hau did dı mıKEnik plend tuu riPEER dı LEPtop",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('plan') kalır."
        }
      ],
      expTR: "Geçmiş Zaman Wh- sorularında da 'plan' fiili kendisinden sonra 'to + V1' (Infinitive) yapısını alır ('plan to repair').",
      expEN: "In Past Simple Wh- questions, the verb 'plan' is still followed by 'to + base verb' ('plan to repair').",
      expUA: "У спеціальних запитаннях минулого часу дієслово 'plan' також вимагає інфінітива 'to + V1' ('plan to repair')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - İş Ortamı ve Kaçınma (avoid + V-ing)",
      tr: "Ortağım şirketteki iş arkadaşlarından ödünç para almaktan kaçınır.",
      ua: "Мій партне́р уника́є того́, щоб позича́ти гро́ші в коле́г у компа́нії.",
      uaPron: "miy partNER unıKAye toHO, şçob pozıÇAtı HROşi v koLEH u komPAniyi",
      correctIndex: 4,
      options: [
        {
          en: "My partner avoids to borrow money from colleagues at the company.",
          pron: "may PAARTnır ıVOYDZ tuu BOrou MAni fram KOliigz et dı KAMpıni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'avoid' (kaçınmak) fiilinden sonra 'to + V1' ('to borrow') değil, mutlaka '-ing' ('borrowing') kullanılır."
        },
        {
          en: "My partner avoids borrow money from colleagues at the company.",
          pron: "may PAARTnır ıVOYDZ BOrou MAni fram KOliigz et dı KAMpıni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'avoid' fiilinden sonra gelen ikinci fiil yalın ('borrow') bırakılamaz, '-ing' ('borrowing') almalıdır."
        },
        {
          en: "My partner avoid borrowing money from colleagues at the company.",
          pron: "may PAARTnır ıVOYD BOrou-ing MAni fram KOliigz et dı KAMpıni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My partner' tekil özne (he/she) olduğu için Geniş Zamanda fiile '-s' takısı ('avoids') eklenmelidir."
        },
        {
          en: "My partner avoids for borrowing money from colleagues at the company.",
          pron: "may PAARTnır ıVOYDZ for BOrou-ing MAni fram KOliigz et dı KAMpıni",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'avoid' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('avoids borrowing')."
        },
        {
          en: "My partner avoids borrowing money from colleagues at the company.",
          pron: "may PAARTnır ıVOYDZ BOrou-ing MAni fram KOliigz et dı KAMpıni",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "'Avoid' (kaçınmak / sakınmak) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('avoids borrowing').",
      expEN: "The verb 'avoid' is always followed by a gerund (-ing), never by 'to + infinitive' ('avoids borrowing').",
      expUA: "Після дієслова 'avoid' (уникати) завжди вживається герундій із закінченням -ing ('avoids borrowing')."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Hedef Belirleme (decide + to V1)",
      tr: "İş arkadaşın gelecekte hangi hedefe ulaşmaya karar verdi?",
      ua: "Яко́ї мети́ твій коле́га ви́рішив досягти́ в майбу́тньому?",
      uaPron: "yaKOyi meTI tviy koLEha VIrışıv dosyahTI v mayBUTnyomu",
      correctIndex: 0,
      options: [
        {
          en: "Which goal did your coworker decide to reach in the future?",
          pron: "viç goul did yor KOUvörkır diSAYD tuu riiç in dı FYUUçır",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Which goal did your coworker decide reaching in the future?",
          pron: "viç goul did yor KOUvörkır diSAYD Rİİçing in dı FYUUçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'decide' (karar vermek) fiilinden sonra '-ing' ('reaching') değil 'to + V1' ('to reach') kullanılır."
        },
        {
          en: "Which goal did your coworker decide reach in the future?",
          pron: "viç goul did yor KOUvörkır diSAYD riiç in dı FYUUçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'decide' fiilinden sonra 'to' mastar eki atlanamaz ('decide to reach')."
        },
        {
          en: "Which goal your coworker decided to reach in the future?",
          pron: "viç goul yor KOUvörkır diSAYdıd tuu riiç in dı FYUUçır",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('your coworker') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Which goal did your coworker decided to reach in the future?",
          pron: "viç goul did yor KOUvörkır diSAYdıd tuu riiç in dı FYUUçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('decide') kalır."
        }
      ],
      expTR: "Geçmiş Zaman Wh- sorularında da 'decide' fiili kendisinden sonra 'to + V1' (Infinitive) yapısını alır ('decide to reach').",
      expEN: "In Past Simple Wh- questions, the verb 'decide' is still followed by 'to + base verb' ('decide to reach').",
      expUA: "У спеціальних запитаннях минулого часу дієслово 'decide' також вимагає інфінітива 'to + V1' ('decide to reach')."
    },
    {
      level: "B1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Amaç İçin Durmak (stop + to V1)",
      tr: "İtfaiyeci fabrikadaki gürültüyü kontrol etmek için durdu.",
      ua: "Поже́жник зупини́вся, щоб переві́рити шум на фа́бриці.",
      uaPron: "poJEJnık zupıNIVsya, şçob pereVİrıtı şum na FAbrytsi",
      correctIndex: 2,
      options: [
        {
          en: "The firefighter stopped checking the noise at the factory.",
          pron: "dı FAYırfaytır stopt ÇEking dı noyz et dı FEKtıri",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'stopped checking' kontrol etmeyi bıraktı anlamına gelir; bir şey yapmak için durmayı 'stopped to check' anlatır."
        },
        {
          en: "The firefighter stopped check the noise at the factory.",
          pron: "dı FAYırfaytır stopt çek dı noyz et dı FEKtıri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'stop' fiilinden sonra amaç bildirirken 'to' mastar eki mutlaka kullanılmalıdır ('stopped to check')."
        },
        {
          en: "The firefighter stopped to check the noise at the factory.",
          pron: "dı FAYırfaytır stopt tuu çek dı noyz et dı FEKtıri",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "The firefighter stopped for checking the noise at the factory.",
          pron: "dı FAYırfaytır stopt for ÇEking dı noyz et dı FEKtıri",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Bir eylemi yapmak amacıyla durmayı ifade ederken 'for checking' değil 'to check' kullanılır."
        },
        {
          en: "The firefighter stopped to checking the noise at the factory.",
          pron: "dı FAYırfaytır stopt tuu ÇEking dı noyz et dı FEKtıri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('check') kalır."
        }
      ],
      expTR: "'Stop + to + V1' başka bir eylemi yapmak amacıyla durmayı ('stopped to check'), 'stop + V-ing' ise süregelen bir eylemi bırakmayı anlatır.",
      expEN: "'Stop + to + V1' means pausing in order to do something ('stopped to check'), whereas 'stop + V-ing' means quitting an action.",
      expUA: "'Stop + to + V1' означає зупинитися, щоб щось зробити ('stopped to check'), а 'stop + V-ing' — припинити дію."
    },
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Eylem ve Alışveriş (without + V-ing)",
      tr: "Müşteri fişi (makbuzu) almadan mağazadan ayrıldı.",
      ua: "Кліє́нт ви́йшов із магази́ну, не взя́вши чек.",
      uaPron: "kliYENT VIyşov iz mahaZInu, ne VZYAVşı çek",
      correctIndex: 1,
      options: [
        {
          en: "The customer left the store without take the receipt.",
          pron: "dı KAStımır left dı stoor viDAUT teyk dı riSİİT",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'without' bir edattır; edattan sonra fiil yalın ('take') kullanılamaz, mutlaka '-ing' ('taking') almalıdır."
        },
        {
          en: "The customer left the store without taking the receipt.",
          pron: "dı KAStımır left dı stoor viDAUT TEYking dı riSİİT",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "The customer left the store without to take the receipt.",
          pron: "dı KAStımır left dı stoor viDAUT tuu teyk dı riSİİT",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'without' edatından sonra 'to + V1' ('to take') gelmez, Gerund ('taking') kullanılır."
        },
        {
          en: "The customer leave the store without taking the receipt.",
          pron: "dı KAStımır liiv dı stoor viDAUT TEYking dı riSİİT",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'leave' fiilinin 2. hâli olan 'left' kullanılmalıdır."
        },
        {
          en: "The customer left the store for taking the receipt.",
          pron: "dı KAStımır left dı stoor for TEYking dı riSİİT",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Olumsuz koşul ('almadan') bildirmek için 'for' değil 'without' edatı kullanılır."
        }
      ],
      expTR: "'Without' (-maksızın / -madan) edatından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('without taking').",
      expEN: "Verbs immediately following the preposition 'without' always take the -ing form ('without taking').",
      expUA: "Після прийменника 'without' (без) дієслово завжди вживається у формі герундія (-ing): 'without taking'."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Gelecek Beklentisi ve Kariyer (hope + to V1)",
      tr: "Gençler maaş kazanmayı ve geleceklerini inşa etmeyi umuyorlar.",
      ua: "Мо́лодь сподіва́ється заробля́ти зарпла́ту та будува́ти своє́ майбу́тнє.",
      uaPron: "MOlod spodiVAyetsya zarobLYAtı zarPLAtu ta buduVAtı svoYE mayBUTnye",
      correctIndex: 3,
      options: [
        {
          en: "Young people hope earning a salary and build their future.",
          pron: "yang Pİİpıl houp ÖRning ı SElıri end bild deer FYUUçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'hope' (ummak) fiilinden sonra '-ing' ('earning') değil 'to + V1' ('to earn') kullanılır."
        },
        {
          en: "Young people hope earn a salary and build their future.",
          pron: "yang Pİİpıl houp örn ı SElıri end bild deer FYUUçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'hope' fiilinden sonra 'to' mastar eki atlanamaz ('hope to earn')."
        },
        {
          en: "Young people hopes to earn a salary and build their future.",
          pron: "yang Pİİpıl houps tuu örn ı SElıri end bild deer FYUUçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'Young people' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('hope')."
        },
        {
          en: "Young people hope to earn a salary and build their future.",
          pron: "yang Pİİpıl houp tuu örn ı SElıri end bild deer FYUUçır",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Young people hope to earning a salary and build their future.",
          pron: "yang Pİİpıl houp tuu ÖRning ı SElıri end bild deer FYUUçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('earn') kalır."
        }
      ],
      expTR: "'Hope' (ummak / ümit etmek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('hope to earn').",
      expEN: "The verb 'hope' is always followed by the infinitive 'to + base verb' ('hope to earn').",
      expUA: "Після дієслова 'hope' (сподіватися) завжди вживається інфінітив із часткою 'to' ('hope to earn')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - İş Planlaması ve Öneri (suggest + V-ing)",
      tr: "Patronum projeden önce programımızı iyileştirmeyi (geliştirmeyi) önerdi.",
      ua: "Мій бос запропонува́в покра́щити наш гра́фік пе́ред проє́ктом.",
      uaPron: "miy bos zaproponuVAV pokRAşçıtı naş HRAfik PEred proYEKtom",
      correctIndex: 2,
      options: [
        {
          en: "My boss suggested to improve our schedule before the project.",
          pron: "may boos sıCEStıd tuu imPRUUV aur SKEcuul biFOOR dı PROcekt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'suggest' (önermek) fiilinden sonra 'to + V1' ('to improve') değil, mutlaka '-ing' ('improving') kullanılır."
        },
        {
          en: "My boss suggested improve our schedule before the project.",
          pron: "may boos sıCEStıd imPRUUV aur SKEcuul biFOOR dı PROcekt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'suggest' fiilinden sonra gelen ikinci fiil yalın ('improve') bırakılamaz, '-ing' ('improving') almalıdır."
        },
        {
          en: "My boss suggested improving our schedule before the project.",
          pron: "may boos sıCEStıd imPRUUving aur SKEcuul biFOOR dı PROcekt",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My boss suggest improving our schedule before the project.",
          pron: "may boos sıCEST imPRUUving aur SKEcuul biFOOR dı PROcekt",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte yapılmış bir öneri için 'suggest' fiilinin 2. hâli olan 'suggested' kullanılmalıdır."
        },
        {
          en: "My boss suggested for improving our schedule before the project.",
          pron: "may boos sıCEStıd for imPRUUving aur SKEcuul biFOOR dı PROcekt",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'suggest' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('suggested improving')."
        }
      ],
      expTR: "'Suggest' (önermek / tavsiye etmek) fiilinden sonra doğrudan eylem geliyorsa her zaman '-ing' (Gerund) formunda kullanılır ('suggested improving').",
      expEN: "The verb 'suggest' is followed directly by a gerund (-ing), never by 'to + infinitive' ('suggested improving').",
      expUA: "Після дієслова 'suggest' (пропонувати) безпосередньо вживається герундій із закінченням -ing ('suggested improving')."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Anlaşma (agree + to V1)",
      tr: "Akraban dün şoförle nerede buluşmayı kabul etti?",
      ua: "Де твій ро́дич пого́дився зустрі́тися з водіє́м учо́ра?",
      uaPron: "de tviy ROdıç poHOdıvsya zustRİtısya z vodiYEM uÇOra",
      correctIndex: 4,
      options: [
        {
          en: "Where did your relative agree meeting the driver yesterday?",
          pron: "veer did yor RElıtıv ıGRİİ Mİİting dı DRAYvır YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'agree' (kabul etmek / anlaşmak) fiilinden sonra '-ing' ('meeting') değil 'to + V1' ('to meet') kullanılır."
        },
        {
          en: "Where did your relative agree meet the driver yesterday?",
          pron: "veer did yor RElıtıv ıGRİİ miit dı DRAYvır YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'agree' fiilinden sonra 'to' mastar eki atlanamaz ('agree to meet')."
        },
        {
          en: "Where your relative agreed to meet the driver yesterday?",
          pron: "veer yor RElıtıv ıGRİİD tuu miit dı DRAYvır YEStırdey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('your relative') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Where did your relative agreed to meet the driver yesterday?",
          pron: "veer did yor RElıtıv ıGRİİD tuu miit dı DRAYvır YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('agree') kalır."
        },
        {
          en: "Where did your relative agree to meet the driver yesterday?",
          pron: "veer did yor RElıtıv ıGRİİ tuu miit dı DRAYvır YEStırdey",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        }
      ],
      expTR: "Geçmiş Zaman Wh- sorularında da 'agree' fiili kendisinden sonra 'to + V1' (Infinitive) yapısını alır ('agree to meet').",
      expEN: "In Past Simple Wh- questions, the verb 'agree' is still followed by 'to + base verb' ('agree to meet').",
      expUA: "У спеціальних запитаннях минулого часу дієслово 'agree' також вимагає інфінітива 'to + V1' ('agree to meet')."
    },
    {
      level: "B1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Geçmiş Anıyı Hatırlama (remember + V-ing)",
      tr: "Karda arkadaşlarımızla köprüyü geçtiğimizi hatırlıyoruz.",
      ua: "Ми пам'ята́ємо, як перехо́дили міст у сніг із на́шими дру́зями.",
      uaPron: "mı pamyaTAyemo, yak pereHOdılı mist u snih iz NAşımı DRUzyamı",
      correctIndex: 0,
      options: [
        {
          en: "We remember crossing the bridge in the snow with our friends.",
          pron: "vii riMEMbır KROsing dı bric in dı snou vit aur frendz",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "We remember to cross the bridge in the snow with our friends.",
          pron: "vii riMEMbır tuu kroos dı bric in dı snou vit aur frendz",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'remember to cross' gelecekte yapılacak bir görevi unutmamak demektir; geçmişteki bir anıyı hatırlamak 'remember crossing' ile anlatılır."
        },
        {
          en: "We remember cross the bridge in the snow with our friends.",
          pron: "vii riMEMbır kroos dı bric in dı snou vit aur frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra yalın fiil ('cross') kullanılamaz; geçmiş anı olduğu için '-ing' ('crossing') almalıdır."
        },
        {
          en: "We are remembering crossing the bridge in the snow with our friends.",
          pron: "vii aar riMEMbıring KROsing dı bric in dı snou vit aur frendz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' durum fiilidir; '-ing' alarak şimdiki zamanda çekimlenmez ('We remember')."
        },
        {
          en: "We remember for crossing the bridge in the snow with our friends.",
          pron: "vii riMEMbır for KROsing dı bric in dı snou vit aur frendz",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('remember crossing')."
        }
      ],
      expTR: "Geçmişte yaşanmış bir olayı veya ortak bir anıyı zihinde canlandırırken 'remember + V-ing' yapısı kullanılır ('remember crossing').",
      expEN: "When recalling a past event or shared memory, use 'remember + V-ing' ('remember crossing').",
      expUA: "Коли йдеться про спогади з минулого, після дієслова 'remember' вживається форма -ing ('remember crossing')."
    },
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Sonrası Yöntem Bildirme (by + V-ing)",
      tr: "Gönüllü deneyimini paylaşarak yerel sakinlere yardım etti.",
      ua: "Волонте́р допомі́г місце́вим жи́телям, поділи́вшись свої́м до́свідом.",
      uaPron: "volonTER dopoMİH misTSEvım JItelyam, podiLIVşıs svoYİM DOSvidom",
      correctIndex: 3,
      options: [
        {
          en: "The volunteer helped local residents by share his experience.",
          pron: "dı valınTİİR helpt LOUkıl REzıdınts bay şeer hiz ikSPİİriyıns",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'by' bir edattır; bir işin nasıl yapıldığını anlatırken 'by' edatından sonra fiil yalın ('share') değil '-ing' ('sharing') almalıdır."
        },
        {
          en: "The volunteer helped local residents by to share his experience.",
          pron: "dı valınTİİR helpt LOUkıl REzıdınts bay tuu şeer hiz ikSPİİriyıns",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'by' edatından sonra 'to + V1' ('to share') gelmez, Gerund ('sharing') kullanılır."
        },
        {
          en: "The volunteer help local residents by sharing his experience.",
          pron: "dı valınTİİR help LOUkıl REzıdınts bay ŞEEring hiz ikSPİİriyıns",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir yardım eylemi için 'help' fiilinin 2. hâli olan 'helped' kullanılmalıdır."
        },
        {
          en: "The volunteer helped local residents by sharing his experience.",
          pron: "dı valınTİİR helpt LOUkıl REzıdınts bay ŞEEring hiz ikSPİİriyıns",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "The volunteer helped local residents for sharing his experience.",
          pron: "dı valınTİİR helpt LOUkıl REzıdınts for ŞEEring hiz ikSPİİriyıns",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Yöntem veya araç ('-erek / -arak') bildirirken 'for' değil 'by + V-ing' yapısı kullanılır ('by sharing')."
        }
      ],
      expTR: "Bir sonuca nasıl ulaşıldığını ('-erek / -arak') anlatan 'by' edatından hemen sonra gelen fiil her zaman '-ing' (Gerund) alır ('by sharing').",
      expEN: "When explaining how something is achieved, the preposition 'by' is always followed by a gerund (-ing): 'by sharing'.",
      expUA: "Щоб пояснити спосіб досягнення результату, після прийменника 'by' завжди вживається герундій (-ing): 'by sharing'."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Söz Verme ve Sorumluluk (promise + to V1)",
      tr: "Takım arkadaşım dizüstü bilgisayarını kütüphaneye getirmeye söz verdi.",
      ua: "Мій това́риш по кома́нді пообіця́в принести́ свій ноутбу́к до бібліоте́ки.",
      uaPron: "miy toVArış po koMANdi poobiTSYAV prınesTI sviy noutBUK do biblioTEkı",
      correctIndex: 1,
      options: [
        {
          en: "My teammate promised bringing his laptop to the library.",
          pron: "may TİİMmeyt PROmist BRİNging hiz LEPtop tuu dı LAYbreri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'promise' (söz vermek) fiilinden sonra '-ing' ('bringing') değil 'to + V1' ('to bring') kullanılır."
        },
        {
          en: "My teammate promised to bring his laptop to the library.",
          pron: "may TİİMmeyt PROmist tuu bring hiz LEPtop tuu dı LAYbreri",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "My teammate promised bring his laptop to the library.",
          pron: "may TİİMmeyt PROmist bring hiz LEPtop tuu dı LAYbreri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'promise' fiilinden sonra 'to' mastar eki atlanamaz ('promised to bring')."
        },
        {
          en: "My teammate promise to bring his laptop to the library.",
          pron: "may TİİMmeyt PROmis tuu bring hiz LEPtop tuu dı LAYbreri",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte verilmiş bir söz için 'promise' fiilinin 2. hâli olan 'promised' kullanılmalıdır."
        },
        {
          en: "My teammate promised to bringing his laptop to the library.",
          pron: "may TİİMmeyt PROmist tuu BRİNging hiz LEPtop tuu dı LAYbreri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('bring') kalır."
        }
      ],
      expTR: "'Promise' (söz vermek) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('promised to bring').",
      expEN: "The verb 'promise' is always followed by the infinitive 'to + base verb' ('promised to bring').",
      expUA: "Після дієслова 'promise' (обіцяти) завжди вживається інфінітив із часткою 'to' ('promised to bring')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - İş Ortamı ve Kaçınma (avoid + V-ing)",
      tr: "İş arkadaşım ofiste aynı hatayı tekrarlamaktan (yapmaktan) kaçınır.",
      ua: "Мій коле́га уника́є повто́рення тіє́ї само́ї поми́лки в о́фісі.",
      uaPron: "miy koLEha unıKAye povTOrennya tiYEyi saMOyi poMILkı v Ofisi",
      correctIndex: 3,
      options: [
        {
          en: "My coworker avoids to make the same mistake at the office.",
          pron: "may KOUvörkır ıVOYDZ tuu meyk dı seym misTEYK et di OOfis",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'avoid' (kaçınmak) fiilinden sonra 'to + V1' ('to make') değil, mutlaka '-ing' ('making') kullanılır."
        },
        {
          en: "My coworker avoids make the same mistake at the office.",
          pron: "may KOUvörkır ıVOYDZ meyk dı seym misTEYK et di OOfis",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'avoid' fiilinden sonra gelen ikinci fiil yalın ('make') bırakılamaz, '-ing' ('making') almalıdır."
        },
        {
          en: "My coworker avoid making the same mistake at the office.",
          pron: "may KOUvörkır ıVOYD MEYking dı seym misTEYK et di OOfis",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'My coworker' tekil özne (he/she) olduğu için Geniş Zamanda fiile '-s' takısı ('avoids') eklenmelidir."
        },
        {
          en: "My coworker avoids making the same mistake at the office.",
          pron: "may KOUvörkır ıVOYDZ MEYking dı seym misTEYK et di OOfis",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My coworker avoids for making the same mistake at the office.",
          pron: "may KOUvörkır ıVOYDZ for MEYking dı seym misTEYK et di OOfis",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'avoid' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('avoids making')."
        }
      ],
      expTR: "'Avoid' (kaçınmak / sakınmak) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('avoids making').",
      expEN: "The verb 'avoid' is always followed by a gerund (-ing), never by 'to + infinitive' ('avoids making').",
      expUA: "Після дієслова 'avoid' (уникати) завжди вживається герундій із закінченням -ing ('avoids making')."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Tercih Kararı (decide + to V1)",
      tr: "Yolcu neden erken uçağı yakalamaya karar verdi?",
      ua: "Чому́ пасажи́р ви́рішив всти́гнути на ра́нній рейс?",
      uaPron: "çoMU pasaJIR VIrışıv VSTIHnutı na RANniy reys",
      correctIndex: 0,
      options: [
        {
          en: "Why did the passenger decide to catch the early flight?",
          pron: "vay did dı PEsıncır diSAYD tuu keç di ÖRli flayt",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Why did the passenger decide catching the early flight?",
          pron: "vay did dı PEsıncır diSAYD KEçing di ÖRli flayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'decide' (karar vermek) fiilinden sonra '-ing' ('catching') değil 'to + V1' ('to catch') kullanılır."
        },
        {
          en: "Why did the passenger decide catch the early flight?",
          pron: "vay did dı PEsıncır diSAYD keç di ÖRli flayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'decide' fiilinden sonra 'to' mastar eki atlanamaz ('decide to catch')."
        },
        {
          en: "Why the passenger decided to catch the early flight?",
          pron: "vay dı PEsıncır diSAYdıd tuu keç di ÖRli flayt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('the passenger') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "Why did the passenger decided to catch the early flight?",
          pron: "vay did dı PEsıncır diSAYdıd tuu keç di ÖRli flayt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('decide') kalır."
        }
      ],
      expTR: "Geçmiş Zaman Wh- sorularında da 'decide' fiili kendisinden sonra 'to + V1' (Infinitive) yapısını alır ('decide to catch').",
      expEN: "In Past Simple Wh- questions, the verb 'decide' is still followed by 'to + base verb' ('decide to catch').",
      expUA: "У спеціальних запитаннях минулого часу дієслово 'decide' також вимагає інфінітива 'to + V1' ('decide to catch')."
    },
    {
      level: "B1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Unutulan Görev (forget + to V1)",
      tr: "Tamirci müşteriyi aramayı ve faturayı açıklamayı unuttu.",
      ua: "Меха́нік забу́в зателефонува́ти кліє́нту та поясни́ти раху́нок.",
      uaPron: "meHAnik zaBUV zatelefonuVAtı kliYEntu ta poyasNItı raHUnok",
      correctIndex: 4,
      options: [
        {
          en: "The mechanic forgot calling the customer and explain the bill.",
          pron: "dı mıKEnik fırGOT KOOling dı KAStımır end ikSPLEYN dı bil",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'forgot calling' geçmişte yaptığı aramayı unuttu demektir; yapılması gereken bir görevi unutmak 'forgot to call' ile anlatılır."
        },
        {
          en: "The mechanic forgot call the customer and explain the bill.",
          pron: "dı mıKEnik fırGOT kool dı KAStımır end ikSPLEYN dı bil",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiilinden sonra 'to' mastar eki atlanamaz ('forgot to call')."
        },
        {
          en: "The mechanic forgot for calling the customer and explain the bill.",
          pron: "dı mıKEnik fırGOT for KOOling dı KAStımır end ikSPLEYN dı bil",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'forget' fiili araya 'for' edatı almaz; görev bildirirken 'forgot to call' kullanılır."
        },
        {
          en: "The mechanic forgot to calling the customer and explain the bill.",
          pron: "dı mıKEnik fırGOT tuu KOOling dı KAStımır end ikSPLEYN dı bil",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('call') kalır."
        },
        {
          en: "The mechanic forgot to call the customer and explain the bill.",
          pron: "dı mıKEnik fırGOT tuu kool dı KAStımır end ikSPLEYN dı bil",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        }
      ],
      expTR: "Yapılması gereken bir görevi veya sorumluluğu yerine getirmeyi unutmak için 'forget + to + V1' yapısı kullanılır ('forgot to call').",
      expEN: "Use 'forget + to + V1' when someone fails to do a necessary task or duty ('forgot to call').",
      expUA: "Коли хтось забуває виконати необхідну дію чи обов'язок, вживається 'forget + to + V1' ('forgot to call')."
    },
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Özür Dileme ve Edat Sonrası (apologize for + V-ing)",
      tr: "Akrabam dün arkadaşımın kitaplarını düşürdüğü için özür diledi.",
      ua: "Мій ро́дич ви́бачився за те, що вчо́ра впусти́в книжки́ мого́ дру́га.",
      uaPron: "miy ROdıç VIbaçıvsya za te, şço VÇOra vpusTIV knıjKI moHO DRUha",
      correctIndex: 1,
      options: [
        {
          en: "My relative apologized for drop my friend's books yesterday.",
          pron: "may RElıtıv ıPOlıcayzd for drop may frendz buks YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'for' bir edattır; edattan sonra fiil yalın ('drop') kullanılamaz, mutlaka '-ing' ('dropping') almalıdır."
        },
        {
          en: "My relative apologized for dropping my friend's books yesterday.",
          pron: "may RElıtıv ıPOlıcayzd for DROping may frendz buks YEStırdey",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "My relative apologized for to drop my friend's books yesterday.",
          pron: "may RElıtıv ıPOlıcayzd for tuu drop may frendz buks YEStırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'for' edatından sonra 'to + V1' ('to drop') gelmez, Gerund ('dropping') kullanılır."
        },
        {
          en: "My relative apologize for dropping my friend's books yesterday.",
          pron: "may RElıtıv ıPOlıcayz for DROping may frendz buks YEStırdey",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir eylem için 'apologize' fiilinin 2. hâli olan 'apologized' kullanılmalıdır."
        },
        {
          en: "My relative apologized about drop my friend's books yesterday.",
          pron: "may RElıtıv ıPOlıcayzd ıBAUT drop may frendz buks YEStırdey",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Bir davranış için özür dilerken 'apologize for + V-ing' kalıbı kullanılır ('apologized for dropping')."
        }
      ],
      expTR: "'Apologize for' (bir şey için özür dilemek) kalıbındaki 'for' edatından sonra gelen fiil her zaman '-ing' (Gerund) alır ('apologized for dropping').",
      expEN: "In the phrase 'apologize for', the preposition 'for' is always followed by a gerund (-ing): 'apologized for dropping'.",
      expUA: "У конструкції 'apologize for' (вибачатися за щось) після прийменника 'for' завжди вживається герундій (-ing): 'apologized for dropping'."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Sözleşme ve Anlaşma (agree + to V1)",
      tr: "Yerel sakinler mahalledeki yeni kuralları desteklemeyi kabul ettiler.",
      ua: "Місце́ві жи́телі пого́дилися підтри́мати нові́ пра́вила в райо́ні.",
      uaPron: "misTSEvi JIteli poHOdılısya pidTRImatı noVİ PRAvıla v raYOni",
      correctIndex: 2,
      options: [
        {
          en: "Local residents agreed supporting the new rules in the neighborhood.",
          pron: "LOUkıl REzıdınts ıGRİİD sıPOORting dı nyuu ruulz in dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'agree' (kabul etmek / anlaşmak) fiilinden sonra '-ing' ('supporting') değil 'to + V1' ('to support') kullanılır."
        },
        {
          en: "Local residents agreed support the new rules in the neighborhood.",
          pron: "LOUkıl REzıdınts ıGRİİD sıPOORT dı nyuu ruulz in dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'agree' fiilinden sonra 'to' mastar eki atlanamaz ('agreed to support')."
        },
        {
          en: "Local residents agreed to support the new rules in the neighborhood.",
          pron: "LOUkıl REzıdınts ıGRİİD tuu sıPOORT dı nyuu ruulz in dı NEYbırhud",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "Local residents agree to support the new rules in the neighborhood.",
          pron: "LOUkıl REzıdınts ıGRİİ tuu sıPOORT dı nyuu ruulz in dı NEYbırhud",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir karar için 'agree' fiilinin 2. hâli olan 'agreed' kullanılmalıdır."
        },
        {
          en: "Local residents agreed to supporting the new rules in the neighborhood.",
          pron: "LOUkıl REzıdınts ıGRİİD tuu sıPOORting dı nyuu ruulz in dı NEYbırhud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('support') kalır."
        }
      ],
      expTR: "'Agree' (kabul etmek / razı olmak) fiili kendisinden sonra gelen eylemi her zaman 'to + V1' (Infinitive) yapısıyla alır ('agreed to support').",
      expEN: "The verb 'agree' is always followed by the infinitive 'to + base verb' ('agreed to support').",
      expUA: "Після дієслова 'agree' (погоджуватися) завжди вживається інфінітив із часткою 'to' ('agreed to support')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 10 (SORULAR: 46 - 50 / HEDEF: 50 - TAMAMLANDI)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - İş Süreçleri ve Erteleme (delay + V-ing)",
      tr: "Müşteri şirketteki yeni sözleşmeyi imzalamayı erteledi.",
      ua: "Кліє́нт відкла́в підписа́ння ново́го контра́кту в компа́нії.",
      uaPron: "kliYENT vidKLAV pidpıSANnya noVOho konTRAKtu v komPAniyi",
      correctIndex: 1,
      options: [
        {
          en: "The customer delayed to sign the new contract at the company.",
          pron: "dı KAStımır diLEYD tuu sayn dı nyuu KONtrekt et dı KAMpıni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Gerund (-ing) Alan Fiil Tuzağı: 'delay' (ertelemek) fiilinden sonra 'to + V1' ('to sign') değil, mutlaka '-ing' ('signing') kullanılır."
        },
        {
          en: "The customer delayed signing the new contract at the company.",
          pron: "dı KAStımır diLEYD SAYning dı nyuu KONtrekt et dı KAMpıni",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        },
        {
          en: "The customer delayed sign the new contract at the company.",
          pron: "dı KAStımır diLEYD sayn dı nyuu KONtrekt et dı KAMpıni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'delay' fiilinden sonra gelen ikinci fiil yalın ('sign') bırakılamaz, '-ing' ('signing') almalıdır."
        },
        {
          en: "The customer delay signing the new contract at the company.",
          pron: "dı KAStımır diLEY SAYning dı nyuu KONtrekt et dı KAMpıni",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte gerçekleşmiş bir erteleme için 'delay' fiilinin 2. hâli olan 'delayed' kullanılmalıdır."
        },
        {
          en: "The customer delayed for signing the new contract at the company.",
          pron: "dı KAStımır diLEYD for SAYning dı nyuu KONtrekt et dı KAMpıni",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'delay' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('delayed signing')."
        }
      ],
      expTR: "'Delay' (ertelemek / geciktirmek) fiilinden sonra gelen eylem her zaman '-ing' (Gerund) formunda kullanılır ('delayed signing').",
      expEN: "The verb 'delay' is always followed by a gerund (-ing), never by 'to + infinitive' ('delayed signing').",
      expUA: "Після дієслова 'delay' (відкладати) завжди вживається герундій із закінченням -ing ('delayed signing')."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Wh- Sorusu ve Etkinlik Planı (plan + to V1)",
      tr: "Antrenörün stadyumda ne düzenlemeyi (organize etmeyi) planladı?",
      ua: "Що твій тре́нер планува́в організува́ти на стадіо́ні?",
      uaPron: "şço tviy TREnır planuVAV orhanizuVAtı na stadiOni",
      correctIndex: 3,
      options: [
        {
          en: "What did your coach plan organizing at the stadium?",
          pron: "vat did yor kouç plen OORgınayzing et dı STEYdiım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'plan' (planlamak) fiilinden sonra '-ing' ('organizing') değil 'to + V1' ('to organize') kullanılır."
        },
        {
          en: "What did your coach plan organize at the stadium?",
          pron: "vat did yor kouç plen OORgınayz et dı STEYdiım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'plan' fiilinden sonra 'to' mastar eki atlanamaz ('plan to organize')."
        },
        {
          en: "What your coach planned to organize at the stadium?",
          pron: "vat yor kouç plend tuu OORgınayz et dı STEYdiım",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Geçmiş Zaman Wh- sorularında özneden ('your coach') önce 'did' yardımcı fiili gelmelidir."
        },
        {
          en: "What did your coach plan to organize at the stadium?",
          pron: "vat did yor kouç plen tuu OORgınayz et dı STEYdiım",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "What did your coach planned to organize at the stadium?",
          pron: "vat did yor kouç plend tuu OORgınayz et dı STEYdiım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın ('plan') kalır."
        }
      ],
      expTR: "Geçmiş Zaman Wh- sorularında da 'plan' fiili kendisinden sonra 'to + V1' (Infinitive) yapısını alır ('plan to organize').",
      expEN: "In Past Simple Wh- questions, the verb 'plan' is still followed by 'to + base verb' ('plan to organize').",
      expUA: "У спеціальних запитаннях минулого часу дієслово 'plan' також вимагає інфінітива 'to + V1' ('plan to organize')."
    },
    {
      level: "B1",
      sentenceType: "MEANING",
      category: "Anlam Değiştiren Fiil - Geçmiş Anıyı Hatırlama (remember + V-ing)",
      tr: "Polis memuru geçen yıl mahallede yerel sakinlere yardım ettiğini hatırlıyor.",
      ua: "Офіце́р полі́ції пам'ята́є, як допомага́в місце́вим жи́телям у райо́ні мину́лого ро́ку.",
      uaPron: "ofiTSER poLİtsiyi pamyaTAye, yak dopomaHAV misTSEvım JItelyam u raYOni mıNUloło ROku",
      correctIndex: 0,
      options: [
        {
          en: "The police officer remembers helping local residents in the neighborhood last year.",
          pron: "dı pıLİİS OOfisır riMEMbırz HELping LOUkıl REzıdınts in dı NEYbırhud laast yiır",
          tag: "Meaning Changer",
          tagClass: "kt-meaning",
          whyNotTR: ""
        },
        {
          en: "The police officer remembers to help local residents in the neighborhood last year.",
          pron: "dı pıLİİS OOfisır riMEMbırz tuu help LOUkıl REzıdınts in dı NEYbırhud laast yiır",
          tag: "Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'stop / remember / forget' Anlam Değişimi Tuzağı: 'last year' geçmiş bir zamanı gösterir; geçmişte yaşanmış bir anıyı hatırlamak 'remembers helping' ile anlatılır."
        },
        {
          en: "The police officer remembers help local residents in the neighborhood last year.",
          pron: "dı pıLİİS OOfisır riMEMbırz help LOUkıl REzıdınts in dı NEYbırhud laast yiır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiilinden sonra yalın fiil ('help') kullanılamaz; geçmiş anı olduğu için '-ing' ('helping') almalıdır."
        },
        {
          en: "The police officer remember helping local residents in the neighborhood last year.",
          pron: "dı pıLİİS OOfisır riMEMbır HELping LOUkıl REzıdınts in dı NEYbırhud laast yiır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'The police officer' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('remembers') eklenmelidir."
        },
        {
          en: "The police officer remembers for helping local residents in the neighborhood last year.",
          pron: "dı pıLİİS OOfisır riMEMbırz for HELping LOUkıl REzıdınts in dı NEYbırhud laast yiır",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "'remember' fiili araya 'for' edatı almadan doğrudan '-ing' alır ('remembers helping')."
        }
      ],
      expTR: "Geçmişte yaşanmış bir olayı veya anıyı zihinde canlandırırken 'remember + V-ing' yapısı kullanılır ('remembers helping').",
      expEN: "When recalling a past event or memory, use 'remember + V-ing' ('remembers helping').",
      expUA: "Коли йдеться про спогади з минулого, після дієслова 'remember' вживається форма -ing ('remembers helping')."
    },
    {
      level: "B1",
      sentenceType: "GERUND",
      category: "Gerund (V-ing) - Edat Öbeği Sonrası Eylem (instead of + V-ing)",
      tr: "Takım arkadaşım sorun hakkında şikayet etmek yerine bir çözüm önerdi.",
      ua: "Мій това́риш по кома́нді запропонува́в рі́шення замі́сть того́, щоб ска́ржитися на пробле́му.",
      uaPron: "miy toVArış po koMANdi zaproponuVAV Rİşennya zaMİST toHO, şçob SKARjıtısya na probLEmu",
      correctIndex: 4,
      options: [
        {
          en: "My teammate suggested a solution instead of complain about the problem.",
          pron: "may TİİMmeyt sıCEStıd ı sıLUUşın inSTED av kımPLEYN ıBAUT dı PROBlım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'instead of' bir edat öbeğidir; 'of' edatından sonra fiil yalın ('complain') kullanılamaz, mutlaka '-ing' ('complaining') almalıdır."
        },
        {
          en: "My teammate suggested a solution instead of to complain about the problem.",
          pron: "may TİİMmeyt sıCEStıd ı sıLUUşın inSTED av tuu kımPLEYN ıBAUT dı PROBlım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'instead of' yapısından sonra 'to + V1' ('to complain') gelmez, Gerund ('complaining') kullanılır."
        },
        {
          en: "My teammate suggested a solution instead complaining about the problem.",
          pron: "may TİİMmeyt sıCEStıd ı sıLUUşın inSTED kımPLEYning ıBAUT dı PROBlım",
          tag: "Yanlış Edat",
          tagClass: "kt-trap",
          whyNotTR: "Bir eylemin yerine başkasını yaptığını belirtirken 'instead' tek başına değil 'instead of' şeklinde kullanılır."
        },
        {
          en: "My teammate suggest a solution instead of complaining about the problem.",
          pron: "may TİİMmeyt sıCEST ı sıLUUşın inSTED av kımPLEYning ıBAUT dı PROBlım",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte tamamlanmış bir öneri için 'suggest' fiilinin 2. hâli olan 'suggested' kullanılmalıdır."
        },
        {
          en: "My teammate suggested a solution instead of complaining about the problem.",
          pron: "may TİİMmeyt sıCEStıd ı sıLUUşın inSTED av kımPLEYning ıBAUT dı PROBlım",
          tag: "Gerund (V-ing)",
          tagClass: "kt-gerund",
          whyNotTR: ""
        }
      ],
      expTR: "'Instead of' (-mek yerine) edat öbeğindeki 'of' edatından hemen sonra gelen fiil her zaman '-ing' (Gerund) formunu alır ('instead of complaining').",
      expEN: "In the prepositional phrase 'instead of', the preposition 'of' is always followed by a gerund (-ing): 'instead of complaining'.",
      expUA: "У прийменниковій конструкції 'instead of' (замість того щоб) після 'of' дієслово завжди вживається у формі герундія (-ing): 'instead of complaining'."
    },
    {
      level: "B1",
      sentenceType: "INFINITIVE",
      category: "Infinitive (to + V1) - Teşvik ve Gelişim (encourage + nesne + to V1)",
      tr: "Patronum iş arkadaşlarımızı yeni beceriler geliştirmeye teşvik etti.",
      ua: "Мій бос заохо́тив на́ших коле́г розвива́ти нові́ на́вички.",
      uaPron: "miy bos zaoHOtıv NAşıh koLEH rozvıVAtı noVİ NAvıçkı",
      correctIndex: 2,
      options: [
        {
          en: "My boss encouraged our coworkers improving new skills.",
          pron: "may boos inKÖrıcd aur KOUvörkırz imPRUUving nyuu skilz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yalnızca Infinitive (to + V1) Alan Fiil Tuzağı: 'encourage + nesne' yapısından sonra '-ing' ('improving') değil 'to + V1' ('to improve') kullanılır."
        },
        {
          en: "My boss encouraged our coworkers improve new skills.",
          pron: "may boos inKÖrıcd aur KOUvörkırz imPRUUV nyuu skilz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'encourage + nesne' yapısından sonra 'to' mastar eki atlanamaz ('encouraged our coworkers to improve')."
        },
        {
          en: "My boss encouraged our coworkers to improve new skills.",
          pron: "may boos inKÖrıcd aur KOUvörkırz tuu imPRUUV nyuu skilz",
          tag: "Infinitive (to + V1)",
          tagClass: "kt-infinitive",
          whyNotTR: ""
        },
        {
          en: "My boss encourage our coworkers to improve new skills.",
          pron: "may boos inKÖrıc aur KOUvörkırz tuu imPRUUV nyuu skilz",
          tag: "Zaman Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geçmişte gerçekleşmiş bir teşvik için 'encourage' fiilinin 2. hâli olan 'encouraged' kullanılmalıdır."
        },
        {
          en: "My boss encouraged our coworkers to improving new skills.",
          pron: "may boos inKÖrıcd aur KOUvörkırz tuu imPRUUving nyuu skilz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil '-ing' almaz, yalın ('improve') kalır."
        }
      ],
      expTR: "'Encourage + nesne + to + V1' (birini bir şey yapmaya teşvik etmek) kalıbında ikinci fiil mutlaka 'to + V1' alır ('encouraged our coworkers to improve').",
      expEN: "The pattern 'encourage + object + to + base verb' always requires the to-infinitive ('encouraged our coworkers to improve').",
      expUA: "У конструкції 'encourage + додаток + to + V1' (заохочувати когось щось робити) вживається інфінітив із часткою 'to' ('encouraged our coworkers to improve')."
    }

  ];
